import React from 'react';
import {Composition, Series, Still, AbsoluteFill} from 'remotion';
import {SCENES, W, H, C, Defs, MJ, Title, Grain} from './lib';
import {Bar, SingBox, PHFlag, JapanFlag} from './art';
import {Hook, Intro, Word, Negishi, Inoue, Juke} from './scenes_a';
import {NoPatent, Rosario, Court, Truth, Listen, Outro} from './scenes_b';

const MAP: Record<string, React.FC> = {hook: Hook, intro: Intro, word: Word, negishi: Negishi, inoue: Inoue, juke: Juke,
  nopatent: NoPatent, rosario: Rosario, court: Court, truth: Truth, listen: Listen, outro: Outro};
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
      <Bar t={0.3} />
      <SingBox x={1250} y={700} s={0.8} t={0.3} play={1} label="SING-ALONG" />
      <JapanFlag x={1600} y={1060} s={0.6} t={0} /><PHFlag x={760} y={1060} s={0.6} t={0} />
      <rect width={W} height={330} fill="rgba(10,5,0,.55)" />
      <MJ x={380} y={1240} s={2.0} t={0.5} pose="shock" />
      <Title x={960} y={150} size={150} fill="#fff" sw={28}>WHO INVENTED IT?</Title>
      <g transform="translate(1400,965) rotate(-3)">
        <rect x={-300} y={-72} width={600} height={144} fill={C.red} stroke="#fff" strokeWidth={8} />
        <text x={0} y={6} fontFamily="Archivo Black" fontSize={84} textAnchor="middle" dominantBaseline="middle" fill="#fff">KARAOKE</text>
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
