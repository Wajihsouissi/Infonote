import { memo, useLayoutEffect, useRef, useState, type FocusEvent, type ReactNode } from 'react';
import type { Block } from '../../../editor/types';
import { NoteBodyPreview } from './NoteBodyPreview';
import styles from './NoteBody.module.css';
import { ReadingLayoutBoundary } from './ReadingLayoutBoundary';
import { useCanvasOverview } from '../../../canvas/hooks/navigation/useCanvasOverview';
import { useReadingAdmission } from '../../reading/useReadingAdmission';

const CHIP = '[data-cite-node], [data-page-id]';

interface NoteBodyProps {
    blocks: Block[];
    showLiveEditor: boolean;
    renderEditor: () => ReactNode;
    onBlockChange?: (id: string, patch: Partial<Block>) => void;
    reserveHandles?: boolean;
    canvas?: boolean;
}

/** One layout owner: reading and editing never overlap or dissolve. */
export const NoteBody = memo(function NoteBody({ blocks, showLiveEditor, renderEditor, onBlockChange, reserveHandles, canvas = false }: NoteBodyProps) {
    const overview = useCanvasOverview(canvas);
    const { host, admitted } = useReadingAdmission(overview, canvas);
    const [hasEdited, setHasEdited] = useState(showLiveEditor);
    if (showLiveEditor && !hasEdited) setHasEdited(true);
    // Swapping the reader for the live editor replaces the DOM a keyboard user
    // may be focused in. Focus fell to <body>, where the next Enter ran the
    // canvas "new block" shortcut (SCRUM-28). Carry focus to the same chip.
    const focusedChip = useRef<{ root: HTMLElement; selector: string; index: number } | null>(null);
    const rememberFocus = (event: FocusEvent<HTMLDivElement>) => {
        const chip = (event.target as Element).closest?.(CHIP);
        if (!chip) { focusedChip.current = null; return; }
        const attr = chip.hasAttribute('data-cite-node') ? 'data-cite-node' : 'data-page-id';
        const selector = `[${attr}="${CSS.escape(chip.getAttribute(attr) ?? '')}"]`;
        const index = [...event.currentTarget.querySelectorAll(selector)].indexOf(chip);
        focusedChip.current = { root: event.currentTarget, selector, index };
    };
    useLayoutEffect(() => {
        const saved = focusedChip.current;
        if (!showLiveEditor || !saved) return;
        let tries = 0, frame = 0;
        const restore = () => {
            const active = document.activeElement;
            if (active && active !== document.body) return; // focus survived or moved on
            const next = saved.root.querySelectorAll<HTMLElement>(saved.selector)[saved.index];
            if (next) next.focus({ preventScroll: true });
            else if (++tries < 10) frame = requestAnimationFrame(restore);
        };
        restore(); // synchronously first: no key may land on <body> in between
        return () => cancelAnimationFrame(frame);
    }, [showLiveEditor]);
    return <ReadingLayoutBoundary editing={showLiveEditor}><div ref={host} className={styles.body} onFocus={rememberFocus}>
        {showLiveEditor ? renderEditor() : <NoteBodyPreview content={blocks} complete deferReading={!admitted && !hasEdited} progressive={!hasEdited}
            onBlockChange={onBlockChange} reserveHandles={reserveHandles} />}
    </div></ReadingLayoutBoundary>;
});
