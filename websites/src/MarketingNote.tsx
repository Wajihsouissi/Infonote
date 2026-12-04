import { memo, type RefObject, type ReactNode } from 'react';
import { ChevronDown, FileText, Play, Sparkles } from '../../beta/src/shared/icons';
import type { Block } from '../../beta/src/features/editor/types';
import type { NoteData } from '../../beta/src/types';
import noteStyles from '../../beta/src/features/card/ui/node/NoteCard.module.css';
import expandedStyles from '../../beta/src/features/card/ui/content/NoteExpandedContent.module.css';
import './marketing-note.css';

const inlinePattern = /==([a-z]+)\|([\s\S]*?)==|\*\*([^*]+)\*\*|\*([^*]+)\*|\+\+([^+]+)\+\+/g;

function inline(text: string): ReactNode[] {
  const result: ReactNode[] = [];
  let cursor = 0;
  for (const match of text.matchAll(inlinePattern)) {
    const offset = match.index ?? 0;
    if (offset > cursor) result.push(text.slice(cursor, offset));
    const key = `${offset}-${match[0]}`;
    if (match[1]) result.push(<mark className={`editor-mark marketing-mark-${match[1]}`} key={key}>{inline(match[2])}</mark>);
    else if (match[3]) result.push(<strong key={key}>{match[3]}</strong>);
    else if (match[4]) result.push(<em key={key}>{match[4]}</em>);
    else if (match[5]) result.push(<u key={key}>{match[5]}</u>);
    cursor = offset + match[0].length;
  }
  if (cursor < text.length) result.push(text.slice(cursor));
  return result;
}

function blockContent(block: Block): ReactNode {
  const content = String(block.content ?? '');
  switch (block.type) {
    case 'heading1': return <h1>{inline(content)}</h1>;
    case 'heading2': return <h2>{inline(content)}</h2>;
    case 'heading3': return <h3>{inline(content)}</h3>;
    case 'quote': return <div className="marketing-quote">{inline(content)}</div>;
    case 'callout': return <div className="marketing-callout"><Sparkles size={18}/>{inline(content)}</div>;
    case 'todo': return <div className="marketing-todo"><span className="marketing-checkbox"/>{inline(content)}</div>;
    case 'numbered': return <div className="marketing-list"><span>{String(block.metadata?.listNumber ?? '1')}.</span>{inline(content)}</div>;
    case 'bullet': return <div className="marketing-list"><span>•</span>{inline(content)}</div>;
    case 'image': return <div className="marketing-image" style={typeof block.metadata?.height === 'number' ? { height: block.metadata.height } : undefined}><img src={content} alt={String(block.metadata?.name ?? '')}/>{block.id.startsWith('launch-video-') && <span className="marketing-play"><Play size={17} fill="currentColor"/></span>}</div>;
    case 'table': {
      const rows = (block.metadata?.rows ?? []) as string[][];
      return <table className="marketing-table"><tbody>{rows.map((row, rowIndex) => <tr key={rowIndex}>{row.map((cell, index) => rowIndex === 0 ? <th key={index}>{cell}</th> : <td key={index}>{cell}</td>)}</tr>)}</tbody></table>;
    }
    case 'columns': {
      const columns = (block.metadata?.columns ?? []) as { id: string; content: Block[] }[];
      return <div className={`marketing-columns ${block.id === 'launch-videos' ? 'marketing-videos' : ''} ${block.id.includes('palette') ? 'marketing-palette' : ''}`}>
        {columns.map(column => <div className="marketing-column" key={column.id}>{column.content.map(child => <div data-block-id={child.id} key={child.id}>{blockContent(child)}</div>)}</div>)}
      </div>;
    }
    case 'color': return <div className="marketing-color" style={{ background: content }} title={String(block.metadata?.name ?? content)}/>;
    case 'gallery': {
      const items = (block.metadata?.items ?? []) as { id: string; content: string; metadata?: { name?: string } }[];
      return <div className="marketing-gallery"><div className="marketing-gallery-label"><strong>{content}</strong><span>{items.length}</span></div><div className="marketing-gallery-images">{items.map(item => <img key={item.id} src={item.content} alt={item.metadata?.name ?? ''}/>)}</div></div>;
    }
    case 'page': return <div className="marketing-page"><FileText size={15}/>{content}</div>;
    default: return <div className="marketing-text" style={block.metadata?.textColor ? { color: String(block.metadata.textColor) } : undefined}>{inline(content)}</div>;
  }
}

function blocksView(blocks: Block[]): ReactNode[] {
  const result: ReactNode[] = [];
  for (let index = 0; index < blocks.length; index++) {
    const block = blocks[index];
    if (block.type === 'toggle') {
      const children: Block[] = [];
      while (index + 1 < blocks.length && (blocks[index + 1].indent ?? 0) > (block.indent ?? 0)) children.push(blocks[++index]);
      result.push(<div className="marketing-toggle" data-block-id={block.id} key={block.id}><div className="marketing-toggle-label"><ChevronDown size={15}/>{inline(String(block.content))}</div>{children.map(child => <div data-block-id={child.id} key={child.id}>{blockContent(child)}</div>)}</div>);
      continue;
    }
    result.push(<div className={`marketing-block marketing-block-${block.type}`} data-block-id={block.id} key={block.id}>{blockContent(block)}</div>);
  }
  return result;
}

export function MarketingBlocks({ blocks }: { blocks: Block[] }) {
  return <>{blocksView(blocks)}</>;
}

export const MarketingNote = memo(function MarketingNote({ data, contentRef, flatCorners = false, titleClassName = '', headerIcon }: { data: NoteData; contentRef?: RefObject<HTMLDivElement | null>; flatCorners?: boolean; titleClassName?: string; headerIcon?: ReactNode }) {
  const blocks = Array.isArray(data.content) ? data.content : [];
  return <div className={`${noteStyles.expandedView} ${expandedStyles.expandedContent} marketing-note`} style={flatCorners ? { borderRadius: 0 } : undefined}>
    <div className={expandedStyles.minimalHeader}><div className={expandedStyles.headerCopy}><div className={expandedStyles.titleRow}>
      <span className={expandedStyles.minimalIconButton}>{headerIcon ?? <FileText size={22}/>}</span><span className={`${expandedStyles.minimalTitleInput} ${titleClassName}`}>{data.label}</span>
    </div></div></div>
    <div className={`${noteStyles.noteArea} marketing-note-body`} ref={contentRef}>{blocksView(blocks)}</div>
  </div>;
});
