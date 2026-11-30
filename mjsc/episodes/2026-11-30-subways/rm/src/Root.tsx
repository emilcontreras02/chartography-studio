import React from 'react';
import {Composition, Series, Still, AbsoluteFill} from 'remotion';
import {SCENES, W, H, C, Defs, MJ, Title, Grain} from './lib';
import {Cassette, Synth} from './art';
import {Hook, Intro, Tape, PostScene, Viral, Suspects, Found, Band, After, Truth, Listen, Outro} from './scenes';

const MAP: Record<string, React.FC> = {hook: Hook, intro: Intro, tape: Tape, post: PostScene, viral: Viral, suspects: Suspects, found: Found,
  band: Band, after: After, truth: Truth, listen: Listen, outro: Outro};
const TOTAL = SCENES.reduce((a, s) => a + s.frames, 0);

const Main: React.FC = () => (
  <Series>
    {SCENES.map((s) => { const Comp = MAP[s.id]; return <Series.Sequence key={s.id} durationInFrames={s.frames}><Comp /></Series.Sequence>; })}
  </Series>
);

export const Thumb: React.FC = () => (
  <AbsoluteFill style={{background: '#120c2c'}}>
    <svg width={1280} height={720} viewBox={`0 0 ${W} ${H}`}>
      <Defs />
      <rect width={W} height={H} fill="url(#nightSky)" />
      <ellipse cx={1250} cy={620} rx={800} ry={520} fill="url(#glow)" opacity={0.7} />
      <Cassette x={1300} y={640} s={2.0} rot={-8} label="?????" />
      <MJ x={380} y={1240} s={2.0} t={0.5} pose="shock" />
      <Title x={960} y={150} size={150} fill="#fff" sw={28}>17-YEAR MYSTERY</Title>
      <g transform="translate(1400,965) rotate(-3)">
        <rect x={-420} y={-72} width={840} height={144} fill={C.red} stroke="#fff" strokeWidth={8} />
        <text x={0} y={6} fontFamily="Archivo Black" fontSize={84} textAnchor="middle" dominantBaseline="middle" fill="#fff">SOLVED</text>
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
