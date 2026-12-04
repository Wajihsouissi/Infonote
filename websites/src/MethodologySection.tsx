import { useEffect, useRef, useState, type ComponentType, type CSSProperties } from 'react';
import { ArrowRight, ArrowUpRight, FileText, RotateCcw } from '../../beta/src/shared/icons';
import { Button } from '../../beta/src/shared/ui/controls/button/Button';
import { MindMapScene } from './MindMapScene';
import { ParaScene } from './ParaScene';
import { RevealText } from './RevealText';
import { ZettelScene } from './ZettelScene';
import './methodology.css';

type Step = { title: string; detail: string; tone: string; t: number };
type Method = {
  id: string; name: string; promise: string; description: string;
  tone: string; soft: string; Scene: ComponentType<{ compact: boolean }>;
  steps: Step[]; source: string; url: string;
};

// `t` matches the moment each step happens in the scene, in seconds after the card opens.
const METHODS: Method[] = [
  {
    id: 'para', name: 'PARA', promise: 'Everything in its place.',
    description: 'Sort by how soon you’ll act. Pull in what you need, finish it, and let it move out of the way.',
    tone: 'var(--accent)', soft: 'var(--site-tone-rose)', Scene: ParaScene,
    steps: [
      { title: 'Projects', detail: 'What you’re acting on now', tone: 'var(--accent)', t: 1.9 },
      { title: 'Areas', detail: 'Ongoing, where projects begin', tone: 'var(--a-amber)', t: .2 },
      { title: 'Resources', detail: 'Useful later, pulled in when needed', tone: 'var(--a-teal)', t: .8 },
      { title: 'Archives', detail: 'Done, out of the way, still findable', tone: 'var(--a-indigo)', t: 4.9 },
    ],
    source: 'PARA, by Tiago Forte', url: 'https://fortelabs.com/blog/para/',
  },
  {
    id: 'map', name: 'Mind mapping', promise: 'Follow the thought.',
    description: 'Put one idea in the middle. Let its themes branch out, then give every branch room to grow.',
    tone: 'var(--a-azure)', soft: 'var(--site-tone-azure)', Scene: MindMapScene,
    steps: [
      { title: 'Start in the center', detail: 'One idea, in a few words', tone: 'var(--a-azure)', t: 0 },
      { title: 'Branch out', detail: 'Give every theme its own line', tone: 'var(--a-azure)', t: .45 },
      { title: 'Go deeper', detail: 'Add detail where it matters', tone: 'var(--a-azure)', t: 1.35 },
    ],
    source: 'About mind mapping', url: 'https://www.mindmapping.com/mind-map',
  },
  {
    id: 'zettel', name: 'Zettelkasten', promise: 'One idea leads to another.',
    description: 'Keep each thought on its own note, in your own words. Link it to what you know and find what grows between them.',
    tone: 'var(--a-violet)', soft: 'var(--site-tone-violet)', Scene: ZettelScene,
    steps: [
      { title: 'One idea per note', detail: 'Written in your own words', tone: 'var(--a-violet)', t: 1.35 },
      { title: 'A lasting address', detail: 'So any note can be found again', tone: 'var(--a-violet)', t: 2.7 },
      { title: 'Link what you know', detail: 'New ideas grow between notes', tone: 'var(--a-violet)', t: 3.05 },
    ],
    source: 'About Zettelkasten', url: 'https://zettelkasten.de/introduction/',
  },
];

function useMedia(query: string) {
  const [matches, setMatches] = useState(() => matchMedia(query).matches);
  useEffect(() => {
    const media = matchMedia(query);
    const update = () => setMatches(media.matches);
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, [query]);
  return matches;
}

function storyOf(section: HTMLElement | null | undefined) {
  return section?.getAnimations({ subtree: true }).filter((animation): animation is CSSAnimation => animation instanceof CSSAnimation) ?? [];
}

export function MethodologySection({ onStart }: { onStart: () => void }) {
  const compact = useMedia('(max-width:680px)');
  const reduced = useMedia('(prefers-reduced-motion: reduce)');
  const sectionsRef = useRef<(HTMLElement | null)[]>([]);
  const playedRef = useRef<boolean[]>(METHODS.map(() => false));

  // Text uses the site's shared scroll/blur reveal. Only illustration timelines
  // are controlled here, and each starts when its canvas reaches the viewport.
  useEffect(() => {
    if (reduced) return;
    const sections = sectionsRef.current;
    sections.forEach((section, index) => {
      storyOf(section).forEach(animation => {
        if (playedRef.current[index]) animation.finish();
        else { animation.currentTime = 0; animation.pause(); }
      });
    });
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const index = sections.findIndex(section => section?.querySelector('.mdeck-canvas') === entry.target);
        if (index < 0 || playedRef.current[index]) return;
        playedRef.current[index] = true;
        storyOf(sections[index]).forEach(animation => { animation.currentTime = 0; animation.play(); });
      });
    }, { threshold: .25 });
    sections.forEach(section => {
      const canvas = section?.querySelector('.mdeck-canvas');
      if (canvas) observer.observe(canvas);
    });
    return () => observer.disconnect();
  }, [compact, reduced]);

  function replay(index: number) {
    playedRef.current[index] = true;
    storyOf(sectionsRef.current[index]).forEach(animation => { animation.currentTime = 0; animation.play(); });
  }

  return <section className="methods-section page-section" id="methods" aria-labelledby="methods-title">
    <div className="methods-opening section-heading">
      <RevealText as="h2" id="methods-title">Your mind.<br/>Your method.</RevealText>
      <RevealText as="p">There’s more than one way to think in chunks. Find the method that feels like you.</RevealText>
    </div>

    <div className="method-sections">
      {METHODS.map((method, index) => {
        const { Scene } = method;
        return <section key={method.id} ref={element => { sectionsRef.current[index] = element; }} className="method-section" id={`method-${method.id}`} aria-labelledby={`method-${method.id}-title`}
          style={{ '--method': method.tone, '--method-soft': method.soft } as CSSProperties}>
          <header className="method-heading">
            <RevealText as="h3" id={`method-${method.id}-title`}>{method.name}</RevealText>
            <div className="method-heading-copy">
              <RevealText as="p" className="method-promise">{method.promise}</RevealText>
              <RevealText as="p" className="method-description">{method.description}</RevealText>
            </div>
          </header>
          <div className="feature-card mdeck-body">
            <div className="mdeck-copy">
              <ol className="mdeck-steps">
                {method.steps.map(step => <li key={step.title} className="mdeck-step" style={{ '--tone': step.tone, '--t': `${step.t}s` } as CSSProperties}>
                  <span className="mdeck-step-mark" aria-hidden="true"/>
                  <span><strong>{step.title}</strong><small>{step.detail}</small></span>
                </li>)}
              </ol>
              <div className="mdeck-footer"><a href={method.url} target="_blank" rel="noreferrer">{method.source}<ArrowUpRight size={14}/></a></div>
            </div>
            <div className="mdeck-canvas">
              <div className="mdeck-scene-bar"><span><FileText size={14} aria-hidden="true"/>Everyday uniform</span><button type="button" className="mdeck-replay" onClick={() => replay(index)} aria-label={`Replay the ${method.name} illustration`}><RotateCcw size={13}/>Replay</button></div>
              <div className="mdeck-drawing"><Scene compact={compact}/></div>
            </div>
          </div>
        </section>;
      })}
    </div>

    <div className="methods-closing"><RevealText as="h3">Find your own way in.</RevealText><Button variant="primary" size="lg" onClick={onStart} trailingIcon={<ArrowRight size={17}/>}>Start your canvas</Button></div>
  </section>;
}
