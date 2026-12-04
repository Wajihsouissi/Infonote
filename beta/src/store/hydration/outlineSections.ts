import type { Block } from '../../features/editor/types';
import { HEADING_LEVEL } from './blockText';

export interface OutlineSection {
    heading: Block;
    blocks: Block[];
    level: number;
}

export interface OutlinePage {
    intro: Block[];
    sections: OutlineSection[];
}

/** Show one heading level per canvas. A generated section starts below its own
 * heading, so H1 → H2 → H3 instead of expanding every level at once. */
export function splitOutlinePage(blocks: Block[], parentLevel = 0): OutlinePage | null {
    const levels = blocks
        .map((block) => HEADING_LEVEL[block.type])
        .filter((level): level is number => Number.isInteger(level) && level > parentLevel);
    if (levels.length === 0) return null;

    const level = Math.min(...levels);
    const intro: Block[] = [];
    const sections: OutlineSection[] = [];
    let current: OutlineSection | null = null;
    for (const block of blocks) {
        if (HEADING_LEVEL[block.type] === level) {
            current = { heading: block, blocks: [block], level };
            sections.push(current);
        } else if (current) {
            current.blocks.push(block);
        } else {
            intro.push(block);
        }
    }
    // One heading with no lower level would add an empty extra drill step.
    if (parentLevel === 0 && sections.length === 1 && !sections[0].blocks.some((block) =>
        (HEADING_LEVEL[block.type] ?? 0) > level)) return null;
    return { intro, sections };
}
