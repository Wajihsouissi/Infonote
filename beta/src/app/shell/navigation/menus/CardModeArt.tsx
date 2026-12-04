import styles from './CardModeArt.module.css';

/** A schematic of each card view, drawn from tokens so it follows the theme. */
export function CardModeArt({ mode }: { mode: string }) {
    if (mode === 'icon') return <span className={styles.iconCard}><span className={styles.glyph} /></span>;
    if (mode === 'folder') return <span className={styles.folder}><span className={styles.folderTab} /><span className={styles.folderBody} /></span>;
    if (mode === 'titleview') return <span className={styles.titleBar}><span className={styles.dot} /><span className={styles.line} /></span>;
    const lines = mode === 'expanded' ? 4 : 2;
    return (
        <span className={`${styles.card} ${mode === 'medium' ? styles.medium : ''}`}>
            <span className={styles.head}><span className={styles.dot} /><span className={styles.line} /></span>
            {Array.from({ length: lines }, (_, i) => <span key={i} className={styles.text} style={{ width: `${88 - i * 14}%` }} />)}
        </span>
    );
}
