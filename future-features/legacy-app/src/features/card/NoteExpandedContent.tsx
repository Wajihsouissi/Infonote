import { useCallback, useMemo } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Eye, X, ExternalLink } from '../../components/icons';
import styles from './NoteCard.module.css';
import { BlockEditor } from '../editor/BlockEditor';
import { IconPicker } from './IconPicker';
import { defaultIconName, CardIcon } from './iconMap';
import { AIProvenanceMark } from '../ai/AIProvenanceMark';
import type { NoteNode } from '../../types';
import type { Block } from '../editor/types';
import { endBlockDrag } from '../editor/drag/blockDragLock';
import { useStore } from '../../store/useStore';
import { CoverPicker } from './CoverPicker';

// Extracted components and hooks
import { useNoteMetadata } from './hooks';
import { NoteCoverSection } from './NoteCoverSection';
import { NoteMetadataSection } from './NoteMetadataSection';
import { NoteFooterStats } from './NoteFooterStats';
import { NotePropertiesPanel } from './properties/NotePropertiesPanel';
import { CardMetaBar } from './meta/CardMetaBar';
import { FEATURES } from '../../config/featureFlags';
import { NoteBody } from './NoteBody';
import { useScheduledMount } from './hooks';

interface NoteExpandedContentProps {
    id: string;
    data: NoteNode['data'];
    onUpdate: (id: string, data: Partial<NoteNode['data']>) => void;
    contentRef?: React.RefObject<HTMLDivElement | null>;
    nodeId?: string;
    onClose?: () => void;
    onNavigate?: () => void; // Navigate to nested canvas
    selectionIslandPortalId?: string; // Portal target for selection island
    flatCorners?: boolean; // Remove border radius
    readOnly?: boolean;
    hideBlockHandles?: boolean;
    /** Canvas cards promote their editor only when the user selects them.
     * Omit this outside the canvas (peek/fullscreen) to keep those views live. */
    showLiveEditor?: boolean;
    /** Off when a NoteCard already paints the ambient around this content. On
     *  the canvas the card is the outer frame and owns it; standalone in a
     *  panel there is no card, so this renders its own. Two layers stack, and
     *  the doubled field was visibly twice as strong. */
    renderAmbient?: boolean;
}

export function NoteExpandedContent({
    id,
    data,
    onUpdate,
    contentRef,
    nodeId,
    onClose,
    onNavigate,
    selectionIslandPortalId,
    flatCorners,
    readOnly,
    hideBlockHandles,
    showLiveEditor = true,
    renderAmbient = true,
}: NoteExpandedContentProps) {
    // Use data state (persistent) or fallback to false
    const showMetadata = data?.showMetadata ?? false;

    const setShowMetadata = useCallback((show: boolean) => {
        onUpdate(id, { showMetadata: show });
    }, [id, onUpdate]);


    const blocks = useMemo(() => (Array.isArray(data.content) ? data.content : []), [data.content]);
    // A promotion becomes a single, paced mount instead of competing with every
    // other card's editor during a local workspace reload.
    const liveEditorMounted = useScheduledMount(showLiveEditor);

    // Metadata editing hook
    const {
        editedData,
        setEditedData,
        isEditingMetadata,
        setIsEditingMetadata,
        showCoverPicker,
        setShowCoverPicker,
        showIconPicker,
        handleSaveMetadata,
        handleIconSelect,
        handleIconClick,
        handleCoverSelect,
        setActiveIconMenuId,
    } = useNoteMetadata({ id, data, onUpdate });

    // Area drop handler
    const handleAreaDrop = useCallback((e: React.DragEvent) => {
        if (!data) return;
        console.log("[NoteExpandedContent.handleAreaDrop] START - nodeId:", id);
        e.preventDefault();
        e.stopPropagation();

        let blocksToAdd: Block[] = [];
        let sourceNodeId: string | null = null;

        try {
            const rawData = e.dataTransfer.getData('application/chnk-it-block-data');
            if (rawData) {
                const parsed = JSON.parse(rawData);
                sourceNodeId = parsed.sourceNodeId || null;

                if (sourceNodeId === null || sourceNodeId !== id) {
                    if (parsed.blocks) blocksToAdd = parsed.blocks;
                    else if (parsed.block) blocksToAdd = [parsed.block];
                }
            } else {
                const type = e.dataTransfer.getData('application/reactflow-block-type');
                if (type) {
                    let metadata = undefined;
                    try {
                        const metaJson = e.dataTransfer.getData('application/chnk-it-block-metadata');
                        if (metaJson) metadata = JSON.parse(metaJson);
                    } catch { /* malformed drag metadata — proceed without it */ }

                    blocksToAdd = [{
                        id: uuidv4(),
                        type: type as Block['type'],
                        content: '',
                        metadata
                    }];
                }
            }
        } catch (err) { console.error("Drop failed", err); }

        if (blocksToAdd.length > 0) {
            const current = Array.isArray(data.content) ? data.content : [];
            onUpdate(id, {
                content: [...current, ...blocksToAdd],
                lastFusedAt: Date.now()
            });

            if (sourceNodeId && sourceNodeId !== id) {
                const { nodes, updateNodeData, setNodes } = useStore.getState();
                const sourceNode = nodes.find(n => n.id === sourceNodeId);

                const sourceContent = sourceNode && 'content' in sourceNode.data && Array.isArray(sourceNode.data.content)
                    ? sourceNode.data.content : undefined;
                if (sourceContent) {
                    const blockIds = blocksToAdd.map((b) => b.id);
                    const newContent = sourceContent.filter((b) => !blockIds.includes(b.id));

                    updateNodeData(sourceNodeId, { content: newContent });

                    if (newContent.length === 0 && sourceNode?.type === 'fused-note') {
                        setTimeout(() => {
                            setNodes(nds => nds.filter(n => n.id !== sourceNodeId));
                        }, 0);
                    }
                }

                if (window.chnkItMultiDragCleanup) {
                    window.chnkItMultiDragCleanup();
                    delete window.chnkItMultiDragCleanup;
                }
                // Source blocks are gone, so the drag source unmounts before `dragend`
                // fires and the drag lock would never be released. Drop it here.
                window.chnkItCrossEditorDropHandled = true;
                endBlockDrag();
                window.dispatchEvent(new CustomEvent('chnk-it-clear-selection'));
            }
        }
    }, [data, id, onUpdate]);

    const handleContentUpdate = useCallback((blocks: Block[]) => {
        onUpdate(id, { content: blocks });
    }, [id, onUpdate]);

    // Early return AFTER all hooks — a conditional return above any hook
    // makes React throw "Rendered more hooks than during the previous render".
    if (!data) {
        return <div>Error: Missing data</div>;
    }

    return (
        <div
            className={styles.expandedView}
            data-accented={data.color ? '' : undefined}
            style={{
                ...(flatCorners ? { borderRadius: 0 } : {}),
                ...(data.color ? { '--node-accent': data.color } as React.CSSProperties : {})
            }}
        >
            {/* Same ambient field as the collapsed card — see .coverAmbient. */}
            {renderAmbient && (data.ambientImage || data.color) && (
                <div className={styles.coverAmbientClip} aria-hidden="true">
                    {data.ambientImage
                        ? <img className={styles.coverAmbient} src={data.ambientImage} alt="" draggable={false} />
                        : <span className={styles.coverAmbientHue} />}
                </div>
            )}

            {showMetadata ? (
                <div style={{ borderTopLeftRadius: flatCorners ? 0 : '12px', borderTopRightRadius: flatCorners ? 0 : '12px', flexShrink: 0 }}>

                    {/* Cover Section */}
                    <NoteCoverSection
                        coverImage={data.coverImage}
                        showMetadata={showMetadata}
                        setShowMetadata={setShowMetadata}
                        onCoverClick={() => setShowCoverPicker(true)}
                        onClose={onClose}
                        flatCorners={flatCorners}
                    />

                    {/* Metadata Section (Icon + Title + Desc) */}
                    <NoteMetadataSection
                        icon={data.icon || defaultIconName}
                        label={data.label}
                        description={data.description || ''}
                        editedLabel={editedData.label}
                        editedDescription={editedData.description}
                        isEditing={isEditingMetadata}
                        onIconClick={handleIconClick}
                        onLabelChange={(value) => setEditedData(prev => ({ ...prev, label: value }))}
                        onDescriptionChange={(value, element) => {
                            setEditedData(prev => ({ ...prev, description: value }));
                            element.style.height = 'auto';
                            element.style.height = element.scrollHeight + 'px';
                        }}
                        onFocus={() => setIsEditingMetadata(true)}
                        onBlur={() => {
                            if (isEditingMetadata) {
                                handleSaveMetadata();
                            }
                        }}
                        showIcon={data.showIcon}
                        onToggleShowIcon={() => onUpdate(id, { showIcon: !data.showIcon })}
                        compact={FEATURES.compactCardMeta}
                    />

                    {/* Metadata: one wrapping chip bar, or the original stacked
                        property rows. Both are wired; FEATURES.compactCardMeta
                        picks, so reverting is a flag rather than a revert. */}
                    {FEATURES.compactCardMeta ? (
                        <CardMetaBar
                            nodeId={id}
                            data={data}
                            onUpdate={(updates) => onUpdate(id, updates)}
                        />
                    ) : (
                        <NotePropertiesPanel
                            data={data}
                            onUpdate={(updates) => onUpdate(id, updates)}
                        />
                    )}
                </div>
            ) : (
                /* Minimal Header (When Hidden) */
                <div className={`${styles.minimalHeader} custom-drag-handle`} style={
                    flatCorners ? { borderRadius: 0 } : undefined
                }>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '2px', flex: 1, minWidth: 0 }}>
                        {data.showIcon && (
                            <div
                                className={`${styles.minimalIconButton} icon-hover nodrag`}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    handleIconClick(e);
                                }}
                                title="Change icon"
                            >
                                <CardIcon icon={data.icon || defaultIconName} size={22} />
                            </div>
                        )}
                        <input
                            type="text"
                            value={editedData.label}
                            onChange={(e) => setEditedData(prev => ({ ...prev, label: e.target.value }))}
                            onFocus={() => setIsEditingMetadata(true)}
                            onBlur={handleSaveMetadata}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    e.currentTarget.blur();
                                }
                            }}
                            onPointerDown={(e) => e.stopPropagation()}
                            onMouseDown={(e) => e.stopPropagation()}
                            onClick={(e) => e.stopPropagation()}
                            onDoubleClick={(e) => {
                                e.stopPropagation();
                                e.currentTarget.select();
                            }}
                            className={`${styles.minimalTitleInput} nodrag`}
                            placeholder="Untitled"
                        />
                        {/* Sits beside the title rather than in the window
                            controls: it describes the CARD, not the frame
                            around it (ai-Plan.md §5.4). */}
                        {data.aiProvenance && (
                            <span className="nodrag" onMouseDown={(e) => e.stopPropagation()}>
                                <AIProvenanceMark provenance={data.aiProvenance} />
                            </span>
                        )}
                    </div>

                    {/* Normal icon window controls */}
                    <div className={styles.controlsGroup} onMouseDown={(e) => e.stopPropagation()} onClick={(e) => e.stopPropagation()}>
                        {onClose && (
                            <button
                                className={styles.controlBtn}
                                onClick={onClose}
                                title="Close"
                                aria-label="Close"
                            >
                                <X size={16} strokeWidth={2.6} />
                            </button>
                        )}
                        <button
                            className={`${styles.controlBtn} ${showMetadata ? styles.active : ''}`}
                            onClick={(e) => {
                                e.stopPropagation();
                                setShowMetadata(!showMetadata);
                            }}
                            title="Show Metadata"
                            aria-label="Show Metadata"
                        >
                            <Eye size={16} strokeWidth={2.6} />
                        </button>
                        {onNavigate && (
                            <button
                                className={styles.controlBtn}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onNavigate();
                                }}
                                title="Open Canvas"
                                aria-label="Open Canvas"
                            >
                                <ExternalLink size={16} strokeWidth={2.6} />
                            </button>
                        )}
                    </div>
                </div>
            )}

            {/* Note Area */}
            <div
                className={`${styles.noteArea} nodrag infonote-scrollable`}
                // Keep the wheel for the note only when it has something to
                // scroll; otherwise (and for pinches) let the canvas zoom.
                onWheelCapture={(e) => {
                    const el = e.currentTarget;
                    if (!e.ctrlKey && el.scrollHeight > el.clientHeight + 1) e.stopPropagation();
                }}
                onPointerDown={(e) => {
                    e.stopPropagation();
                }}
                onMouseDown={(e) => {
                    e.stopPropagation();
                }}
                onClick={(e) => {
                    if (e.target === e.currentTarget && nodeId) {
                        window.dispatchEvent(new CustomEvent('chnk-it-editor-bg-click', { detail: { nodeId } }));
                    }
                }}
                ref={contentRef}
                onDrop={handleAreaDrop}
                onDragOver={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    e.dataTransfer.dropEffect = 'copy';
                }}
            >
                <NoteBody
                    blocks={blocks}
                    showLiveEditor={liveEditorMounted}
                    isEditorPending={showLiveEditor && !liveEditorMounted}
                    renderEditor={() => (
                        <BlockEditor
                            initialContent={blocks}
                            readOnly={readOnly || false}
                            minimal={false}
                            onUpdate={handleContentUpdate}
                            nodeId={nodeId}
                            selectionIslandPortalId={selectionIslandPortalId}
                            hideBlockHandles={hideBlockHandles}
                        />
                    )}
                />
            </div>

            {/* Footer (only when metadata visible) */}
            {showMetadata && (
                <NoteFooterStats content={data.content} date={data.date} />
            )}

            {/* Icon Picker Modal */}
            {showIconPicker && (
                <IconPicker
                    currentIcon={editedData.icon}
                    onSelect={handleIconSelect}
                    onClose={() => setActiveIconMenuId(null)}
                />
            )}

            {/* Cover Picker Modal */}
            {showCoverPicker && (
                <CoverPicker
                    currentCover={data.coverImage || ''}
                    onSelect={handleCoverSelect}
                    onClose={() => setShowCoverPicker(false)}
                />
            )}
        </div>
    );
}
