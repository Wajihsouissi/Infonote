import { ChevronRight } from '../../../../shared/icons';
import styles from './DockPopover.module.css';

/** One choosable entry: a visual tile in the top row or a row in a column. */
export interface DockEntry {
    key: string;
    label: string;
    description?: string;
    icon: React.ElementType;
    onSelect: () => void;
    /** Makes the entry draggable onto the canvas. */
    onDragStart?: (e: React.DragEvent) => void;
    /** Small pill after the label, e.g. "AI". */
    badge?: string;
    /** Tile tint: one of the ten accent hues (`--a-<hue>`). */
    hue?: string;
    /** Custom tile artwork; falls back to the icon on a tinted panel. */
    art?: React.ReactNode;
}

export interface DockColumn {
    title: string;
    entries: DockEntry[];
}

interface DockPopoverProps {
    /** Accessible name of the popover region. */
    label: string;
    tiles: DockEntry[];
    columns?: DockColumn[];
    footer?: { icon: React.ElementType; title: string; hint: string; action: string; onClick: () => void };
    onClose: () => void;
    onPointerEnter?: () => void;
    onPointerLeave?: () => void;
}

/**
 * The dock's hover popover: a frosted rim around a solid panel (design-system
 * §8 glass frame), large visual tiles on top, labelled columns below, and a
 * footer strip with one next step.
 */
export function DockPopover({ label, tiles, columns = [], footer, onClose, onPointerEnter, onPointerLeave }: DockPopoverProps) {
    const choose = (entry: DockEntry) => { entry.onSelect(); onClose(); };

    return (
        <div
            id="canvas-command-menu"
            className={styles.popover}
            role="region"
            aria-label={label}
            data-rail-menu
            onPointerEnter={onPointerEnter}
            onPointerLeave={onPointerLeave}
            onKeyDown={(e) => {
                // Focused entries keep their native Enter/Space click; canvas
                // shortcuts must not consume the key first.
                if ((e.key === 'Enter' || e.key === ' ') && e.target instanceof HTMLButtonElement) e.stopPropagation();
            }}
        >
            <div className={styles.panel}>
                <div className={styles.tiles} style={{ gridTemplateColumns: `repeat(${tiles.length}, minmax(0, 1fr))` }}>
                    {tiles.map(tile => (
                        <button
                            type="button"
                            key={tile.key}
                            data-menu-item
                            className={styles.tile}
                            title={tile.description}
                            draggable={Boolean(tile.onDragStart)}
                            onDragStart={tile.onDragStart}
                            onClick={() => choose(tile)}
                            style={tile.hue ? { '--tile-hue': `var(--a-${tile.hue})` } as React.CSSProperties : undefined}
                        >
                            <span className={styles.tileArt} aria-hidden="true">
                                {tile.art ?? <tile.icon size={30} />}
                            </span>
                            <span className={styles.tileLabel}>
                                {tile.label}
                                {tile.badge && <span className={styles.badge}>{tile.badge}</span>}
                            </span>
                        </button>
                    ))}
                </div>

                {columns.length > 0 && (
                    <div className={styles.columns} style={{ gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))` }}>
                        {columns.map(column => (
                                <div key={column.title} className={styles.column}>
                                    <h3 className={styles.columnTitle}>{column.title}</h3>
                                    <div className={styles.columnGrid}>
                                    {column.entries.map(entry => (
                                        <button
                                            type="button"
                                            key={entry.key}
                                            data-menu-item
                                            className={styles.row}
                                            title={entry.description}
                                            draggable={Boolean(entry.onDragStart)}
                                            onDragStart={entry.onDragStart}
                                            onClick={() => choose(entry)}
                                        >
                                            <entry.icon size={18} className={styles.rowIcon} aria-hidden="true" />
                                            <span className={styles.rowLabel}>{entry.label}</span>
                                            {entry.badge && <span className={styles.badge}>{entry.badge}</span>}
                                        </button>
                                    ))}
                                    </div>
                                </div>
                        ))}
                    </div>
                )}
            </div>

            {footer && (
                <button type="button" data-menu-item className={styles.footer} onClick={footer.onClick}>
                    <footer.icon size={18} className={styles.footerIcon} aria-hidden="true" />
                    <span className={styles.footerTitle}>{footer.title}</span>
                    <span className={styles.footerHint}>{footer.hint}</span>
                    <span className={styles.footerAction}>
                        {footer.action}
                        <ChevronRight size={14} aria-hidden="true" />
                    </span>
                </button>
            )}
        </div>
    );
}
