import { RevealText } from './RevealText';
import { useRef, useState, type CSSProperties } from 'react';
import { ArrowUpRight, Check, FileText, Folder, Layers, Link, PanelRight, Sparkles } from '../../beta/src/shared/icons';
import { FeatureGhostIcon } from './FeatureGhostIcon';
import './faq-section.css';

const questions = [
  {
    id:'note-canvas',question:'Is it a note or a canvas?',icon:FileText,accent:'var(--site-text-secondary)',
    title:'Both. That’s the point.',
    paragraphs:['Start with a note. Write in blocks, then connect it to other ideas on an infinite canvas.', 'Every card can open into a canvas of its own. Go deeper into one thought, then return to the bigger picture.'],
    details:['Rich block notes','Connected ideas','Canvases inside cards'],
  },
  {
    id:'blocks',question:'What can I put inside a note?',icon:Layers,accent:'var(--site-tone-violet)',
    title:'More than a wall of text.',
    paragraphs:['Bring writing, images, links, tables, code, and checklists into the same note.', 'Move blocks around as your thinking changes. Keep the references beside the thought they belong to.'],
    details:['Mix content types','Rearrange any block','Keep references close'],
  },
  {
    id:'peeks',question:'How do I focus without losing my place?',icon:PanelRight,accent:'var(--site-tone-azure)',
    title:'Open the detail. Keep the context.',
    paragraphs:['Use a side peek to write beside your canvas, or a center peek to bring one note forward.', 'Need more room? Open it fullscreen. You’re working with the same note in every view.'],
    details:['Side by side','Centered attention','Fullscreen writing'],
  },
  {
    id:'ai',question:'How does AI work with my notes?',icon:Sparkles,accent:'var(--site-tone-violet)',
    title:'Your notes set the context.',
    paragraphs:['Choose the notes you want Chnk it AI to work with. Ask about those ideas, rather than starting from an empty conversation.', 'Keep a useful answer with your work, or use AI to help turn scattered thoughts into connected cards.'],
    details:['Choose the context','Explore an idea','Keep useful answers'],
  },
  {
    id:'saving',question:'Where does my work live?',icon:Folder,accent:'var(--site-tone-amber)',
    title:'Local comes first.',
    paragraphs:['Chnk it is built around local-first saving for your notes and canvases.', 'Keep developing your ideas in the same workspace, with the detail inside each card and the connections around it.'],
    details:['Local-first saving','Notes and canvases together','Ready for the next thought'],
  },
  {
    id:'connected',question:'Can I use ChatGPT, Claude, or Gemini?',icon:Link,accent:'var(--site-text-secondary)',
    title:'Your AI. More room to grow.',
    paragraphs:['A connection through the Chnk it MCP server is planned for after MVP. It will let conversations with your existing AI find a place on the canvas.', 'That connection is not available yet. The connected-AI scene above shows the intended experience.'],
    details:['Planned after MVP','Your existing AI','Conversations on a canvas'],
  },
];

export function FAQSection() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement|null)[]>([]);
  const answer = questions[active];
  const AnswerIcon = answer.icon;

  return <section className="faq-section page-section" id="next" aria-labelledby="faq-title">
    <div className="faq-heading">
      <RevealText as="h2" id="faq-title">Good questions.<br/>Clear answers.</RevealText>
      <RevealText as="p">The things you might be wondering about notes, canvases, peeks, and AI.</RevealText>
    </div>
    <div className="faq-layout">
      <div className="faq-questions" role="tablist" aria-label="Frequently asked questions" onKeyDown={event=>{
        let next = active;
        if(event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (active + 1) % questions.length;
        else if(event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (active + questions.length - 1) % questions.length;
        else if(event.key === 'Home') next = 0;
        else if(event.key === 'End') next = questions.length - 1;
        else return;
        event.preventDefault();
        setActive(next);
        tabs.current[next]?.focus();
      }}>
        {questions.map((item,index)=>{
          const Icon = item.icon;
          return <button key={item.id} ref={element=>{tabs.current[index]=element;}} className="feature-card faq-question" role="tab" id={`faq-tab-${item.id}`} aria-selected={index === active} aria-controls="faq-answer" tabIndex={index === active ? 0 : -1} onClick={()=>setActive(index)} style={{'--faq-accent':item.accent} as CSSProperties}>
            <FeatureGhostIcon icon={Icon}/>
            <span className="faq-question-icon"><Icon size={19}/></span>
            <span className="faq-question-text">{item.question}</span>
            <ArrowUpRight className="faq-question-arrow" size={17}/>
          </button>;
        })}
      </div>
      <div className="feature-card faq-answer" id="faq-answer" role="tabpanel" aria-labelledby={`faq-tab-${answer.id}`} tabIndex={0} style={{'--faq-accent':answer.accent} as CSSProperties}>
        <FeatureGhostIcon key={`ghost-${answer.id}`} icon={AnswerIcon}/>
        <div className="faq-answer-content" key={answer.id}>
          <span className="faq-answer-icon" aria-hidden="true"><AnswerIcon size={27}/></span>
          <RevealText as="h3">{answer.title}</RevealText>
          <div className="faq-answer-copy">{answer.paragraphs.map(paragraph=><RevealText as="p" key={paragraph}>{paragraph}</RevealText>)}</div>
          <ul className="faq-answer-details">{answer.details.map(detail=><li key={detail}><Check size={14}/>{detail}</li>)}</ul>
        </div>
      </div>
    </div>
    <div className="faq-closing"><FileText size={16}/><span>Start with one note. Discover the rest as you go.</span></div>
  </section>;
}
