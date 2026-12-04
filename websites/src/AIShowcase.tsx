import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Sparkles, CornerDownLeft } from '../../beta/src/shared/icons';
import { AudienceIcon, CollectionIcon, LaunchIcon } from './AIIcons';
import noteStyles from '../../beta/src/features/card/ui/node/NoteCard.module.css';
import type { NoteData } from '../../beta/src/types';
import { MarketingNote } from './MarketingNote';
import { getAIEntryLayout, getAILightOrigin } from './ai-motion';
import { AIProviderMarks } from './AIProviderMarks';
import { MCPShowcase } from './MCPShowcase';
import { CoreFeatureRail } from './CoreFeatureRail';
import { AIPrism, AILightField, paintEnergyStream } from './AILight';
import { ScrollDescription, paintScrollDescription } from './ScrollDescription';
import './ai-showcase.css';

const clamp = (value: number) => Math.max(0, Math.min(1, value));
const ease = (value: number) => { const n = clamp(value); return n * n * (3 - 2 * n); };
const ramp = (start: number, end: number, value: number) => ease((value - start) / (end - start));
const mix = (from: number, to: number, amount: number) => from + (to - from) * amount;
const descriptions = [
  { title: 'Ask the canvas. Keep the answer.', detail: 'Your ideas are already here. AI helps you see what they could become.', start: .015, end: .32 },
  { title: 'One note. Three directions.', detail: 'Audience, first collection, and launch. Built from the note you already wrote.', start: .29, end: .76 },
  { title: 'Keep the answer. Make it yours.', detail: 'Three editable cards, with blocks you can shape on your canvas.', start: .73, end: 1 },
];

const outcomes: NoteData[] = [
  { label: 'Audience', icon: 'FileText', content: [
    { id: 'ai-audience-heading', type: 'heading2', content: 'People who want less noise.' },
    { id: 'ai-audience-point', type: 'text', content: 'Fewer, better pieces for everyday life.' },
    { id: 'ai-audience-direction', type: 'callout', content: 'One calmer way to get dressed.' },
    { id: 'ai-audience-task', type: 'todo', content: 'Test the first three samples with real people.' },
    { id: 'ai-audience-quote', type: 'quote', content: 'A smaller wardrobe, with more room to live.' },
  ] },
  { label: 'First collection', icon: 'FileText', content: [
    { id: 'ai-collection-heading', type: 'heading2', content: 'Three pieces, many days.' },
    { id: 'ai-collection-point', type: 'text', content: 'Versatile pieces in cotton twill and heavy jersey.' },
    { id: 'ai-collection-1', type: 'numbered', content: 'Choose the final material palette.', metadata: { listNumber: 1 } },
    { id: 'ai-collection-2', type: 'numbered', content: 'Compare the fit across everyday routines.', metadata: { listNumber: 2 } },
    { id: 'ai-collection-table', type: 'table', content: '', metadata: { rows: [['Piece', 'Material'], ['Overshirt', 'Cotton twill'], ['Tee', 'Heavy jersey']] } },
  ] },
  { label: 'Launch', icon: 'FileText', content: [
    { id: 'ai-launch-heading', type: 'heading2', content: 'Show the story behind each piece.' },
    { id: 'ai-launch-point', type: 'text', content: 'Start with the first collection and its point of view.' },
    { id: 'ai-launch-task', type: 'todo', content: 'Plan the first collection story.' },
    { id: 'ai-launch-story', type: 'callout', content: 'Tell the story of one week, not one product shot.' },
    { id: 'ai-launch-calendar', type: 'page', content: 'Campaign calendar' },
  ] },
];

function GeneratedCard({ data, index }: { data: NoteData; index: number }) {
  const Icon = [AudienceIcon, CollectionIcon, LaunchIcon][index];
  return <div className={`ai-result-card ${noteStyles.card}`} data-ai-card={index} aria-hidden="true">
    <MarketingNote data={data} titleClassName="ai-morph-title" headerIcon={<Icon size={22} strokeWidth={1.8}/>}/><AIPrism/>
  </div>;
}

export function AIShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const storyRef = useRef<HTMLDivElement>(null);
  const chatRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLSpanElement>(null);
  const energyRef = useRef<SVGSVGElement>(null);
  const introCopyRef = useRef<HTMLDivElement>(null);
  const processCopyRef = useRef<HTMLDivElement>(null);
  const resultCopyRef = useRef<HTMLDivElement>(null);
  const selectedRef = useRef<number | null>(null);
  const refreshRef = useRef<(() => void) | null>(null);
  const [selected, setSelected] = useState<number | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const story = storyRef.current;
    if (!section || !story) return;
    const cards = [...section.querySelectorAll<HTMLElement>('.ai-result-card')];
    const streams = [...(energyRef.current?.querySelectorAll<SVGGElement>('.ai-energy-stream') ?? [])];
    const origin = energyRef.current?.querySelector<SVGGElement>('.ai-energy-origin');
    const seeds = [...(energyRef.current?.querySelectorAll<SVGGElement>('.ai-energy-seed') ?? [])];
    const copies = [introCopyRef, processCopyRef, resultCopyRef];
    const measureTitle = (card: HTMLElement) => {
      const element = card.querySelector<HTMLElement>('.ai-morph-title')!;
      let x = 0;
      let y = 0;
      let node: HTMLElement | null = element;
      while (node && node !== card) {
        x += node.offsetLeft;
        y += node.offsetTop;
        node = node.offsetParent as HTMLElement | null;
      }
      return { element, x, y, width: element.offsetWidth, height: element.offsetHeight, fontSize: parseFloat(getComputedStyle(element).fontSize) };
    };
    let titles = cards.map(measureTitle);
    const theatre = document.querySelector<HTMLElement>('.journey-theatre');
    const blocks = cards.map(card => [...card.querySelectorAll<HTMLElement>('.marketing-block')]);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const visibilityObserver = new IntersectionObserver(entries => {
      section.toggleAttribute('data-in-view', entries[0]?.isIntersecting ?? false);
    });
    visibilityObserver.observe(story);

    let frame = 0;
    let active = true;
    let previousProgress = -1;
    let previousBridge = -1;
    let previousWidth = 0;
    let previousHeight = 0;
    let previousSelected: number | null = -1;
    const update = () => {
      frame = 0;
      const rect = story.getBoundingClientRect();
      const vh = window.innerHeight;
      const vw = window.innerWidth;
      const mobile = vw <= 780;
      const progress = reduce.matches ? 1 : clamp(-rect.top / Math.max(1, story.offsetHeight - vh));
      const bridge = clamp((vh - rect.top) / vh);
      if (progress === previousProgress && bridge === previousBridge && previousSelected === selectedRef.current && vw === previousWidth && vh === previousHeight) return;
      previousProgress = progress;
      previousBridge = bridge;
      previousWidth = vw;
      previousHeight = vh;
      previousSelected = selectedRef.current;
      theatre?.style.setProperty('--handoff-surround-opacity', String(1 - ramp(.35, .92, bridge)));

      section.style.setProperty('--ai-chat-opacity', String(ramp(.08, .22, progress)));
      descriptions.forEach((description, index) => {
        const root = copies[index].current;
        if (root) root.style.visibility = reduce.matches && index !== 2 ? 'hidden' : 'visible';
        paintScrollDescription(root, clamp((progress - description.start) / (description.end - description.start)), index === 2, reduce.matches);
      });
      const status = progress < .22 ? 'Reading Everyday Uniform' : progress < .38 ? 'Finding three directions' : progress < .54 ? 'Connecting three directions' : progress < .87 ? 'Expanding the cards' : 'Three cards, ready to explore';
      if (statusRef.current && statusRef.current.textContent !== status) statusRef.current.textContent = status;

      const entryLayout = getAIEntryLayout(vw, vh);
      const sourceCenterX = entryLayout.x + 216 * entryLayout.scale;
      const sourceCenterY = entryLayout.y + 216 * entryLayout.scale;
      const expanded = ramp(.69, .87, progress);
      const lightOrigin = getAILightOrigin(vw, vh);
      const gutter = Math.max(32, (vw - 1200) / 2);
      const finalScale = mobile ? Math.min(.74, (vw - 44) / 432, vh * .4 / 432) : Math.min(.8, (vw - gutter * 2 - 48) / (432 * 3), vh * .43 / 432);
      const finalWidth = 432 * finalScale;
      const miniWidth = mobile ? 432 * .23 : Math.min(184, vw * .17);
      const dockBottom = mobile ? 16 : 24;
      const chatTop = vh - (chatRef.current?.offsetHeight ?? 148) - dockBottom;
      section.style.setProperty('--ai-chat-top', `${chatTop}px`);
      section.style.setProperty('--ai-dock-bottom', `${dockBottom}px`);
      chatRef.current?.style.setProperty('--ai-prism-power', String(.35 + .5 * ramp(.04, .2, progress) * (1 - ramp(.48, .75, progress))));
      chatRef.current?.style.setProperty('--ai-prism-position', String(progress * .8));
      energyRef.current?.setAttribute('viewBox', `0 0 ${vw} ${vh}`);
      if (origin) {
        origin.setAttribute('transform', `translate(${lightOrigin.x},${lightOrigin.y})`);
        origin.style.opacity = String(reduce.matches ? 0 : ramp(.30, .365, progress) * (1 - ramp(.48, .56, progress)));
      }
      const inputHead = ramp(.035, .26, progress);
      paintEnergyStream(streams[0], [
        { x: vw * .5, y: chatTop + 20 },
        { x: vw * .68, y: vh * .68 },
        { x: sourceCenterX + 300 * entryLayout.scale, y: sourceCenterY + 175 * entryLayout.scale },
        { x: sourceCenterX + 210 * entryLayout.scale, y: sourceCenterY + 70 * entryLayout.scale },
      ], inputHead, ramp(.025, .085, progress) * (1 - ramp(.27, .35, progress)), reduce.matches);
      const focus = selectedRef.current ?? 1;

      cards.forEach((card, index) => {
        const appear = ramp(.54 + index * .009, .68 + index * .009, progress);
        const miniScale = miniWidth / 432;
        const scale = mix(miniScale, mobile && index !== focus ? .48 : finalScale, expanded) * appear;
        const miniCenterX = mobile ? vw * (.5 + (index - 1) * .22) : vw * .5 + (index - 1) * miniWidth * .86;
        const miniCenterY = vh * (mobile ? .5 : .54) + (index === 1 ? 24 : -20);
        const finalCenterX = mobile ? vw * (.5 + (index - focus) * .6) : vw * .5 + (index - 1) * finalWidth * .9;
        const finalCenterY = vh * (mobile ? index === focus ? .54 : .48 : index === 1 ? .51 : .45);
        const centerX = mix(miniCenterX, finalCenterX, expanded);
        const centerY = mix(miniCenterY, finalCenterY, expanded);
        const fan = reduce.matches ? 0 : ramp(.54, .74, progress);
        const tilt = Math.max(-1, Math.min(1, mobile ? index - focus : index - 1));
        card.style.transform = `translate3d(${centerX - 216 * scale}px, ${centerY - 216 * scale}px, 0) scale(${scale}) translate(216px,216px) perspective(1400px) rotateZ(${tilt * (mobile ? 7 : 9) * fan}deg) rotateY(${-tilt * 8 * fan}deg) rotateX(${(tilt === 0 ? 2 : 5) * fan}deg) translate(-216px,-216px)`;
        card.style.opacity = String(appear * (mobile && index !== focus ? mix(1, .38, expanded) : 1));
        card.style.visibility = appear < .005 ? 'hidden' : 'visible';
        card.style.zIndex = index === (mobile ? focus : 1) ? '3' : '2';
        const titleMorph = ramp(.74, .84, progress);
        const title = titles[index];
        const largeScale = 44 / title.fontSize;
        const titleX = (432 - title.width * largeScale) / 2;
        const titleY = (432 - title.height * largeScale) / 2;
        title.element.style.transform = `translate3d(${mix(titleX - title.x, 0, titleMorph)}px, ${mix(titleY - title.y, 0, titleMorph)}px, 0) scale(${mix(largeScale, 1, titleMorph)})`;
        card.style.setProperty('--ai-header-opacity', String(ramp(.81, .87, progress)));
        const contentOpacity = ramp(.82 + index * .006, .88 + index * .006, progress);
        card.style.setProperty('--ai-content-opacity', String(contentOpacity));
        card.style.setProperty('--ai-prism-power', String(ramp(.54 + index * .009, .66 + index * .009, progress) * (1 - ramp(.86, 1, progress))));
        card.style.setProperty('--ai-prism-position', String(clamp((progress - .54) / .46 + index * .08)));
        const transfer = ramp(.38 + index * .008, .50 + index * .008, progress);
        paintEnergyStream(streams[index + 1], [
          lightOrigin,
          { x: mix(lightOrigin.x, miniCenterX, .3), y: lightOrigin.y + 35 },
          { x: miniCenterX, y: miniCenterY - 30 },
          { x: miniCenterX, y: miniCenterY },
        ], transfer, ramp(.375 + index * .008, .41 + index * .008, progress) * (1 - ramp(.53, .59, progress)), reduce.matches);
        const seed = seeds[index];
        if (seed) {
          seed.setAttribute('transform', `translate(${miniCenterX},${miniCenterY})`);
          seed.style.opacity = String(reduce.matches ? 0 : ramp(.48 + index * .008, .51 + index * .008, progress) * (1 - ramp(.555, .64, progress)));
        }
        blocks[index].forEach((block, blockIndex) => {
          const reveal = ramp(.82 + index * .006 + blockIndex * .014, .88 + index * .006 + blockIndex * .014, progress);
          block.style.opacity = String(reveal);
          block.style.clipPath = `inset(0 ${(1 - reveal) * 100}% 0 0)`;
        });
      });
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(update); };
    refreshRef.current = queue;
    update();
    void document.fonts.ready.then(() => {
      if (!active) return;
      titles = cards.map(measureTitle);
      previousProgress = -1;
      queue();
    });
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    reduce.addEventListener('change', queue);
    return () => {
      active = false;
      refreshRef.current = null;
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
      reduce.removeEventListener('change', queue);
      visibilityObserver.disconnect();
      theatre?.style.removeProperty('--handoff-surround-opacity');
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const showCards = (index: number | null) => {
    selectedRef.current = index;
    setSelected(index);
    if (sectionRef.current) {
      if (index === null) delete sectionRef.current.dataset.aiSelected;
      else sectionRef.current.dataset.aiSelected = String(index);
    }
    refreshRef.current?.();
    const story = storyRef.current;
    if (story) {
      const target = window.scrollY + story.getBoundingClientRect().top + (story.offsetHeight - window.innerHeight) * .97;
      if (window.scrollY < target - window.innerHeight * .15) window.scrollTo({ top: target, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
  };

  return <section ref={sectionRef} className="ai-showcase" id="intelligent-ui" aria-labelledby="ai-showcase-title">
    <div className="ai-story-scroll" ref={storyRef}>
      <div className="ai-story-stage">
        <AILightField fieldRef={energyRef}/>
        {descriptions.map((description, index) => <ScrollDescription key={description.title} title={description.title} detail={description.detail} titleId={index === 0 ? 'ai-showcase-title' : undefined} heading={index === 0 ? 'h2' : 'p'} className={`ai-story-caption ai-story-caption-${index}`} rootRef={[introCopyRef, processCopyRef, resultCopyRef][index]} decorative={index !== 0}/>)}
        <div className="ai-output" aria-hidden="true">{outcomes.map((data, index) => <GeneratedCard key={data.label} data={data} index={index}/>)}</div>
        <div className="ai-chat" ref={chatRef}>
          <AIPrism/>
          <div className="ai-chat-heading"><span><Sparkles size={16}/>Ask your canvas</span><span className="ai-chat-status" ref={statusRef}>Reading Everyday Uniform</span></div>
          <div className="ai-chat-main"><span className="ai-chat-prompt">Turn Everyday Uniform into a launch plan</span><span className="ai-chat-key"><CornerDownLeft size={13}/>Enter</span><button type="button" className="ai-chat-send" onClick={() => showCards(null)} aria-label="Show the AI plan"><ArrowRight size={21}/></button></div>
          <div className="ai-chat-controls" aria-label="Explore the generated cards">{outcomes.map((data, index) => { const Icon = [AudienceIcon, CollectionIcon, LaunchIcon][index]; return <button type="button" key={data.label} onClick={() => showCards(index)} aria-pressed={selected === index}><Icon size={14}/>{data.label}</button>; })}</div>
          <div aria-hidden="true"><AIProviderMarks className="ai-chat-providers"/></div>
        </div>
        <div className="ai-story-sr-only">Chnk it AI turns the Everyday Uniform note into three expanded cards for its audience, first collection, and launch. Use the chat controls to focus a card.</div>
      </div>
    </div>
    <MCPShowcase chatRef={chatRef}/>
    <CoreFeatureRail/>
  </section>;
}
