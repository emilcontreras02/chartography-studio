import React from 'react';
import {C, FONT, W, H, Stage, Defs, MJ, Stick, Title, Tag, Note, Burst, Mark, cue, useT, usePop, prog, clamp, wob, talkAt, rnd, sceneById} from './lib';
import {Radio, DateCard, Bubble, Cassette, Boombox, Monitor, Newspaper, Synth, Magnifier, Clip, Camera, Mic} from './art';
import mcue from './music_cue.json';

const fr = (id: string) => sceneById(id).frames;
const useVis = (id: string) => {
  const t = useT();
  return (a: string, b?: string) => prog(t, cue(id, a) - 0.25, 0.35) * (b ? 1 - prog(t, cue(id, b) - 0.3, 0.3) : 1);
};
const Flash: React.FC<{t: number; at: number; color?: string}> = ({t, at, color = '#fff'}) => <rect width={W} height={H} fill={color} opacity={t > at ? Math.max(0, 0.7 - (t - at) * 2.5) : 0} />;
const Stars: React.FC<{t: number; n?: number}> = ({t, n = 50}) => (
  <g>{Array.from({length: n}).map((_, i) => <circle key={i} cx={rnd(i) * W} cy={rnd(i + 9) * H * 0.7} r={1.5 + rnd(i + 4) * 2.5} fill="#fff" opacity={0.3 + 0.5 * Math.abs(Math.sin(t * 0.8 + i))} />)}</g>
);
const QMarks: React.FC<{t: number; n?: number; color?: string}> = ({t, n = 12, color = C.fire2}) => (
  <g>{Array.from({length: n}).map((_, i) => { const l = (t * 0.18 + i / n) % 1; return <Title key={i} x={80 + rnd(i) * 1760} y={1060 - l * 1000} size={50 + rnd(i + 2) * 60} fill={color} o={Math.sin(l * Math.PI) * 0.7}>?</Title>; })}</g>
);
/** 80s neon backdrop: gradient sky, striped sun, perspective grid */
const Retro: React.FC<{t: number; o?: number}> = ({t, o = 1}) => (
  <g opacity={o}>
    <defs>
      <linearGradient id="retroSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#120c2c" /><stop offset="0.6" stopColor="#4a1d5e" /><stop offset="1" stopColor="#c43a6e" /></linearGradient>
      <linearGradient id="sunG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd34a" /><stop offset="1" stopColor="#ff4f7a" /></linearGradient>
    </defs>
    <rect width={W} height={H} fill="url(#retroSky)" />
    <circle cx={960} cy={560} r={300} fill="url(#sunG)" />
    {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={600} y={600 + i * 44} width={720} height={8 + i * 4} fill="#4a1d5e" />)}
    <rect y={700} width={W} height={380} fill="#170a26" />
    {Array.from({length: 14}).map((_, i) => { const yy = 700 + Math.pow(((i + (t * 0.6) % 1) / 14), 2) * 380; return <line key={i} x1={0} x2={W} y1={yy} y2={yy} stroke="#ff4fd0" strokeWidth={3} opacity={0.7} />; })}
    {Array.from({length: 21}).map((_, i) => <line key={i} x1={960 + (i - 10) * 30} y1={700} x2={960 + (i - 10) * 260} y2={1080} stroke="#ff4fd0" strokeWidth={3} opacity={0.7} />)}
  </g>
);
const Halo: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 300}) => <circle cx={x} cy={y} r={r} fill="#f0a35c" stroke={C.ink} strokeWidth={8} />;
/** generic forum post card */
const Post: React.FC<{x: number; y: number; s?: number; user: string; text: string; w?: number}> = ({x, y, s = 1, user, text, w = 470}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-w / 2} y={-60} width={w} height={120} rx={14} fill="#fff" stroke={C.ink} strokeWidth={5} />
    <circle cx={-w / 2 + 44} cy={-16} r={22} fill={C.sea} stroke={C.ink} strokeWidth={4} />
    <text x={-w / 2 + 80} y={-16} fontFamily={FONT.body} fontWeight={800} fontSize={26} dominantBaseline="middle" fill={C.ink}>{user}</text>
    <text x={-w / 2 + 24} y={30} fontFamily={FONT.body} fontWeight={600} fontSize={Math.min(30, (w - 40) / (text.length * 0.5))} dominantBaseline="middle" fill={C.ink}>{text}</text>
  </g>
);
const Card: React.FC<{x: number; y: number; s?: number; rot?: number; w?: number; h?: number; children?: React.ReactNode; fill?: string}> = ({x, y, s = 1, rot = 0, w = 420, h = 300, children, fill = C.cream}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-w / 2 + 10} y={-h / 2 + 12} width={w} height={h} rx={16} fill="rgba(0,0,0,.3)" />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={16} fill={fill} stroke={C.ink} strokeWidth={7} />
    <circle cx={0} cy={-h / 2 + 18} r={14} fill={C.red} stroke={C.ink} strokeWidth={4} />
    {children}
  </g>
);
const Guitar: React.FC<{x: number; y: number; s?: number; rot?: number; color?: string}> = ({x, y, s = 1, rot = -30, color = C.orange}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-8} y={-170} width={16} height={150} fill="#6b4a2b" stroke={C.ink} strokeWidth={4} />
    <ellipse cx={0} cy={10} rx={44} ry={56} fill={color} stroke={C.ink} strokeWidth={6} />
    <circle cx={0} cy={0} r={12} fill={C.ink} />
  </g>
);
const Drums: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={-60} rx={80} ry={70} fill={C.red} stroke={C.ink} strokeWidth={7} />
    <circle cx={0} cy={-60} r={40} fill={C.cream} stroke={C.ink} strokeWidth={5} />
    <rect x={-150} y={-150} width={80} height={50} rx={10} fill={C.blue} stroke={C.ink} strokeWidth={5} />
    <ellipse cx={130} cy={-170} rx={60} ry={12} fill={C.gold} stroke={C.ink} strokeWidth={5} />
    <path d="M 130 -160 L 130 0" stroke={C.ink} strokeWidth={6} />
  </g>
);
const Keys: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M -60 0 L -50 -90 M 60 0 L 50 -90" stroke={C.ink} strokeWidth={8} />
    <rect x={-120} y={-120} width={240} height={50} rx={8} fill="#5a4a3a" stroke={C.ink} strokeWidth={6} />
    {Array.from({length: 10}).map((_, i) => <rect key={i} x={-110 + i * 22} y={-100} width={20} height={26} fill="#fbf8f0" stroke={C.ink} strokeWidth={2} />)}
  </g>
);

/* ===================== HOOK ===================== */
export const Hook: React.FC = () => {
  const t = useT(); const pop = usePop(); const id = 'hook'; const k = (n: string) => cue(id, n); const vis = useVis(id);
  const A = vis('year', 'nobody'), B = vis('nobody', 'seventeen'), Cc = vis('seventeen', 'answer'), D = vis('answer');
  const members = Math.round(61000 * clamp((t - k('sixty') + 0.3) / 1.4));
  return (
    <Stage frames={fr(id)} bg="#0c1128" zoom={[1, 1.06]}>
      <Defs />
      <rect width={W} height={H} fill="url(#nightSky)" />
      <Stars t={t} />
      <g opacity={A}>
        <DateCard x={330} y={230} top="ONLINE" big="2007" s={pop(k('year')) * 0.85} />
        <Monitor x={1140} y={500} s={1.15 * pop(k('posted'))}>
          <Post x={0} y={-90} user="a sister, for her brother" text="Does anybody know what this is?" w={500} s={pop(k('question'))} />
          <Clip x={0} y={70} s={0.8 * pop(k('posted') + 0.4)} t={t} label="unknown song · 1:15" />
        </Monitor>
        <g opacity={prog(t, k('question'), 0.3)}><Title x={1140} y={110} size={84} s={pop(k('question'))} fill={C.fire2}>WHAT IS THIS SONG?</Title></g>
      </g>
      <g opacity={B}>
        <QMarks t={t} />
        <Title x={960} y={170} size={130} s={pop(k('nobody'))} fill={C.red} stroke="#fff" sw={14}>NOBODY KNEW</Title>
        {[['the radio station', 'station'], ['the DJs', 'djs'], ['the music fans', 'fans']].map(([txt, c], i) => (
          <g key={c} opacity={prog(t, k(c), 0.2)}>
            <Tag x={420 + i * 540} y={560} text={txt} s={pop(k(c))} size={62} rot={i % 2 ? 3 : -3} />
            <Mark x={420 + i * 540} y={720} s={pop(k(c) + 0.25)} />
          </g>
        ))}
      </g>
      <g opacity={Cc}>
        <Title x={960} y={190} size={200} s={pop(k('seventeen'))} fill={C.fire2}>17 YEARS</Title>
        <g opacity={prog(t, k('hunted'), 0.3)}><Tag x={960} y={340} text="of the internet searching" s={pop(k('hunted'))} size={64} /></g>
        <g opacity={prog(t, k('sixty') - 0.3, 0.3)}>
          <rect x={560} y={440} width={800} height={190} rx={30} fill="#ff4500" stroke={C.ink} strokeWidth={8} />
          <Title x={960} y={510} size={96}>{members.toLocaleString('en-US')}</Title>
          <text x={960} y={590} fontFamily={FONT.body} fontWeight={800} fontSize={40} textAnchor="middle" fill="#fff">MEMBERS · ONE REDDIT COMMUNITY</text>
        </g>
        {[['singers?', 'singers'], ['bands?', 'bands'], ['a hoax?', 'hoax']].map(([txt, c], i) => (
          <g key={c} opacity={prog(t, k(c), 0.2)}><Card x={480 + i * 480} y={850} rot={(i - 1) * 4} w={360} h={200} s={pop(k(c))}><Title x={0} y={10} size={64} fill={C.ink} stroke={C.cream} sw={2}>{txt.toUpperCase()}</Title></Card></g>
        ))}
      </g>
      <g opacity={D}>
        <rect width={W} height={H} fill="#16102a" />
        <g opacity={1 - prog(t, k('stick') - 0.3, 0.4)}>
          {[0, 1, 2, 3].map((i) => <g key={i}><Stick color={C.cream} x={620 + i * 230} y={860} s={1.2} t={t} arms={[[20, 30], [20, 30]]} /><Title x={620 + i * 230} y={480 + wob(t, 0.8, 8, i)} size={90} fill={C.fire2} s={pop(k('idea') + i * 0.1)}>?</Title></g>)}
          <Title x={960} y={170} size={100} s={pop(k('answer'))} fill={C.cream}>THE BAND?</Title>
          <g opacity={prog(t, k('idea'), 0.3)}><Title x={960} y={990} size={92} s={pop(k('idea'))} fill={C.red} stroke="#fff" sw={12}>HAD NO IDEA</Title></g>
        </g>
        <g opacity={prog(t, k('stick') - 0.3, 0.4)}>
          <Halo x={-200 + 640 * prog(t, k('stick') - 0.2, 1.3)} y={640} r={260} />
          <MJ x={-200 + 640 * prog(t, k('stick') - 0.2, 1.3)} y={940} s={0.85} t={t} walk={t < k('stick') + 1.1 && t > k('stick') - 0.2 ? 1 : 0} pose={t > k('machine') ? 'point' : 'idle'} talk={talkAt(id, t)} />
          <g opacity={prog(t, k('who'), 0.3)}><Title x={1260} y={260} size={110} s={pop(k('who'))} fill={C.fire2}>WHO MADE IT</Title></g>
          <g opacity={prog(t, k('machine'), 0.3)}>
            <Synth x={1260} y={620} s={0.7 * pop(k('machine'))} t={t} hit={[Math.floor(t * 4) % 29]} />
            <Title x={1260} y={900} size={76} s={pop(k('machine') + 0.2)} fill={C.cream}>+ THE MACHINE BEHIND IT</Title>
          </g>
        </g>
      </g>
    </Stage>
  );
};

/* ===================== INTRO ===================== */
export const Intro: React.FC = () => {
  const t = useT(); const pop = usePop(); const id = 'intro';
  return (
    <Stage frames={fr(id)} bg={C.terra} zoom={[1, 1.03]}>
      <Defs />
      <rect width={W} height={H} fill={C.terra} />
      {Array.from({length: 18}).map((_, i) => <rect key={i} x={-200 + i * 140 + (t * 30) % 140} y={0} width={60} height={H} fill="#d2683c" opacity={0.35} transform="skewX(-20)" />)}
      <circle cx={560} cy={560} r={330} fill="#f0a35c" stroke={C.ink} strokeWidth={8} />
      <MJ x={560} y={900} s={1.25} t={t} pose="wave" talk={talkAt(id, t)} />
      <g transform={`translate(1310,420) scale(${pop(cue(id, 'name') - 1.6)})`}>
        <Title x={0} y={-90} size={150} fill={C.cream}>MJ SOUND</Title>
        <Title x={0} y={70} size={118} fill={C.fire2}>CHRONICLES</Title>
      </g>
      {Array.from({length: 22}).map((_, i) => {
        const h = 20 + Math.abs(Math.sin(t * 5 + i * 0.7)) * 90 * (0.4 + rnd(i) * 0.6);
        return <rect key={i} x={950 + i * 34} y={700 - h / 2} width={20} height={h} rx={10} fill={C.cream} stroke={C.ink} strokeWidth={4} opacity={prog(t, 0.6, 0.6)} />;
      })}
      <g opacity={prog(t, cue(id, 'tag'), 0.5)}>
        <text x={1310} y={850} fontFamily={FONT.hand} fontWeight={700} fontSize={78} textAnchor="middle" fill={C.cream} stroke={C.ink} strokeWidth={10} paintOrder="stroke">the stories behind the sounds</text>
      </g>
    </Stage>
  );
};

/* ===================== TAPE (mid-1980s) ===================== */
export const Tape: React.FC = () => {
  const t = useT(); const pop = usePop(); const id = 'tape'; const k = (n: string) => cue(id, n); const vis = useVis(id);
  const A = vis('where', 'night'), B = vis('night', 'because'), Cc = vis('because');
  const rec = t > k('record') ? 1 : 0;
  return (
    <Stage frames={fr(id)} bg="#2a1d14" zoom={[1, 1.05]}>
      <Defs />
      <g opacity={A}>
        <rect width={W} height={H} fill="#e9c98f" />
        <rect y={760} width={W} height={320} fill="#b98a55" />
        <rect x={140} y={140} width={360} height={260} fill="#9fd0d6" stroke={C.ink} strokeWidth={8} />
        <path d="M 320 140 L 320 400 M 140 270 L 500 270" stroke={C.ink} strokeWidth={6} />
        <DateCard x={1500} y={190} top="NORTHERN GERMANY" big="MID-1980s" s={pop(k('where')) * 0.85} />
        <Stick x={560} y={900} s={1.4} t={t} arms={[[40, 60], [70 + (rec ? 30 : 0), rec ? -40 : 40]]} hat="none" />
        <g opacity={prog(t, k('darius'), 0.3)}><Tag x={560} y={460} text="Darius, a teenager" s={pop(k('darius'))} /></g>
        <Boombox x={1150} y={720} s={0.9} t={t} rec={rec} play={t > k('record') ? 1 : 0} waves={prog(t, k('ndr'), 0.4)} />
        <g opacity={prog(t, k('ndr'), 0.3)}><Tag x={1150} y={420} text="radio station: NDR" s={pop(k('ndr'))} rot={3} size={60} /></g>
        <g opacity={prog(t, k('record'), 0.2) * (1 - prog(t, k('clean') - 0.2, 0.3))}><Title x={1660} y={420} size={90} s={pop(k('record'))} fill={C.red} stroke="#fff" sw={12}>● REC</Title></g>
        <g opacity={prog(t, k('clean') - 0.1, 0.3)}>
          <Bubble x={1665} y={570} w={420} text="DJ: blah blah..." size={42} s={pop(k('clean'))} tail="r" />
          <Mark x={1665} y={570} s={pop(k('talking'))} />
          <Tag x={1665} y={720} text="DJ talk cut out" s={pop(k('talking') + 0.2)} rot={2} size={50} />
        </g>
      </g>
      <g opacity={B}>
        <rect width={W} height={H} fill="url(#nightSky)" />
        <Stars t={t} />
        <circle cx={1650} cy={170} r={80} fill="#fff2c4" />
        {Array.from({length: 8}).map((_, i) => { const l = (t * 0.25 + i / 8) % 1; return <Note key={i} x={200 + i * 210} y={900 - l * 700} s={1 + rnd(i) * 0.5} o={Math.sin(l * Math.PI)} fill={i % 2 ? '#9ee6ff' : C.fire2} double={i % 3 === 0} />; })}
        <g opacity={prog(t, k('night'), 0.3)}><Tag x={960} y={150} text="new wave · shimmering synths" s={pop(k('moody'))} size={62} /></g>
        <Cassette x={960} y={520} s={1.5 * pop(k('mixtape'))} label="MIXTAPE" spin={t * 0.5} />
        {[['The Cure', 'cure'], ['XTC', 'xtc'], ['???', 'xtc']].map(([txt, c], i) => (
          <g key={i} opacity={prog(t, k(c) + i * 0.3, 0.3)}><Tag x={460 + i * 500} y={900} text={txt} s={pop(k(c) + i * 0.3)} size={70} rot={(i - 1) * 4} fill={i === 2 ? C.fire2 : C.paper} /></g>
        ))}
      </g>
      <g opacity={Cc}>
        <rect width={W} height={H} fill="url(#darkBg)" />
        <Cassette x={960} y={520} s={2.0} label={t > k('wrong') ? 'Bl?nd the W?nd ✗' : '?????'} spin={0} />
        <g opacity={prog(t, k('title'), 0.2)}><Title x={420} y={180} size={96} s={pop(k('title'))} fill={C.cream}>NO TITLE</Title></g>
        <g opacity={prog(t, k('artist'), 0.2)}><Title x={1500} y={180} size={96} s={pop(k('artist'))} fill={C.cream}>NO ARTIST</Title></g>
        <g opacity={prog(t, k('just'), 0.2)}><Title x={960} y={900} size={92} s={pop(k('just'))} fill={C.fire2}>JUST A SONG</Title></g>
        <g opacity={prog(t, k('wrong'), 0.2)}><Tag x={1500} y={360} text="...and the wrong name!" s={pop(k('wrong'))} size={58} rot={5} fill={C.fire2} /></g>
      </g>
    </Stage>
  );
};

/* ===================== POST (2007) ===================== */
export const PostScene: React.FC = () => {
  const t = useT(); const pop = usePop(); const id = 'post'; const k = (n: string) => cue(id, n); const vis = useVis(id);
  const A = vis('years', 'question'), B = vis('question', 'replies'), Cc = vis('replies');
  return (
    <Stage frames={fr(id)} bg="#1d1410" zoom={[1, 1.04]}>
      <Defs />
      <g opacity={A}>
        <rect width={W} height={H} fill="#cfe3e0" />
        <rect y={800} width={W} height={280} fill="#9c6b3c" />
        <Stick x={380} y={940} s={1.4} t={t} arms={[[60, -20], [60, -20]]} head="#ffe1c4" />
        <path d="M 330 610 Q 380 560 430 610 L 440 680 L 320 680 Z" fill="#6b3a1c" opacity={0.0} />
        <g opacity={prog(t, k('lydia'), 0.3)}><Tag x={380} y={520} text="Lydia, his sister" s={pop(k('lydia'))} /></g>
        <DateCard x={1560} y={170} top="18 MARCH" big="2007" s={pop(k('march')) * 0.8} />
        <Monitor x={1020} y={560} s={1.05}>
          <g opacity={prog(t, k('forums'), 0.3)}>
            {['music forum', 'song ID site', 'forum #3'].map((tx, i) => <g key={i} transform={`translate(${-180 + i * 180},-150)`}><rect x={-85} y={-18} width={170} height={36} rx={8} fill={i === 0 ? C.fire2 : '#ddd'} stroke={C.ink} strokeWidth={3} /><text y={4} fontFamily={FONT.body} fontWeight={800} fontSize={20} textAnchor="middle" dominantBaseline="middle" fill={C.ink}>{tx}</text></g>)}
            <Post x={0} y={-50} user="Lydia" text="Who sings this? My brother taped it..." w={500} s={pop(k('forums'))} />
          </g>
          <g opacity={prog(t, k('clip'), 0.3)}><Clip x={0} y={85} s={0.8 * pop(k('clip'))} t={t} label="clip · about 1:15" /></g>
        </Monitor>
      </g>
      <g opacity={B}>
        <rect width={W} height={H} fill={C.terra} />
        <Stick x={500} y={940} s={1.5} t={t} arms={[[150, 20], [30, 20]]} head="#ffe1c4" />
        <Bubble x={1180} y={420} w={900} text="WHO SINGS THIS?" size={96} s={pop(k('question') + 0.3)} />
      </g>
      <g opacity={Cc}>
        <rect width={W} height={H} fill="#141821" />
        <g opacity={1 - prog(t, k('eleven') - 0.3, 0.4)}>
          {[['guess: some 80s band?', 'replies'], ['no idea, sorry', 'guesses'], ['dead end', 'dead'], ['...', 'silence']].map(([tx, c], i) => (
            <g key={i} opacity={prog(t, k(c), 0.3) * (t > k('silence') + 0.6 ? 0.35 : 1)}><Post x={700 + (i % 2) * 480} y={220 + i * 190} user={['user_82', 'synthfan', 'tapehead', '...'][i]} text={tx} s={pop(k(c))} /></g>
          ))}
          <g opacity={prog(t, k('silence'), 0.4)}><Title x={960} y={980} size={90} fill={C.cream}>...SILENCE</Title></g>
        </g>
        <g opacity={prog(t, k('eleven') - 0.3, 0.4)}>
          <DateCard x={380} y={220} top="ON YOUTUBE" big="2011" s={pop(k('eleven')) * 0.8} />
          <g transform="translate(1100,520)">
            <rect x={-480} y={-280} width={960} height={560} rx={24} fill="#000" stroke={C.ink} strokeWidth={8} />
            <circle r={70} fill={C.red} /><path d="M -22 -36 L -22 36 L 40 0 Z" fill="#fff" />
            <rect x={-480} y={210} width={960} height={70} fill="#222" />
            <text x={-450} y={246} fontFamily={FONT.body} fontWeight={800} fontSize={34} dominantBaseline="middle" fill="#fff">Unknown song (80s?)</text>
          </g>
          {/* cobwebs = forgotten */}
          <g opacity={prog(t, k('forgotten'), 0.6)} stroke="#ddd" strokeWidth={3} fill="none">
            {[0, 1, 2, 3].map((i) => <path key={i} d={`M 620 240 Q ${700 + i * 40} ${300 + i * 20} ${620 + i * 60} ${380 + i * 30}`} />)}
            {[0, 1, 2].map((i) => <path key={i} d={`M ${640 + i * 30} 260 L ${760 + i * 40} 240`} />)}
          </g>
          <g opacity={prog(t, k('forgotten'), 0.4)}><Tag x={1100} y={920} text="...almost forgotten" s={pop(k('forgotten'))} size={60} /></g>
        </g>
      </g>
    </Stage>
  );
};

/* ===================== VIRAL (2019) ===================== */
export const Viral: React.FC = () => {
  const t = useT(); const pop = usePop(); const id = 'viral'; const k = (n: string) => cue(id, n); const vis = useVis(id);
  const A = vis('year', 'july'), B = vis('july', 'gives'), Cc = vis('gives');
  return (
    <Stage frames={fr(id)} bg="#141821" zoom={[1, 1.05]}>
      <Defs />
      <g opacity={A}>
        <rect width={W} height={H} fill="#1b2033" />
        <DateCard x={330} y={200} top="IT GOES VIRAL" big="2019" s={pop(k('year')) * 0.8} />
        <g transform={`translate(1150,250) scale(${pop(k('reddit'))})`}>
          <rect x={-520} y={-100} width={1040} height={200} rx={30} fill="#ff4500" stroke={C.ink} strokeWidth={8} />
          <circle cx={-420} cy={0} r={60} fill="#fff" stroke={C.ink} strokeWidth={6} />
          <Title x={-420} y={6} size={70} fill={C.ink} stroke="#fff" sw={2}>?</Title>
          <text x={40} y={4} fontFamily={FONT.title} fontSize={58} textAnchor="middle" dominantBaseline="middle" fill="#fff">r/TheMysteriousSong</text>
        </g>
        <g opacity={prog(t, k('explodes'), 0.2) * (1 - prog(t, k('youtubers'), 0.3))}><Burst x={960} y={640} s={pop(k('explodes'))} text="VIRAL!" /></g>
        <g opacity={prog(t, k('youtubers'), 0.3)}>
          {Array.from({length: 6}).map((_, i) => (
            <g key={i} transform={`translate(${360 + (i % 3) * 380},${560 + Math.floor(i / 3) * 230}) scale(${pop(k('youtubers') + i * 0.15)})`}>
              <rect x={-160} y={-90} width={320} height={180} rx={14} fill={['#2f7b86', '#c4572e', '#3b6fb6', '#6f9a4a', '#9c6b3c', '#4a1d5e'][i]} stroke={C.ink} strokeWidth={6} />
              <Title x={0} y={0} size={90} fill={C.fire2}>?</Title>
              <rect x={60} y={50} width={80} height={30} rx={6} fill="#000" /><text x={100} y={66} fontFamily={FONT.body} fontWeight={800} fontSize={20} textAnchor="middle" dominantBaseline="middle" fill="#fff">EP {i + 1}</text>
            </g>
          ))}
        </g>
        <g opacity={prog(t, k('discord'), 0.3)}>
          <rect x={1460} y={420} width={380} height={480} rx={24} fill="#5865f2" stroke={C.ink} strokeWidth={7} />
          {['new lead!', 'checked it, no', 'meeting tonight?', 'what about...'].map((tx, i) => <g key={i} opacity={prog(t, k('discord') + i * 0.4, 0.3)}><rect x={1490} y={460 + i * 100} width={320} height={70} rx={16} fill="#fff" stroke={C.ink} strokeWidth={4} /><text x={1650} y={498 + i * 100} fontFamily={FONT.body} fontWeight={600} fontSize={28} textAnchor="middle" dominantBaseline="middle" fill={C.ink}>{tx}</text></g>)}
          <Tag x={1650} y={960} text="every week" s={pop(k('week'))} size={50} />
        </g>
      </g>
      <g opacity={B}>
        <rect width={W} height={H} fill="#3a2416" />
        <rect x={0} y={760} width={W} height={320} fill="#2a1a10" />
        <DateCard x={330} y={200} top="NDR RADIO" big="JULY 2019" s={pop(k('july')) * 0.8} />
        <Stick color={C.cream} x={760} y={900} s={1.4} t={t} arms={[[40, 70], [60, 40]]} />
        <Mic x={900} y={760} s={1.0} label="NDR" />
        <g opacity={prog(t, k('baskerville'), 0.3)}><Tag x={760} y={440} text="Paul Baskerville, NDR DJ" s={pop(k('baskerville'))} /></g>
        <Radio x={1450} y={800} s={1.1} on={1} t={t} waves={prog(t, k('plays'), 0.4)} />
        <g opacity={prog(t, k('hoping'), 0.3)}><Bubble x={1450} y={300} w={640} text="Anyone know this?" size={56} s={pop(k('hoping'))} tail="r" /></g>
        <g opacity={prog(t, k('nobodydoes'), 0.2)}><Title x={960} y={1000} size={96} s={pop(k('nobodydoes'))} fill={C.red} stroke="#fff" sw={12}>NOBODY DOES</Title></g>
      </g>
      <g opacity={Cc}>
        <rect width={W} height={H} fill="#16102a" />
        <QMarks t={t} n={16} />
        <Title x={960} y={300} size={110} s={pop(k('name'))} fill={C.cream}>THE MOST</Title>
        <Title x={960} y={470} size={150} s={pop(k('name') + 0.3)} fill={C.fire2}>MYSTERIOUS SONG</Title>
        <Title x={960} y={650} size={110} s={pop(k('name') + 0.6)} fill={C.cream}>ON THE INTERNET</Title>
      </g>
    </Stage>
  );
};

/* ===================== SUSPECTS ===================== */
export const Suspects: React.FC = () => {
  const t = useT(); const pop = usePop(); const id = 'suspects'; const k = (n: string) => cue(id, n); const vis = useVis(id);
  const A = vis('wild', 'thousands'), B = vis('thousands');
  const pins = [[420, 330], [960, 300], [1500, 360], [700, 760], [1260, 760]];
  return (
    <Stage frames={fr(id)} bg="#3a2416" zoom={[1, 1.05]}>
      <Defs />
      <g opacity={A}>
        <rect width={W} height={H} fill="#b07a45" />
        <rect x={60} y={60} width={1800} height={960} rx={20} fill="#c99a63" stroke={C.ink} strokeWidth={10} />
        {Array.from({length: 120}).map((_, i) => <circle key={i} cx={80 + rnd(i) * 1760} cy={80 + rnd(i + 50) * 920} r={2 + rnd(i + 3) * 3} fill="#9c6b3c" />)}
        <g opacity={prog(t, k('wild'), 0.6)}>
          {[[0, 1], [1, 2], [0, 3], [3, 4], [2, 4], [1, 3]].map(([a, b], i) => <line key={i} x1={pins[a][0]} y1={pins[a][1]} x2={pins[b][0]} y2={pins[b][1]} stroke={C.red} strokeWidth={6} strokeDasharray={2000} strokeDashoffset={2000 * (1 - prog(t, k('wild') + i * 0.2, 0.8))} />)}
        </g>
        <Card x={960} y={300} w={400} h={220} s={pop(k('wild'))} rot={2}><Clip x={0} y={0} s={0.6} t={t} label="the song" /></Card>
        <g opacity={prog(t, k('vienna'), 0.3)}>
          <Card x={420} y={330} w={420} h={300} s={pop(k('vienna'))} rot={-4}>
            <Stick x={0} y={90} s={0.55} t={t} arms={[[150, 10], [30, 10]]} />
            <text x={0} y={120} fontFamily={FONT.hand} fontWeight={700} fontSize={44} textAnchor="middle" fill={C.ink}>singer from Vienna? (2021)</text>
          </Card>
          <g opacity={prog(t, k('apart'), 0.2)}><Mark x={420} y={330} s={1.4 * pop(k('apart'))} /></g>
        </g>
        <g opacity={prog(t, k('cover'), 0.3)}>
          <Card x={1500} y={360} w={440} h={280} s={pop(k('cover'))} rot={3}>
            <circle cx={0} cy={-10} r={80} fill="#1d1a18" stroke={C.ink} strokeWidth={5} /><circle cx={0} cy={-10} r={24} fill={C.fire2} />
            <text x={0} y={110} fontFamily={FONT.hand} fontWeight={700} fontSize={42} textAnchor="middle" fill={C.ink}>a cover · writer unknown</text>
          </Card>
        </g>
        <g opacity={prog(t, k('doom'), 0.3)}>
          <Card x={700} y={760} w={460} h={300} s={pop(k('doom'))} rot={-2} fill="#3a1414">
            <rect x={-150} y={-90} width={300} height={150} fill="#7a1f1a" stroke={C.ink} strokeWidth={5} />
            {[0, 1, 2].map((i) => <rect key={i} x={-120 + i * 90} y={-60} width={60} height={90} fill="#2a0d0d" />)}
            <text x={0} y={110} fontFamily={FONT.hand} fontWeight={700} fontSize={44} textAnchor="middle" fill={C.cream}>2023 · a Doom fan mod</text>
          </Card>
        </g>
        <g opacity={prog(t, k('gamers'), 0.3)}>
          <Card x={1260} y={760} w={440} h={300} s={pop(k('gamers'))} rot={4}>
            {[0, 1, 2, 3, 4].map((i) => <Stick key={i} x={-160 + i * 80} y={80} s={0.4} t={t + i} arms={[[60, 70], [60, 70]]} />)}
            <text x={0} y={120} fontFamily={FONT.hand} fontWeight={700} fontSize={44} textAnchor="middle" fill={C.ink}>gamers join the hunt</text>
          </Card>
        </g>
      </g>
      <g opacity={B}>
        <rect width={W} height={H} fill="#1b2033" />
        {Array.from({length: 40}).map((_, i) => <g key={i} opacity={prog(t, k('thousands') + i * 0.03, 0.3)}><Stick color={C.cream} x={90 + (i % 10) * 190 + (Math.floor(i / 10) % 2) * 90} y={440 + Math.floor(i / 10) * 170} s={0.55} t={t + i} arms={[[60, 50], [20, 10]]} /></g>)}
        <Title x={960} y={140} size={100} s={pop(k('thousands'))} fill={C.cream}>THOUSANDS OF DETECTIVES</Title>
        <g opacity={prog(t, k('stillnothing'), 0.3)}><Title x={960} y={1000} size={110} s={pop(k('stillnothing'))} fill={C.red} stroke="#fff" sw={12}>STILL NOTHING</Title></g>
      </g>
    </Stage>
  );
};

/* ===================== FOUND (4 Nov 2024) ===================== */
export const Found: React.FC = () => {
  const t = useT(); const pop = usePop(); const id = 'found'; const k = (n: string) => cue(id, n); const vis = useVis(id);
  const A = vis('date', 'dutch'), B = vis('dutch', 'finds'), Cc = vis('finds', 'presses'), D = vis('presses');
  return (
    <Stage frames={fr(id)} bg="#141821" zoom={[1, 1.05]}>
      <Defs />
      <g opacity={A}>
        <rect width={W} height={H} fill="#16102a" />
        <QMarks t={t} />
        <DateCard x={960} y={520} top="THE DAY IT WAS SOLVED" big="4 NOV 2024" s={1.5 * pop(k('date'))} rot={-3} />
        <Flash t={t} at={k('date')} />
      </g>
      <g opacity={B}>
        <rect width={W} height={H} fill="#e9c98f" />
        <rect y={780} width={W} height={300} fill="#9c6b3c" />
        <g opacity={prog(t, k('paper'), 0.4)}>
          <Newspaper x={1150} y={470} s={0.9} rot={-6} head="ZEITUNG 1984" seed={3} />
          <Newspaper x={1500} y={500} s={0.95} rot={5} head="BANDS · CONTEST" seed={7} hl={prog(t, k('lists'), 0.4)} />
        </g>
        <Stick x={500} y={930} s={1.4} t={t} arms={[[30, 10], [100, -30]]} />
        <g opacity={prog(t, k('paper'), 0.3)}><Magnifier x={1460 + wob(t, 0.3, 20)} y={560 + wob(t, 0.4, 14, 1)} s={0.9} /></g>
        <g opacity={prog(t, k('dutch'), 0.3)}><Tag x={500} y={480} text="Marijn, a Dutch Redditor" s={pop(k('dutch'))} /></g>
        <g opacity={prog(t, k('stops'), 0.3) * (1 - prog(t, k('paper'), 0.3))}><Monitor x={1250} y={480} s={0.8} dark><Mark x={0} y={-10} s={pop(k('stops') + 0.3)} /></Monitor></g>
        <g opacity={prog(t, k('paper'), 0.3)}><Title x={960} y={110} size={84} s={pop(k('paper'))} fill={C.red} stroke="#fff" sw={10}>SEARCH PAPER, NOT THE WEB</Title></g>
        <g opacity={prog(t, k('lists'), 0.3)}><Tag x={1330} y={900} text="1980s band contest lists" s={pop(k('lists'))} size={54} /></g>
      </g>
      <g opacity={Cc}>
        <rect width={W} height={H} fill={C.terra} />
        <Stick x={380} y={920} s={1.3} t={t} arms={[[30, 10], [120, 40]]} />
        <Stick x={1540} y={920} s={1.3} t={t} arms={[[120, 40], [30, 10]]} flip />
        <path d={`M 470 520 Q 960 ${280 + wob(t, 0.5, 20)} 1450 520`} stroke={C.cream} strokeWidth={10} strokeDasharray="30 22" strokeDashoffset={-t * 80} fill="none" />
        <g opacity={prog(t, k('keyboard'), 0.3)}><Tag x={1540} y={440} text="ex-keyboard player · Munich" s={pop(k('keyboard'))} size={52} /><Keys x={1540} y={1040} s={0.8} /></g>
        <g opacity={prog(t, k('asks'), 0.3)}><Bubble x={820} y={250} w={680} text="Any old demo tapes?" size={56} s={pop(k('asks'))} /></g>
        <g opacity={prog(t, k('why'), 0.3)}><Tag x={820} y={420} text="(he doesn't say why)" s={pop(k('why'))} size={56} rot={3} fill={C.fire2} /></g>
      </g>
      <g opacity={D}>
        <rect width={W} height={H} fill="#1d1410" />
        <ellipse cx={960} cy={480} rx={760} ry={420} fill="url(#glow)" opacity={0.3 + 0.4 * prog(t, k('itsthe'), 0.5)} />
        <Cassette x={960} y={420} s={1.5 * pop(k('presses'))} label="FEX · DEMO" spin={t * 0.8} />
        <g opacity={prog(t, k('itsthe'), 0.2)}><Title x={960} y={110} size={130} s={pop(k('itsthe'))} fill={C.fire2}>IT'S THE SONG!</Title></g>
        <Flash t={t} at={k('itsthe')} color={C.fire2} />
        <g opacity={prog(t, k('writes'), 0.3)}>
          <g transform={`translate(960,830) scale(${pop(k('writes'))})`}>
            <rect x={-760} y={-130} width={1520} height={260} rx={24} fill={C.cream} stroke={C.ink} strokeWidth={8} />
            <text x={0} y={-50} fontFamily={FONT.body} fontWeight={800} fontSize={48} textAnchor="middle" fill={C.ink}>"Don't you know that this is</text>
            <text x={0} y={40} fontFamily={FONT.body} fontWeight={800} fontSize={48} textAnchor="middle" fill={C.red}>the Most Mysterious Song on the Internet?"</text>
          </g>
        </g>
      </g>
    </Stage>
  );
};

/* ===================== BAND ===================== */
export const Band: React.FC = () => {
  const t = useT(); const pop = usePop(); const id = 'band'; const k = (n: string) => cue(id, n); const vis = useVis(id);
  const A = vis('called', 'four'), B = vis('four', 'contest'), Cc = vis('contest', 'craze'), D = vis('craze');
  const split = prog(t, k('split'), 1.2);
  const names = [['Ture Rückwardt', 'song + vocals', 'ture'], ['Norbert Ziermann', 'bass', 'norbert'], ['Michael Hädrich', 'keyboards', 'michael'], ['Hans-Reimer Sievers', 'drums', 'hans']];
  return (
    <Stage frames={fr(id)} bg="#1d1410" zoom={[1, 1.04]}>
      <Defs />
      <g opacity={A}>
        <rect width={W} height={H} fill="#cfe3e0" />
        {/* stylised map: Baltic sea top-right, land bottom */}
        <path d="M 900 0 L 1920 0 L 1920 420 Q 1700 470 1560 380 Q 1430 300 1330 360 Q 1240 410 1200 330 Q 1150 220 1020 200 Q 940 180 900 0 Z" fill="#7fc3d3" stroke={C.ink} strokeWidth={7} />
        <text x={1600} y={160} fontFamily={FONT.hand} fontWeight={700} fontSize={64} textAnchor="middle" fill={C.seaD}>Baltic Sea</text>
        <g transform={`translate(1240,400) scale(${pop(k('kiel'))})`}><circle r={26} fill={C.red} stroke={C.ink} strokeWidth={6} /><Tag x={0} y={-90} text="Kiel" size={66} /></g>
        <g opacity={prog(t, k('hamburg'), 0.3)}>
          <path d="M 1240 430 L 1180 780" stroke={C.ink} strokeWidth={6} strokeDasharray="18 14" />
          <circle cx={1180} cy={800} r={20} fill={C.ink} />
          <Tag x={1180} y={900} text="Hamburg · ~1 hour south" s={pop(k('hamburg'))} size={52} rot={2} />
        </g>
        <Title x={480} y={330} size={260} s={pop(k('called'))} fill={C.fire2}>FEX</Title>
        <DateCard x={480} y={720} top="FORMED OFFICIALLY" big="1983" s={pop(k('formed')) * 0.85} />
      </g>
      <g opacity={B}>
        <rect width={W} height={H} fill={C.terra} />
        {names.map(([nm, role, c], i) => (
          <g key={i} opacity={prog(t, k(c), 0.3)}>
            <Stick x={290 + i * 450} y={820} s={1.2} t={t} arms={i === 0 ? [[150, 10], [40, 50]] : [[40, 60], [40, 60]]} head={['#ffe1c4', '#f6d3b0', '#ffe8d0', '#f0c9a4'][i]} />
            {i === 0 && <Guitar x={290} y={640} s={0.9} />}
            {i === 1 && <Guitar x={740} y={640} s={0.9} color={C.blue} />}
            {i === 2 && <Keys x={1190} y={880} s={0.9} />}
            {i === 3 && <Drums x={1640} y={900} s={0.7} />}
            <Tag x={290 + i * 450} y={190} text={nm} s={pop(k(c))} size={46} rot={(i % 2 ? 3 : -3)} w={400} />
            <text x={290 + i * 450} y={300} fontFamily={FONT.hand} fontWeight={700} fontSize={50} textAnchor="middle" fill={C.cream} stroke={C.ink} strokeWidth={8} paintOrder="stroke">{role}</text>
          </g>
        ))}
      </g>
      <g opacity={Cc}>
        <rect width={W} height={H} fill="#1d1410" />
        <g opacity={1 - prog(t, k('split') - 0.3, 0.3)}>
          <path d="M 260 0 L 120 900 L 760 900 Z" fill="#fff2c4" opacity={0.18} />
          <rect y={860} width={W} height={220} fill="#4a2e1c" />
          {[0, 1, 2, 3].map((i) => <Stick color={C.cream} key={i} x={240 + i * 170} y={900} s={1.0} t={t * 1.5 + i} arms={[[60 + wob(t, 2, 20, i), 40], [60, 40]]} />)}
          <DateCard x={440} y={220} top="NEW BANDS CONTEST" big="1984" s={pop(k('contest')) * 0.8} />
          <g opacity={prog(t, k('demo'), 0.3)}><Cassette x={1100} y={330} s={0.9 * pop(k('demo'))} label="DEMO · studio" spin={t * 0.4} /></g>
          <g opacity={prog(t, k('dj'), 0.3)}>
            <Radio x={1560} y={700} s={0.9} on={1} t={t} waves={1} />
            <Tag x={1560} y={810} text="played on NDR... then gone" s={pop(k('dj'))} size={46} />
          </g>
        </g>
        <g opacity={prog(t, k('split') - 0.3, 0.3)}>
          <rect y={860} width={W} height={220} fill="#4a2e1c" />
          {[0, 1, 2, 3].map((i) => <Stick color={C.cream} key={i} x={960 + (i - 1.5) * (170 + split * 380)} y={900} s={1.0} t={t} walk={split < 1 ? 1.2 : 0} flip={i < 2} />)}
          <Title x={960} y={200} size={110} s={pop(k('split'))} fill={C.cream}>1985: SPLIT UP</Title>
          <g opacity={prog(t, k('never'), 0.2)}><g transform={`translate(960,480) rotate(-8) scale(${pop(k('never'))})`}><rect x={-440} y={-80} width={880} height={160} rx={16} fill="none" stroke={C.red} strokeWidth={14} /><text y={8} fontFamily={FONT.title} fontSize={86} textAnchor="middle" dominantBaseline="middle" fill={C.red}>NEVER RELEASED</text></g></g>
        </g>
      </g>
      <g opacity={D}>
        <rect width={W} height={H} fill="#16102a" />
        <QMarks t={t} />
        {[0, 1, 2, 3].map((i) => <g key={i}><Stick color={C.cream} x={480 + i * 320} y={900} s={1.3} t={t} arms={[[70, 95], [70, 95]]} /><Bubble x={480 + i * 320} y={420} w={200} text="?" size={80} s={pop(k('craze') + i * 0.12)} /></g>)}
        <Title x={960} y={150} size={110} s={pop(k('noticed'))} fill={C.fire2}>THEY HAD NO IDEA</Title>
      </g>
    </Stage>
  );
};

/* ===================== AFTER ===================== */
export const After: React.FC = () => {
  const t = useT(); const pop = usePop(); const id = 'after'; const k = (n: string) => cue(id, n); const vis = useVis(id);
  const A = vis('best', 'december'), B = vis('december', 'twelfth'), Cc = vis('twelfth');
  return (
    <Stage frames={fr(id)} bg="#1d1410" zoom={[1, 1.04]}>
      <Defs />
      <g opacity={A}>
        <rect width={W} height={H} fill="#3a2416" />
        <rect y={820} width={W} height={260} fill="#2a1a10" />
        <g opacity={1 - prog(t, k('seventh') - 0.3, 0.3)}><Title x={960} y={480} size={120} s={pop(k('best'))} fill={C.fire2}>THE BEST PART...</Title></g>
        <g opacity={prog(t, k('seventh') - 0.3, 0.3)}>
          <DateCard x={330} y={200} top="3 DAYS LATER" big="7 NOV 2024" s={pop(k('seventh')) * 0.8} />
          {[0, 1, 2].map((i) => <g key={i}><Stick color={C.cream} x={760 + i * 260} y={880} s={1.2} t={t} arms={[[60, 60], [50, 40]]} /><Guitar x={760 + i * 260} y={720} s={0.8} rot={-60} color={['#c98a4a', '#d9a35c', '#b0743a'][i]} /></g>)}
          <Mic x={1020} y={650} s={0.8} label="NDR" />
          <g opacity={prog(t, k('acoustic'), 0.3)}><Tag x={1020} y={330} text="acoustic · live on NDR in Kiel" s={pop(k('acoustic'))} size={58} /></g>
          <g opacity={prog(t, k('same'), 0.3)}><Tag x={1500} y={190} text="same broadcaster, ~40 years on" s={pop(k('same'))} size={48} rot={3} fill={C.fire2} /></g>
        </g>
      </g>
      <g opacity={B}>
        <rect width={W} height={H} fill="#16102a" />
        <path d="M 960 0 L 560 860 L 1360 860 Z" fill="#fff2c4" opacity={0.15} />
        <rect y={820} width={W} height={260} fill="#2a1a10" />
        <DateCard x={330} y={200} top="REUNION · MUNICH" big="DEC 2024" s={pop(k('december')) * 0.8} />
        {[0, 1, 2].map((i) => <Stick color={C.cream} key={i} x={800 + i * 170} y={860} s={1.1} t={t * 1.5 + i} arms={[[60 + wob(t, 2, 18, i), 40], [60, 40]]} />)}
        {[0, 1, 2, 3, 4, 5].map((i) => <g key={i} opacity={prog(t, k('cameras') + i * 0.12, 0.2)}><Camera x={[180, 400, 1520, 1740, 280, 1640][i]} y={i < 4 ? 1040 : 760} s={0.8} flip={i >= 2 && i !== 4} /></g>)}
        <g opacity={prog(t, k('cameras'), 0.3)}><Tag x={1560} y={420} text="6 camera teams!" s={pop(k('cameras'))} size={58} /></g>
        <g opacity={prog(t, k('single'), 0.3)}><Cassette x={960} y={350} s={0.75 * pop(k('single'))} label="OFFICIAL SINGLE" spin={t * 0.3} color="#c4572e" /></g>
      </g>
      <g opacity={Cc}>
        <rect width={W} height={H} fill="url(#darkBg)" />
        <DateCard x={330} y={200} top="REDDIT POST" big="12 JAN 2025" s={pop(k('twelfth')) * 0.8} />
        <g opacity={prog(t, k('daughter'), 0.3)}><Post x={1180} y={220} user="his daughter" text="My dad found a cassette of the studio version!" w={900} s={pop(k('daughter'))} /></g>
        <ellipse cx={960} cy={620} rx={600} ry={300} fill="url(#glow)" opacity={0.6 * prog(t, k('cassette'), 0.5)} />
        <g opacity={prog(t, k('cassette'), 0.3)}><Cassette x={960} y={620} s={1.3 * pop(k('cassette'))} label="STUDIO VERSION" spin={t * 0.4} /></g>
        <g opacity={prog(t, k('radio'), 0.3)}><Tag x={1500} y={480} text="the one that aired!" s={pop(k('radio'))} size={52} rot={4} fill={C.fire2} /></g>
        <g opacity={prog(t, k('released'), 0.3)}><Title x={960} y={960} size={100} s={pop(k('released'))} fill={C.fire2}>RELEASED THE NEXT DAY</Title></g>
      </g>
    </Stage>
  );
};

/* ===================== TRUTH ===================== */
export const Truth: React.FC = () => {
  const t = useT(); const pop = usePop(); const id = 'truth'; const k = (n: string) => cue(id, n); const vis = useVis(id);
  const A = vis('q', 'wasnt'), B = vis('wasnt', 'twist'), Cc = vis('twist');
  return (
    <Stage frames={fr(id)} bg="#1d1410" zoom={[1, 1.03]}>
      <Defs />
      <g opacity={A}>
        <rect width={W} height={H} fill={C.terra} />
        <Halo x={380} y={640} r={280} />
        <MJ x={380} y={940} s={1.0} t={t} pose={t < k('real') ? 'think' : 'present'} talk={talkAt(id, t)} />
        <g opacity={1 - prog(t, k('real') - 0.3, 0.3)}><Title x={1200} y={460} size={130} s={pop(k('q'))} fill={C.cream}>IS IT TRUE?</Title></g>
        <g opacity={prog(t, k('real') - 0.2, 0.3)}>
          <Title x={1200} y={150} size={96} fill={C.fire2}>WHAT'S REAL</Title>
          {[['17 years: 2007 → 2024', 'seventeen'], ['an unreleased demo', 'demo'], ["the DJ didn't remember", 'remember']].map(([tx, c], i) => (
            <g key={c} opacity={prog(t, k(c), 0.3)} transform={`translate(0,${i * 210})`}>
              <rect x={760} y={260} width={900} height={160} rx={24} fill={C.cream} stroke={C.ink} strokeWidth={7} />
              <Mark x={850} y={340} s={0.6 * pop(k(c) + 0.2)} ok />
              <text x={940} y={345} fontFamily={FONT.title} fontSize={52} dominantBaseline="middle" fill={C.ink}>{tx}</text>
            </g>
          ))}
        </g>
      </g>
      <g opacity={B}>
        <rect width={W} height={H} fill="#1b2033" />
        <Title x={960} y={130} size={96} s={pop(k('wasnt'))} fill={C.fire2}>WHAT WASN'T</Title>
        {[['GHOST', 'ghost'], ['HOAX', 'hoax']].map(([tx, c], i) => (
          <g key={c} opacity={prog(t, k(c), 0.2) * (1 - prog(t, k('small') - 0.2, 0.3))}>
            <rect x={300 + i * 760} y={330} width={560} height={220} rx={24} fill="#2a2f5a" stroke={C.ink} strokeWidth={7} />
            <Title x={580 + i * 760} y={440} size={90} fill={C.cream}>{tx}</Title>
            <Mark x={580 + i * 760} y={440} s={1.5 * pop(k(c) + 0.2)} />
          </g>
        ))}
        <g opacity={prog(t, k('small') - 0.2, 0.3)}>
          {[0, 1, 2, 3].map((i) => <Stick color={C.cream} key={i} x={260 + i * 110} y={820} s={0.8} t={t} />)}
          <Tag x={420} y={420} text="a small band from Kiel" s={pop(k('small'))} size={50} />
          <g opacity={prog(t, k('station'), 0.3)}><Radio x={960} y={800} s={0.9} on={1} t={t} waves={1} /><Tag x={960} y={420} text="a radio station" s={pop(k('station'))} size={50} rot={3} /></g>
          <g opacity={prog(t, k('kid'), 0.3)}><Stick color={C.cream} x={1460} y={840} s={1.0} t={t} arms={[[60, 40], [60, 40]]} /><Cassette x={1620} y={760} s={0.35} label="mix" /><Tag x={1520} y={420} text="one kid with a tape deck" s={pop(k('kid'))} size={50} /></g>
        </g>
      </g>
      <g opacity={Cc}>
        <rect width={W} height={H} fill="#e9c98f" />
        <Monitor x={480} y={520} s={0.9}><Title x={0} y={-10} size={70} fill={C.ink} stroke={C.cream} sw={2}>THE WEB</Title><Mark x={0} y={-10} s={pop(k('never') + 0.3) * 1.1} /></Monitor>
        <g opacity={prog(t, k('newspapers'), 0.3)}>
          <ellipse cx={1400} cy={520} rx={420} ry={360} fill="url(#glow)" opacity={0.7} />
          <Newspaper x={1400} y={520} s={0.9 * pop(k('newspapers'))} rot={4} head="1984" hl={1} seed={9} />
        </g>
        <Title x={960} y={100} size={88} s={pop(k('twist'))} fill={C.red} stroke="#fff" sw={10}>THE TWIST</Title>
        <g opacity={prog(t, k('newspapers'), 0.3)}><Title x={960} y={990} size={92} s={pop(k('newspapers') + 0.2)} fill={C.cream}>THE ANSWER WAS ON PAPER</Title></g>
      </g>
    </Stage>
  );
};

/* ===================== LISTEN ===================== */
const NOTES = (mcue as any).notes as [number, number, number][];
const L_START = (mcue as any).listen_scene_start as number;
const BEAT = ((mcue as any).beat as number) || 0.54;
export const Listen: React.FC = () => {
  const t = useT(); const pop = usePop(); const id = 'listen'; const k = (n: string) => cue(id, n);
  const gt = L_START + t;
  const L0 = (mcue as any).listen_music_start as number;
  const playing = gt > L0 - 0.2;
  const hit: number[] = []; let amp = 0;
  for (const [at, d, m] of NOTES) if (gt >= at && gt < at + d) { hit.push(m - 60); amp = Math.max(amp, 1 - (gt - at) / (d + 0.3)); }
  const pulse = playing ? Math.pow(1 - ((gt - L0) / BEAT) % 1, 3) : 0;
  const P = prog(t, k('listen') + 0.4, 0.6);
  return (
    <Stage frames={fr(id)} bg="#120c2c" zoom={[1, 1.04]} dip={14}>
      <Defs />
      <g opacity={1 - P}>
        <rect width={W} height={H} fill={C.terra} />
        <Halo x={400} y={640} r={280} />
        <MJ x={400} y={940} s={1.0} t={t} pose={t > k('promised') ? 'present' : 'shrug'} talk={talkAt(id, t)} />
        <g opacity={1 - prog(t, k('promised') - 0.3, 0.3)}>
          <Tag x={1250} y={380} text="not the song..." s={pop(0.5)} size={70} />
          <g opacity={prog(t, k('belongs'), 0.3)}><Tag x={1250} y={560} text="it belongs to Fex" s={pop(k('belongs'))} size={70} rot={3} fill={C.fire2} /></g>
        </g>
        <g opacity={prog(t, k('promised') - 0.3, 0.3)}>
          <Synth x={1250} y={560} s={0.72 * pop(k('promised'))} t={t} />
          <g opacity={prog(t, k('dx'), 0.3)}><Title x={1250} y={230} size={80} s={pop(k('dx'))} fill={C.cream}>YAMAHA DX7 · 1983</Title></g>
          {[['glassy bells', 'glassy'], ['punchy bass', 'punchy'], ['shimmering pads', 'pads']].map(([tx, c], i) => (
            <g key={c} opacity={prog(t, k(c), 0.3) * (1 - prog(t, k('recreation') - 0.3, 0.3))}><Tag x={900 + i * 340} y={820} text={tx} s={pop(k(c))} size={46} rot={(i - 1) * 3} /></g>
          ))}
          <g opacity={prog(t, k('recreation'), 0.3)}><Title x={1250} y={850} size={66} s={pop(k('recreation'))} fill={C.fire2}>OUR RECREATION · OUR OWN TUNE</Title></g>
        </g>
      </g>
      <g opacity={P}>
        <Retro t={t} />
        <circle cx={960} cy={560} r={300 + pulse * 18} fill="none" stroke="#ffd34a" strokeWidth={6} opacity={0.5 * pulse} />
        <Synth x={960} y={860} s={1.2 + amp * 0.01} t={t} hit={hit} />
        {hit.length > 0 && Array.from({length: 3}).map((_, i) => <Note key={i} x={700 + i * 260 + wob(t, 0.5, 30, i)} y={360 - ((t * 0.8 + i * 0.33) % 1) * 160} s={1.2} o={0.9} fill={i % 2 ? '#9ee6ff' : C.fire2} />)}
        <Title x={960} y={110} size={110} fill="#ffd34a" stroke="#2a0d3a">LISTEN</Title>
        <text x={960} y={205} fontFamily={FONT.hand} fontWeight={700} fontSize={56} textAnchor="middle" fill={C.cream} stroke="#2a0d3a" strokeWidth={8} paintOrder="stroke">our own 80s-style tune · not the Fex song</text>
      </g>
    </Stage>
  );
};

/* ===================== OUTRO ===================== */
export const Outro: React.FC = () => {
  const t = useT(); const pop = usePop(); const id = 'outro'; const k = (n: string) => cue(id, n); const vis = useVis(id);
  const A = vis('one', 'think'), B = vis('think', 'sub'), S = vis('sub', 'next'), N = vis('next', 'mj'), E = vis('mj');
  return (
    <Stage frames={fr(id)} zoom={[1, 1.03]} bg="#1d1410" dip={14}>
      <Defs />
      <g opacity={A}>
        <rect width={W} height={H} fill="url(#darkBg)" />
        <Title x={960} y={200} size={100} s={pop(k('one'))} fill={C.fire2}>ONE CASSETTE</Title>
        <Title x={960} y={380} size={100} s={pop(k('seventeen'))}>17 YEARS</Title>
        <Title x={960} y={560} size={100} s={pop(k('sixty'))}>61,000 DETECTIVES</Title>
        <Title x={960} y={770} size={84} s={pop(k('band'))} fill={C.red} stroke="#fff" sw={12}>A BAND WHO DIDN'T KNOW</Title>
      </g>
      <g opacity={B}>
        <rect width={W} height={H} fill={C.terra} />
        <MJ x={380} y={1020} s={1.05} t={t} pose="point" talk={talkAt(id, t)} />
        <g transform={`translate(1150,500) scale(${pop(k('think'))})`}>
          <rect x={-560} y={-300} width={1120} height={600} rx={36} fill={C.cream} stroke={C.ink} strokeWidth={9} />
          <text x={0} y={-200} fontFamily={FONT.title} fontSize={64} textAnchor="middle" fill={C.ink}>WHAT DO YOU THINK?</text>
          <g transform={`translate(-250,0) scale(${pop(k('mystery'))})`}><rect x={-220} y={-80} width={440} height={160} rx={30} fill="#4a1d5e" stroke={C.ink} strokeWidth={8} /><text y={8} fontFamily={FONT.title} fontSize={66} textAnchor="middle" dominantBaseline="middle" fill="#fff">MYSTERY</text></g>
          <g transform={`translate(250,0) scale(${pop(k('solved'))})`}><rect x={-220} y={-80} width={440} height={160} rx={30} fill={C.green} stroke={C.ink} strokeWidth={8} /><text y={8} fontFamily={FONT.title} fontSize={66} textAnchor="middle" dominantBaseline="middle" fill="#fff">SOLVED</text></g>
          <g opacity={prog(t, k('comments'), 0.3)}><text x={0} y={200} fontFamily={FONT.hand} fontWeight={700} fontSize={70} textAnchor="middle" fill={C.ink}>tell me in the comments!</text></g>
        </g>
      </g>
      <g opacity={S}>
        <rect width={W} height={H} fill={C.terra} />
        <circle cx={560} cy={560} r={330} fill="#f0a35c" stroke={C.ink} strokeWidth={8} />
        <MJ x={560} y={900} s={1.2} t={t} pose="point" talk={talkAt(id, t)} />
        <g transform={`translate(1300,520) scale(${pop(k('sub')) * (t > k('sub') + 0.5 && t < k('sub') + 0.7 ? 0.93 : 1)})`}>
          <rect x={-300} y={-80} width={600} height={160} rx={30} fill={t > k('sub') + 0.6 ? '#9a9a9a' : C.red} stroke={C.ink} strokeWidth={9} />
          <text y={8} fontFamily={FONT.title} fontSize={72} textAnchor="middle" dominantBaseline="middle" fill="#fff">{t > k('sub') + 0.6 ? 'SUBSCRIBED' : 'SUBSCRIBE'}</text>
        </g>
      </g>
      <g opacity={N}>
        <rect width={W} height={H} fill="#2b2a5c" />
        <rect y={760} width={W} height={320} fill="#8c7a62" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={i * 280} y={360 - (i % 3) * 60} width={240} height={420 + (i % 3) * 60} fill={['#c99a63', '#b98a55', '#ddb784'][i % 3]} stroke={C.ink} strokeWidth={6} />)}
        {Array.from({length: 7}).map((_, i) => <Stick key={i} x={300 + i * 220} y={940 - Math.abs(Math.sin(t * 4 + i)) * 40} s={0.9} t={t} arms={[[150 + wob(t, 2, 20, i), 20], [150 - wob(t, 2, 20, i), 20]]} />)}
        <Title x={960} y={120} size={72} fill={C.cream} s={pop(k('next'))}>NEXT ON MJ SOUND CHRONICLES</Title>
        <DateCard x={960} y={330} top="STRASBOURG" big="JULY 1518" s={pop(k('strasbourg')) * 0.8} rot={-2} />
        <g opacity={prog(t, k('dancing'), 0.3)}><Title x={960} y={560} size={88} fill={C.fire2} s={pop(k('dancing'))}>THEY COULDN'T STOP DANCING</Title></g>
        <g opacity={prog(t, k('hire'), 0.3)}><Tag x={960} y={680} text="...so the town hired a band" s={pop(k('hire'))} size={60} /></g>
      </g>
      <g opacity={E}>
        <rect width={W} height={H} fill={C.terra} />
        <circle cx={560} cy={560} r={330} fill="#f0a35c" stroke={C.ink} strokeWidth={8} />
        <MJ x={560} y={900} s={1.2} t={t} pose="wave" talk={talkAt(id, t)} />
        <Title x={1300} y={440} size={120} fill={C.cream} s={pop(k('mj'))}>MJ SOUND</Title>
        <Title x={1300} y={580} size={96} fill={C.fire2} s={pop(k('mj') + 0.2)}>CHRONICLES</Title>
        <Title x={1300} y={760} size={48} fill={C.cream} s={pop(k('end'))}>SEE YOU IN THE NEXT CHRONICLE</Title>
      </g>
    </Stage>
  );
};
