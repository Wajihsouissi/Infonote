import { memo, type CSSProperties } from 'react';
import './journey-caption.css';

type Placement = 'left' | 'bottom-left' | 'bottom-right' | 'top-left' | 'top-right' | 'top' | 'right';

const captions: { title: string; detail: string; placement: Placement }[] = [
  { title: 'Map your first idea.', detail: 'Words, tasks, and a reference. All connected.', placement: 'left' },
  { title: 'Bring the pieces together.', detail: 'Your connected blocks become one organized note.', placement: 'top' },
  { title: 'Add more. Keep it together.', detail: 'Build beside your card, then bring the references inside.', placement: 'top' },
  { title: 'Write beside the canvas.', detail: 'Side peek keeps the bigger picture close.', placement: 'left' },
  { title: 'Bring one note into focus.', detail: 'Center peek. The same note, a little closer.', placement: 'bottom-left' },
  { title: 'Focus in fullscreen.', detail: 'A spacious writing view. Your notes still at hand.', placement: 'bottom-left' },
  { title: 'Build it with blocks.', detail: 'Headings, checklists, images, and tables. All in one note.', placement: 'top-left' },
  { title: 'Make every detail yours.', detail: 'Rearrange blocks. Style your words. Highlight what matters.', placement: 'bottom-left' },
  { title: 'Keep your references together.', detail: 'A gallery for the images behind the idea.', placement: 'top-left' },
  { title: 'Find the right colors.', detail: 'Build a palette alongside your references.', placement: 'bottom-left' },
  { title: 'Two notes. One workspace.', detail: 'Slide a second note into view. Keep your place in the first.', placement: 'top-left' },
  { title: 'Give your plan some structure.', detail: 'Quotes, callouts, lists, and toggles. One block at a time.', placement: 'bottom-left' },
  { title: 'Make room for what comes next.', detail: 'Keep the next page connected to the plan.', placement: 'top-left' },
  { title: 'Bring the idea back.', detail: 'Everyday Uniform returns to the canvas, then unfolds.', placement: 'top' },
  { title: 'Let the note unfold.', detail: 'The same content. Room to see how it connects.', placement: 'top' },
  { title: 'Give every element room.', detail: 'Bring your tasks and visual references into the map.', placement: 'top' },
  { title: 'Connect the finer details.', detail: 'Materials and colors stay part of the same idea.', placement: 'top' },
  { title: 'One idea. Every piece connected.', detail: 'Your note becomes an organized mind map.', placement: 'top' },
];

const clamp = (value: number) => Math.max(0, Math.min(1, value));
const ease = (value: number) => { const n = clamp(value); return 1 - (1 - n) ** 3; };
const ramp = (start: number, end: number, value: number) => ease((value - start) / (end - start));

export const JourneyCaption = memo(function JourneyCaption({ stage, progress, mobile = false }: { stage: number; progress: number; mobile?: boolean }) {
  const caption = captions[stage];
  if (!caption) return null;
  const words = caption.title.split(' ');
  const hold = mobile || stage === captions.length - 1;
  const exit = hold ? 0 : ramp(.8, 1, progress);
  const presence = ramp(.01, .12, progress) * (1 - exit);
  return <div className={`journey-caption${mobile ? ' journey-caption-mobile' : ''}`} data-placement={caption.placement} data-lane={stage >= 5 && stage <= 12 ? 'workspace' : undefined} aria-hidden="true" style={{ '--caption-presence': presence } as CSSProperties}>
    <div className="journey-caption-copy">
      <p className="journey-caption-title">{words.map((word, index) => {
        const offset = index * Math.min(.025, .16 / Math.max(1, words.length - 1));
        const enter = ramp(.025 + offset, .18 + offset, progress);
        const leave = hold ? 0 : ramp(.78 + offset * .25, .95 + offset * .25, progress);
        return <span className="journey-caption-word" key={`${stage}-${index}`} style={{ '--word-enter': enter, '--word-exit': leave } as CSSProperties}>{word}{index < words.length - 1 ? '\u00a0' : ''}</span>;
      })}</p>
      <p className="journey-caption-detail" style={{ '--detail-presence': ramp(.2, .38, progress) * (1 - exit) } as CSSProperties}>{caption.detail}</p>
    </div>
  </div>;
});
