import React from 'react';
import { Composition, Series } from 'remotion';
import { S01, S02, S03, S04 } from './scenesA';
import { S05, S06, S07 } from './scenesB';
import { S08, S09, S10, S11 } from './scenesC';

/* The whole film: 11 scenes, 4800 frames, 2:40 at 30 fps. */
export const SCENES = [
  ['S01-idea', S01, 210],
  ['S02-problem', S02, 540],
  ['S03-turn', S03, 150],
  ['S04-collect', S04, 450],
  ['S05-shape', S05, 600],
  ['S06-mindmap', S06, 660],
  ['S07-deeper', S07, 600],
  ['S08-focus', S08, 360],
  ['S09-ai', S09, 690],
  ['S10-journey', S10, 300],
  ['S11-end', S11, 240],
];
const TOTAL = SCENES.reduce((n, s) => n + s[2], 0);

const Promo = () => (
  <Series>
    {SCENES.map(([id, C, d]) => (
      <Series.Sequence key={id} durationInFrames={d}><C dur={d} /></Series.Sequence>
    ))}
  </Series>
);

export const Root = () => (
  <>
    <Composition id="Promo" component={Promo} durationInFrames={TOTAL} fps={30} width={1920} height={1080} />
    {SCENES.map(([id, C, d]) => (
      <Composition key={id} id={id} component={C} durationInFrames={d} fps={30} width={1920} height={1080} defaultProps={{ dur: d }} />
    ))}
  </>
);
