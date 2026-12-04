import { Copy } from '../../beta/src/shared/icons';
import rack from './assets/lookbook-rack.jpg';
import model from './assets/lookbook-model.jpg';
import fabric from './assets/lookbook-fabric.jpg';

// These DOM nodes stay mounted from the conversation through the canvas map.
// Changing the foreignObject width reflows the original content in its card.
export function MCPConversationBlocks({ index }: { index: number }) {
  return <div className="mcp-conversation-blocks" data-conversation-block={index}>
    {index === 0 && <><p>People who want less noise. Fewer, better pieces.</p><p>A small wardrobe that feels right, every day.</p></>}
    {index === 1 && <><div className="mcp-conversation-photos">{[rack, model, fabric].map((src, i) => <figure key={src}><img src={src} alt={['Silhouette', 'Daily fit', 'Texture'][i]}/><figcaption>{['Silhouette', 'Daily fit', 'Texture'][i]}</figcaption></figure>)}</div><p className="mcp-conversation-caption">A visual language for the first collection</p></>}
    {index === 2 && <table className="mcp-conversation-table"><thead><tr><th>Piece</th><th>Material</th><th>Qty</th></tr></thead><tbody>{[['Overshirt', 'Cotton twill', '120'], ['Tee', 'Heavy jersey', '200'], ['Trouser', 'Cotton twill', '80']].map(row => <tr key={row[0]}>{row.map((cell, i) => <td key={i}>{cell}</td>)}</tr>)}</tbody></table>}
    {index === 3 && <><div className="mcp-conversation-forecast">{['Visitors', 'Interested', 'Orders'].map((label, i) => <div key={label}><span className={`mcp-conversation-funnel mcp-conversation-funnel-${i}`}/><span>{label}</span><strong>{['2,400', '840', '126'][i]}</strong></div>)}</div><p className="mcp-conversation-caption">Illustrative forecast · 5.3% conversion</p></>}
    {index === 4 && <><p>Tell the story behind each piece.</p><p>Start small. Make the first drop feel personal.</p><div className="mcp-conversation-code"><div><span>JavaScript</span><Copy size={12}/></div><pre><code>{'launch.story = "Wear more. Own less.";\nlaunch.channel = "a small first drop";'}</code></pre></div></>}
  </div>;
}
