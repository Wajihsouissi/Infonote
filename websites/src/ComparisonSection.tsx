import { RevealText } from './RevealText';
import { useState, type CSSProperties } from 'react';
import { ArrowRight, Check, FileText, Network, PanelRight, Sparkles } from '../../beta/src/shared/icons';
import { FeatureGhostIcon } from './FeatureGhostIcon';
import './comparison-section.css';

const workflows = [
  {
    id:'notion',brands:[{name:'Notion',mark:'/brands/notion.svg'}],accent:'var(--site-text-secondary)',
    title:'Pages for structured knowledge.',description:'Docs, wikis, and databases give information a structure.',
    difference:'Your notes can go beyond the page.',
    rows:[
      {label:'Capture',theirs:'Write in pages and content blocks.',ours:'Write rich notes, then see the same card in five views.'},
      {label:'Organize',theirs:'Structure knowledge with pages and databases.',ours:'Connect notes on an infinite canvas. Give any card a canvas of its own.'},
      {label:'Focus',theirs:'Work inside a page or database view.',ours:'Choose side, center, or fullscreen peeks. Keep your place on the map.'},
    ],
  },
  {
    id:'miro',brands:[{name:'Miro',mark:'/brands/miro.svg'}],accent:'var(--site-tone-citrine)',
    title:'Boards for visual thinking.',description:'A visual workspace to map ideas and think together.',
    difference:'A full note inside every node.',
    rows:[
      {label:'Capture',theirs:'Add sticky notes, shapes, and board content.',ours:'Go deep with text, images, tables, code, and checklists inside a card.'},
      {label:'Organize',theirs:'Arrange ideas on a visual whiteboard.',ours:'Build a connected map, then open any card into another canvas.'},
      {label:'Focus',theirs:'Explore the work across a shared board.',ours:'Write in a focused peek while keeping the bigger picture close.'},
    ],
  },
  {
    id:'ai',brands:[{name:'ChatGPT',mark:'/brands/openai.svg'},{name:'Claude',mark:'/brands/claude.svg'}],accent:'var(--site-text-secondary)',
    title:'Conversations to explore an idea.',description:'AI assistants help you brainstorm, draft, and refine.',
    difference:'Turn answers into connected knowledge.',
    rows:[
      {label:'Capture',theirs:'Explore a thought through prompts and replies.',ours:'Keep useful answers as rich, editable notes that keep growing.'},
      {label:'Organize',theirs:'Develop work in conversations and projects.',ours:'Connect your notes, references, and plans on a visual canvas.'},
      {label:'Focus',theirs:'Ask follow-ups to develop the detail.',ours:'Choose the notes Chnk it AI uses as context. Keep the answer with the work.'},
    ],
  },
];

function BrandMark({src}:{src:string}) {
  return <span className="comparison-brand-mark" style={{'--brand-mark':`url("${src}")`} as CSSProperties} aria-hidden="true"/>;
}
function ProductBrand() {
  return <div className="comparison-product-brand"><span><Sparkles size={21}/></span>Chnk it</div>;
}
function ExploreLink() {
  return <a className="comparison-explore" href="#core-features">Explore the canvas <ArrowRight size={17}/></a>;
}
export function ComparisonSection() {
  const [active, setActive] = useState<string|null>(null);
  return <section className="comparison-section page-section" id="why-chnkit" aria-labelledby="comparison-title">
    <div className="comparison-heading">
      <RevealText as="h2" id="comparison-title">Your ideas deserve<br/>more than one tool.</RevealText>
      <RevealText as="p">Rich notes. Connected canvases. Focused peeks. AI with your context. More ways to work, built to work together.</RevealText>
    </div>
    <div className="comparison-grid" data-comparing={active !== null} onKeyDown={event=>{if(event.key === 'Escape') setActive(null);}}>
      <div className="comparison-flip-stage">
        <article className="feature-card comparison-home comparison-face comparison-front" data-visible={active === null} inert={active !== null}>
          <FeatureGhostIcon icon={Sparkles}/>
          <div className="comparison-home-content">
            <ProductBrand/>
            <RevealText as="h3">Write it. Map it.<br/>Go deeper.</RevealText>
            <RevealText as="p" className="comparison-home-intro">The depth of a document.<br/>The freedom of a canvas. Together.</RevealText>
            <ul className="comparison-benefits">
              <li><FileText size={19}/><span><strong>Write with structure.</strong><small>Make room for the detail.</small></span></li>
              <li><Network size={19}/><span><strong>Connect with freedom.</strong><small>See how the pieces fit.</small></span></li>
              <li><PanelRight size={19}/><span><strong>Focus without losing your place.</strong><small>Open a note. Keep the canvas close.</small></span></li>
              <li><Sparkles size={19}/><span><strong>Give AI the right context.</strong><small>Ask about the notes you choose.</small></span></li>
            </ul>
            <ExploreLink/>
          </div>
        </article>
        {workflows.map(workflow=><article key={workflow.id} className="feature-card comparison-home comparison-face comparison-back" data-visible={active === workflow.id} inert={active !== workflow.id} aria-label={`Chnk it compared with ${workflow.brands.map(brand=>brand.name).join(' and ')}`}>
          <FeatureGhostIcon icon={Sparkles}/>
          <div className="comparison-home-content">
            <ProductBrand/>
            <RevealText as="h3">{workflow.difference}</RevealText>
            <RevealText as="p" className="comparison-versus">The Chnk it advantage · vs {workflow.brands.map(brand=>brand.name).join(' & ')}</RevealText>
            <ul className="comparison-checklist comparison-our-checklist">
              {workflow.rows.map(row=><li key={row.label}><span className="comparison-check"><Check size={12}/></span><span><small>{row.label}</small>{row.ours}</span></li>)}
            </ul>
            <ExploreLink/>
          </div>
        </article>)}
      </div>
      <div className="comparison-workflows" data-active={active || 'none'}>
        {workflows.map(workflow=>{
          const selected = active === workflow.id;
          return <article key={workflow.id} className={`feature-card comparison-workflow comparison-${workflow.id}`} data-selected={selected} style={{'--comparison-accent':workflow.accent} as CSSProperties} onMouseEnter={event=>{
            if (event.buttons === 0 && window.matchMedia('(hover: hover)').matches) setActive(workflow.id);
          }}>
            <div className="comparison-logo-backdrop" aria-hidden="true"><BrandMark src={workflow.brands[0].mark}/></div>
            <button className="comparison-trigger" aria-label={`Compare ${workflow.brands.map(brand=>brand.name).join(' and ')} with Chnk it`} aria-expanded={selected} aria-controls={`comparison-${workflow.id}-details`} onFocus={event=>{
              if (event.currentTarget.matches(':focus-visible')) setActive(workflow.id);
            }} onClick={()=>setActive(workflow.id)}>
              <span className="comparison-brands">{workflow.brands.map(brand=><span key={brand.name}><BrandMark src={brand.mark}/>{brand.name}</span>)}</span>
              <span className="comparison-workflow-title">{workflow.title}</span>
              <span className="comparison-description">{workflow.description}</span>
            </button>
            <div className="comparison-detail-reveal" id={`comparison-${workflow.id}-details`} inert={!selected}>
              <div><ul className="comparison-checklist comparison-their-checklist">
                {workflow.rows.map(row=><li key={row.label}><span className="comparison-check"><Check size={12}/></span><span><small>{row.label}</small>{row.theirs}<span className="comparison-mobile-answer"><strong>Chnk it</strong>{row.ours}</span></span></li>)}
              </ul></div>
            </div>
          </article>;
        })}
      </div>
    </div>
    <div className="comparison-footer"><button className="comparison-reset" disabled={active === null} onClick={()=>setActive(null)}>Back to overview</button><RevealText as="p" className="comparison-footnote">Explore a comparison. See how much more an idea can become.</RevealText></div>
  </section>;
}
