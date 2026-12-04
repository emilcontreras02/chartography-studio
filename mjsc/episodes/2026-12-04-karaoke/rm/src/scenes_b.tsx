import React from 'react';
import {C, FONT, W, H, Stage, Defs, MJ, Stick, Title, Tag, Note, Mark, cue, useT, usePop, prog, clamp, wob, talkAt, rnd} from './lib';
import {DateCard, Bubble, Candle, Plane, Cassette, HandMic, EightTrack, SingBox, PatentDoc, Gavel, Trophy, JapanFlag, PHFlag, Bar, SingScreen} from './art';
import {fr, useVis, Halo, Panel, Stripes, Singer} from './scenes_a';
import mcue from './music_cue.json';

/** generic magazine (no logo) */
const Magazine: React.FC<{x: number; y: number; s?: number; rot?: number; year?: string}> = ({x, y, s = 1, rot = 0, year = ''}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-190} y={-250} width={380} height={500} fill="rgba(0,0,0,.3)" transform="translate(10,12)" />
    <rect x={-190} y={-250} width={380} height={500} fill="#f6f1e6" stroke={C.ink} strokeWidth={8} />
    <rect x={-190} y={-250} width={380} height={500} fill="none" stroke={C.red} strokeWidth={22} />
    <text x={0} y={-180} fontFamily={FONT.title} fontSize={44} textAnchor="middle" dominantBaseline="middle" fill={C.ink}>MAGAZINE</text>
    <circle cx={0} cy={0} r={90} fill={C.cream} stroke={C.ink} strokeWidth={6} />
    <circle cx={-28} cy={-10} r={8} fill={C.ink} /><circle cx={28} cy={-10} r={8} fill={C.ink} /><path d="M -26 30 q 26 20 52 0" stroke={C.ink} strokeWidth={6} fill="none" />
    <text x={0} y={180} fontFamily={FONT.title} fontSize={56} textAnchor="middle" dominantBaseline="middle" fill={C.ink}>{year}</text>
  </g>
);
/** courthouse with columns (generic) */
const Courthouse: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M -360 -420 L 0 -560 L 360 -420 Z" fill="#efe6cf" stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
    <rect x={-360} y={-420} width={720} height={50} fill="#e2d6b8" stroke={C.ink} strokeWidth={7} />
    <text x={0} y={-392} fontFamily={FONT.title} fontSize={34} textAnchor="middle" dominantBaseline="middle" fill={C.ink}>COURT</text>
    {[-280, -140, 0, 140, 280].map((cx) => <rect key={cx} x={cx - 30} y={-370} width={60} height={330} fill="#f6f1e6" stroke={C.ink} strokeWidth={6} />)}
    <rect x={-400} y={-40} width={800} height={40} fill="#e2d6b8" stroke={C.ink} strokeWidth={7} />
  </g>
);
/** hairbrush "microphone" */
const Hairbrush: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-16} y={-10} width={32} height={150} rx={14} fill="#c4572e" stroke={C.ink} strokeWidth={6} />
    <ellipse cx={0} cy={-70} rx={50} ry={70} fill="#e8562a" stroke={C.ink} strokeWidth={7} />
    {Array.from({length: 9}).map((_, i) => <circle key={i} cx={-24 + (i % 3) * 24} cy={-110 + Math.floor(i / 3) * 36} r={6} fill={C.ink} />)}
  </g>
);

/* ===================== NOPATENT ===================== */
export const NoPatent: React.FC = () => {
  const t = useT(); const pop = usePop(); const id = 'nopatent'; const k = (n: string) => cue(id, n); const vis = useVis(id);
  const A = vis('twist', 'inventor'), B = vis('inventor', 'honors'), Cc = vis('honors', 'harvard'), D = vis('harvard');
  return (
    <Stage frames={fr(id)} bg="#1d1410" zoom={[1, 1.04]}>
      <Defs />
      <g opacity={A}>
        <rect width={W} height={H} fill="url(#darkBg)" />
        <Title x={960} y={120} size={96} s={pop(k('twist'))} fill={C.fire2}>THE TWIST</Title>
        <PatentDoc x={480} y={600} s={0.85 * pop(k('never'))} rot={-5} title="PATENT" stamp={0} />
        <g opacity={prog(t, k('never'), 0.3)}><Mark x={480} y={580} s={2 * pop(k('never') + 0.2)} /></g>
        <g opacity={prog(t, k('brother'), 0.3)}>
          <Stick x={1150} y={980} s={1.3} t={t} arms={[[30, 10], [120, -10]]} head="#f3e2bd" />
          <Bubble x={1200} y={400} w={480} text="PATENT IT!" s={pop(k('brother'))} size={56} tail="l" fill={C.fire2} />
          <Tag x={1150} y={560} text="his brother-in-law" s={pop(k('brother') + 0.2)} size={48} />
        </g>
        <g opacity={prog(t, k('nothing'), 0.3)}>
          <Stick x={1600} y={980} s={1.3} t={t} arms={[[70, 95], [70, 95]]} flip />
          <Tag x={1560} y={720} text="'nothing will come of it'" s={pop(k('nothing'))} size={46} rot={3} />
        </g>
      </g>
      <g opacity={B}>
        <Stripes t={t} fill="#2b2a5c" stripe="#3a3a7a" />
        <Title x={960} y={130} size={80} s={pop(k('inventor'))} fill={C.cream}>"NOT AN INVENTOR"</Title>
        <g opacity={prog(t, k('combined'), 0.3)}>
          <EightTrack x={320} y={560} s={1.0 * pop(k('combined'))} label="stereo" />
          <Title x={520} y={560} size={90} fill={C.cream}>+</Title>
          <Panel x={700} y={560} w={170} h={190} s={pop(k('combined') + 0.15)} fill="#cfc6b0"><rect x={-12} y={-55} width={24} height={55} rx={8} fill="#111" /></Panel>
          <Title x={880} y={560} size={90} fill={C.cream}>+</Title>
          <Panel x={1060} y={560} w={190} h={210} s={pop(k('combined') + 0.3)} fill="#3a3a44"><circle r={60} fill="#55556a" stroke={C.ink} strokeWidth={6} /></Panel>
          <Title x={1240} y={560} size={90} fill={C.cream}>=</Title>
          <SingBox x={1540} y={600} s={0.5 * pop(k('combined') + 0.45)} t={t} label="KARAOKE" play={1} mic={false} />
          <Tag x={960} y={920} text="he just combined things that already existed" s={pop(k('combined') + 0.6)} size={52} fill={C.fire2} />
        </g>
      </g>
      <g opacity={Cc}>
        <rect width={W} height={H} fill="#e9c98f" />
        <Title x={960} y={120} size={90} s={pop(k('honors'))} fill={C.ink} stroke={C.cream} sw={6}>AND STILL, THE HONORS</Title>
        <g opacity={prog(t, k('time'), 0.3)}><Magazine x={560} y={600} s={0.95 * pop(k('time'))} rot={-4} year="1999" /></g>
        <g opacity={prog(t, k('influential'), 0.3)}>
          <Panel x={1300} y={560} w={820} h={300} s={pop(k('influential'))}>
            <Title x={0} y={-90} size={46} fill={C.red} stroke={C.cream} sw={2}>TIME MAGAZINE, 1999</Title>
            <Title x={0} y={0} size={52} fill={C.ink} stroke={C.cream} sw={2}>MOST INFLUENTIAL ASIANS</Title>
            <Title x={0} y={80} size={52} fill={C.ink} stroke={C.cream} sw={2}>OF THE CENTURY</Title>
          </Panel>
        </g>
      </g>
      <g opacity={D}>
        <rect width={W} height={H} fill="#2b2a5c" />
        <circle cx={480} cy={560} r={360} fill="url(#softglow)" opacity={0.5} />
        <Trophy x={480} y={820} s={1.3 * pop(k('harvard'))} label="2004" />
        <Tag x={480} y={180} text="Harvard, 2004" s={pop(k('harvard'))} size={60} />
        <g opacity={prog(t, k('ig'), 0.3)}><Title x={1300} y={200} size={84} s={pop(k('ig'))} fill={C.fire2}>IG NOBEL</Title><Title x={1300} y={310} size={84} s={pop(k('ig') + 0.1)} fill={C.fire2}>PEACE PRIZE</Title></g>
        <g opacity={prog(t, k('reason'), 0.3)}>
          <Panel x={1300} y={680} w={920} h={420} s={pop(k('reason'))}>
            <text x={0} y={-150} fontFamily={FONT.hand} fontWeight={700} fontSize={50} textAnchor="middle" fill={C.red}>the official reason:</text>
            {['"for inventing karaoke, thereby', 'providing an entirely new way', 'for people to learn to', 'tolerate each other"'].map((ln, i) => (
              <text key={i} x={0} y={-70 + i * 70} fontFamily={FONT.body} fontWeight={800} fontSize={46} textAnchor="middle" fill={C.ink} opacity={prog(t, k('reason') + 0.6 + i * 1.1, 0.4)}>{ln}</text>
            ))}
          </Panel>
        </g>
      </g>
    </Stage>
  );
};

/* ===================== ROSARIO ===================== */
export const Rosario: React.FC = () => {
  const t = useT(); const pop = usePop(); const id = 'rosario'; const k = (n: string) => cue(id, n); const vis = useVis(id);
  const A = vis('fly', 'year'), B = vis('year', 'unlike'), Cc = vis('unlike');
  const fly = prog(t, k('fly') - 0.3, 2.2);
  return (
    <Stage frames={fr(id)} bg="#1d1410" zoom={[1, 1.04]}>
      <Defs />
      <g opacity={A}>
        <rect width={W} height={H} fill="url(#daySky)" />
        <rect x={0} y={900} width={W} height={180} fill="#6f9a4a" stroke={C.ink} strokeWidth={6} />
        <g opacity={1 - prog(t, k('meet') + 0.4, 0.4)}><Plane x={-300 + fly * 2500} y={300 - fly * 60} s={1.0} color="#f6f1e6" /></g>
        <PHFlag x={200} y={920} s={1.0} t={t} />
        <Title x={1050} y={150} size={84} s={pop(k('fly'))} fill={C.cream}>MEANWHILE, THE PHILIPPINES</Title>
        <g opacity={prog(t, k('meet'), 0.3)}>
          <Halo x={760} y={640} r={240} />
          <Stick x={760} y={940} s={1.5} t={t} arms={[[60, -10], [20, 10]]} />
          <Tag x={760} y={330} text="Roberto del Rosario" s={pop(k('meet'))} size={66} />
        </g>
        <g opacity={prog(t, k('trebel'), 0.3)}><Tag x={1450} y={460} text="president, Trebel Music Corporation" s={pop(k('trebel'))} size={46} rot={3} /></g>
        <g opacity={prog(t, k('school'), 0.3)}><Tag x={1450} y={640} text="ran a singing school" s={pop(k('school'))} size={56} rot={-2} fill={C.fire2} /></g>
      </g>
      <g opacity={B}>
        <rect width={W} height={H} fill="#f3e2bd" />
        <rect x={140} y={120} width={620} height={330} rx={14} fill="#2f4a3a" stroke={C.ink} strokeWidth={10} />
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M 180 ${180 + i * 50} L 720 ${180 + i * 50}`} stroke="#e8e2d0" strokeWidth={3} opacity={0.7} />)}
        {[0, 1, 2].map((i) => <Note key={i} x={260 + i * 170} y={250 + (i % 2) * 60} s={0.9} fill="#e8e2d0" />)}
        <DateCard x={1450} y={220} top="THE PHILIPPINES" big="1975" s={pop(k('year')) * 0.7} rot={3} />
        <SingBox x={960} y={640} s={0.62 * pop(k('aid'))} t={t} label={t > k('later') ? 'SING-ALONG SYSTEM' : 'ONE-MAN COMBO'} color="#2f5fa8" play={prog(t, k('students'), 0.4)} />
        <g opacity={prog(t, k('aid'), 0.3)}><Tag x={960} y={1010} text="a teaching aid for his students" s={pop(k('aid'))} size={50} /></g>
        <g opacity={prog(t, k('students'), 0.3)}>{[0, 1, 2].map((i) => <Singer key={i} x={[260, 1560, 1780][i]} y={980} s={1.0} t={t + i * 0.3} flip={i > 0} head={i % 2 ? '#f3e2bd' : C.cream} />)}</g>
        <g opacity={prog(t, k('combo'), 0.3) * (1 - prog(t, k('later') - 0.2, 0.3))}><Title x={1450} y={480} size={64} s={pop(k('combo'))} fill={C.red} stroke="#fff" sw={10}>"ONE-MAN COMBO"</Title></g>
        <g opacity={prog(t, k('later'), 0.3)}><Title x={1450} y={480} size={60} s={pop(k('later'))} fill={C.red} stroke="#fff" sw={10}>SING-ALONG SYSTEM</Title></g>
      </g>
      <g opacity={Cc}>
        <rect width={W} height={H} fill="url(#darkBg)" />
        <Title x={960} y={120} size={84} s={pop(k('unlike'))} fill={C.cream}>UNLIKE THE JAPANESE INVENTORS...</Title>
        <g opacity={1 - prog(t, k('y83') - 0.3, 0.3)}><SingBox x={960} y={680} s={0.55 * pop(k('unlike'))} t={t} label="SING-ALONG SYSTEM" color="#2f5fa8" mic={false} /></g>
        <g opacity={prog(t, k('patented'), 0.3)}><Title x={960} y={240} size={100} s={pop(k('patented'))} fill={C.fire2}>HE PATENTED IT</Title></g>
        <g opacity={prog(t, k('y83'), 0.3)}><PatentDoc x={560} y={640} s={0.72 * pop(k('y83'))} rot={-6} title="PATENT" year="1983" stamp={pop(k('y83') + 0.4)} /></g>
        <g opacity={prog(t, k('y86'), 0.3)}><PatentDoc x={1000} y={660} s={0.72 * pop(k('y86'))} rot={5} title="PATENT" year="1986" stamp={pop(k('y86') + 0.4)} /></g>
        <g opacity={prog(t, k('wipo'), 0.3)}><Tag x={780} y={1010} text="source: WIPO Magazine" s={pop(k('wipo'))} size={44} /></g>
        <g opacity={prog(t, k('prolific'), 0.3)}>
          <Panel x={1530} y={640} w={560} h={360} s={pop(k('prolific'))} fill={C.fire2}>
            <Title x={0} y={-100} size={46} fill={C.ink} stroke={C.fire2} sw={2}>PROLIFIC INVENTOR</Title>
            <Title x={0} y={20} size={150} fill={C.cream}>~20</Title>
            <Title x={0} y={130} size={42} fill={C.ink} stroke={C.fire2} sw={2}>PATENTED DEVICES</Title>
          </Panel>
        </g>
      </g>
    </Stage>
  );
};

/* ===================== COURT ===================== */
export const Court: React.FC = () => {
  const t = useT(); const pop = usePop(); const id = 'court'; const k = (n: string) => cue(id, n); const vis = useVis(id);
  const A = vis('defended', 'ruled'), B = vis('ruled', 'died'), Cc = vis('died');
  const hit = t > k('ruled') ? Math.max(0, Math.sin((t - k('ruled')) * 9)) * (t < k('ruled') + 1.2 ? 1 : 0) : 0;
  return (
    <Stage frames={fr(id)} bg="#1d1410" zoom={[1, 1.04]}>
      <Defs />
      <g opacity={A}>
        <rect width={W} height={H} fill="#e9c98f" />
        <Courthouse x={560} y={920} s={1.0} />
        <Title x={960} y={110} size={84} s={pop(k('defended'))} fill={C.ink} stroke={C.cream} sw={6}>TO COURT</Title>
        <g opacity={prog(t, k('y99'), 0.3)}><DateCard x={1450} y={300} top="LAWSUIT" big="1999" s={pop(k('y99')) * 0.7} rot={3} /></g>
        <g opacity={prog(t, k('sued'), 0.3)}><Tag x={1450} y={510} text="vs. a company in San Juan" s={pop(k('sued'))} size={50} /></g>
        <g opacity={prog(t, k('defense'), 0.3)}>
          <Bubble x={1350} y={680} w={860} text="THE JAPANESE INVENTED IT!" s={pop(k('japanese'))} size={52} tail="r" fill={C.fire2} />
          <Stick x={1680} y={1020} s={1.1} t={t} flip arms={[[30, 10], [120, -10]]} head="#f3e2bd" />
        </g>
        <g opacity={prog(t, k('time'), 0.3)}><Magazine x={1100} y={900} s={0.45 * pop(k('time'))} rot={-8} year="1999" /></g>
      </g>
      <g opacity={B}>
        <rect width={W} height={H} fill="#2b2a5c" />
        <Gavel x={560} y={760} s={1.6} hit={1 - hit} />
        <Title x={1280} y={300} size={80} s={pop(k('ruled'))} fill={C.cream}>THE COURT RULED</Title>
        <Title x={1280} y={420} size={80} s={pop(k('favor'))} fill={C.fire2}>FOR DEL ROSARIO</Title>
        <g opacity={prog(t, k('favor'), 0.3)}><Mark x={1280} y={600} s={1.2 * pop(k('favor'))} ok /></g>
        <g opacity={prog(t, k('appeals'), 0.3)}><Tag x={1280} y={820} text="the company appealed" s={pop(k('appeals'))} size={56} /></g>
      </g>
      <g opacity={Cc}>
        <rect width={W} height={H} fill="url(#darkBg)" />
        <Candle x={380} y={900} s={1.2} t={t} />
        <Candle x={1540} y={900} s={1.2} t={t + 0.7} />
        <DateCard x={960} y={360} top="ROBERTO DEL ROSARIO" big="d. 2003, 83" s={pop(k('died')) * 0.9} rot={0} />
        <g opacity={prog(t, k('credited'), 0.3)}>
          <PHFlag x={700} y={1060} s={0.75} t={t} />
          <Title x={1100} y={680} size={60} s={pop(k('credited'))} fill={C.cream}>IN THE PHILIPPINES:</Title>
          <Title x={1100} y={790} size={70} s={pop(k('credited') + 0.15)} fill={C.fire2}>"INVENTOR OF KARAOKE"</Title>
        </g>
      </g>
    </Stage>
  );
};

/* ===================== TRUTH ===================== */
export const Truth: React.FC = () => {
  const t = useT(); const pop = usePop(); const id = 'truth'; const k = (n: string) => cue(id, n); const vis = useVis(id);
  const A = vis('q', 'first'), B = vis('first', 'fair'), Cc = vis('fair');
  const cards: [string, string, string, string, 'jp' | 'ph'][] = [['1967', 'SPARKO BOX', 'Negishi', 'negishi', 'jp'], ['1971', '8 JUKE', 'Inoue', 'inoue', 'jp'], ['1975', 'SING-ALONG SYSTEM', 'del Rosario', 'rosario', 'ph']];
  return (
    <Stage frames={fr(id)} bg="#1d1410" zoom={[1, 1.04]}>
      <Defs />
      <g opacity={A}>
        <rect width={W} height={H} fill="#e9c98f" />
        <Title x={960} y={110} size={96} s={pop(k('q'))} fill={C.ink} stroke={C.cream} sw={6}>SO, IS IT TRUE?</Title>
        <g opacity={prog(t, k('dates'), 0.3)}><path d="M 160 560 L 1760 560" stroke={C.ink} strokeWidth={12} strokeLinecap="round" /></g>
        {cards.map(([y, nm, who, c, fl], i) => (
          <g key={c} opacity={prog(t, k(c), 0.3)}>
            <circle cx={380 + i * 580} cy={560} r={26} fill={C.red} stroke={C.ink} strokeWidth={6} />
            <DateCard x={380 + i * 580} y={340} top={nm} big={y} s={pop(k(c)) * 0.75} rot={(i - 1) * 3} />
            <Tag x={380 + i * 580} y={700} text={who} s={pop(k(c) + 0.15)} size={56} />
            <g transform={`translate(${380 + i * 580 - 80},960)`}>{fl === 'jp' ? <JapanFlag x={0} y={0} s={0.45} t={t} /> : <PHFlag x={0} y={0} s={0.45} t={t} />}</g>
          </g>
        ))}
      </g>
      <g opacity={B}>
        <rect width={W} height={H} fill="#2b2a5c" />
        <Panel x={540} y={420} w={820} h={340} s={pop(k('first'))} fill={C.cream}>
          <Title x={0} y={-100} size={40} fill={C.ink} stroke={C.cream} sw={2}>FIRST SING-ALONG MACHINES</Title>
          <JapanFlag x={-340} y={170} s={0.45} t={t} />
          <Title x={90} y={50} size={80} fill={C.red} stroke={C.cream} sw={2}>JAPAN</Title>
        </Panel>
        <g opacity={prog(t, k('others'), 0.3)}><Tag x={540} y={720} text="+ other Japanese inventors (NPR)" s={pop(k('others'))} size={46} /></g>
        <g opacity={prog(t, k('held'), 0.3)}>
          <Panel x={1400} y={520} w={760} h={520} s={pop(k('held'))} fill={C.cream}>
            <Title x={0} y={-200} size={48} fill={C.ink} stroke={C.cream} sw={2}>THE PATENT HOLDER</Title>
            <PatentDoc x={-150} y={60} s={0.45} title="PATENT" stamp={1} />
            <PHFlag x={110} y={200} s={0.5} t={t} />
          </Panel>
        </g>
      </g>
      <g opacity={Cc}>
        <rect width={W} height={H} fill="url(#darkBg)" />
        <Title x={960} y={110} size={84} s={pop(k('fair'))} fill={C.fire2}>THE FAIR ANSWER</Title>
        <g opacity={prog(t, k('didnt'), 0.3)}>
          <Panel x={540} y={420} w={780} h={260} s={pop(k('didnt'))}>
            <Title x={0} y={-50} size={50} fill={C.ink} stroke={C.cream} sw={2}>BUILT THE FIRST ONE?</Title>
            <Title x={0} y={50} size={60} fill={C.red} stroke={C.cream} sw={2}>NO</Title>
          </Panel>
          <Mark x={940} y={420} s={0.9 * pop(k('didnt') + 0.2)} />
        </g>
        <g opacity={prog(t, k('owned'), 0.3)}>
          <Panel x={1380} y={420} w={780} h={260} s={pop(k('owned'))}>
            <Title x={0} y={-50} size={50} fill={C.ink} stroke={C.cream} sw={2}>OWNED THE PATENT?</Title>
            <Title x={0} y={50} size={60} fill="#3a8a2a" stroke={C.cream} sw={2}>YES</Title>
          </Panel>
          <Mark x={1780} y={420} s={0.9 * pop(k('owned') + 0.2)} ok />
        </g>
        <g opacity={prog(t, k('parent'), 0.3)}>
          <Title x={960} y={720} size={78} s={pop(k('parent'))} fill={C.cream}>KARAOKE HAS</Title>
          <Title x={960} y={830} size={78} s={pop(k('parent') + 0.1)} fill={C.fire2}>MORE THAN ONE PARENT</Title>
          <JapanFlag x={200} y={1060} s={0.5} t={t} /><PHFlag x={1620} y={1060} s={0.5} t={t} />
        </g>
      </g>
    </Stage>
  );
};

/* ===================== LISTEN ===================== */
const NOTES = (mcue as any).notes as [number, number, number][];
const L_START = (mcue as any).listen_scene_start as number;
const BEAT = ((mcue as any).beat as number) || 0.5;
export const Listen: React.FC = () => {
  const t = useT(); const pop = usePop(); const id = 'listen'; const k = (n: string) => cue(id, n);
  const gt = L_START + t;
  const L0 = (mcue as any).listen_music_start as number;
  const playing = gt > L0 - 0.2;
  let amp = 0; let idx = -1;
  NOTES.forEach(([at, d], i) => { if (gt >= at && gt < at + d) { amp = Math.max(amp, 1 - (gt - at) / (d + 0.3)); idx = i; } });
  const pulse = playing ? Math.pow(1 - ((gt - L0) / BEAT) % 1, 3) : 0;
  const P = prog(t, k('hum') + 0.4, 0.6);
  // bouncing ball across the next 8 notes
  const win = idx >= 0 ? Math.floor(idx / 8) * 8 : 0;
  const ballX = idx >= 0 ? (idx - win) + clamp((gt - NOTES[idx][0]) / NOTES[idx][1]) : 0;
  return (
    <Stage frames={fr(id)} bg="#120c2c" zoom={[1, 1.04]} dip={14}>
      <Defs />
      <g opacity={1 - P}>
        <Stripes t={t} />
        <Halo x={400} y={640} r={280} />
        <MJ x={400} y={940} s={1.0} t={t} pose={t > k('own') ? 'present' : 'point'} talk={talkAt(id, t)} />
        <g opacity={1 - prog(t, k('own') - 0.3, 0.3)}>
          <g opacity={prog(t, k('trick'), 0.3)}><Title x={1250} y={250} size={76} s={pop(k('trick'))} fill={C.cream}>INOUE'S TRICK</Title></g>
          <g opacity={prog(t, k('keys'), 0.3)}><Panel x={1250} y={540} w={860} h={260} s={pop(k('keys'))} fill={C.fire2}><Title x={0} y={-40} size={56} fill={C.ink} stroke={C.fire2} sw={2}>BACKING TRACKS IN KEYS</Title><Title x={0} y={50} size={56} fill={C.ink} stroke={C.fire2} sw={2}>EASY FOR AMATEURS</Title></Panel></g>
        </g>
        <g opacity={prog(t, k('own') - 0.3, 0.3)}>
          <Title x={1250} y={230} size={72} s={pop(k('own'))} fill={C.cream}>OUR OWN BACKING TRACK</Title>
          <SingScreen x={1250} y={560} s={0.75} t={t} />
          <g opacity={prog(t, k('nofamous'), 0.3)}><Tag x={1250} y={860} text="no famous song, no lyrics" s={pop(k('nofamous'))} size={52} /></g>
          <g opacity={prog(t, k('hairbrush'), 0.3)}><Hairbrush x={1700} y={900} s={0.9 * pop(k('hairbrush'))} rot={20} /></g>
        </g>
      </g>
      <g opacity={P}>
        <Bar t={t} />
        <circle cx={960} cy={480} r={330 + pulse * 20} fill="url(#softglow)" opacity={0.35 + 0.3 * pulse} />
        <g transform="translate(960,440) scale(1.3)">
          <rect x={-420} y={-230} width={840} height={460} rx={30} fill="#3a3a44" stroke={C.ink} strokeWidth={9} />
          <rect x={-380} y={-195} width={760} height={370} rx={14} fill="#1b2a6a" stroke={C.ink} strokeWidth={6} />
          {Array.from({length: 8}).map((_, j) => {
            const n = NOTES[win + j]; if (!n) return null;
            return <Note key={j} x={-300 + j * 85} y={90 - (n[2] - 60) * 6} s={0.6} fill={win + j <= idx ? C.fire2 : '#9ee6ff'} />;
          })}
          {idx >= 0 && (() => {
            const j = Math.floor(ballX), f = ballX - j;
            const n0 = NOTES[win + j], n1 = NOTES[win + j + 1] || n0;
            const y0 = 90 - (n0[2] - 60) * 6 - 90, y1 = 90 - (n1[2] - 60) * 6 - 90;
            return <circle cx={-310 + (j + f) * 85} cy={y0 + (y1 - y0) * f - Math.sin(f * Math.PI) * 50} r={15} fill="#ff4fd0" stroke={C.ink} strokeWidth={4} />;
          })()}
          <text x={0} y={-140} fontFamily={FONT.title} fontSize={40} textAnchor="middle" fill="#fff">♪ ♪ ♪  hum along  ♪ ♪ ♪</text>
        </g>
        <Halo x={260} y={760} r={170} fill="#ffd27a" />
        <MJ x={260} y={1040} s={0.75} t={t} pose="think" talk={amp * 0.8} />
        <Hairbrush x={300} y={790} s={0.5} rot={-10} />
        <SingBox x={1700} y={820} s={0.42} t={t} play={pulse > 0 ? 1 : 0} label="SING-ALONG" mic={false} />
        <Title x={960} y={950} size={90} fill="#ffd34a" stroke="#2a0d3a">SING ALONG</Title>
        <text x={960} y={1035} fontFamily={FONT.hand} fontWeight={700} fontSize={52} textAnchor="middle" fill={C.cream} stroke="#2a0d3a" strokeWidth={8} paintOrder="stroke">our own original backing track · no lyrics, no famous song</text>
      </g>
    </Stage>
  );
};

/* ===================== OUTRO ===================== */
export const Outro: React.FC = () => {
  const t = useT(); const pop = usePop(); const id = 'outro'; const k = (n: string) => cue(id, n); const vis = useVis(id);
  const A = vis('coin', 'crown'), B = vis('crown', 'sub'), S = vis('sub', 'next'), N = vis('next', 'mj'), E = vis('mj');
  return (
    <Stage frames={fr(id)} zoom={[1, 1.03]} bg="#1d1410" dip={14}>
      <Defs />
      <g opacity={A}>
        <rect width={W} height={H} fill="url(#darkBg)" />
        <Title x={960} y={170} size={86} s={pop(k('coin'))} fill={C.cream}>A COIN BOX IN TOKYO</Title>
        <Title x={960} y={320} size={86} s={pop(k('stereo'))} fill={C.cream}>A CAR STEREO IN KOBE</Title>
        <Title x={960} y={470} size={70} s={pop(k('school'))} fill={C.cream}>A SINGING SCHOOL IN THE PHILIPPINES</Title>
        <g opacity={prog(t, k('patent'), 0.3)}><Title x={960} y={640} size={100} s={pop(k('patent'))} fill={C.red} stroke="#fff" sw={12}>...AND ONE PATENT</Title></g>
        <JapanFlag x={180} y={1060} s={0.55} t={t} /><PHFlag x={1580} y={1060} s={0.55} t={t} />
      </g>
      <g opacity={B}>
        <Stripes t={t} />
        <MJ x={330} y={1020} s={1.0} t={t} pose="point" talk={talkAt(id, t)} />
        <g transform={`translate(1150,500) scale(${pop(k('crown'))})`}>
          <rect x={-600} y={-320} width={1200} height={640} rx={36} fill={C.cream} stroke={C.ink} strokeWidth={9} />
          <text x={0} y={-220} fontFamily={FONT.title} fontSize={60} textAnchor="middle" fill={C.ink}>WHO DESERVES THE CROWN?</text>
          <g transform={`translate(-270,10) scale(${pop(k('built'))})`}><rect x={-240} y={-90} width={480} height={180} rx={30} fill="#bc002d" stroke={C.ink} strokeWidth={8} /><text y={-15} fontFamily={FONT.title} fontSize={62} textAnchor="middle" dominantBaseline="middle" fill="#fff">BUILDER</text><text y={45} fontFamily={FONT.hand} fontWeight={700} fontSize={40} textAnchor="middle" dominantBaseline="middle" fill="#fff">built it first</text></g>
          <g transform={`translate(270,10) scale(${pop(k('patented'))})`}><rect x={-240} y={-90} width={480} height={180} rx={30} fill="#0038a8" stroke={C.ink} strokeWidth={8} /><text y={-15} fontFamily={FONT.title} fontSize={62} textAnchor="middle" dominantBaseline="middle" fill="#fff">PATENT</text><text y={45} fontFamily={FONT.hand} fontWeight={700} fontSize={40} textAnchor="middle" dominantBaseline="middle" fill="#fff">patented it</text></g>
          <g opacity={prog(t, k('comments'), 0.3)}><text x={0} y={220} fontFamily={FONT.hand} fontWeight={700} fontSize={70} textAnchor="middle" fill={C.ink}>tell me in the comments!</text></g>
        </g>
      </g>
      <g opacity={S}>
        <Stripes t={t} />
        <circle cx={560} cy={560} r={330} fill="#f0a35c" stroke={C.ink} strokeWidth={8} />
        <MJ x={560} y={900} s={1.2} t={t} pose="point" talk={talkAt(id, t)} />
        <g transform={`translate(1300,520) scale(${pop(k('sub')) * (t > k('sub') + 0.5 && t < k('sub') + 0.7 ? 0.93 : 1)})`}>
          <rect x={-300} y={-80} width={600} height={160} rx={30} fill={t > k('sub') + 0.6 ? '#9a9a9a' : C.red} stroke={C.ink} strokeWidth={9} />
          <text y={8} fontFamily={FONT.title} fontSize={72} textAnchor="middle" dominantBaseline="middle" fill="#fff">{t > k('sub') + 0.6 ? 'SUBSCRIBED' : 'SUBSCRIBE'}</text>
        </g>
      </g>
      <g opacity={N}>
        <rect width={W} height={H} fill="#2b2a5c" />
        {Array.from({length: 10}).map((_, i) => <circle key={i} cx={200 + i * 170} cy={120 + (i % 2) * 40} r={16} fill={['#ff4fd0', '#ffd34a', '#9ee6ff'][i % 3]} opacity={0.5 + 0.5 * Math.sin(t * 5 + i)} />)}
        <Title x={960} y={110} size={72} fill={C.cream} s={pop(k('next'))}>NEXT ON MJ SOUND CHRONICLES</Title>
        <g opacity={prog(t, k('album'), 0.3)}>
          <g transform={`translate(560,600) scale(${pop(k('album'))})`}>
            <rect x={-260} y={-260} width={520} height={520} rx={10} fill="rgba(160,220,255,.18)" stroke="#9ee6ff" strokeWidth={8} />
            <rect x={-190} y={-190} width={380} height={380} fill="#2a1d14" stroke={C.ink} strokeWidth={8} />
            <circle r={150} fill="#111" stroke={C.gold} strokeWidth={6} /><circle r={45} fill={C.gold} stroke={C.ink} strokeWidth={5} />
            <path d="M -260 -260 L -120 -260 L -260 -120 Z" fill="#fff" opacity={0.25} />
          </g>
          <Title x={1310} y={420} size={62} fill={C.fire2} s={pop(k('album') + 0.1)}>AN ALBUM SO EXCLUSIVE...</Title>
        </g>
        <g opacity={prog(t, k('onecopy'), 0.3)}><Title x={1330} y={600} size={110} s={pop(k('onecopy'))} fill={C.red} stroke="#fff" sw={12}>1 COPY</Title></g>
        <g opacity={prog(t, k('oneperson'), 0.3)}><Tag x={1330} y={790} text="only one person could own it" s={pop(k('oneperson'))} size={60} /></g>
      </g>
      <g opacity={E}>
        <Stripes t={t} />
        <circle cx={560} cy={560} r={330} fill="#f0a35c" stroke={C.ink} strokeWidth={8} />
        <MJ x={560} y={900} s={1.2} t={t} pose="wave" talk={talkAt(id, t)} />
        <Title x={1300} y={440} size={120} fill={C.cream} s={pop(k('mj'))}>MJ SOUND</Title>
        <Title x={1300} y={580} size={96} fill={C.fire2} s={pop(k('mj') + 0.2)}>CHRONICLES</Title>
        <Title x={1300} y={760} size={48} fill={C.cream} s={pop(k('end'))}>SEE YOU IN THE NEXT CHRONICLE</Title>
      </g>
    </Stage>
  );
};
