import { setIllustrationPaused } from './illustration-motion';
import { RevealText } from './RevealText';
import { useEffect, useRef, useState } from 'react';
import { AppWindow, ArrowUpRight, Layers, LayoutGrid, Lock, Play, Search, User } from '../../beta/src/shared/icons';
import { BoardVisual, CollaborationVisual, IntelligentVisual, LocalVisual, NestedVisual } from './FeatureIllustrations';
import { FormattingVisual, SearchVisual, ViewsVisual } from './FeatureExtras';
import { FeatureGhostIcon } from './FeatureGhostIcon';
import './feature-bento.css';

const CONTENT_TYPES = ['Notes', 'Images', 'Videos', 'Tables', 'Code', 'Links', 'Files', 'Checklists', 'Galleries', 'Quotes', 'Callouts', 'Toggles', 'Columns', 'Headings', 'Bullet lists', 'Numbered lists', 'Color palettes', 'AI blocks'];

function ContentMarquee() {
  const [paused, setPaused] = useState(false);
  return <div className="feature-collection-rail" role="region" aria-label="Content types you can bring together" data-paused={paused || undefined}>
    <div className="feature-marquee-window"><div className="bento-motion feature-marquee-track">
      {[false, true].map(duplicate => <div key={String(duplicate)} className="feature-marquee-group" role="list" aria-hidden={duplicate || undefined}>{CONTENT_TYPES.map(type => <span key={type} role="listitem">{type}</span>)}</div>)}
    </div></div>
    <button className="feature-marquee-toggle" type="button" aria-label={paused ? 'Resume scrolling content types' : 'Pause scrolling content types'} aria-pressed={paused} onClick={event => {setIllustrationPaused(event.currentTarget.closest('.feature-collection-rail'),!paused);setPaused(value => !value);}}>{paused ? <Play size={14}/> : <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>}</button>
  </div>;
}

export function FeatureBento() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const section = ref.current;
    if (!section) return;
    const cards = section.querySelectorAll('.feature-card, .feature-collection-rail');
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      entry.target.toggleAttribute('data-in-view', entry.isIntersecting);
      if (entry.isIntersecting) entry.target.setAttribute('data-revealed', '');
    }), { threshold: .15 });
    cards.forEach(card => observer.observe(card));
    const syncVisibility = () => section.toggleAttribute('data-motion-paused', document.hidden);
    syncVisibility();
    document.addEventListener('visibilitychange', syncVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', syncVisibility);
    };
  }, []);

  return <section ref={ref} className="feature-section page-section" id="dashboard" aria-labelledby="features-title">
    <div className="section-heading"><RevealText as="h2" id="features-title">Built around your ideas.</RevealText><RevealText as="p">Keep your work close, give it depth, and make it do more.</RevealText></div>
    <div className="feature-bento-grid">
      <article className="feature-card feature-local"><div className="feature-copy"><RevealText as="h3">Your work. On your device.</RevealText><RevealText as="p">Local-first saving keeps your notes and canvases close, ready for your next thought.</RevealText></div><FeatureGhostIcon icon={Lock}/><div className="feature-art"><LocalVisual/></div></article>
      <article className="feature-card feature-intelligent"><div className="feature-copy"><RevealText as="h3">A note that can do more.</RevealText><RevealText as="p">Turn a prompt into a working chart, tool, or interface inside your note.</RevealText></div><FeatureGhostIcon icon={AppWindow}/><div className="feature-art"><IntelligentVisual/></div></article>
      <article className="feature-card feature-nested"><FeatureGhostIcon icon={Layers}/><div className="feature-art"><NestedVisual/></div><div className="feature-copy"><RevealText as="h3">There’s more inside.</RevealText><RevealText as="p">Open a card into its own canvas. Follow an idea deeper, then find your way back.</RevealText></div></article>
      <article className="feature-card feature-future feature-board"><FeatureGhostIcon icon={LayoutGrid}/><span className="feature-coming">Coming soon</span><div className="feature-art"><BoardVisual/></div><div className="feature-copy"><RevealText as="h3">Board planning</RevealText><RevealText as="p">A new way to move ideas from a thought to a plan.</RevealText></div></article>
      <article className="feature-card feature-future feature-collaboration"><FeatureGhostIcon icon={User}/><span className="feature-coming">Coming soon</span><div className="feature-art"><CollaborationVisual/></div><div className="feature-copy"><RevealText as="h3">Collaboration</RevealText><RevealText as="p">Make room for other minds in the same creative space.</RevealText></div></article>
      <article className="feature-card feature-search"><div className="feature-copy"><RevealText as="h3">Find the thought. Follow the thread.</RevealText><RevealText as="p">Search your notes and their contents. Find your way back to the right canvas.</RevealText></div><FeatureGhostIcon icon={Search}/><div className="feature-art"><SearchVisual/></div></article>
      <article className="feature-card feature-mini feature-formatting"><div className="feature-art"><FormattingVisual/></div><div className="feature-copy"><RevealText as="h3">Rich text</RevealText><RevealText as="p">Make it yours.</RevealText></div></article>
      <article className="feature-card feature-mini feature-views"><div className="feature-art"><ViewsVisual/></div><div className="feature-copy"><RevealText as="h3">Five views.</RevealText><RevealText as="p">One note.</RevealText></div></article>
      <ContentMarquee/>
    </div>
    <div className="feature-roadmap"><div className="feature-copy"><RevealText as="h3">A few things worth knowing.</RevealText><RevealText as="p">Find a little clarity before you start.</RevealText></div><a className="feature-roadmap-link" href="#next"><span>Explore the questions</span><span className="feature-roadmap-arrow"><ArrowUpRight size={20}/></span></a></div>
  </section>;
}

