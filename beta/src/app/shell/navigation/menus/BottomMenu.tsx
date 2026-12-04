import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import {
    Plus,
    LayoutGrid,
    Search,
    X,
    Sparkles,
} from '../../../../shared/icons';
import { useStore } from '../../../../store/useStore';
import { getNodeBlocks, type NoteData } from '../../../../types';
import styles from './BottomMenu.module.css';
import { MENU_ITEMS, type MenuItem } from '../../../../features/editor/ui/menus/block/menuConstants';
import { createMenuBlock, menuBlockNodeSize } from '../../../../features/editor/ui/menus/block/menuBlocks';
import { useViewportPlacement } from '../../../../features/canvas/hooks/viewport/useViewportPlacement';
import { SearchResults } from '../../../../features/search/ui/results/SearchResults';
import { MultiSelectionToolbar } from '../../toolbars/selection/MultiSelectionToolbar';
import { EdgeEditingToolbar } from '../../toolbars/edge/EdgeEditingToolbar';
import { DockPopover, type DockColumn, type DockEntry } from './DockPopover';
import { CardModeArt } from './CardModeArt';

type MenuId = 'blocks' | 'addNoteModes' | null;
type TabId = 'search' | 'new' | 'blocks' | 'ai';
type CardMode = NonNullable<NoteData['viewMode']>;

const CARD_MODES: { mode: CardMode; label: string; desc: string; hue?: string }[] = [
    { mode: 'expanded', label: 'Expanded', desc: 'Full card view' },
    { mode: 'medium', label: 'Medium', desc: 'Compact view', hue: 'teal' },
    { mode: 'icon', label: 'Icon', desc: 'Minimal icon', hue: 'violet' },
    { mode: 'folder', label: 'Folder', desc: 'Cover & icon in a folder', hue: 'amber' },
    { mode: 'titleview', label: 'Title Only', desc: 'Just the title', hue: 'indigo' },
];

/** The block menu's top row: the richest blocks get a visual tile. */
const FEATURED_BLOCKS: Record<string, { hue: string; badge?: string }> = {
    'Intelligent UI': { hue: 'violet', badge: 'AI' },
    'Generate with AI': { hue: 'indigo', badge: 'AI' },
    Media: { hue: 'teal' },
    Table: { hue: 'amber' },
};
const WRITING_BLOCKS = new Set(['Text', 'Heading 1', 'Heading 2', 'Heading 3', 'Bullet List', 'Numbered List', 'To-do List', 'Toggle List']);

const cardSize = (mode: CardMode) => (mode === 'icon' || mode === 'folder'
    ? { width: 120, height: 120 }
    : { width: 432, height: 432 });

/** Hover intent before a popover opens, and grace before a hover-opened one closes. */
const OPEN_INTENT_MS = 160;
const CLOSE_GRACE_MS = 220;

const isTypingTarget = (target: EventTarget | null) =>
    target instanceof HTMLElement && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);

/** Drag payload for a block tile, matching what the canvas drop handler reads. */
function startBlockDrag(e: React.DragEvent, item: MenuItem) {
    const block = createMenuBlock(item);
    e.dataTransfer.setData('application/reactflow-block-type', item.type);
    e.dataTransfer.setData('application/chnk-it-block-data', JSON.stringify({ block, sourceNodeId: null }));
    if (block.metadata) e.dataTransfer.setData('application/chnk-it-block-metadata', JSON.stringify(block.metadata));
    e.dataTransfer.effectAllowed = 'copy';
}

/* Selection is isolated from BottomMenu. The menu is a large command surface;
   subscribing it to selection made every click reconcile the whole rail before
   the browser could paint the selected card. */
function NodeSelectionToolbarLayer({ suspended }: { suspended: boolean }) {
    const hasSelection = useStore(s => s.selectedCanvasNodeIds.size > 0);
    const isActive = hasSelection && !suspended;
    return (
        <div
            className={`${styles.flyout} ${styles.selectionIsland} ${styles.contextualToolbar} ${isActive ? styles.contextualToolbarActive : ''}`}
            data-selection-toolbar="true"
            aria-hidden={!isActive}
        >
            <MultiSelectionToolbar isActive={isActive} />
        </div>
    );
}

/**
 * The command dock on the bottom edge of the canvas: a pill tab bar (search,
 * new card, blocks, AI). The lit tab widens into a coral pill with its label;
 * hovering New card or Blocks opens its popover. While an edge is selected or
 * search is open, the matching flyout takes the dock's place.
 */
export function BottomMenu() {
    const addNode = useStore(s => s.addNode);
    const updateNodeData = useStore(s => s.updateNodeData);
    const hasSelectedEdges = useStore(s => Boolean(s.selectedEdgeId) || s.selectedEdgeIds.size > 0);
    // A node side peek hides the menu outright; other panels take width from
    // `.canvasFrame`, and the menu, centred inside it, re-centres on its own.
    const hasNodeSidePeekOpen = useStore(s => Boolean(s.rightSidePanelId) || Boolean(s.leftSidePanelId));
    const { findSpot, reveal } = useViewportPlacement();

    const [isSearchMode, setIsSearchMode] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [activeMenu, setActiveMenu] = useState<MenuId>(null);
    // A clicked or keyboard-opened popover stays until dismissed; a
    // hover-opened one follows the pointer.
    const [pinned, setPinned] = useState(false);
    const [hoveredTab, setHoveredTab] = useState<TabId | null>(null);
    const openTimerRef = useRef<number | null>(null);
    const closeTimerRef = useRef<number | null>(null);
    const focusFirstRef = useRef(false);
    const menuRef = useRef<HTMLDivElement>(null);

    const clearTimers = () => {
        if (openTimerRef.current) window.clearTimeout(openTimerRef.current);
        if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
        openTimerRef.current = closeTimerRef.current = null;
    };
    useEffect(() => clearTimers, []);

    const closeSearch = useCallback(() => {
        setIsSearchMode(false);
        setSearchQuery('');
    }, []);

    // Only one surface is attached to the dock at a time.
    const openSearch = useCallback(() => {
        setActiveMenu(null);
        setIsSearchMode(true);
    }, []);

    // Canvas shortcuts intercept Escape before React's input handler sees it.
    // Capture the key while search is open so the flyout always dismisses.
    useEffect(() => {
        if (!isSearchMode) return;
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key !== 'Escape') return;
            e.preventDefault();
            e.stopPropagation();
            closeSearch();
        };
        window.addEventListener('keydown', handleEscape, true);
        return () => window.removeEventListener('keydown', handleEscape, true);
    }, [isSearchMode, closeSearch]);

    const openMenu = useCallback((menu: MenuId, pin: boolean) => {
        if (menu) setIsSearchMode(false);
        setActiveMenu(menu);
        setPinned(Boolean(menu) && pin);
    }, []);

    const closeMenu = useCallback(() => {
        setActiveMenu(null);
        setPinned(false);
    }, []);

    /* Hover: intent delay to open, grace delay to close, so moving from a tab
       up into its popover never drops it. Pinned popovers ignore the pointer. */
    const hoverTab = (tab: TabId) => {
        setHoveredTab(tab);
        clearTimers();
        const menu: MenuId = tab === 'blocks' ? 'blocks' : tab === 'new' ? 'addNoteModes' : null;
        if (pinned && activeMenu) return;
        openTimerRef.current = window.setTimeout(() => openMenu(menu, false), menu ? OPEN_INTENT_MS : CLOSE_GRACE_MS);
    };
    const enterDock = () => { if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current); };
    const leaveDock = () => {
        setHoveredTab(null);
        clearTimers();
        if (!pinned) closeTimerRef.current = window.setTimeout(closeMenu, CLOSE_GRACE_MS);
    };

    const addCard = useCallback((mode: CardMode) => {
        const size = cardSize(mode);
        const position = findSpot(size);
        addNode('note', position, { viewMode: mode }, size, useStore.getState().currentParentId || undefined);
        reveal(position, size);
    }, [addNode, findSpot, reveal]);

    const addBlock = useCallback((item: MenuItem) => {
        const block = createMenuBlock(item);

        // With a card open in the centre or full screen, the block joins that card.
        const { centerPanelId, fullscreenId, nodes, currentParentId } = useStore.getState();
        const openCardId = centerPanelId || fullscreenId;
        const openCard = openCardId ? nodes.find(n => n.id === openCardId) : undefined;
        if (openCard) {
            updateNodeData(openCard.id, { content: [...(getNodeBlocks(openCard.data) ?? []), block] });
            return;
        }

        const size = menuBlockNodeSize(item);
        const position = findSpot(size);
        addNode('block', position, { content: [block], isStandaloneBlock: true }, size, currentParentId || undefined);
        reveal(position, size);
    }, [addNode, findSpot, reveal, updateNodeData]);

    // Global shortcuts read the latest state through a ref, so the listener is
    // registered once instead of on every render.
    const toggleAIPanel = useStore(s => s.toggleAIPanel);
    const isAIPanelOpen = useStore(s => s.isAIPanelOpen);
    const latestRef = useRef({ isSearchMode, addCard, openSearch, closeSearch, toggleAIPanel, activeMenu });
    useEffect(() => {
        latestRef.current = { isSearchMode, addCard, openSearch, closeSearch, toggleAIPanel, activeMenu };
    });

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (isTypingTarget(e.target)) return;
            const mod = e.ctrlKey || e.metaKey;
            const latest = latestRef.current;
            if (e.key === 'b' && !mod && !e.altKey) {
                e.preventDefault();
                const opening = latest.activeMenu !== 'blocks';
                focusFirstRef.current = opening;
                openMenu(opening ? 'blocks' : null, true);
            } else if (e.key === 'f' && mod) {
                e.preventDefault();
                if (latest.isSearchMode) latest.closeSearch();
                else latest.openSearch();
            } else if (e.key === 'j' && mod) {
                e.preventDefault();
                latest.closeSearch();
                latest.toggleAIPanel();
            } else if (e.key === 'n' && mod) {
                e.preventDefault();
                latest.addCard('expanded');
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [openMenu]);

    // The empty canvas's call to action adds a card on this same path.
    useEffect(() => {
        const addFromEmptyState = () => latestRef.current.addCard('expanded');
        window.addEventListener('chnk-it:add-note', addFromEmptyState);
        return () => window.removeEventListener('chnk-it:add-note', addFromEmptyState);
    }, []);

    // A press outside the dock dismisses any open menu and search.
    useEffect(() => {
        if (!activeMenu && !isSearchMode) return;
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current?.contains(event.target as Node)) return;
            closeMenu();
            setIsSearchMode(false);
        };
        document.addEventListener('mousedown', handleClickOutside, true);
        return () => document.removeEventListener('mousedown', handleClickOutside, true);
    }, [activeMenu, isSearchMode, closeMenu]);

    // Keyboard inside an open popover: arrows walk the entries in reading
    // order, Escape closes; Enter/Space are the focused button's own click.
    useEffect(() => {
        if (!activeMenu) return;
        const items = () => Array.from(menuRef.current?.querySelectorAll<HTMLButtonElement>('[data-menu-item]') ?? []);
        if (focusFirstRef.current) {
            focusFirstRef.current = false;
            requestAnimationFrame(() => items()[0]?.focus());
        }
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') { e.preventDefault(); closeMenu(); return; }
            const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
            if (!step) return;
            const list = items();
            if (!list.length) return;
            e.preventDefault();
            const current = list.indexOf(document.activeElement as HTMLButtonElement);
            const next = current < 0 ? 0 : Math.max(0, Math.min(list.length - 1, current + step));
            list[next].focus();
            setPinned(true);
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [activeMenu, closeMenu]);

    const cardModeTiles = useMemo<DockEntry[]>(() => CARD_MODES.map(({ mode, label, desc, hue }) => ({
        key: mode, label, description: desc, icon: Plus, hue, art: <CardModeArt mode={mode} />,
        onSelect: () => addCard(mode),
    })), [addCard]);

    const blockMenu = useMemo(() => {
        const entry = (item: MenuItem): DockEntry => ({
            key: item.label,
            label: item.label,
            description: item.description,
            icon: item.icon,
            badge: FEATURED_BLOCKS[item.label]?.badge,
            hue: FEATURED_BLOCKS[item.label]?.hue,
            onSelect: () => addBlock(item),
            onDragStart: (e: React.DragEvent) => startBlockDrag(e, item),
        });
        const tiles = MENU_ITEMS.filter(item => FEATURED_BLOCKS[item.label]).map(entry);
        const rest = MENU_ITEMS.filter(item => !FEATURED_BLOCKS[item.label]);
        const columns: DockColumn[] = [
            { title: 'Writing', entries: rest.filter(item => WRITING_BLOCKS.has(item.label)).map(entry) },
            { title: 'Layout & media', entries: rest.filter(item => !WRITING_BLOCKS.has(item.label)).map(entry) },
        ];
        return { tiles, columns };
    }, [addBlock]);

    if (hasNodeSidePeekOpen) return null;

    // Search and edge editing occupy the same bottom lane as the command dock.
    const flyout = isSearchMode ? 'search' : hasSelectedEdges ? 'edge' : null;
    // The lit tab: whatever the pointer is on, else the open popover's tab,
    // else the primary action.
    const litTab: TabId = hoveredTab
        ?? (activeMenu === 'blocks' ? 'blocks' : activeMenu === 'addNoteModes' ? 'new' : 'new');

    // Pure data; clicks go through clickTab so render never touches refs.
    const tabs: { id: TabId; label: string; icon: React.ElementType; aria: string; tooltip: string; menu?: MenuId; active?: boolean }[] = [
        { id: 'search', label: 'Search', icon: Search, aria: 'Search notes', tooltip: 'Ctrl+F' },
        { id: 'new', label: 'New card', icon: Plus, aria: 'Add new note card', tooltip: 'Ctrl+N', menu: 'addNoteModes' },
        { id: 'blocks', label: 'Blocks', icon: LayoutGrid, aria: 'Browse blocks', tooltip: 'B', menu: 'blocks' },
        { id: 'ai', label: 'Ask AI', icon: Sparkles, aria: isAIPanelOpen ? 'Close AI assistant' : 'Open AI assistant', tooltip: 'Ctrl+J', active: isAIPanelOpen },
    ];
    function clickTab(id: TabId) {
        clearTimers();
        if (id === 'search') openSearch();
        else if (id === 'new') { closeMenu(); addCard('expanded'); }
        else if (id === 'blocks') openMenu(activeMenu === 'blocks' && pinned ? null : 'blocks', true);
        else toggleAIPanel();
    }

    return (
        // data-app-menu marks the dock as chrome, not canvas: side panels' click-away
        // handlers skip it, so pressing a rail button never closes a panel under it.
        <div
            className={`${styles.railLayer} ${styles.dockBottom}`}
            data-app-menu
            ref={menuRef}
            onPointerEnter={enterDock}
            onPointerLeave={leaveDock}
        >
            {flyout !== 'edge' && (
                <div className={styles.railRow}>
                    <nav className={styles.track} aria-label="Canvas commands">
                        {tabs.map(tab => (
                            <button
                                key={tab.id}
                                type="button"
                                className={`${styles.tab} ${litTab === tab.id ? styles.tabLit : ''} ${tab.active ? styles.tabActive : ''}`}
                                aria-label={tab.aria}
                                aria-pressed={tab.id === 'ai' ? isAIPanelOpen : undefined}
                                aria-haspopup={tab.menu ? 'true' : undefined}
                                aria-expanded={tab.menu ? activeMenu === tab.menu : undefined}
                                aria-controls={tab.menu ? 'canvas-command-menu' : undefined}
                                data-tooltip={tab.tooltip}
                                data-tooltip-position="top"
                                onPointerEnter={() => hoverTab(tab.id)}
                                onFocus={() => setHoveredTab(tab.id)}
                                onBlur={() => setHoveredTab(null)}
                                onKeyDown={(e) => {
                                    // ArrowUp opens a tab's popover from the keyboard.
                                    if (e.key === 'ArrowUp' && tab.menu) {
                                        e.preventDefault();
                                        focusFirstRef.current = true;
                                        openMenu(tab.menu, true);
                                    }
                                }}
                                onClick={() => clickTab(tab.id)}
                            >
                                <tab.icon size={20} aria-hidden="true" className={styles.tabIcon} />
                                <span className={styles.tabLabel} aria-hidden="true"><span>{tab.label}</span></span>
                            </button>
                        ))}
                    </nav>
                </div>
            )}

            {activeMenu && flyout !== 'edge' && (
                activeMenu === 'blocks' ? (
                    <DockPopover
                        label="Add a block"
                        tiles={blockMenu.tiles}
                        columns={blockMenu.columns}
                        footer={{ icon: Plus, title: 'New card', hint: 'Ctrl+N — tip: drag any block above onto the canvas', action: 'Create', onClick: () => { closeMenu(); addCard('expanded'); } }}
                        onClose={closeMenu}
                    />
                ) : (
                    <DockPopover
                        label="Choose a card view"
                        tiles={cardModeTiles}
                        footer={{ icon: LayoutGrid, title: 'Blocks', hint: 'Headings, to-dos, tables, media and AI blocks', action: 'Browse', onClick: () => openMenu('blocks', true) }}
                        onClose={closeMenu}
                    />
                )
            )}

            {flyout === 'search' ? (
                <div className={`${styles.flyout} ${styles.searchContainer}`}>
                    <SearchResults query={searchQuery} onClose={closeSearch} />
                    <Search size={20} className={styles.searchGlyph} aria-hidden="true" />
                    <input
                        type="text"
                        className={styles.searchInput}
                        placeholder="Search your notes"
                        aria-label="Search your notes"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Escape') {
                                e.preventDefault();
                                e.stopPropagation();
                                closeSearch();
                            }
                        }}
                        autoFocus
                    />
                    <button className={styles.closeSearchBtn} onClick={closeSearch} title="Close Search" aria-label="Close search">
                        <X size={16} aria-hidden="true" />
                    </button>
                </div>
            ) : flyout === 'edge' ? (
                <div className={`${styles.flyout} ${styles.selectionIsland}`}>
                    <EdgeEditingToolbar />
                </div>
            ) : null}

            {/* Keep contextual actions warm while a tiny child owns the selection
                subscription. Search and edge editing use the same lane, so they
                suspend it. */}
            <NodeSelectionToolbarLayer suspended={isSearchMode || hasSelectedEdges} />
        </div>
    );
}
