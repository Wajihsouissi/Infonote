import { useEffect, useRef, type CSSProperties } from 'react';
import { ArrowUpRight, Sparkles } from '../../beta/src/shared/icons';
import { Button } from '../../beta/src/shared/ui/controls/button/Button';
import './closing-section.css';

function ClosingWords({ text, offset = 0 }: { text: string; offset?: number }) {
  return <>{text.split(' ').map((word, i) => <span key={i}><span className="closing-reveal-word" style={{ '--word-delay': `${offset + i * 55}ms` } as CSSProperties}>{word}</span>{' '}</span>)}</>;
}

export function ClosingSection({ onJoinWaitlist }: { onJoinWaitlist: () => void }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        element.setAttribute('data-arrived', '');
        observer.disconnect();
      }
    }, { threshold: .25 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return <section className="closing-section page-section" id="your-next-idea" aria-labelledby="closing-title" ref={ref}>
    <h2 id="closing-title"><ClosingWords text="Big things start"/><br/><ClosingWords text="with a little what if." offset={165}/></h2>
    <p className="closing-description"><ClosingWords text="Give your next idea a little room to grow." offset={360}/></p>
    <div className="closing-action">
      <Button variant="primary" size="lg" onClick={onJoinWaitlist} trailingIcon={<ArrowUpRight size={17}/>}>Join the waitlist</Button>
      <span className="closing-free">Free to join. Free to use.</span>
    </div>
  </section>;
}

/** The footer resolves scattered letters and note fragments as it enters view. */
export function SiteFooter() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, visible = false;
    const paint = () => {
      frame = 0;
      const rect = root.getBoundingClientRect();
      const progress = media.matches ? 1 : Math.max(0, Math.min(1, (innerHeight - rect.top) / Math.min(rect.height, innerHeight)));
      const eased = progress * progress * (3 - 2 * progress);
      root.style.setProperty('--footer-progress', eased.toFixed(4));
      root.style.setProperty('--footer-scatter', (1 - eased).toFixed(4));
    };
    const queue = () => { if (visible && !frame) frame = requestAnimationFrame(paint); };
    const observer = new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting;
      if (visible) queue();
    }, { rootMargin: '80px 0px' });
    observer.observe(root);
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    media.addEventListener('change', paint);
    paint();
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
      media.removeEventListener('change', paint);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return <footer className="closing-footer" ref={ref}>
    <div className="footer-last-thought">
      <p className="footer-thought-left">Think in pieces.</p>
      <a className="footer-signature" href="#top" aria-label="Chnk it, back to top">
        <span className="footer-collect-mark" aria-hidden="true">
          <span className="footer-note-fragment footer-note-one"/>
          <span className="footer-note-fragment footer-note-two"/>
          <span className="footer-note-fragment footer-note-three"/>
          <span className="footer-mark-face"><Sparkles size={27}/></span>
        </span>
        <span className="footer-signature-letters" aria-hidden="true">{Array.from('Chnk it').map((letter, i) => <span key={i} className="footer-letter" style={{ '--letter-x': `${(i - 3) * 12}px`, '--letter-y': `${[14, -12, 20, -16, 0, 12, -10][i]}px`, '--letter-turn': `${[ -9, 7, -5, 6, 0, -8, 8][i]}deg` } as CSSProperties}>{letter === ' ' ? '\u00a0' : letter}</span>)}</span>
      </a>
      <p className="footer-thought-right">Keep the whole picture.</p>
      <svg className="footer-thread" viewBox="0 0 1100 110" preserveAspectRatio="none" aria-hidden="true"><path d="M150 56H240C285 56 285 84 330 84H770C815 84 815 56 860 56H950" pathLength="1"/><circle cx="150" cy="56" r="2"/><circle cx="950" cy="56" r="2"/></svg>
    </div>
    <div className="footer-navigation-row">
      <nav aria-label="Footer navigation"><a href="#journey">The journey</a><a href="#methods">Your method</a><a href="#next">FAQ</a><a href="#pricing">Pricing</a></nav>
      <a className="footer-back-top" href="#top">Back to the first thought <ArrowUpRight size={15}/></a>
    </div>
    <div className="closing-footer-bottom"><span>© {new Date().getFullYear()} Chnk it</span><span>A little space. A world of possibilities.</span></div>
  </footer>;
}
