import React from 'react';
import {Composition, Series, Still, AbsoluteFill} from 'remotion';
import {SCENES, W, H, C, Defs, MJ, Title, Grain} from './lib';
import {Street, Dancer} from './art';
import {Hook, Intro, Troffea, Spread, Context} from './scenes_a';
import {Plan, Backfire, Shrine, Truth, Why, Listen, Outro} from './scenes_b';

const MAP: Record<string, React.FC> = {hook: Hook, intro: Intro, troffea: Troffea, spread: Spread, context: Context, plan: Plan,
  backfire: Backfire, shrine: Shrine, truth: Truth, why: Why, listen: Listen, outro: Outro};
const TOTAL = SCENES.reduce((a, s) => a + s.frames, 0);

const Main: React.FC = () => (
  <Series>
    {SCENES.map((s) => { const Comp = MAP[s.id]; return <Series.Sequence key={s.id} durationInFrames={s.frames}><Comp /></Series.Sequence>; })}
  </Series>
);

export const Thumb: React.FC = () => (
  <AbsoluteFill style={{background: '#1d1410'}}>
    <svg width={1280} height={720} viewBox={`0 0 ${W} ${H}`}>
      <Defs />
      <Street t={0.3} sky="url(#fireSky)" />
      {[0, 1, 2, 3, 4].map((i) => <Dancer key={i} x={900 + i * 220} y={1000 - (i % 2) * 60} s={1.1} t={0.2 + i * 0.37} dress={i % 2 ? '#3b6fb6' : undefined} scarf={i % 2 === 1} />)}
      <rect width={W} height={330} fill="rgba(10,5,0,.55)" />
      <MJ x={380} y={1240} s={2.0} t={0.5} pose="shock" />
      <Title x={960} y={150} size={150} fill="#fff" sw={28}>DANCED TO DEATH?</Title>
      <g transform="translate(1400,965) rotate(-3)">
        <rect x={-300} y={-72} width={600} height={144} fill={C.red} stroke="#fff" strokeWidth={8} />
        <text x={0} y={6} fontFamily="Archivo Black" fontSize={84} textAnchor="middle" dominantBaseline="middle" fill="#fff">1518</text>
      </g>
    </svg>
    <Grain o={0.1} />
  </AbsoluteFill>
);

export const Root: React.FC = () => (
  <>
    <Composition id="Main" component={Main} durationInFrames={TOTAL} fps={30} width={1920} height={1080} />
    {SCENES.map((s) => <Composition key={s.id} id={'S-' + s.id} component={MAP[s.id]} durationInFrames={s.frames} fps={30} width={1920} height={1080} />)}
    <Still id="Thumb" component={Thumb} width={1280} height={720} />
  </>
);
