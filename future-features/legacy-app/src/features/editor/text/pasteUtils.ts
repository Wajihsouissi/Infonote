import { v4 as uuidv4 } from 'uuid';
import type { Block } from '../types';
import { resolveMediaTypeFromUrl } from '../blocks/mediaTypes';
import { ingestFiles } from '../../../services/assets';
import { matchMarkerShortcut } from './markdownShortcuts';
import { HIGHLIGHT_PATTERN, DEFAULT_HIGHLIGHT_HUE } from './inlineFormat';

/**
 * 1. Handle pasted files — any kind, resolved from MIME/extension.
 *
 * Goes through the asset store like every other upload route. It used to
 * `readAsDataURL` straight into the block, which is how a pasted 200 MB video
 * could land in the document without ever meeting the size limit.
 */
export const parseFiles = async (files: FileList): Promise<Block[]> => {
    if (!files?.length) return [];
    const { files: stored } = await ingestFiles(files);
    return stored.map((f) => ({
        id: uuidv4(),
        type: f.type,
        content: f.ref,
        metadata: f.metadata,
    }));
};

/**
 * LaTeX command → Unicode mapping for ChatGPT math content.
 */
const LATEX_MAP: Record<string, string> = {
    '\\rightarrow': '→', '\\Rightarrow': '⇒', '\\longrightarrow': '→',
    '\\leftarrow': '←', '\\Leftarrow': '⇐', '\\longleftarrow': '←',
    '\\leftrightarrow': '↔', '\\Leftrightarrow': '⇔',
    '\\uparrow': '↑', '\\downarrow': '↓',
    '\\mapsto': '↦', '\\hookrightarrow': '↪',
    '\\times': '×', '\\div': '÷', '\\cdot': '·', '\\bullet': '•',
    '\\neq': '≠', '\\leq': '≤', '\\geq': '≥', '\\approx': '≈',
    '\\equiv': '≡', '\\sim': '∼', '\\pm': '±', '\\mp': '∓',
    '\\infty': '∞', '\\sum': '∑', '\\prod': '∏', '\\int': '∫',
    '\\partial': '∂', '\\nabla': '∇', '\\forall': '∀', '\\exists': '∃',
    '\\in': '∈', '\\notin': '∉', '\\subset': '⊂', '\\supset': '⊃',
    '\\subseteq': '⊆', '\\supseteq': '⊇', '\\cup': '∪', '\\cap': '∩',
    '\\emptyset': '∅', '\\neg': '¬', '\\land': '∧', '\\lor': '∨',
    '\\oplus': '⊕', '\\otimes': '⊗',
    '\\alpha': 'α', '\\beta': 'β', '\\gamma': 'γ', '\\delta': 'δ',
    '\\epsilon': 'ε', '\\zeta': 'ζ', '\\eta': 'η', '\\theta': 'θ',
    '\\iota': 'ι', '\\kappa': 'κ', '\\lambda': 'λ', '\\mu': 'μ',
    '\\nu': 'ν', '\\xi': 'ξ', '\\pi': 'π', '\\rho': 'ρ',
    '\\sigma': 'σ', '\\tau': 'τ', '\\upsilon': 'υ', '\\phi': 'φ',
    '\\chi': 'χ', '\\psi': 'ψ', '\\omega': 'ω',
    '\\Delta': 'Δ', '\\Gamma': 'Γ', '\\Lambda': 'Λ', '\\Sigma': 'Σ',
    '\\Omega': 'Ω', '\\Pi': 'Π', '\\Phi': 'Φ', '\\Psi': 'Ψ',
    '\\ldots': '…', '\\cdots': '⋯', '\\vdots': '⋮', '\\ddots': '⋱',
    '\\quad': '  ', '\\qquad': '    ', '\\;': ' ', '\\,': ' ',
    '\\star': '⋆', '\\circ': '∘', '\\degree': '°',
    '\\checkmark': '✓', '\\sqrt': '√',
};

/**
 * Convert LaTeX commands to Unicode and clean up LaTeX environment syntax.
 * Handles ChatGPT math content like \rightarrow, \begin{aligned}, etc.
 */
function cleanLatex(text: string): string {
    let result = text;

    // Remove LaTeX environment wrappers
    result = result.replace(/\\begin\{[^}]+\}/g, '');
    result = result.replace(/\\end\{[^}]+\}/g, '');

    // Replace \text{...} with just the content
    result = result.replace(/\\text\{([^}]*)\}/g, '$1');
    result = result.replace(/\\textbf\{([^}]*)\}/g, '$1');
    result = result.replace(/\\textit\{([^}]*)\}/g, '$1');
    result = result.replace(/\\mathrm\{([^}]*)\}/g, '$1');
    result = result.replace(/\\mathbf\{([^}]*)\}/g, '$1');

    // Simple \frac{a}{b} → a/b
    result = result.replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, '$1/$2');

    // Replace all known LaTeX commands (sort by length desc to match longer ones first)
    const sortedKeys = Object.keys(LATEX_MAP).sort((a, b) => b.length - a.length);
    for (const cmd of sortedKeys) {
        // Use word boundary after command to avoid partial matches
        const escaped = cmd.replace(/\\/g, '\\\\');
        const regex = new RegExp(escaped + '(?![a-zA-Z])', 'g');
        result = result.replace(regex, LATEX_MAP[cmd]);
    }

    // Clean up LaTeX alignment characters
    result = result.replace(/&/g, ' ');  // alignment markers
    result = result.replace(/\\\\/g, '\n'); // \\ line breaks → newlines

    // Clean up remaining curly braces from LaTeX (e.g. ^{2} → 2)
    result = result.replace(/\^\{([^}]*)\}/g, '$1');
    result = result.replace(/_\{([^}]*)\}/g, '$1');
    result = result.replace(/[{}]/g, '');

    // Clean up excess whitespace
    result = result.replace(/[ \t]+/g, ' ');
    result = result.split('\n').map(l => l.trim()).filter((l, i, arr) => {
        // Remove consecutive empty lines
        if (l === '' && i > 0 && arr[i - 1] === '') return false;
        return true;
    }).join('\n');

    return result.trim();
}

/**
 * Detect if text contains LaTeX commands.
 */
function hasLatex(text: string): boolean {
    return /\\(rightarrow|leftarrow|begin|end|frac|text|alpha|beta|gamma|times|div|neq|leq|geq|quad|sum|int|infty|sqrt|cdot)/i.test(text);
}

export function isUrl(str: string): boolean {
    const trimmed = str.trim();
    // Match standard HTTP/HTTPS URLs or raw www. domains or valid domain patterns
    const urlPattern = /^(https?:\/\/)?(www\.)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(:\d+)?(\/[^\s]*)?$/i;
    return urlPattern.test(trimmed);
}

function escapeHtml(value: string): string {
    return value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function toSafeHttpUrl(value: string): string | null {
    const normalized = value.startsWith('www.') ? `https://${value}` : value;
    try {
        const parsed = new URL(normalized);
        if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return null;
        return parsed.href;
    } catch {
        return null;
    }
}

// Renders a single line of content to safe HTML with inline markdown support:
// links ([label](url) + bare URLs), **bold**, *italic*, `code`, and ~~strike~~.
// Everything is HTML-escaped FIRST, so user/AI text can never inject markup;
// markdown markers survive escaping and are converted afterward.
export function renderContentWithLinks(content: string): string {
    if (!content) return '';

    // 1) Escape everything up front (XSS-safe baseline).
    let html = escapeHtml(content);

    // Recover a streamed label such as `**Solution:*` before regular emphasis
    // parsing. This is a model truncation shape, not a user-authored literal,
    // and without repair the marker remains visible in an otherwise formatted
    // editor block.
    html = html.replace(/^(\s*)\*{1,2}([^\s*:\n][^*:\n]{0,78}:)\*(?!\*)\s*/, '$1<strong>$2</strong> ');

    // 2) Protect inline code spans so their contents aren't treated as
    //    bold/italic/links. Stash them and restore at the very end.
    const codeStash: string[] = [];
    html = html.replace(/`([^`]+)`/g, (_m, code: string) => {
        const token = `\uE000${codeStash.length}\uE001`;
        
        // Parse basic markdown emphasis inside the code span so users can have bold code
        const innerHTML = code
            .replace(/\*\*\*([\s\S]*?)\*\*\*/g, '<strong><em>$1</em></strong>')
            .replace(/\*\*([\s\S]*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\+\+([\s\S]*?)\+\+/g, '<u>$1</u>')
            .replace(/(^|[^*])\*(?!\s)([\s\S]*?)\*(?!\*)/g, '$1<em>$2</em>')
            .replace(/~~([\s\S]*?)~~/g, '<s>$1</s>');

        codeStash.push(
            `<code style="font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace; font-size: 0.85em; padding: 0.2em 0.4em; border-radius: 3px; color: #eb5757; background: var(--glass-bg, rgba(135,131,120,0.15));">${innerHTML}</code>`
        );
        return token;
    });

    // 2.5) Inline page chips: [Title](chnk://page/<id>) -> an atomic, non-editable
    //      chip. CSS adds the 📄 icon so the title stays clean for serialization.
    html = html.replace(/\[([^\]]+)\]\(chnk:\/\/page\/([A-Za-z0-9_-]+)\)/g, (_m, title: string, id: string) =>
        `<a data-page-id="${escapeHtml(id)}" contenteditable="false" class="editor-page-chip">${title}</a>`
    );

    // 2.55) Node citations: [Title](chnk://node/<id>) -> an atomic chip that
    //       flies the canvas to the card the AI leaned on. Same mechanism as the
    //       page chip above rather than a second one, so it serialises, copies
    //       and survives a round trip like every other inline chip already does.
    //       See features/ai/aiCitations.ts.
    html = html.replace(/\[([^\]]+)\]\(chnk:\/\/node\/([A-Za-z0-9_-]+)\)/g, (_m, title: string, id: string) =>
        `<a data-cite-node="${escapeHtml(id)}" contenteditable="false" class="editor-cite-chip">${title}</a>`
    );

    // 2.6) Highlights: ==hue|text== (or a bare ==text==) -> <mark>. Before links
    //      and emphasis so markers *inside* a highlight still convert, and the
    //      hue comes from a fixed alternation so it can't inject an attribute.
    html = html.replace(HIGHLIGHT_PATTERN, (_m, hue: string | undefined, text: string) =>
        `<mark class="editor-mark" data-hue="${hue || DEFAULT_HIGHLIGHT_HUE}">${text}</mark>`
    );

    // 3) Links: [label](url) and bare URLs (operating on the escaped string).
    //    Groups: 1=label, 2=markdownUrl, 3=rawUrl.
    const linkPattern = /\[([^\]]+)\]\(([^\s()<>]+)\)|((?:https?:\/\/|www\.)[^\s()<>]+(?:\([\w\d]+\)|[^\s`!()[\]{};:'".,<>?«»“”‘’]))/gi;
    html = html.replace(linkPattern, (match, label: string, markdownUrl: string, rawUrl: string) => {
        const url = label ? markdownUrl : rawUrl;
        // The URL was escaped, so &→&amp;. Decode for validation/href value.
        const href = toSafeHttpUrl((url || '').replace(/&amp;/g, '&'));
        if (!href) return match;
        const text = label || rawUrl;
        return `<a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer" class="editor-inline-link" style="text-decoration: underline; font-weight: 500;">${text}</a>`;
    });

    // 4) Emphasis. Bold before italic so ** isn't eaten by the * rule.
    //    Underline (++x++) runs before italic too so its plus signs are safe.
    html = html
        .replace(/\*\*\*([\s\S]*?)\*\*\*/g, '<strong><em>$1</em></strong>')
        .replace(/\*\*([\s\S]*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\+\+([\s\S]*?)\+\+/g, '<u>$1</u>')
        .replace(/(^|[^*])\*(?!\s)([\s\S]*?)\*(?!\*)/g, '$1<em>$2</em>')
        .replace(/~~([\s\S]*?)~~/g, '<s>$1</s>');

    // 5) Restore protected code spans.
    html = html.replace(/\uE000(\d+)\uE001/g, (_m, i: string) => codeStash[Number(i)] || '');

    return html;
}

// 2. Handle Text/HTML - SYNC
export const parseTextOrHtml = (e: React.ClipboardEvent): Block[] => {
    const blocks: Block[] = [];
    const clipboardData = e.clipboardData;
    const text = clipboardData.getData('text/plain')?.trim();

    // Smart Interceptor: If pasting a single direct URL
    if (text && isUrl(text)) {
        const mediaType = resolveMediaTypeFromUrl(text);
        
        // Direct media files (like .mp4 or .png URLs) can be native blocks
        if (mediaType === 'video' && /\.(mp4|webm|mov|m4v|ogv|avi|mkv)(\?|#|$)/i.test(text)) {
            return [{
                id: uuidv4(),
                type: 'video',
                content: text,
            }];
        }
        if (mediaType === 'image') {
            return [{
                id: uuidv4(),
                type: 'image',
                content: text,
            }];
        }

        // Other URLs (including YouTube/Vimeo) become links.
        // We omit 'displayMode' so LinkBlock can auto-detect if it's embeddable.
        return [{
            id: uuidv4(),
            type: 'link',
            content: text.startsWith('http') ? text : 'https://' + text,
            metadata: {
                isLoading: true
            }
        }];
    }

    // Smart Interceptor: If pasting multiple URLs (one per line)
    if (text && text.includes('\n')) {
        const lines = text.split(/\r\n|\r|\n/).map(l => l.trim()).filter(Boolean);
        const allUrls = lines.every(l => isUrl(l));
        if (allUrls) {
            return lines.map(line => {
                const mediaType = resolveMediaTypeFromUrl(line);
                if (mediaType === 'video' && /\.(mp4|webm|mov|m4v|ogv|avi|mkv)(\?|#|$)/i.test(line)) {
                    return {
                        id: uuidv4(),
                        type: 'video',
                        content: line,
                    };
                }
                if (mediaType === 'image') {
                    return {
                        id: uuidv4(),
                        type: 'image',
                        content: line,
                    };
                }
                return {
                    id: uuidv4(),
                    type: 'link',
                    content: line.startsWith('http') ? line : 'https://' + line,
                    metadata: {
                        isLoading: true
                    }
                };
            });
        }
    }

    // 2. Handle HTML
    const html = clipboardData.getData('text/html');
    if (html) {
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');

        if (doc.body.children.length > 0) {
            processNodes(Array.from(doc.body.childNodes), blocks);
            if (blocks.length > 0) return blocks;
        }
    }

    // 3. Fallback: Handle Plain Text (including Markdown/LaTeX from ChatGPT)
    if (text) {
        // If text contains LaTeX, clean it first then parse
        const cleaned = hasLatex(text) ? cleanLatex(text) : text;
        return parsePlainText(cleaned);
    }

    return [];
};

interface ExtractedLink {
    url: string;
    label?: string;
}

function parseExactLinkLine(trimmedLine: string): ExtractedLink | null {
    // Strips common markdown line prefixes: * , - , • , > , 1. etc.
    const cleanLine = trimmedLine.replace(/^([-*•>\s]|\d+\.\s)+/, '').trim();
    
    // Check 1: Exact Markdown Link: [Label](URL)
    const markdownMatch = cleanLine.match(/^\[([^\]]+)\]\(((?:https?:\/\/|www\.)[^\s()<>]+)\)$/i);
    if (markdownMatch) {
        return {
            url: markdownMatch[2],
            label: markdownMatch[1]
        };
    }
    
    // Check 2: Exact Raw URL: http://... or www....
    const rawMatch = cleanLine.match(/^((?:https?:\/\/|www\.)[^\s()<>]+(?:\([\w\d]+\)|[^\s`!()[\]{};:'".,<>?«»“”‘’]))$/i);
    if (rawMatch) {
        return {
            url: rawMatch[1]
        };
    }
    
    return null;
}

/**
 * Parse plain text content, with Markdown detection for ChatGPT-style output.
 * Handles headings, lists, code fences, tables, blockquotes, dividers, etc.
 */
/**
 * One cell of a GFM delimiter row — `---`, `:---`, `---:`, `:---:`. Em and en
 * dashes are accepted because a model that has been writing prose often keeps
 * typing them inside the table.
 */
const isTableDelimiterCell = (cell: string) => /^:?[-–—]+:?$/.test(cell.trim());

/** Cells of one table line. Outer pipes are optional, as GFM allows. */
export function splitTableCells(line: string): string[] {
    return line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((cell) => cell.trim());
}

/** True for a line that is nothing but a delimiter row. */
const isTableDelimiterLine = (line: string) => {
    const cells = splitTableCells(line);
    return cells.length > 0 && cells.every(isTableDelimiterCell);
};

/**
 * Make a parsed table rectangular, and undo the two shapes models get wrong.
 *
 * A delimiter row is structure, not data, so it never survives as a row. The
 * one that bites is a delimiter row with the first data row glued onto it —
 * `| :--- | :--- | :--- || **Position 0** | … |`, one line where there should
 * be two. Split naively that is seven cells against a three-column header, so
 * the table renders three `:---` cells, a stray empty one, and four columns the
 * header never covers. That is exactly what a generated table looked like.
 *
 * Ragged rows are levelled to the widest row rather than clipped to the header:
 * clipping is what GFM says, but this also runs over tables already saved in
 * someone's notes, and quietly dropping their last column would be worse than
 * showing an empty header cell above it.
 */
export function normalizeTableRows(rows: string[][]): string[][] {
    const repaired: string[][] = [];

    for (const row of rows) {
        if (row.length === 0) continue;
        if (row.every(isTableDelimiterCell)) continue;

        let cells = row;
        const headerWidth = repaired[0]?.length ?? 0;
        if (
            headerWidth > 0
            && cells.length > headerWidth
            && cells.slice(0, headerWidth).every(isTableDelimiterCell)
        ) {
            cells = cells.slice(headerWidth);
            // The `||` seam between the two glued rows leaves one empty cell.
            if (cells[0] === '') cells = cells.slice(1);
        }
        if (cells.length > 0) repaired.push(cells);
    }

    if (repaired.length === 0) return repaired;
    const width = Math.max(...repaired.map((row) => row.length));
    return repaired.map((row) => (
        row.length === width ? row : Array.from({ length: width }, (_, index) => row[index] ?? '')
    ));
}

export function parsePlainText(text: string): Block[] {
    // Keep inline markdown markers (**bold**, *italic*, `code`, ~~strike~~) intact —
    // renderContentWithLinks turns them into styled HTML at render time. Stripping
    // them here (as we used to with **) flattened all emphasis out of AI output.
    const cleanText = text;
    const blocks: Block[] = [];
    const lines = cleanText.split(/\r\n|\r|\n/);

    let i = 0;
    while (i < lines.length) {
        const line = lines[i];
        const trimmed = line.trim();

        // --- Standalone Link block conversion ---
        const exactLink = parseExactLinkLine(trimmed);
        if (exactLink) {
            blocks.push({
                id: uuidv4(),
                type: 'link',
                content: exactLink.url.startsWith('http') ? exactLink.url : 'https://' + exactLink.url,
                metadata: {
                    displayMode: 'bookmark',
                    isLoading: true,
                    customTitle: exactLink.label
                }
            });
            i++;
            continue;
        }

        // --- Fenced Code Block (``` ... ```) ---
        if (trimmed.startsWith('```')) {
            const codeLines: string[] = [];
            i++; // skip opening fence
            while (i < lines.length && !lines[i].trim().startsWith('```')) {
                codeLines.push(lines[i]);
                i++;
            }
            if (i < lines.length) i++; // skip closing fence
            blocks.push({
                id: uuidv4(),
                type: 'code',
                content: codeLines.join('\n')
            });
            continue;
        }

        // --- Markdown Table ---
        /* Outer pipes are optional in GFM and models drop them often enough to
           matter, but a lone sentence containing " | " must not become a table.
           A bare header only counts when the very next line is a delimiter row
           of the same width \u2014 the pair GFM itself requires. */
        const pipedTable = trimmed.startsWith('|') && trimmed.endsWith('|');
        const bareTable = !pipedTable
            && trimmed.includes('|')
            && lines[i + 1] != null
            && isTableDelimiterLine(lines[i + 1])
            && splitTableCells(lines[i + 1]).length === splitTableCells(trimmed).length;

        if (pipedTable || bareTable) {
            const rawRows: string[][] = [];
            while (i < lines.length) {
                const tline = lines[i].trim();
                const isRow = pipedTable ? tline.startsWith('|') : tline.includes('|');
                if (!isRow) break;
                rawRows.push(splitTableCells(tline));
                i++;
            }

            // Delimiter rows, glued rows and ragged widths are all settled here.
            const tableRows = normalizeTableRows(rawRows);
            if (tableRows.length > 0) {
                blocks.push({
                    id: uuidv4(),
                    type: 'table',
                    content: '',
                    metadata: {
                        rows: tableRows
                    }
                });
            }
            continue;
        }

        /* --- Markdown markers (headings, divider, to-do, lists, quote) ---
           Shared with the typed shortcuts via one rule table, so the two can no
           longer disagree. They used to be written out separately here and in
           BlockEditor, which is how typing "- " came to make a checkbox while
           pasting "- " made a bullet. */
        const marker = matchMarkerShortcut(trimmed, 'paste');
        if (marker) {
            const previousBlock = blocks.at(-1);
            const sourceListNumber = marker.rule.type === 'numbered'
                ? Number.parseInt(trimmed.match(/^(\d+)\./)?.[1] || '1', 10)
                : undefined;
            // Markdown permits every item to be written as `1.`.  Preserve the
            // declared starting value, then turn each consecutive numbered
            // item into an actual sequence. The value travels with an AI-made
            // card when a create action splits the list across the canvas.
            const listNumber = marker.rule.type === 'numbered'
                ? previousBlock?.type === 'numbered'
                    ? (typeof previousBlock.metadata?.listNumber === 'number' ? previousBlock.metadata.listNumber + 1 : 2)
                    : sourceListNumber
                : undefined;
            const metadata = {
                ...marker.metadata,
                ...(typeof listNumber === 'number' ? { listNumber } : {}),
            };
            blocks.push({
                id: uuidv4(),
                type: marker.rule.type,
                content: marker.rest,
                ...(Object.keys(metadata).length > 0 ? { metadata } : {})
            });
            i++;
            continue;
        }

        // --- Empty Line ---
        if (trimmed.length === 0) {
            // Only add empty text blocks if there's content before and after
            // to avoid excessive empty blocks
            if (blocks.length > 0 && i < lines.length - 1 && lines[i + 1]?.trim()) {
                blocks.push({ id: uuidv4(), type: 'text', content: '' });
            }
            i++;
            continue;
        }

        // --- Default: Plain Text ---
        blocks.push({
            id: uuidv4(),
            type: 'text',
            content: line
        });
        i++;
    }

    return blocks;
}

const HTML_ENTITIES: Record<string, string> = {
    '&gt;': '>',
    '&lt;': '<',
    '&amp;': '&',
    '&quot;': '"',
    '&#39;': "'",
    '&apos;': "'",
    '&nbsp;': ' ',
};

/**
 * Undo the markup slips models make that no Markdown rule can read.
 *
 * Each of these reached a card or the AI panel as literal characters:
 * - `<br>` \u2014 models put it inside table cells to fake line breaks, and between
 *   lines of prose. In a table row it becomes a space (a cell cannot hold a
 *   line); anywhere else it becomes the newline it stands for.
 * - `<strong>`, `<em>`, `<code>`, `<li>`, `<hr>` and wrapper tags, plus escaped
 *   entities (`&gt;`, `&amp;`), when a model drifts from Markdown into HTML.
 * - A divider or heading that lost its newline: `---### Key criteria`, or
 *   `\u2026the end.### Next`. The marker rules only match a line that is ENTIRELY
 *   one marker, so a glued pair matched neither and showed as text.
 *
 * Fenced code is left exactly as written. Only known tag names are touched, so
 * prose like `a < b` survives.
 */
export function repairAIMarkdown(text: string): string {
    const out: string[] = [];
    let inFence = false;

    for (const raw of text.replace(/^\uFEFF/, '').split(/\r\n|\r|\n/)) {
        if (raw.trim().startsWith('```')) {
            inFence = !inFence;
            out.push(raw);
            continue;
        }
        if (inFence) {
            out.push(raw);
            continue;
        }

        let line = raw.replace(/&(?:gt|lt|amp|quot|#39|apos|nbsp);/g, (entity) => HTML_ENTITIES[entity] ?? entity);
        const isTableRow = line.trim().startsWith('|');

        line = line
            .replace(/<\/?(?:strong|b)>/gi, '**')
            .replace(/<\/?(?:em|i)>/gi, '*')
            .replace(/<\/?code>/gi, '`')
            .replace(/<hr\s*\/?>/gi, isTableRow ? ' ' : '\n---\n')
            .replace(/<li(?:\s[^>]*)?>/gi, isTableRow ? ' ' : '\n- ')
            .replace(/<\/?(?:p|div|span|u|ul|ol|li|mark|small|sup|sub|font)(?:\s[^>]*)?>/gi, '')
            .replace(/[ \t]*<br\s*\/?>[ \t]*/gi, isTableRow ? ' ' : '\n');

        if (!isTableRow) {
            // `\u2026text---### Heading`: a divider stranded mid-line before a heading.
            line = line.replace(/(\S)[ \t]*-{3,}[ \t]*(?=#{1,6}[ \t]*\S)/g, '$1\n---\n');
            // `---### Heading` / `--- Heading`: a divider glued to the next line.
            // Dashes only \u2014 `***bold***` must stay emphasis \u2014 and never before a
            // pipe or colon, which is a table delimiter row.
            line = line.replace(/^([ \t]*)-{3,}[ \t]*(?=[#*A-Za-z0-9\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u00FF])/, '$1---\n$1');
            // `\u2026the end.### Next`: a heading glued to the previous sentence.
            line = line.replace(/([.!?:)\]])[ \t]*(#{2,6})[ \t]*(?=\S)/g, '$1\n$2 ');
        }

        out.push(...line.split('\n'));
    }

    return out.join('\n');
}

/**
 * The parser for anything a model wrote \u2014 AI panel answers AND the cards, docs,
 * board cards and timeline steps the runner places.
 *
 * Canvas placement used to call `parsePlainText` directly, which reads Markdown
 * exactly as typed and so left every model slip (`####`, `-item`, `1) step`,
 * `<br>`) as literal characters on the card. Repair first, then the AI
 * conventions below, then the same trusted parser as paste and typing, so todos,
 * bullets, headings, tables and code stay consistent everywhere else.
 */
export function parseAIContent(text: string): Block[] {
    const lines = repairAIMarkdown(text).split('\n');
    const normalized: string[] = [];

    for (let index = 0; index < lines.length; index += 1) {
        let line = lines[index];
        const next = lines[index + 1];

        // Setext headings are still common in model output, especially when a
        // response was shaped from a document rather than written as Markdown.
        // Consume the underline so the general parser never mistakes it for a
        // divider. A `---` underline is ambiguous, though: models far more often
        // put a divider straight after a paragraph than write a setext H2, and
        // reading that as a heading swallowed the divider AND turned a whole
        // paragraph into a heading. So `-` only counts under a short standalone
        // line that does not read as a sentence.
        const previous = lines[index - 1];
        const setextDash = next != null
            && /^\s*-+\s*$/.test(next)
            && line.trim().length <= 60
            && !/[.!?:;,]\s*$/.test(line)
            && (previous == null || !previous.trim());
        if (
            line.trim()
            && next != null
            && (/^\s*=+\s*$/.test(next) || setextDash)
            && !/^\s*(?:[-*•+]\s|\d+[.)]\s|#{1,6}\s|\|)/.test(line)
        ) {
            normalized.push(`${next.trim().startsWith('=') ? '#' : '##'} ${line.trim()}`);
            index += 1;
            continue;
        }

        // Models frequently omit the required space after ATX markers. Without
        // this, `##1. Start here` becomes literal text instead of a heading.
        const atxHeading = line.match(/^(\s*)(#{1,6})(?!#)\s*(\S.*)$/);
        if (atxHeading) {
            // The editor has three native heading levels; deeper Markdown
            // levels retain their hierarchy as the closest supported level.
            const marker = atxHeading[2].slice(0, 3);
            line = `${atxHeading[1]}${marker} ${atxHeading[3]}`;
        }

        /* `> ` used to be rewritten to `>> ` here, meant as a toggle. But the
           paste parser has no `>>` rule — that marker exists only as a typed
           shortcut — so every quote in an AI answer rendered as the literal
           text ">> Tip: …". A quote is what the prompts ask for, so a quote is
           what it now stays; the general parser handles `> ` natively. */

        // The same missing-space repair for common list, task and quote forms.
        // Keep negative numbers and ordinary hyphenated words untouched by
        // requiring a letter-like start after a compact bullet marker.
        const compactTask = line.match(/^(\s*)(?:[-*•+]\s*)?\[([ xX]?)\](\S.*)$/);
        if (compactTask) line = `${compactTask[1]}[${compactTask[2]}] ${compactTask[3]}`;

        const ordered = line.match(/^(\s*)(\d+)[.)]\s*(\S.*)$/);
        if (ordered) line = `${ordered[1]}${ordered[2]}. ${ordered[3]}`;

        const bullet = line.match(/^(\s*)([-*+•])\s*(?=[A-Za-zÀ-ÖØ-öø-ÿ])(\S.*)$/);
        if (bullet) line = `${bullet[1]}${bullet[2] === '+' ? '-' : bullet[2]} ${bullet[3]}`;

        const compactQuote = line.match(/^(\s*)>(?!>)(\S.*)$/);
        if (compactQuote) line = `${compactQuote[1]}> ${compactQuote[2]}`;

        // A standalone bold phrase is almost always a model's substitute for
        // a missing heading marker. Keep bold phrases inside body text intact.
        const boldHeading = line.match(/^\s*(?:\*\*|__)([^*_\n].*?)(?:\*\*|__)\s*$/);
        // Needs a letter: a timeline step opens with its bold date
        // (`**2026-09-01**`), which is a label, not a section heading.
        if (boldHeading && /\p{L}/u.test(boldHeading[1])) {
            normalized.push(`## ${boldHeading[1].trim()}`);
            continue;
        }

        normalized.push(line);
    }

    return parsePlainText(normalized.join('\n'));
}

/**
 * Recursively process DOM nodes from pasted HTML into Block[].
 * Handles tables, code blocks, lists, headings, blockquotes, horizontal rules, etc.
 */
function processNodes(nodes: ChildNode[], blocks: Block[]) {
    for (const node of nodes) {
        // Handle text nodes directly (bare text between elements)
        if (node.nodeType === Node.TEXT_NODE) {
            const text = node.textContent?.trim() || '';
            if (text) {
                const cleaned = hasLatex(text) ? cleanLatex(text) : text;
                if (cleaned) blocks.push({ id: uuidv4(), type: 'text', content: cleaned });
            }
            continue;
        }

        if (node.nodeType !== Node.ELEMENT_NODE) continue;

        const el = node as HTMLElement;
        const tagName = el.tagName.toLowerCase();

        // --- KaTeX / MathJax math elements (ChatGPT) ---
        if (el.classList?.contains('katex') || el.classList?.contains('katex-display') ||
            el.classList?.contains('math') || el.classList?.contains('MathJax') ||
            el.querySelector('.katex') || el.querySelector('.MathJax')) {
            // Extract rendered text from math elements
            const mathText = getCleanText(el);
            if (mathText) {
                blocks.push({ id: uuidv4(), type: 'text', content: mathText });
            }
            continue;
        }

        // --- Tables ---
        if (tagName === 'table') {
            const rows: string[][] = [];
            const trs = el.querySelectorAll('tr');
            trs.forEach(tr => {
                const cells: string[] = [];
                tr.querySelectorAll('th, td').forEach(cell => {
                    cells.push(cell.textContent?.trim() || '');
                });
                if (cells.length > 0) {
                    rows.push(cells);
                }
            });
            if (rows.length > 0) {
                blocks.push({
                    id: uuidv4(),
                    type: 'table',
                    content: '',
                    metadata: { rows }
                });
            }
            continue;
        }

        // --- Lists (ul/ol) ---
        if (tagName === 'ul' || tagName === 'ol') {
            processListItems(el, blocks, tagName === 'ul' ? 'bullet' : 'numbered', 0);
            continue;
        }

        // --- Code blocks (pre, pre > code) ---
        if (tagName === 'pre') {
            const codeEl = el.querySelector('code');
            const codeContent = codeEl ? codeEl.textContent || '' : el.textContent || '';
            blocks.push({
                id: uuidv4(),
                type: 'code',
                content: codeContent.replace(/\n$/, '') // trim trailing newline
            });
            continue;
        }

        // --- Horizontal rules ---
        if (tagName === 'hr') {
            blocks.push({ id: uuidv4(), type: 'divider', content: '' });
            continue;
        }

        // --- Headings ---
        if (tagName === 'h1') {
            blocks.push({ id: uuidv4(), type: 'heading1', content: getCleanText(el) });
            continue;
        }
        if (tagName === 'h2') {
            blocks.push({ id: uuidv4(), type: 'heading2', content: getCleanText(el) });
            continue;
        }
        if (tagName === 'h3' || tagName === 'h4' || tagName === 'h5' || tagName === 'h6') {
            blocks.push({ id: uuidv4(), type: 'heading3', content: getCleanText(el) });
            continue;
        }

        // --- Blockquote ---
        if (tagName === 'blockquote') {
            // A blockquote may contain multiple paragraphs
            const innerText = getCleanText(el);
            blocks.push({ id: uuidv4(), type: 'quote', content: innerText });
            continue;
        }

        // --- Paragraphs and divs ---
        if (tagName === 'p' || tagName === 'div') {
            // Check for standalone link inside paragraph/div
            const anchors = el.querySelectorAll('a');
            const innerText = el.textContent?.trim() || '';
            if (anchors.length === 1 && innerText === anchors[0].textContent?.trim()) {
                const href = anchors[0].getAttribute('href');
                if (href) {
                    blocks.push({
                        id: uuidv4(),
                        type: 'link',
                        content: href.startsWith('http') ? href : 'https://' + href,
                        metadata: {
                            displayMode: 'bookmark',
                            isLoading: true,
                            customTitle: anchors[0].textContent?.trim() || undefined
                        }
                    });
                    continue;
                }
            }

            // Check for embedded images
            const img = el.querySelector('img');
            if (img && img.src) {
                blocks.push({ id: uuidv4(), type: 'image', content: img.src });
                // Also capture any text alongside the image
                const textContent = getCleanText(el);
                if (textContent && textContent !== img.alt) {
                    blocks.push({ id: uuidv4(), type: 'text', content: textContent });
                }
                continue;
            }

            // Check if it's a code block styled with monospace
            const codeChild = el.querySelector('code');
            if (codeChild && el.children.length === 1 && el.children[0] === codeChild) {
                blocks.push({ id: uuidv4(), type: 'code', content: codeChild.textContent || '' });
                continue;
            }

            const text = getCleanText(el);
            if (text) {
                blocks.push({ id: uuidv4(), type: 'text', content: text });
            }
            continue;
        }

        // --- Standalone image ---
        if (tagName === 'img') {
            const src = (el as HTMLImageElement).src;
            if (src) {
                blocks.push({ id: uuidv4(), type: 'image', content: src });
            }
            continue;
        }

        // --- Line break ---
        if (tagName === 'br') {
            // Usually within text; skip standalone BRs
            continue;
        }

        // --- Standalone anchor ---
        if (tagName === 'a') {
            const href = el.getAttribute('href');
            const text = el.textContent?.trim() || '';
            if (href) {
                blocks.push({
                    id: uuidv4(),
                    type: 'link',
                    content: href.startsWith('http') ? href : 'https://' + href,
                    metadata: {
                        displayMode: 'bookmark',
                        isLoading: true,
                        customTitle: text || undefined
                    }
                });
                continue;
            }
        }

        // --- Inline elements (span, strong, em, code, etc.) ---
        // These shouldn't normally be top-level, but ChatGPT sometimes wraps content oddly
        if (['span', 'strong', 'em', 'b', 'i', 'code', 'mark', 'u', 's', 'del', 'sub', 'sup'].includes(tagName)) {
            const text = getCleanText(el);
            if (text) {
                blocks.push({ id: uuidv4(), type: 'text', content: text });
            }
            continue;
        }

        // --- Sections, articles, mains, headers, footers: recurse into children ---
        if (['section', 'article', 'main', 'header', 'footer', 'aside', 'nav', 'details', 'summary', 'figure', 'figcaption'].includes(tagName)) {
            processNodes(Array.from(el.childNodes), blocks);
            continue;
        }

        // --- Fallback: Extract text content ---
        const fallbackText = getCleanText(el);
        if (fallbackText) {
            blocks.push({ id: uuidv4(), type: 'text', content: fallbackText });
        }
    }
}

/**
 * Recursively process list items, supporting nested lists with indentation.
 */
function processListItems(listEl: HTMLElement, blocks: Block[], listType: 'bullet' | 'numbered', indent: number) {
    const children = Array.from(listEl.children);
    const listStart = listType === 'numbered'
        ? Math.max(1, Number.parseInt(listEl.getAttribute('start') || '1', 10) || 1)
        : undefined;
    let listOffset = 0;
    for (const child of children) {
        if (child.tagName.toLowerCase() !== 'li') continue;

        // Check for standalone link inside list item
        const anchors = child.querySelectorAll('a');
        const innerText = child.textContent?.trim() || '';
        if (anchors.length === 1 && innerText === anchors[0].textContent?.trim()) {
            const href = anchors[0].getAttribute('href');
            if (href) {
                blocks.push({
                    id: uuidv4(),
                    type: 'link',
                    content: href.startsWith('http') ? href : 'https://' + href,
                    metadata: {
                        displayMode: 'bookmark',
                        isLoading: true,
                        customTitle: anchors[0].textContent?.trim() || undefined
                    }
                });
                continue;
            }
        }

        // Clone the list item and convert anchor tags to markdown format to preserve URLs
        const clone = child.cloneNode(true) as HTMLElement;
        const cloneAnchors = clone.querySelectorAll('a');
        cloneAnchors.forEach(a => {
            const href = a.getAttribute('href');
            const text = a.textContent || '';
            
            if (href && text.trim()) {
                if (href !== text) {
                    const markdownLink = `[${text}](${href})`;
                    const textNode = clone.ownerDocument.createTextNode(markdownLink);
                    a.parentNode?.replaceChild(textNode, a);
                } else {
                    const textNode = clone.ownerDocument.createTextNode(href);
                    a.parentNode?.replaceChild(textNode, a);
                }
            }
        });

        // Get direct text content (excluding nested lists)
        let textContent = '';
        const nestedLists: HTMLElement[] = [];

        for (const liChild of Array.from(clone.childNodes)) {
            if (liChild.nodeType === Node.ELEMENT_NODE) {
                const childTag = (liChild as HTMLElement).tagName.toLowerCase();
                if (childTag === 'ul' || childTag === 'ol') {
                    const origIndex = Array.from(clone.childNodes).indexOf(liChild);
                    const origNestedList = child.childNodes[origIndex] as HTMLElement;
                    if (origNestedList) {
                        nestedLists.push(origNestedList);
                    }
                } else {
                    textContent += (liChild as HTMLElement).textContent || '';
                }
            } else if (liChild.nodeType === Node.TEXT_NODE) {
                textContent += liChild.textContent || '';
            }
        }

        blocks.push({
            id: uuidv4(),
            type: listType,
            content: textContent.trim(),
            indent,
            ...(listStart !== undefined ? { metadata: { listNumber: listStart + listOffset } } : {})
        });
        listOffset++;

        // Process nested lists with increased indent
        for (const nestedList of nestedLists) {
            const nestedType = nestedList.tagName.toLowerCase() === 'ul' ? 'bullet' : 'numbered';
            processListItems(nestedList, blocks, nestedType as 'bullet' | 'numbered', indent + 1);
        }
    }
}

/**
 * Extract clean text content from an element, converting internal <a> tags to markdown links to preserve URLs.
 */
function getCleanText(el: HTMLElement): string {
    // Clone the element and convert anchor tags to markdown format to preserve URLs
    const clone = el.cloneNode(true) as HTMLElement;
    const anchors = clone.querySelectorAll('a');
    anchors.forEach(a => {
        const href = a.getAttribute('href');
        const text = a.textContent || '';
        
        if (href && text.trim()) {
            if (href !== text) {
                const markdownLink = `[${text}](${href})`;
                const textNode = clone.ownerDocument.createTextNode(markdownLink);
                a.parentNode?.replaceChild(textNode, a);
            } else {
                const textNode = clone.ownerDocument.createTextNode(href);
                a.parentNode?.replaceChild(textNode, a);
            }
        }
    });

    const raw = (clone.innerText || clone.textContent || '').trim();
    return hasLatex(raw) ? cleanLatex(raw) : raw;
}

export const parseClipboardData = async (e: React.ClipboardEvent): Promise<Block[]> => {
    // Legacy support or combined usage
    const files = e.clipboardData.files;
    if (files && files.length > 0) {
        return parseFiles(files);
    }
    return parseTextOrHtml(e);
};
