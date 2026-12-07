import React from 'react';
import {Composition, Series, Still, AbsoluteFill} from 'remotion';
import {SCENES, W, H, C, Defs, MJ, Title, Grain} from './lib';
import {Cake, CopyMark} from './art';
import {Hook, Intro, Sisters, Words, Broadway, Copyright} from './scenes_a';
import {Money, Lawsuit, Ruling, Settle, Truth, Listen, Outro} from './scenes_b';

const MAP: Record<string, React.FC> = {hook: Hook, intro: Intro, sisters: Sisters, words: Words, broadway: Broadway, copyright: Copyright,
  money: Money, lawsuit: Lawsuit, ruling: Ruling, settle: Settle, truth: Truth, listen: Listen, outro: Outro};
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
      <rect width={W} height={H} fill="#2b2a5c" />
      <Cake x={1250} y={1020} s={1.15} t={0.3} glow={0.7} />
      <CopyMark x={1650} y={560} s={0.9} rot={-10} />
      <rect width={W} height={330} fill="rgba(10,5,0,.55)" />
      <circle cx={380} cy={800} r={300} fill="#f0a35c" stroke={C.ink} strokeWidth={8} />
      <MJ x={380} y={1240} s={2.0} t={0.5} pose="shock" />
      <Title x={960} y={150} size={140} fill="#fff" sw={28}>THEY OWNED IT?!</Title>
      <g transform="translate(1400,985) rotate(-3)">
        <rect x={-320} y={-72} width={640} height={144} fill={C.red} stroke="#fff" strokeWidth={8} />
        <text x={0} y={6} fontFamily="Archivo Black" fontSize={76} textAnchor="middle" dominantBaseline="middle" fill="#fff">$2M A YEAR</text>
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
