import { memo, useState, useLayoutEffect, useCallback, useRef, useMemo } from 'react';
import { Handle, Position, type NodeProps, useReactFlow, useConnection } from '@xyflow/react';
import { StickyNote, Copy, Check, Loader2, Maximize2, ChevronsDownUp } from '../../components/icons';
import { BlockEditor } from '../editor/BlockEditor';
import { ColorBlockModal } from '../editor/ui/ColorBlockModal';
import { useStore } from '../../store/useStore';
import { getNodeById } from '../../store/nodeIndex';

import type { AppNode, NoteNode } from '../../types';
import type { Block } from '../editor/types';
import styles from './BlockNode.module.css';
import { MIN_EXPANDED_SIZE, ICON_SIZE, MAX_HEIGHT, MAX_WIDTH, MEDIUM_SIZE, BASE_UNIT, getStrictSize } from '../../config/layout';
import { HIGHLIGHT_PATTERN } from '../editor/text/inlineFormat';
import { isMediaType } from '../editor/blocks/mediaTypes';
import { isGalleryType, GALLERY_NODE_WIDTH, GALLERY_MIN_ROW } from '../editor/gallery/galleryTypes';
import {
    FileCard,
    FileViewer,
    getFileView,
    isFileBlock,
    sizeForFileView,
    type FileView,
} from '../file';
import { samePropsIgnoringPosition } from '../canvas/nodeMemo';
import { PeekMenu } from '../ui/PeekMenu';
import { MIN_COL_W } from '../editor/document/tableLayout';

/* Resize bounds for a standard block. These mirror --block-node-w and
   --block-node-max-user in design-system.css §5; the drag clamps to them and
   CSS enforces the same floor, so the two can't disagree. A block grows to
   --block-node-max (432) on its own — dragging is what takes it past that. */
const BLOCK_MIN_W = 260;
const BLOCK_MAX_USER_W = 800;
const BLOCK_MIN_H = 56;
/* Narrowest a table node may be dragged. */
const TABLE_MIN_W = 240;
/* Taking a hand-size is a one-way door out of intrinsic sizing, so it has to be
   a deliberate drag: a plain click on the handle (mousedown + a pixel of
   tremor + mouseup) must leave the block sizing itself. */
const RESIZE_THRESHOLD_PX = 3;

const STANDARD_BLOCK_NODE_TYPES = new Set([
    'text', 'heading1', 'heading2', 'heading3', 'bullet', 'numbered',
    'todo', 'callout', 'code', 'quote', 'link', 'toggle',
]);

/* Blocks whose whole content is a line of prose. Converting one of these to a
   card has an obvious title — the line itself — so it becomes a title-view
   card. A todo (its tick would be lost), code (its formatting is the point), a
   link, and a toggle (it has children) all keep the block as card content. */
const TITLE_BLOCK_TYPES = new Set([
    'text', 'heading1', 'heading2', 'heading3', 'bullet', 'numbered', 'quote', 'callout',
]);

/** Markdown is the storage format; a card title wants the words only. */
function titleFromBlock(raw: string): string {
    return raw
        .replace(HIGHLIGHT_PATTERN, '$2')
        .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
        .replace(/\*\*(.+?)\*\*/g, '$1')
        .replace(/(?<!\*)\*(?!\*)(.+?)(?<!\*)\*(?!\*)/g, '$1')
        .replace(/\+\+(.+?)\+\+/g, '$1')
        .replace(/~~(.+?)~~/g, '$1')
        .replace(/`(.+?)`/g, '$1')
        .replace(/^#{1,6}\s*/, '')
        .replace(/\s+/g, ' ')
        .trim();
}

/** Whether this content uses the compact standalone-block shell. */
function usesStandardBlockShell(blocks: Block[]) {
    const first = blocks[0];
    if (!first) return false;
    if (first.type === 'toggle') return true;
    if (blocks.length !== 1 || !STANDARD_BLOCK_NODE_TYPES.has(first.type)) return false;
    const linkMode = first.type === 'link' ? first.metadata?.displayMode ?? 'bookmark' : undefined;
    const isRichLink = first.type === 'link'
        && Boolean(first.content.trim())
        && (linkMode === 'bookmark' || linkMode === 'embed');
    return !isRichLink;
}

const useGlobalListIndex = (nodeId: string, isSingleNumbered: boolean) => {
    return useStore(
        useCallback(
            (state) => {
                if (!isSingleNumbered) return undefined;
                
                const node = getNodeById(state.nodes, nodeId);
                if (!node || node.type !== 'block' || !node.data.isStandaloneBlock) return undefined;

                // Get all nodes in the same column that are also standalone blocks
                const siblings = state.nodes.filter(n =>
                    n.type === 'block' &&
                    n.data.isStandaloneBlock &&
                    Math.abs(n.position.x - node.position.x) < 50
                );
                
                // Sort by Y position
                siblings.sort((a, b) => a.position.y - b.position.y);
                
                // Find our node and calculate its list index by walking backwards
                const ourIndex = siblings.findIndex(n => n.id === nodeId);
                if (ourIndex === -1) return 1;
                
                let count = 1;
                for (let i = ourIndex - 1; i >= 0; i--) {
                    const sibling = siblings[i];
                    const content = sibling.type === 'block' ? sibling.data.content : undefined;
                    const isNumbered = Array.isArray(content) && content.length === 1 && content[0].type === 'numbered';
                    
                    if (isNumbered) {
                        count++;
                    } else {
                        // The chain is broken by a non-numbered block
                        break;
                    }
                }
                
                return count;
            },
            [nodeId, isSingleNumbered]
        )
    );
};

// BlockNode is a "headless" or "chromeless" text unit.
export const BlockNode = memo(({ id, data, selected }: NodeProps<NoteNode>) => {
    const { setNodes, getViewport } = useReactFlow();
    const connection = useConnection();
    const isConnecting = connection.inProgress;
    const updateNodeData = useStore(s => s.updateNodeData);
    const isMultiSelected = useStore(s => s.selectedCanvasNodeIds.size > 1 && s.selectedCanvasNodeIds.has(id));
    // Narrow selectors: a block only re-renders when ITS own drop-target status changes
    // (not on every drag tick across all nodes).
    const isDropTarget = useStore(s => s.interactionState.dropTarget?.id === id);
    const dropType = useStore(s => (s.interactionState.dropTarget?.id === id ? s.interactionState.dropTarget?.type : null));
    const isLinkingMode = useStore(s => s.isLinkingMode);
    const setIsLinkingMode = useStore(s => s.setIsLinkingMode);
    const linkSelectedNodes = useStore(s => s.linkSelectedNodes);
    const clearCanvasSelection = useStore(s => s.clearCanvasSelection);
    const setNodesStore = useStore(s => s.setNodes);
    const [isHoveredLinking, setIsHoveredLinking] = useState(false);
    const [isHoveredColorBlock, setIsHoveredColorBlock] = useState(false);
    const [colorModalOpen, setColorModalOpen] = useState(false);
    const [copiedHex, setCopiedHex] = useState(false);
    const [colorOriginal, setColorOriginal] = useState<string>('');

    // Selection must be usable on the frame it is painted. The previous 300ms
    // timer made standalone blocks feel slower than cards and compounded the
    // contextual-toolbar swap cost.
    // Part of a multi-selection stays in drag-handle mode rather than opening
    // for editing — otherwise grabbing one selected block to move the group
    // landed on its editable content instead of dragging anything.
    const isInteractive = selected && !isMultiSelected;

    /** Where a press on an empty media node started, to tell a click from a drag. */
    const mediaPressRef = useRef<{ x: number; y: number } | null>(null);

    const isDragging = useStore(s => s.interactionState.draggedNodeId === id && !s.interactionState.isMultiDragging);

    const colorBlocks: Block[] = Array.isArray(data.content) ? data.content : [];
    const singleBlock = colorBlocks.length === 1 ? colorBlocks[0] : undefined;
    const isSingleMedia = isMediaType(singleBlock?.type);
    // A board is a wide object like a table or a column set: it owns its width,
    // sits on a transparent node so the tiles read edge to edge, and resizes.
    const isSingleGallery = isGalleryType(singleBlock?.type);
    const isSingleLink = singleBlock?.type === 'link';
    // A link renders in one of four ways. The bookmark / embed CARDS bring their
    // own full-bleed surface and are resizable objects (like media), so they sit
    // on a transparent node. The empty "paste a URL" input and the inline text
    // link are lightweight — they should look like every other block: node
    // surface + accent spine + the standard gutter.
    const linkMode = (singleBlock?.metadata?.displayMode || 'bookmark') as 'bookmark' | 'embed' | 'text';
    const isLinkEmpty = isSingleLink && (!singleBlock?.content || singleBlock.content.trim() === '');
    const isLinkCard = isSingleLink && !isLinkEmpty && (linkMode === 'bookmark' || linkMode === 'embed');
    /* A file is a media block that grew a second state. Closed it is a card the
       size of a folder; open it is the live document. Which one shows is the
       block's own `metadata.fileView`, so the state survives the block moving
       between a card's content and the canvas. */
    const isSingleFile = isFileBlock(singleBlock);
    const fileView = isSingleFile ? getFileView(singleBlock) : 'file';
    const isFileClosed = isSingleFile && fileView === 'file';
    const isFileOpen = isSingleFile && fileView === 'expandedfile';
    const isSingleColor = singleBlock?.type === 'color';
    const isSingleNumbered = singleBlock?.type === 'numbered';
    // A table is a wide object like a column set: it gets its own default width
    // and the drag handle, and resizes in width only (rows set the height).
    const isSingleTable = singleBlock?.type === 'table';
    /* Once every column has a hand-set width, the TABLE owns the width and the
       node shrink-wraps to it (CSS: .blockNode:has([data-table-sized])). A
       pinned px width here would leave node background stranded beside a
       narrowed table — the gap this state exists to prevent. "Fit columns to
       width" in the column menu clears the widths and hands control back. */
    const tableColCount = isSingleTable ? (singleBlock?.metadata?.rows?.[0]?.length ?? 0) : 0;
    const tableWidths = isSingleTable ? singleBlock?.metadata?.columnWidths : undefined;
    const isTableSized = tableColCount > 0
        && Array.isArray(tableWidths)
        && tableWidths.length === tableColCount
        && tableWidths.every((w) => typeof w === 'number' && w > 0);
    const singleColorValue = isSingleColor ? (singleBlock?.content || '#1E944A') : undefined;
    const isColumns = singleBlock?.type === 'columns';
    // A toggle keeps its nested children in the SAME node, so `singleBlock`
    // (which requires exactly one block) is undefined as soon as it has any
    // content — which silently dropped toggle nodes out of the standard-block
    // sizing/gutter treatment. A toggle-rooted node is still one logical block.
    const isToggleRoot = colorBlocks[0]?.type === 'toggle';
    const hasMultipleRootBlocks = colorBlocks.length > 1 && !isToggleRoot;
    // Link CARDS (bookmark/embed) are resizable rich objects, not uniform 56px
    // blocks — they must not get the standardBlock footprint. Empty and text
    // links still do, so they match the rest of the blocks.
    const isStandardBlock = usesStandardBlockShell(colorBlocks);
    const isWideBlock = false;
    const isAutoWidthText = false;
    // Only the rich link cards resize — the empty input and text link do not.
    // A closed file card is a fixed 120px object like the folder card it mirrors;
    // an open one is a page you can pull to whatever size reads well.
    const isResizable = (isSingleMedia && !isFileClosed) || isLinkCard || isSingleGallery;

    // A standard block sizes itself to its text until the user drags the resize
    // handle; from then on it keeps whatever they set. Width lives on the React
    // Flow node style (RF needs it for edges and selection bounds); height is a
    // CSS floor rather than a fixed value, so content longer than the dragged
    // height still expands the block instead of being clipped.
    const userWidth = typeof data.userWidth === 'number' ? data.userWidth : undefined;
    const userHeight = typeof data.userHeight === 'number' ? data.userHeight : undefined;
    const isUserSized = userWidth !== undefined || userHeight !== undefined;
    // Width may still be hand-set at the resting size, but vertical centering
    // should return the moment the user brings height back to the 56px block
    // baseline instead of remaining stuck to the top.
    const isUserTall = userHeight !== undefined && userHeight > BLOCK_MIN_H + 1;

    const isMediaEmpty = isSingleMedia && (!singleBlock?.content || singleBlock.content.trim() === '');

    const globalListIndex = useGlobalListIndex(id, isSingleNumbered);

    const accentColor = singleColorValue || data.color;
    
    const dynamicStyles = useMemo(() => {
        const vars: Record<string, string> = {};
        if (accentColor) vars['--node-accent-color'] = accentColor;
        // Applied by CSS as min-height, so a dragged height is a floor the
        // content can still push past rather than a lid that clips it.
        if (userHeight !== undefined) vars['--block-user-h'] = `${userHeight}px`;
        return vars as React.CSSProperties;
    }, [accentColor, userHeight]);

    useLayoutEffect(() => {
        const storeNodes = useStore.getState().nodes;
        const node = storeNodes.find(n => n.id === id);
        if (!node) return;

        let newStyle: Record<string, string | number> = {};
        let changed = false;

        const n = node;
        // A file is excluded from the shared sizing ladder entirely — it owns
        // both of its dimensions, and they change when it opens. See the
        // dedicated effect below.
        const needsHeightAuto = !isSingleColor && !isSingleFile && n.style?.height !== 'auto';
        const needsAutoWidthInit = isAutoWidthText && !isResizable && !isColumns && !isSingleColor && !isWideBlock && n.style?.width !== 'fit-content';
        const needsWidthInit = !isStandardBlock && !isAutoWidthText && !isResizable && !isColumns && !isSingleTable && !isSingleColor && !isWideBlock && (n.style?.width === 'auto' || n.style?.width === undefined);
        const needsResizableWidthInit = isResizable && !isSingleFile && (n.style?.width === 'auto' || n.style?.width === undefined || (isLinkCard && n.style?.width === 260));
        const shouldForcePlaceholderWidth = isMediaEmpty && n.style?.width !== 208 && n.style?.width !== '208px';
        const needsColumnsWidthInit = isColumns && (n.style?.width === 'auto' || n.style?.width === undefined);
        const needsTableWidthInit = isSingleTable && !isTableSized && (n.style?.width === 'auto' || n.style?.width === undefined);
        const needsTableAutoWidth = isTableSized && n.style?.width !== 'auto';
        const needsColorInit = isSingleColor && (n.style?.width !== ICON_SIZE || n.style?.height !== ICON_SIZE);
        const needsStandardInit = isStandardBlock && !isAutoWidthText && !isResizable && !isUserSized && (n.style?.width !== 'auto');

        if (needsHeightAuto || needsAutoWidthInit || needsWidthInit || needsResizableWidthInit || shouldForcePlaceholderWidth || needsColumnsWidthInit || needsTableWidthInit || needsTableAutoWidth || needsColorInit || needsStandardInit) {
            changed = true;
            newStyle = {
                ...(needsHeightAuto ? { height: 'auto' } : {}),
                ...(needsStandardInit ? { width: 'auto' } : {}),
                ...(needsAutoWidthInit ? { width: 'fit-content' } : {}),
                ...(needsWidthInit ? { width: 260 } : {}),
                ...((needsResizableWidthInit || shouldForcePlaceholderWidth) ? { width: isSingleGallery ? GALLERY_NODE_WIDTH : isLinkCard ? 432 : 208 } : {}),
                ...(needsColumnsWidthInit ? { width: 550 } : {}),
                ...(needsTableWidthInit ? { width: 450 } : {}),
                ...(needsTableAutoWidth ? { width: 'auto' } : {}),
                ...(needsColorInit ? { width: ICON_SIZE, height: ICON_SIZE } : {})
            };
        }

        if (changed) {
            setNodesStore(nodes => nodes.map(node =>
                node.id === id
                    ? { ...node, style: { ...node.style, ...newStyle } }
                    : node
            ));
        }
    }, [id, setNodesStore, isResizable, isColumns, isSingleTable, isTableSized, isSingleLink, isLinkCard, isSingleGallery, isSingleColor, isSingleFile, isStandardBlock, isMediaEmpty, isUserSized]);

    /**
     * A file's footprint follows its view.
     *
     * Closed it takes the folder card's 120px square, because a file and a
     * folder are the same kind of object to someone scanning a board and should
     * sit at the same weight. Open it takes a page. Once the user has dragged an
     * open file to a size of their own, that size is theirs and this stops
     * writing — but closing and reopening still returns to the page default,
     * which is the behaviour the note card's view modes already have.
     */
    useLayoutEffect(() => {
        if (!isSingleFile) return;
        if (fileView === 'expandedfile' && isUserSized) return;

        const target = sizeForFileView(fileView);
        const node = useStore.getState().nodes.find(n => n.id === id);
        if (!node) return;
        if (node.style?.width === target.width && node.style?.height === target.height) return;

        setNodesStore(nodes => nodes.map(n =>
            n.id === id ? { ...n, style: { ...n.style, width: target.width, height: target.height } } : n
        ));
    }, [id, isSingleFile, fileView, isUserSized, setNodesStore]);

    /** Switch a file between its closed card and the live document. */
    const setFileView = useCallback((next: FileView) => {
        if (!singleBlock) return;
        updateNodeData(id, {
            content: [{ ...singleBlock, metadata: { ...singleBlock.metadata, fileView: next } }],
            // Reopening returns to the page default rather than inheriting the
            // 120px square a closed card was last dragged to.
            userWidth: undefined,
            userHeight: undefined,
        });
    }, [id, singleBlock, updateNodeData]);

    /** Rename from the card's label field. */
    const setFileName = useCallback((name: string) => {
        if (!singleBlock) return;
        updateNodeData(id, {
            content: [{ ...singleBlock, metadata: { ...singleBlock.metadata, name } }],
        });
    }, [id, singleBlock, updateNodeData]);

    // Repair legacy/accidental multi-root standalone blocks as soon as they
    // are encountered. A multi-block document is always represented by the
    // fused-note node, so it keeps the correct document sizing rules.
    useLayoutEffect(() => {
        if (!hasMultipleRootBlocks) return;

        setNodesStore(nodes => nodes.map(node => {
            if (node.id !== id || node.type !== 'block') return node;
            return {
                ...node,
                type: 'fused-note',
                style: { ...node.style, width: MIN_EXPANDED_SIZE, height: 'auto' },
                data: {
                    ...node.data,
                    userWidth: undefined,
                    userHeight: undefined,
                    lastFusedAt: Date.now(),
                },
            } as AppNode;
        }));
    }, [hasMultipleRootBlocks, id, setNodesStore]);





    const handleUpdate = useCallback((blocks: Block[]) => {
        // This is a final data-boundary guard for drops and rich pastes. The
        // editor prevents normal insertion; this ensures no alternate path can
        // persist a second root block in a standalone text node.
        updateNodeData(id, { content: isStandardBlock && !isToggleRoot ? blocks.slice(0, 1) : blocks });
    }, [id, isStandardBlock, isToggleRoot, updateNodeData]);

    const nodeRef = useRef<HTMLDivElement>(null);

    const handleConvertToCard = useCallback((e: React.MouseEvent) => {
        e.stopPropagation();
        const { nodes, setNodes } = useStore.getState();
        const thisNode = nodes.find(n => n.id === id);
        if (!thisNode) return;

        /* A line of prose already carries its own title: the line. So a text
           block becomes a TITLE-VIEW card whose title is that text, rather than
           an expanded page repeating the same words in an otherwise empty body.
           Everything else (media, tables, code, files…) still converts to the
           expanded card that holds the block. */
        const titleText = singleBlock && TITLE_BLOCK_TYPES.has(singleBlock.type)
            ? titleFromBlock(singleBlock.content || '')
            : '';
        const asTitleCard = titleText.length > 0;

        /* Title view is one grid unit tall. Its width keeps the block's own
           measured width (snapped to the grid, floored at the stock 208px title
           card) so the card lands where the text was instead of jumping size. */
        const measuredWidth = nodeRef.current?.offsetWidth ?? MEDIUM_SIZE;
        const width = asTitleCard
            ? Math.min(MAX_WIDTH, Math.max(MEDIUM_SIZE, getStrictSize(measuredWidth)))
            : MIN_EXPANDED_SIZE;
        const height = asTitleCard ? BASE_UNIT : MIN_EXPANDED_SIZE;

        setNodes((currentNodes) => currentNodes.map(n => {
            if (n.id === id) {
                return {
                    ...n,
                    type: 'note',
                    data: {
                        label: asTitleCard ? titleText : (data.label || 'Untitled Card'),
                        viewMode: asTitleCard ? 'titleview' : 'expanded',
                        // The words moved into the title — keeping the block as
                        // content too would show the same line twice the moment
                        // the card is opened or expanded.
                        content: asTitleCard ? [] : colorBlocks,
                        description: '',
                        date: new Date().toISOString(),
                        color: data.color,
                        tags: [],
                        showMetadata: false
                    },
                    style: { ...n.style, width, height }
                } as AppNode;
            }
            return n;
        }));
    }, [id, data.label, data.color, colorBlocks, singleBlock]);

    const activeResize = useRef(false);

    /* Node handle on a hand-sized table: the node is shrink-wrapped to the
       columns, so there is no node width to drag — instead the drag scales
       every column by the same ratio and the node follows them. That closes
       the loop: resize the table and the container follows (max-content),
       resize the container and the table follows (this). */
    const handleTableScaleStart = (e: React.MouseEvent) => {
        e.stopPropagation();
        e.preventDefault();

        const table = nodeRef.current?.querySelector('table') as HTMLTableElement | null;
        const colgroup = table?.querySelector('colgroup');
        if (!table || !colgroup) return;

        const { zoom } = getViewport();
        const cols = [...colgroup.children] as HTMLElement[];
        const ths = [...table.querySelectorAll('thead th')] as HTMLElement[];
        const startWidths = ths.map((th) => Math.round(th.offsetWidth));
        const startTotal = startWidths.reduce((a, b) => a + b, 0);
        if (startTotal <= 0) return;

        const startX = e.clientX;
        let nextWidths = [...startWidths];

        activeResize.current = true;
        document.body.style.cursor = 'ew-resize';
        document.body.classList.add('chnk-it-resizing-active');

        const onMouseMove = (moveEvent: MouseEvent) => {
            const deltaX = (moveEvent.clientX - startX) / zoom;
            // Floor the ratio so no column can be squeezed under MIN_COL_W.
            const minTotal = startWidths.length * MIN_COL_W;
            const total = Math.max(minTotal, startTotal + deltaX);
            const ratio = total / startTotal;
            nextWidths = startWidths.map((w) => Math.max(MIN_COL_W, Math.round(w * ratio)));
            cols.forEach((col, i) => { col.style.width = `${nextWidths[i]}px`; });
        };

        const onMouseUp = () => {
            activeResize.current = false;
            document.body.style.cursor = '';
            document.body.classList.remove('chnk-it-resizing-active');
            window.removeEventListener('mousemove', onMouseMove);
            window.removeEventListener('mouseup', onMouseUp);

            const blocks = Array.isArray(data.content) ? (data.content as Block[]) : [];
            updateNodeData(id, {
                content: blocks.map((b, i) => (
                    i === 0 ? { ...b, metadata: { ...b.metadata, columnWidths: nextWidths } } : b
                )),
            });
        };

        window.addEventListener('mousemove', onMouseMove);
        window.addEventListener('mouseup', onMouseUp);
    };

    const handleResizeStart = (e: React.MouseEvent) => {
        if (isTableSized) { handleTableScaleStart(e); return; }

        e.stopPropagation();
        e.preventDefault();

        const { zoom } = getViewport();
        const startX = e.clientX;
        const startY = e.clientY;

        if (!nodeRef.current) return;
        const rect = nodeRef.current.getBoundingClientRect();
        // Screen pixels -> flow units, or the block outruns the cursor at any
        // zoom other than 100%.
        const startW = rect.width / zoom;
        const startH = rect.height / zoom;

        /* A board's height is stored on the BOARD, not the node — it's the grid
           that has to re-solve its tiles to fill it. The user drags the whole
           node though, so measure the difference once: everything that isn't
           grid (toolbar, node padding) is chrome the drag must not hand to the
           board, or the node would grow by the toolbar's height on every drag. */
        const gridEl = isSingleGallery
            ? nodeRef.current.querySelector<HTMLElement>('[data-gallery-grid]')
            : null;
        const galleryChrome = gridEl
            ? Math.max(0, startH - gridEl.getBoundingClientRect().height / zoom)
            : 0;

        activeResize.current = true;
        document.body.style.cursor = (isStandardBlock || isSingleGallery) ? 'nwse-resize' : 'ew-resize';
        document.body.classList.add('chnk-it-resizing-active');

        const onMouseMove = (moveEvent: MouseEvent) => {
            if (Math.abs(moveEvent.clientX - startX) + Math.abs(moveEvent.clientY - startY) < RESIZE_THRESHOLD_PX) return;

            const deltaX = (moveEvent.clientX - startX) / zoom;
            const rawW = startW + deltaX;

            const width = isStandardBlock
                ? Math.min(BLOCK_MAX_USER_W, Math.max(BLOCK_MIN_W, rawW))
                // A table narrower than this is unreadable — even two columns
                // collapse to a stack of single characters.
                : Math.max(isSingleTable ? TABLE_MIN_W : 100, rawW);
            const height = Math.min(MAX_HEIGHT, Math.max(BLOCK_MIN_H, startH + (moveEvent.clientY - startY) / zoom));

            // Size and data must move in ONE store write: as two (setNodes then
            // updateNodeData) they raced, and the node ended a drag with a
            // stale userWidth that disagreed with its rendered width.
            setNodes(nodes => nodes.map(n => {
                if (n.id !== id) return n;
                const style = { ...n.style, width };

                if (isSingleGallery) {
                    /* Both axes, and both meaningful: width re-columns the board,
                       height re-sizes its tiles. The height rides on the block so
                       the grid can solve against it; the node then auto-heights
                       around the result, which is why style.height stays alone. */
                    const boardHeight = Math.max(GALLERY_MIN_ROW, height - galleryChrome);
                    const content = Array.isArray(n.data.content) ? (n.data.content as Block[]) : [];
                    const data = {
                        ...n.data,
                        content: content.map((b, i) => (
                            i === 0 ? { ...b, metadata: { ...b.metadata, galleryHeight: boardHeight } } : b
                        )),
                    } as typeof n.data;
                    return { ...n, style, data };
                }

                if (!isStandardBlock) return { ...n, style };
                // userHeight lands in CSS as a min-height floor, not style.height.
                const data = { ...n.data, userWidth: width, userHeight: height } as typeof n.data;
                return { ...n, style, data };
            }));
        };

        const onMouseUp = () => {
            activeResize.current = false;
            document.body.style.cursor = '';
            document.body.classList.remove('chnk-it-resizing-active');
            window.removeEventListener('mousemove', onMouseMove);
            window.removeEventListener('mouseup', onMouseUp);
        };

        window.addEventListener('mousemove', onMouseMove);
        window.addEventListener('mouseup', onMouseUp);
    };

    // Double-clicking the handle hands the block back to intrinsic sizing —
    // the only way out of a drag you didn't want.
    const handleResizeReset = useCallback((e: React.MouseEvent) => {
        e.stopPropagation();
        e.preventDefault();

        if (isSingleGallery) {
            // Clearing the stored height is what returns the board to sizing
            // itself; the width goes back to the default board footprint.
            setNodes(nodes => nodes.map(n => {
                if (n.id !== id) return n;
                const content = Array.isArray(n.data.content) ? (n.data.content as Block[]) : [];
                return {
                    ...n,
                    style: { ...n.style, width: GALLERY_NODE_WIDTH },
                    data: {
                        ...n.data,
                        content: content.map((b, i) => (
                            i === 0 ? { ...b, metadata: { ...b.metadata, galleryHeight: undefined } } : b
                        )),
                    },
                } as typeof n;
            }));
            return;
        }

        setNodes(nodes => nodes.map(n => (
            n.id === id ? { ...n, style: { ...n.style, width: 'auto' } } : n
        )));
        updateNodeData(id, { userWidth: undefined, userHeight: undefined });
    }, [id, setNodes, updateNodeData, isSingleGallery]);

    const baseClassName = isSingleColor ? styles.colorBlockNode : styles.blockNode;
    const isSkeleton = data.isAISkeleton;

    return (
        <div
            ref={nodeRef}
            className={`
                ${baseClassName} 
                ${selected ? styles.selected : ''} 
                ${isMultiSelected ? styles.multiSelected : ''} 
                ${isMediaEmpty ? styles.mediaPlaceholderBlock : ''}
                ${isSingleMedia ? styles.mediaBlockNode : ''}
                ${isFileClosed ? styles.fileCardNode : ''}
                ${isFileOpen ? styles.fileOpenNode : ''}
                ${isSingleGallery ? styles.galleryNode : ''}
                ${/* Lets the board's own stylesheet see a hover on the NODE. Until
                      a node is selected an overlay covers it to keep it draggable,
                      and that overlay swallows the pointer — so the board's
                      floating panel never appeared until you'd clicked it first. */
                  isSingleGallery ? 'chnk-it-board-host' : ''}
                ${/* Selection is drawn by the board around its frame, not by the
                      node: the node also contains the title, so a ring here
                      enclosed the caption and put it back inside the container
                      the moment you clicked. */
                  isSingleGallery && selected ? 'chnk-it-board-selected' : ''}
                ${isStandardBlock ? styles.standardBlock : ''}
                ${isDropTarget ? styles.dropTarget : ''}
                ${isHoveredLinking ? styles.linkingHover : ''}
                ${dropType === 'fusion' ? styles.fusionTarget : ''}
                ${dropType === 'gallery' ? styles.galleryTarget : ''}
                ${isDropTarget && dropType === 'nesting' ? styles.dropTarget : ''} 
                ${isDragging ? styles.dragging : ''}
                custom-drag-handle
            `}
            data-user-sized={isUserSized ? 'true' : undefined}
            data-user-tall={isUserTall ? 'true' : undefined}
            data-accented={accentColor && !isSingleColor ? '' : undefined}
            style={{
                backgroundColor: ((isSingleMedia && !isMediaEmpty) || isLinkCard || isSingleGallery) ? 'transparent' : (isSingleColor ? singleColorValue : undefined),
                ...dynamicStyles
            }}
        >
            {/* Interaction Overlay: Converts the entire node into a drag handle when unselected.
                A board keeps it, and deliberately: unselected, the whole board is one surface
                you can throw around the canvas without catching a picture by accident.
                Selecting it is what arms the tiles — rearranging a composition should take
                the same deliberate step as editing any other card. */}
            {!isInteractive && !isLinkingMode && !isSingleColor && (
                <div
                    className="interaction-overlay custom-drag-handle"
                    // An empty media node is nothing but a call to action, yet this overlay
                    // owns its whole surface until the node has been selected for 300ms —
                    // so the first click only selected the node and the picker never opened.
                    // The overlay has to stay (it is what lets the node be dragged without
                    // the editor underneath swallowing the press), so instead it hands a
                    // press that never moved down to the picker. A real drag moves the
                    // pointer, so it fails the threshold and is left alone.
                    onPointerDown={isMediaEmpty ? (e) => { mediaPressRef.current = { x: e.clientX, y: e.clientY }; } : undefined}
                    onClick={(e) => {
                        if (isMediaEmpty) {
                            const start = mediaPressRef.current;
                            mediaPressRef.current = null;
                            if (!start) return;
                            if (Math.abs(e.clientX - start.x) > 4 || Math.abs(e.clientY - start.y) > 4) return;
                            nodeRef.current?.querySelector<HTMLElement>('.mediaPlaceholderTrigger')?.click();
                            return;
                        }
                    }}
                    // Files dropped on the node would otherwise land on this overlay and be
                    // lost; hand them to the picker's own drop handling. The picker is not
                    // an ancestor of the overlay, so the forwarded event cannot re-enter.
                    onDragOver={isMediaEmpty ? (e) => {
                        if (!e.dataTransfer.types.includes('Files')) return;
                        e.preventDefault();
                        e.dataTransfer.dropEffect = 'copy';
                    } : undefined}
                    onDrop={isMediaEmpty ? (e) => {
                        if (!e.dataTransfer.files?.length) return;
                        e.preventDefault();
                        e.stopPropagation();
                        nodeRef.current?.querySelector('.mediaPlaceholderTrigger')?.dispatchEvent(
                            new DragEvent('drop', { bubbles: true, cancelable: true, dataTransfer: e.dataTransfer })
                        );
                    } : undefined}
                    // Filled media: double-click opens it full screen, without having to
                    // select the node first and hunt for the hover button through the
                    // 300ms interactive delay. Same forwarding trick — the media is not an
                    // ancestor of this overlay, so the event cannot come back around.
                    /* A file has no `.mediaViewTarget` to forward to — it opens
                       in place rather than into a lightbox — so it needs its own
                       branch here. Without one this overlay swallowed the
                       double-click and a closed file card did nothing at all. */
                    onDoubleClick={isSingleFile ? (e) => {
                        e.stopPropagation();
                        setFileView(isFileOpen ? 'file' : 'expandedfile');
                    } : isSingleMedia && !isMediaEmpty ? (e) => {
                        e.stopPropagation();
                        nodeRef.current?.querySelector('.mediaViewTarget')?.dispatchEvent(
                            new MouseEvent('dblclick', { bubbles: true, cancelable: true })
                        );
                    } : undefined}
                    ref={(el) => {
                        if (el) {
                            el.onwheel = (e) => {
                                if (!nodeRef.current) return;
                                const scrollArea = nodeRef.current.querySelector('.ProseMirror, .infonote-scrollable, [data-scrollable="true"]');
                                if (scrollArea) {
                                    const previousScrollTop = scrollArea.scrollTop;
                                    scrollArea.scrollTop += e.deltaY;
                                    if (Math.abs(scrollArea.scrollTop - previousScrollTop) > 0.5) {
                                        e.stopPropagation();
                                        e.preventDefault();
                                    }
                                }
                            };
                        }
                    }}
                    style={{
                        position: 'absolute',
                        inset: 0,
                        // Must beat every piece of block chrome, not tie with it:
                        // at 10 it drew level with .alignmentContainer and lost on
                        // DOM order, so tables (and media) swallowed the drag and
                        // the node couldn't be moved at all.
                        zIndex: 20,
                        cursor: 'grab',
                        borderRadius: 'inherit'
                    }}
                />
            )}

            {/* Canvas color block: transparent click overlay to open modal without fighting ReactFlow drag */}
            {isSingleColor && !isLinkingMode && (
                <div
                    style={{
                        position: 'absolute',
                        inset: 0,
                        width: '100%',
                        height: '100%',
                        background: 'transparent',
                        cursor: 'pointer',
                        zIndex: 10,
                        borderRadius: 'inherit',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'flex-end',
                        padding: '12px'
                    }}
                    onMouseEnter={() => setIsHoveredColorBlock(true)}
                    onMouseLeave={() => setIsHoveredColorBlock(false)}
                    onMouseDown={(e) => {
                        // Stop propagation so ReactFlow doesn't hijack this as a drag start
                        e.stopPropagation();
                    }}
                    onClick={() => {
                        setColorOriginal(singleColorValue || '#1E944A');
                        setColorModalOpen(true);
                    }}
                    title="Edit color"
                >
                    {/* Solid raised chip, not glass — it must stay legible on top of
                        an arbitrary user-picked colour in both themes. */}
                    <div
                        style={{
                            background: 'var(--bg-rail)',
                            border: '1px solid var(--line-strong)',
                            color: 'var(--text-main)',
                            padding: '4px 10px',
                            borderRadius: 'var(--r-control)',
                            fontSize: '0.75rem',
                            fontFamily: 'var(--font-mono)',
                            alignSelf: 'center',
                            cursor: 'copy',
                            transition: 'opacity var(--transition-fast), transform var(--transition-fast), background var(--transition-fast)',
                            boxShadow: 'var(--shadow-sm)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px',
                            opacity: isHoveredColorBlock || copiedHex ? 1 : 0,
                            pointerEvents: isHoveredColorBlock || copiedHex ? 'auto' : 'none',
                            transform: isHoveredColorBlock || copiedHex ? 'translateY(0)' : 'translateY(4px)'
                        }}
                        onClick={(e) => {
                            e.stopPropagation();
                            navigator.clipboard.writeText(singleColorValue || '#1E944A');
                            setCopiedHex(true);
                            setTimeout(() => setCopiedHex(false), 2000);
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.background = 'var(--bg-card)'}
                        onMouseLeave={(e) => e.currentTarget.style.background = 'var(--bg-rail)'}
                    >
                        {copiedHex ? <Check size={12} /> : <Copy size={12} />}
                        {copiedHex ? 'Copied!' : (singleColorValue || '#1E944A').toUpperCase()}
                    </div>
                </div>
            )}

            {colorModalOpen && isSingleColor && (
                <ColorBlockModal
                    color={singleColorValue || '#1E944A'}
                    originalColor={colorOriginal}
                    metadata={colorBlocks[0]?.metadata}
                    onChange={(newColor, newMeta) => {
                        const newBlocks = colorBlocks.map((b, i) =>
                            i === 0 ? { ...b, content: newColor, metadata: newMeta } : b
                        );
                        updateNodeData(id, { content: newBlocks });
                    }}
                    onClose={() => setColorModalOpen(false)}
                />
            )}

            {isLinkingMode && (
                <div
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        zIndex: 9999,
                        cursor: 'pointer',
                        backgroundColor: isHoveredLinking ? 'var(--secondary-dim)' : 'rgba(var(--secondary-rgb), 0.04)',
                        border: '2px solid transparent',
                        borderColor: isHoveredLinking ? 'var(--secondary)' : 'transparent',
                        transition: 'background-color var(--transition-fast), border-color var(--transition-fast)',
                        borderRadius: 'inherit',
                        boxSizing: 'border-box',
                    }}
                    onMouseEnter={() => setIsHoveredLinking(true)}
                    onMouseLeave={() => setIsHoveredLinking(false)}
                    onClick={(e) => {
                        console.log("[BlockNode Overlay Click] Clicked ID:", id);
                        e.stopPropagation();
                        e.preventDefault();
                        linkSelectedNodes(id, Array.from(useStore.getState().selectedCanvasNodeIds));
                        setIsLinkingMode(false);
                        clearCanvasSelection();
                    }}
                    onPointerDown={(e) => {
                        console.log("[BlockNode Overlay PointerDown] ID:", id);
                        e.stopPropagation();
                        e.preventDefault();
                    }}
                    onMouseDown={(e) => {
                        console.log("[BlockNode Overlay MouseDown] ID:", id);
                        e.stopPropagation();
                        e.preventDefault();
                    }}
                    onMouseUp={(e) => {
                        console.log("[BlockNode Overlay MouseUp] ID:", id);
                        e.stopPropagation();
                        e.preventDefault();
                    }}
                    onDoubleClick={(e) => {
                        console.log("[BlockNode Overlay DoubleClick] ID:", id);
                        e.stopPropagation();
                        e.preventDefault();
                    }}
                />
            )}

            {!isSingleFile && (
                <button
                    className={`${styles.convertBtn} nodrag`}
                    onClick={handleConvertToCard}
                    title="Convert to Card"
                    onMouseDown={(e) => e.stopPropagation()}
                >
                    <StickyNote size={16} />
                </button>
            )}

            {/* A file gets the card's own hover bar, in the card's own place:
                the same four peeks plus the open/close toggle. Learning where
                these live once should be enough. */}
            {isSingleFile && !isLinkingMode && (
                <div className={`${styles.fileMenu} nodrag`}>
                    <PeekMenu nodeId={id} buttonClassName={styles.fileMenuBtn} />
                    <div className={styles.fileMenuDivider} />
                    <button
                        className={styles.fileMenuBtn}
                        onClick={(e) => {
                            e.stopPropagation();
                            setFileView(isFileOpen ? 'file' : 'expandedfile');
                        }}
                        onMouseDown={(e) => e.stopPropagation()}
                        title={isFileOpen ? 'Close the file' : 'Open the file'}
                        type="button"
                    >
                        {isFileOpen ? <ChevronsDownUp size={16} /> : <Maximize2 size={16} />}
                    </button>
                </div>
            )}

            <div 
                className={styles.content}
                style={isSkeleton ? { 
                    opacity: 0.8, 
                    animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minHeight: '100%'
                } : undefined}
            >
                {isSkeleton ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent)', fontWeight: 'bold', fontSize: '14px' }}>
                        <Loader2 className="animate-spin" size={16} />
                        {Array.isArray(data.content) ? data.content[0]?.content : 'Generating...'}
                    </div>
                ) : isFileClosed ? (
                    <FileCard
                        name={singleBlock?.metadata?.name}
                        mime={singleBlock?.metadata?.type}
                        size={singleBlock?.metadata?.size}
                        poster={singleBlock?.metadata?.poster}
                        onOpen={() => setFileView('expandedfile')}
                        onRename={setFileName}
                    />
                ) : isFileOpen ? (
                    /* Standalone files follow the same live-canvas rule as
                       every other standalone block. */
                    <FileViewer
                        content={singleBlock?.content ?? ''}
                        name={singleBlock?.metadata?.name}
                        mime={singleBlock?.metadata?.type}
                        size={singleBlock?.metadata?.size}
                        poster={singleBlock?.metadata?.poster}
                        live
                        onClose={() => setFileView('file')}
                        onRename={setFileName}
                    />
                ) : (
                    <BlockEditor
                        initialContent={data.content}
                        readOnly={false}
                        minimal={true}
                        onUpdate={handleUpdate}
                        nodeId={id}
                        hideBlockHandles={!isInteractive}
                        disableMediaControls={true}
                        promoteBlockHandles={true}
                        globalStartIndex={globalListIndex}
                        useStoredListNumbers={isSingleNumbered}
                        singleBlockOnly={isStandardBlock && !isToggleRoot}
                    />
                )}
            </div>

            <Handle 
                type="target" 
                position={Position.Top} 
                isConnectableStart={false}
                style={{ top: '50%', left: '50%', width: '100%', height: '100%', border: 'none', background: 'transparent', transform: 'translate(-50%, -50%)', zIndex: -1 }} 
            />
            {!isConnecting && (
                <Handle 
                    type="source" 
                    position={Position.Right} 
                    className={styles.topRightHandle} 
                    isConnectableEnd={false}
                    id="out" 
                />
            )}

            {/* Resize Handle for Resizable, Column, or standard text blocks */}
            {(isResizable || isColumns || isStandardBlock || isSingleTable) && (
                <div
                    className={`${styles.resizeHandle} nodrag`}
                    onMouseDown={handleResizeStart}
                    onDoubleClick={(isStandardBlock || isSingleGallery) ? handleResizeReset : undefined}
                    title={(isStandardBlock || isSingleGallery) ? 'Drag to resize · double-click to fit content' : undefined}
                >
                    <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                            <linearGradient id="canvas-media-arc-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="var(--resize-handle-start)" />
                                <stop offset="100%" stopColor="var(--resize-handle-end)" />
                            </linearGradient>
                        </defs>
                        <path
                            d="M 8 32 A 24 24 0 0 1 32 8"
                            stroke="url(#canvas-media-arc-gradient)"
                            strokeWidth="6"
                            strokeLinecap="round"
                        />
                    </svg>
                </div>
            )}


        </div>
    );
}, samePropsIgnoringPosition);
