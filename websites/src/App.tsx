import { RevealText } from './RevealText';
import { memo, useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, FileText, Image, LayoutGrid, Play, Plus, Sparkles } from '../../beta/src/shared/icons';
import { Button } from '../../beta/src/shared/ui/controls/button/Button';
import editorialImage from './assets/garments-editorial.png';
import { JourneyVisual } from './JourneyVisual';
import { JourneyCaption } from './JourneyCaption';
import { GhostBlockField } from './GhostBlockField';
import { PeekOverlay, getPeekAddedLine, getSurroundOpacity } from './PeekOverlay';
import { CanvasReturn } from './CanvasReturn';
import { AIShowcase } from './AIShowcase';
import { FeatureBento } from './FeatureBento';
import { ComparisonSection } from './ComparisonSection';
import { FAQSection } from './FAQSection';
import { PricingSection } from './PricingSection';
import { ThemeToggle } from './ThemeToggle';
import { MethodologySection } from './MethodologySection';
import { ClosingSection, SiteFooter } from './ClosingSection';

const APP_URL = (import.meta.env.VITE_APP_URL || 'http://localhost:5174').replace(/\/$/, '');
const goToApp = (path: string) => { window.location.href = `${APP_URL}${path}`; };
// Where "Join the waitlist" leads (a form or sign-up page). Falls back to the app's sign-up.
const WAITLIST_URL = (import.meta.env.VITE_WAITLIST_URL as string | undefined)?.trim();
const joinWaitlist = () => { if (WAITLIST_URL) window.location.href = WAITLIST_URL; else goToApp('/signup'); };

const steps = [
  { number: '01', kicker: 'Start with an idea', title: 'A small mind map begins.', body: 'One idea block grows into an organized mind map with connected text, a short to-do list, and a wardrobe reference.' },
  { number: '02', kicker: 'Bring it together', title: 'The map becomes a note.', body: 'The same connected blocks gather into an organized expanded card. The text, tasks, and image stay inside.' },
  { number: '03', kicker: 'Keep building', title: 'Add beside it. Bring it inside.', body: 'An image, material notes, a brand promise, and references appear beside the card, then merge into its content.' },
  { number: '04', kicker: 'Keep the canvas close', title: 'Side peek.', body: 'Write beside the canvas and see the new line in the same card.' },
  { number: '05', kicker: 'Open the note', title: 'Center peek.', body: 'The side pane becomes a centered view of the same note.' },
  { number: '06', kicker: 'Focus on writing', title: 'Fullscreen.', body: 'The same note grows into a spacious writing frame with its note list open.' },
  { number: '07', kicker: 'Build the note', title: 'Thoughts become blocks.', body: 'Headings, an image, and a table take shape while the note list stays open.' },
  { number: '08', kicker: 'Move ideas freely', title: 'Rearrange any block.', body: 'Drag a task above the visual references and the document keeps the new order.' },
  { number: '09', kicker: 'Collect the references', title: 'Bring the assets together.', body: 'Story assets and five everyday references appear block by block inside the first note as you scroll.' },
  { number: '10', kicker: 'Make it yours', title: 'Color belongs here too.', body: 'Six color blocks finish Everyday Uniform before the second note opens.' },
  { number: '11', kicker: 'Write side by side', title: 'A second note opens.', body: 'Launch Question slides in from the side. The sidebar folds into icons while Everyday Uniform stays at its palette.' },
  { number: '12', kicker: 'Plan the story', title: 'A launch takes shape.', body: 'The second note grows with styled text, a quote, a callout, numbered steps, bullets, and a toggle.' },
  { number: '13', kicker: 'Build the release', title: 'Give the plan a place.', body: 'The launch note ends with a Campaign calendar page, keeping the visual references in Everyday Uniform.' },
  { number: '14', kicker: 'Back to the big picture', title: 'Bring the idea back.', body: 'Launch Question slips out of view as Everyday Uniform returns to the center, ready to unfold into its connected elements.' },
  { number: '15', kicker: 'Unfold the note', title: 'One note becomes a mind map.', body: 'Everyday Uniform contracts into the central idea. Its audience and first collection unfold into connected text blocks.' },
  { number: '16', kicker: 'Connect the elements', title: 'Give every element room.', body: 'The checklist and clothing reference move out of the note and take their places on the same mind map.' },
  { number: '17', kicker: 'Keep the details connected', title: 'Materials meet the palette.', body: 'The material table and six-color palette become their own connected blocks, keeping the original content.' },
  { number: '18', kicker: 'See the whole idea', title: 'Every piece stays connected.', body: 'Audience, collection, tasks, imagery, materials, and colors form one organized mind map around Everyday Uniform.' },
];

function Brand() {
  return <a className="brand" href="#top" aria-label="Chnk it, back to top"><span className="brand-mark"><Sparkles size={19} /></span><span>Chnk it</span></a>;
}

function AppChrome({ children, label = 'Untitled canvas' }: { children: ReactNode; label?: string }) {
  return <div className="app-chrome">
    <div className="app-topbar"><div className="topbar-left"><span className="tiny-logo"><Sparkles size={12} /></span><span className="topbar-divider" /> <span>{label}</span></div><div className="topbar-tools"><span>100%</span><span className="tool-circle"><Plus size={12} /></span><span className="tool-circle"><LayoutGrid size={12} /></span></div></div>
    <div className="app-canvas">{children}</div>
  </div>;
}

function HeroVisual() {
  return <div className="hero-visual" aria-label="Illustrative Chnk it canvas with an idea and connected notes">
    <AppChrome label="A new idea">
      <div className="hero-orbit hero-orbit-left"><span className="tiny-icon"><Image size={16} /></span><span>Visual direction</span><img className="reference-photo" src={editorialImage} alt="Three everyday garments arranged as a visual reference" /></div>
      <div className="hero-line hero-line-one"/><div className="hero-line hero-line-two"/>
      <div className="hero-main-card"><div className="card-head"><span className="card-symbol"><FileText size={17} /></span><span>Business idea</span><span className="card-dots">•••</span></div><div className="card-well"><span className="meta-label">The thought</span><strong>What if getting dressed felt simpler?</strong><RevealText as="p">Fewer, better pieces for everyday life.</RevealText><span className="card-cursor" /></div></div>
      <div className="hero-orbit hero-orbit-right"><span className="reference-icon"><Play size={15} fill="currentColor" /></span><span>Film reference</span><small>Shape, movement, feeling</small></div>
      <div className="hero-floating"><span className="floating-dot"/> One idea. Room for everything.</div>
    </AppChrome>
  </div>;
}

const MobileScene = memo(function MobileScene({ index, progress, phase }: { index: number; progress: number; phase: number }) {
  return <div className="mobile-story"><div className="journey-visuals">
    <GhostBlockField timeline={index < 2 ? 0 : index < 3 ? index + progress : 3} surroundOpacity={index < 3 ? 1 : phase >= 10 ? .6 : getSurroundOpacity(phase)}/>
    {index < 3 ? <JourneyVisual stage={index} progress={progress}/> : <><JourneyVisual stage={2} progress={1} peekPhase={phase} extraLine={getPeekAddedLine(phase)} surroundOpacity={getSurroundOpacity(phase)} returnOpacity={Math.max(0, Math.min(1, (10.2 - phase) / .2))}/>{phase < 10.98 && <PeekOverlay phase={phase}/>}{phase >= 10 && <CanvasReturn phase={phase}/>}</>}
  </div></div>;
});

function Journey() {
  const [position, setPosition] = useState({ stage: 0, progress: 0 });
  const [isMobile, setIsMobile] = useState(() => window.matchMedia('(max-width: 780px)').matches);
  const stepRefs = useRef<(HTMLElement | null)[]>([]);
  useEffect(() => {
    const query = window.matchMedia('(max-width: 780px)');
    const update = () => setIsMobile(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  useEffect(() => {
    let pending = 0;
    let activeIndex = 0;
    let previousWidth = window.innerWidth;
    let previousHeight = window.innerHeight;
    const update = () => {
      pending = 0;
      const resized = previousWidth !== window.innerWidth || previousHeight !== window.innerHeight;
      previousWidth = window.innerWidth;
      previousHeight = window.innerHeight;
      const anchor = window.innerHeight * 0.5;
      let rect = stepRefs.current[activeIndex]?.getBoundingClientRect();
      if (!rect) return;
      while (anchor < rect.top && activeIndex > 0) {
        activeIndex--;
        rect = stepRefs.current[activeIndex]!.getBoundingClientRect();
      }
      while (anchor > rect.bottom && activeIndex < stepRefs.current.length - 1) {
        activeIndex++;
        rect = stepRefs.current[activeIndex]!.getBoundingClientRect();
      }
      const nextProgress = Math.max(0, Math.min(1, (anchor - rect.top) / rect.height));
      setPosition(previous => !resized && previous.stage === activeIndex && Math.abs(previous.progress - nextProgress) < .004
        ? previous : { stage: activeIndex, progress: nextProgress });
    };
    const onScroll = () => { if (!pending) pending = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); if (pending) cancelAnimationFrame(pending); };
  }, []);
  const { stage, progress } = position;
  const peekPhase = stage - 3 + progress;
  const surroundingOpacity = stage >= 13 ? .05 + .55 * Math.max(0, Math.min(1, (peekPhase - 10) / .8)) : stage >= 3 ? getSurroundOpacity(peekPhase) : 1;
  return <section className="journey" id="journey" aria-labelledby="journey-title">
    <div className="section-intro"><span className="section-index">One idea, eighteen steps</span><RevealText as="h2" id="journey-title">Follow the thought.</RevealText><RevealText as="p">Watch one note change shape, then open it without losing the work inside.</RevealText></div>
    <div className="journey-theatre" data-stage={stage} data-returned={stage >= 13} data-covered={stage >= 3 && peekPhase >= 2.65 && peekPhase < 10.02 ? '' : undefined} data-ghost-hidden={stage >= 3 && peekPhase >= 1 && peekPhase < 10.15 ? '' : undefined}>
      {!isMobile && <div className="desktop-story">
        <div className="journey-visuals">
        <GhostBlockField timeline={stage < 2 ? 0 : Math.min(stage + progress, 3)} surroundOpacity={surroundingOpacity}/>
        <JourneyVisual stage={Math.min(stage, 2)} progress={stage >= 3 ? 1 : progress} peekPhase={stage >= 3 ? peekPhase : undefined} extraLine={getPeekAddedLine(peekPhase)} surroundOpacity={surroundingOpacity} returnOpacity={Math.max(0, Math.min(1, (10.2 - peekPhase) / .2))}/>
        {stage >= 3 && peekPhase < 10.98 && <PeekOverlay phase={peekPhase}/>}
        {peekPhase >= 10 && <CanvasReturn phase={peekPhase}/>}
        </div>
        <JourneyCaption stage={stage} progress={progress}/>
        <div className="story-progress"><span>{String(stage + 1).padStart(2, '0')} / {String(steps.length).padStart(2, '0')}</span><div>{steps.map((step, index) => <span key={step.number} className={index === stage ? 'on' : ''}/>)}</div></div>
      </div>}
      <div className="journey-copy">{steps.map((step, index) => {
        const mobilePhase = [.9, 1.9, 2.96, 3.96, 4.9, 5.9, 6.9, 7.9, 8.9, 9.9, 10.9, 11.9, 12.9, 13.9, 14.9][index - 3];
        const mobileProgress = index < stage ? 1 : index > stage ? 0 : progress;
        return <section className={`journey-step ${stage === index ? 'is-active' : ''}`} key={step.number} ref={el => { stepRefs.current[index] = el; }} aria-labelledby={`step-${index}`}>
          <div className="journey-step-copy"><span className="step-number">{step.number} <span className="step-rule"/></span><RevealText as="p" className="step-kicker">{step.kicker}</RevealText><RevealText as="h3" id={`step-${index}`}>{step.title}</RevealText><RevealText as="p" className="step-body">{step.body}</RevealText></div>
          {isMobile && <JourneyCaption stage={index} progress={index < stage ? .65 : index > stage ? 0 : progress} mobile/>}
          {isMobile && (Math.abs(stage - index) <= 1
            ? <MobileScene index={index} progress={mobileProgress} phase={mobilePhase}/>
            : <div className="mobile-story" aria-hidden="true"/>)}
        </section>;
      })}</div>
    </div>
  </section>;
}


export default function App() {
  return <div id="top" className="site-shell"><div className="site-backdrop" aria-hidden="true"><div className="site-backdrop-dots"/></div><a className="skip-link" href="#main">Skip to content</a><header className="site-header"><Brand/><nav aria-label="Main navigation"><a href="#journey">The journey</a><a href="#methods">Your method</a><a href="#next">FAQ</a><a href="#pricing">Pricing</a></nav><div className="header-actions"><ThemeToggle/><button type="button" className="sign-in-link" onClick={() => goToApp('/login')}>Sign in</button><Button variant="primary" size="sm" onClick={() => goToApp('/canvas')} trailingIcon={<ArrowUpRight size={15}/>}>Try the canvas</Button></div></header>
    <main id="main"><section className="hero"><div className="hero-copy"><div className="hero-availability"><span/> A new way to think in pieces</div><RevealText as="h1">Start with a thought.<br/><span>See the whole picture.</span></RevealText><RevealText as="p">Chnk it gives an idea room to become notes, connections, references, and a plan. Every piece stays part of the same story.</RevealText><div className="hero-actions"><Button variant="primary" size="lg" onClick={() => goToApp('/canvas')} trailingIcon={<ArrowRight size={17}/>}>Start with one idea</Button><a className="text-action" href="#journey">Explore the journey <ArrowDown size={15}/></a></div></div><HeroVisual/><div className="hero-bottom"><span>One canvas. Every layer of an idea.</span><a href="#journey">Scroll to follow it <ArrowDown size={14}/></a></div></section>
      <Journey/><AIShowcase/><FeatureBento/><ComparisonSection/><MethodologySection onStart={() => goToApp("/canvas")}/><FAQSection/><PricingSection onJoinWaitlist={joinWaitlist}/><ClosingSection onJoinWaitlist={joinWaitlist}/>
    </main><SiteFooter/></div>;
}

