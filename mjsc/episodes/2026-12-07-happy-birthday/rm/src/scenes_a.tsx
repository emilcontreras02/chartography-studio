import React from 'react';
import {C, FONT, W, H, Stage, Defs, MJ, Stick, Title, Tag, Note, Mark, Burst, cue, useT, usePop, prog, clamp, wob, talkAt, rnd, sceneById, House} from './lib';
import {DateCard, Bubble, Globe, Newspaper, Monitor, HandMic, Gavel, Book, Magnifier, PriceTag, PatentDoc, Camera, Dancer, Cake, Piano, Marquee, Clapper, Invoice, CopyMark} from './art';

export const fr = (id: string) => sceneById(id).frames;
export const useVis = (id: string) => {
  const t = useT();
  return (a: string, b?: string) => prog(t, cue(id, a) - 0.25, 0.35) * (b ? 1 - prog(t, cue(id, b) - 0.3, 0.3) : 1);
};
export const Halo: React.FC<{x: number; y: number; r?: number; fill?: string}> = ({x, y, r = 300, fill = '#f0a35c'}) => <circle cx={x} cy={y} r={r} fill={fill} stroke={C.ink} strokeWidth={8} />;
export const Panel: React.FC<{x: number; y: number; w: number; h: number; fill?: string; rot?: number; s?: number; children?: React.ReactNode}> = ({x, y, w, h, fill = C.cream, rot = 0, s = 1, children}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-w / 2 + 10} y={-h / 2 + 12} width={w} height={h} rx={22} fill="rgba(0,0,0,.3)" />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={22} fill={fill} stroke={C.ink} strokeWidth={7} />
    {children}
  </g>
);
export const Stripes: React.FC<{t: number; fill?: string; stripe?: string}> = ({t, fill = C.terra, stripe = '#d2683c'}) => (
  <g>
    <rect width={W} height={H} fill={fill} />
    {Array.from({length: 18}).map((_, i) => <rect key={i} x={-200 + i * 140 + (t * 30) % 140} y={0} width={60} height={H} fill={stripe} opacity={0.35} transform="skewX(-20)" />)}
  </g>
);
/** stick singer holding a mic, notes floating */
export const Singer: React.FC<{x: number; y: number; s?: number; t: number; head?: string; flip?: boolean; notes?: boolean}> = ({x, y, s = 1, t, head, flip, notes = true}) => (
  <g>
    <Stick x={x} y={y} s={s} t={t} head={head} flip={flip} arms={[[20, 10], [60, 100]]} />
    <HandMic x={x + (flip ? -1 : 1) * 40 * s} y={y - 150 * s} s={0.45 * s} rot={flip ? 20 : -20} />
    {notes && [0, 1].map((i) => <Note key={i} x={x + (flip ? -1 : 1) * (90 + i * 50) * s} y={y - (260 + ((t * 0.7 + i * 0.5) % 1) * 120) * s} s={0.7 * s} o={1 - ((t * 0.7 + i * 0.5) % 1)} fill={i ? '#9ee6ff' : C.fire2} />)}
  </g>
);
export const Stamp: React.FC<{x: number; y: number; s?: number; text: string; rot?: number; color?: string}> = ({x, y, s = 1, text, rot = -12, color = C.red}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-text.length * 38 - 30} y={-80} width={text.length * 76 + 60} height={160} rx={14} fill="rgba(255,255,255,.85)" stroke={color} strokeWidth={14} />
    <text x={0} y={8} fontFamily={FONT.title} fontSize={110} textAnchor="middle" dominantBaseline="middle" fill={color}>{text}</text>
  </g>
);

/** little party crowd around a cake */
export const Party: React.FC<{t: number; o?: number; cx?: number; s?: number}> = ({t, o = 1, cx = 640, s = 1}) => (
  <g opacity={o} transform={`translate(${cx},0)`}>
    <Cake x={0} y={900} s={0.8 * s} t={t} />
    {[-330, -230, 230, 330].map((dx, i) => (
      <g key={i}>
        <Stick x={dx * s} y={1000} s={0.8 * s} t={t} head={['#ffd9b0', '#c98d5e', '#f2c49a', '#8d5a3b'][i]} flip={dx > 0} arms={[[150 + wob(t, 1.2, 10, i), 30], [150 + wob(t, 1.2, 10, i + 1), 30]]} />
        <Note x={dx * s + (dx > 0 ? 40 : -40)} y={620 - ((t * 0.6 + i * 0.3) % 1) * 160} s={0.6} o={1 - ((t * 0.6 + i * 0.3) % 1)} fill={i % 2 ? '#9ee6ff' : C.fire2} />
      </g>
    ))}
  </g>
);
const Confetti: React.FC<{t: number; n?: number; o?: number}> = ({t, n = 60, o = 1}) => (
  <g opacity={o}>{Array.from({length: n}).map((_, i) => {
    const y = ((t * (80 + rnd(i) * 120) + rnd(i + 7) * H) % (H + 100)) - 50;
    return <rect key={i} x={rnd(i + 3) * W + wob(t, 0.5, 30, i)} y={y} width={18} height={10} fill={['#ff4fd0', '#ffd34a', '#9ee6ff', '#b6f0a0', C.red][i % 5]} transform={`rotate(${t * 200 + i * 37} ${rnd(i + 3) * W} ${y})`} />;
  })}</g>
);
export {Confetti};

/* ===================== HOOK ===================== */
export const Hook: React.FC = () => {
  const t = useT(); const pop = usePop(); const id = 'hook'; const k = (n: string) => cue(id, n); const vis = useVis(id);
  const A = vis('sung', 'claimed'), B = vis('claimed', 'bill'), Cc = vis('bill', 'stick'), D = vis('stick');
  return (
    <Stage frames={fr(id)} bg="#141020" zoom={[1, 1.06]}>
      <Defs />
      <g opacity={A}>
        <rect width={W} height={H} fill="#2b2a5c" />
        {Array.from({length: 10}).map((_, i) => <circle key={i} cx={100 + i * 190} cy={90 + (i % 2) * 50} r={18} fill={['#ff4fd0', '#ffd34a', '#9ee6ff'][i % 3]} opacity={0.5 + 0.5 * Math.sin(t * 5 + i)} />)}
        <Party t={t} cx={620} />
        <Title x={1380} y={300} size={110} s={pop(k('sung'))} fill={C.fire2}>HAPPY BIRTHDAY</Title>
        <g opacity={prog(t, k('sung') + 0.5, 0.3)}><Tag x={1380} y={450} text="sung hundreds of times" s={pop(k('sung') + 0.5)} size={56} /></g>
        <g opacity={prog(t, k('parties'), 0.3)}>
          {['parties', 'classrooms', 'restaurants'].map((w, i) => <Tag key={w} x={1180 + i * 230} y={640 + (i % 2) * 70} text={w} s={pop(k('parties') + i * 0.6)} size={48} rot={-4 + i * 4} fill={[C.paper, '#c8f0ff', '#ffe08a'][i]} />)}
        </g>
      </g>
      <g opacity={B}>
        <rect width={W} height={H} fill="url(#darkBg)" />
        <CopyMark x={500} y={480} s={1.1 * pop(k('claimed'))} rot={wob(t, 0.3, 6)} />
        <Title x={500} y={800} size={96} s={pop(k('claimed') + 0.3)} fill={C.cream}>~80 YEARS</Title>
        <Tag x={500} y={930} text="a company claimed it owned the song" s={pop(k('claimed') + 0.6)} size={46} />
        <g opacity={prog(t, k('giant'), 0.3)}>
          <PriceTag x={1340} y={430} s={0.95 * pop(k('giant'))} text="$2,000,000" />
          <Title x={1340} y={640} size={92} s={pop(k('giant') + 0.3)} fill={C.fire2}>A YEAR</Title>
          <Tag x={1340} y={780} text="reportedly, at its peak" s={pop(k('giant') + 0.6)} size={46} rot={2} />
        </g>
      </g>
      <g opacity={Cc}>
        <rect width={W} height={H} fill="#e9c98f" />
        <Stick x={480} y={960} s={1.3} t={t} head="#c98d5e" arms={[[30, 20], [100, 40]]} />
        <Camera x={760} y={980} s={1.1} flip />
        <Invoice x={1280} y={460} s={1.0 * pop(k('bill'))} rot={4} amount="$1,500" note="to use one song" />
        <g opacity={prog(t, k('fought'), 0.3)}><Title x={1280} y={900} size={96} s={pop(k('fought'))} fill={C.red} stroke="#fff" sw={14} rot={-3}>SHE FOUGHT BACK</Title></g>
      </g>
      <g opacity={D}>
        <rect width={W} height={H} fill="#16102a" />
        <Halo x={-200 + 640 * prog(t, k('stick') - 0.2, 1.3)} y={640} r={260} />
        <MJ x={-200 + 640 * prog(t, k('stick') - 0.2, 1.3)} y={940} s={0.85} t={t} walk={t < k('stick') + 1.1 && t > k('stick') - 0.2 ? 1 : 0} pose={t > k('hear') ? 'present' : 'point'} talk={talkAt(id, t)} />
        <Title x={1260} y={180} size={88} s={pop(k('stick'))} fill={C.fire2}>BY THE END:</Title>
        <g opacity={prog(t, k('who'), 0.3)}><Tag x={1260} y={360} text="who really wrote it" s={pop(k('who'))} size={64} rot={-2} /></g>
        <g opacity={prog(t, k('judge'), 0.3)}><Gavel x={980} y={600} s={0.6 * pop(k('judge'))} hit={clamp(Math.sin((t - k('judge')) * 6))} /><Tag x={1440} y={580} text="how a judge ended the fight" s={pop(k('judge') + 0.2)} size={52} rot={2} /></g>
        <g opacity={prog(t, k('hear'), 0.3)}>
          <Title x={1260} y={810} size={70} s={pop(k('hear'))} fill={C.cream}>OUR RECREATION OF</Title>
          <Title x={1260} y={920} size={78} s={pop(k('hear') + 0.3)} fill={C.red} stroke="#fff" sw={12}>THE 1893 TUNE</Title>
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
      <Stripes t={t} />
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

/* ===================== SISTERS ===================== */
const Kid: React.FC<{x: number; t: number; i: number}> = ({x, t, i}) => (
  <Stick x={x} y={1010} s={0.55} t={t} head={['#ffd9b0', '#c98d5e', '#f2c49a', '#8d5a3b', '#ffe2c4'][i % 5]} arms={[[150 + wob(t, 1.5, 12, i), 30], [150 + wob(t, 1.5, 12, i + 2), 30]]} />
);
export const Sisters: React.FC = () => {
  const t = useT(); const pop = usePop(); const id = 'sisters'; const k = (n: string) => cue(id, n); const vis = useVis(id);
  const A = vis('start', 'mildred'), B = vis('mildred', 'y1893'), Cc = vis('y1893');
  return (
    <Stage frames={fr(id)} bg="#7fc3d3" zoom={[1, 1.05]}>
      <Defs />
      <g opacity={A}>
        <rect width={W} height={H} fill="url(#daySky)" />
        <circle cx={1650} cy={200} r={90} fill={C.fire2} stroke={C.ink} strokeWidth={6} />
        <rect y={860} width={W} height={220} fill={C.green} stroke={C.ink} strokeWidth={6} />
        {[[260, 300, 360], [620, 260, 300], [980, 340, 420], [1380, 280, 330]].map(([x, w, h], i) => <House key={i} x={x} y={880} w={w} h={h} fill={[C.sand2, '#e7a98a', C.clayL, '#d9c49a'][i]} />)}
        <Title x={960} y={200} size={110} s={pop(k('start'))} fill={C.cream}>LOUISVILLE</Title>
        <g opacity={prog(t, k('ky'), 0.3)}><Tag x={960} y={340} text="Kentucky" s={pop(k('ky'))} size={72} /></g>
        <g opacity={prog(t, k('ky') + 0.8, 0.3)}><Title x={960} y={480} size={84} s={pop(k('ky') + 0.8)} fill={C.fire2}>TWO SISTERS</Title></g>
      </g>
      <g opacity={B}>
        <rect width={W} height={H} fill="#f4e6c8" />
        <rect y={1010} width={W} height={70} fill={C.clay} />
        {/* Mildred at the piano */}
        <Piano x={500} y={1010} s={0.75} hit={t > k('melody') ? Math.floor(t * 3) % 13 : -1} />
        <Stick x={300} y={1010} s={1.1} t={t} head="#ffe2c4" arms={[[60, 70], [60, 70]]} />
        <Tag x={420} y={260} text="Mildred Hill" s={pop(k('mildred'))} size={70} />
        <Tag x={420} y={380} text="pianist & songwriter" s={pop(k('mildred') + 0.4)} size={46} fill="#c8f0ff" rot={2} />
        <g opacity={prog(t, k('melody'), 0.3)}>
          {[0, 1, 2].map((i) => <Note key={i} x={560 + i * 70} y={560 - ((t * 0.6 + i * 0.33) % 1) * 140} s={0.8} o={1 - ((t * 0.6 + i * 0.33) % 1)} fill={C.fire2} />)}
          <Title x={420} y={500} size={60} s={pop(k('melody'))} fill={C.cream}>THE MELODY</Title>
        </g>
        {/* Patty the teacher */}
        <g opacity={prog(t, k('patty'), 0.3)}>
          <Stick x={1300} y={1010} s={1.1} t={t} head="#ffd9b0" arms={[[20, 10], [120, -10]]} flip />
          <Tag x={1400} y={260} text="Patty Smith Hill" s={pop(k('patty'))} size={70} rot={3} />
          <Tag x={1400} y={380} text="kindergarten teacher" s={pop(k('patty') + 0.4)} size={46} fill="#ffe08a" />
        </g>
        <g opacity={prog(t, k('words'), 0.3)}><Title x={1400} y={500} size={60} s={pop(k('words'))} fill={C.cream}>THE WORDS</Title></g>
        <g opacity={prog(t, k('tested'), 0.3)}>{[0, 1, 2, 3].map((i) => <Kid key={i} x={1500 + i * 100} t={t} i={i} />)}</g>
      </g>
      <g opacity={Cc}>
        <rect width={W} height={H} fill="url(#darkBg)" />
        <Book x={460} y={600} s={1.1 * pop(k('book'))} rot={-5} title="SONG" sub="STORIES" />
        <g opacity={prog(t, k('book'), 0.3)}><Tag x={460} y={900} text="for the Kindergarten" s={pop(k('book') + 0.3)} size={52} /></g>
        <DateCard x={460} y={170} top="PUBLISHED" big="1893" s={0.7 * pop(k('y1893'))} />
        <g opacity={prog(t, k('not'), 0.3) * (1 - prog(t, k('gm') - 0.2, 0.3))}>
          <Title x={1300} y={420} size={90} s={pop(k('not'))} fill={C.cream}>A BIRTHDAY SONG?</Title>
          <Mark x={1300} y={640} s={1.4 * pop(k('not') + 0.4)} />
        </g>
        <g opacity={prog(t, k('gm') - 0.2, 0.3)}>
          <Tag x={1300} y={330} text="it was called" s={pop(k('gm'))} size={60} />
          <Title x={1300} y={520} size={120} s={pop(k('gm') + 0.2)} fill={C.fire2}>GOOD MORNING</Title>
          <Title x={1300} y={680} size={120} s={pop(k('gm') + 0.4)} fill={C.fire2}>TO ALL</Title>
          <Tag x={1300} y={850} text="same melody, different words" s={pop(k('gm') + 1.2)} size={46} fill="#c8f0ff" rot={2} />
        </g>
      </g>
    </Stage>
  );
};

/* ===================== WORDS ===================== */
export const Words: React.FC = () => {
  const t = useT(); const pop = usePop(); const id = 'words'; const k = (n: string) => cue(id, n); const vis = useVis(id);
  const A = vis('where', 'y1911'), B = vis('y1911', 'y1920'), Cc = vis('y1920');
  return (
    <Stage frames={fr(id)} bg="#16102a" zoom={[1, 1.05]}>
      <Defs />
      <g opacity={A}>
        <Stripes t={t} fill="#3b6fb6" stripe="#4c80c6" />
        <Halo x={480} y={640} r={290} />
        <MJ x={480} y={960} s={1.0} t={t} pose="think" talk={talkAt(id, t)} />
        <Bubble x={1250} y={330} w={900} text="WHO WROTE THE WORDS?" s={pop(k('where'))} size={60} />
        <g opacity={prog(t, k('nobody'), 0.3)}>
          <Title x={1250} y={640} size={260} s={pop(k('nobody'))} fill={C.fire2} rot={wob(t, 0.6, 4)}>?</Title>
          <Tag x={1250} y={880} text="nobody knows for sure" s={pop(k('nobody') + 0.3)} size={60} />
        </g>
      </g>
      <g opacity={B}>
        <rect width={W} height={H} fill="#e9c98f" />
        <Book x={560} y={600} s={1.15 * pop(k('book'))} rot={4} title="TEACHERS'" sub="BOOK" />
        <DateCard x={560} y={190} top="FIRST IN PRINT" big="1911" s={0.8 * pop(k('y1911'))} />
        <Title x={1340} y={360} size={76} s={pop(k('y1911') + 0.4)} fill={C.cream}>FULL BIRTHDAY LYRICS</Title>
        <g opacity={prog(t, k('book'), 0.3)}><Tag x={1340} y={500} text="in a book for elementary teachers" s={pop(k('book'))} size={50} /></g>
        <g opacity={prog(t, k('noauthor'), 0.3)}>
          <Panel x={1340} y={740} w={640} h={200} s={pop(k('noauthor'))} rot={-2}>
            <text x={-260} y={10} fontFamily={FONT.title} fontSize={60} dominantBaseline="middle" fill={C.ink}>AUTHOR:</text>
            <text x={170} y={10} fontFamily={FONT.title} fontSize={90} textAnchor="middle" dominantBaseline="middle" fill={C.red}>???</text>
          </Panel>
        </g>
      </g>
      <g opacity={Cc}>
        <rect width={W} height={H} fill="url(#nightSky)" />
        <Globe x={1400} y={620} r={280} t={t} waves={prog(t, k('spread'), 0.6)} spin={1} />
        {[0, 1, 2].map((i) => <Book key={i} x={280 + i * 200} y={640 + (i % 2) * 40} s={0.6 * pop(k('y1920') + i * 0.3)} rot={-10 + i * 10} title="SONGS" sub={'192' + (i * 3 + 1)} />)}
        <Title x={500} y={200} size={88} s={pop(k('y1920'))} fill={C.cream}>THE 1920s</Title>
        <g opacity={prog(t, k('same'), 0.3)}><Title x={500} y={950} size={64} s={pop(k('same'))} fill={C.fire2}>SAME TUNE, NEW WORDS</Title></g>
        <g opacity={prog(t, k('spread'), 0.3)}><Tag x={1400} y={170} text="...and it spread everywhere" s={pop(k('spread'))} size={58} /></g>
      </g>
    </Stage>
  );
};

/* ===================== BROADWAY ===================== */
export const Broadway: React.FC = () => {
  const t = useT(); const pop = usePop(); const id = 'broadway'; const k = (n: string) => cue(id, n); const vis = useVis(id);
  const A = vis('show', 'y1934'), B = vis('y1934', 'fox'), Cc = vis('fox');
  return (
    <Stage frames={fr(id)} bg="#141020" zoom={[1, 1.05]}>
      <Defs />
      <g opacity={A}>
        <rect width={W} height={H} fill="url(#nightSky)" />
        <Title x={960} y={110} size={80} s={pop(k('show'))} fill={C.fire2}>SHOW BUSINESS</Title>
        <Marquee x={960} y={380} s={0.95 * pop(k('cheer'))} t={t} line1="AS THOUSANDS CHEER" line2="an Irving Berlin revue" />
        <DateCard x={300} y={300} top="BROADWAY" big="1933" s={0.55 * pop(k('y1933'))} rot={-8} />
        <rect y={900} width={W} height={180} fill="#7a1f2a" stroke={C.ink} strokeWidth={6} />
        <g opacity={prog(t, k('scene'), 0.3)}>
          <Cake x={960} y={900} s={0.55} t={t} />
          {[-1, 1].map((sd) => [0, 1].map((i) => <Dancer key={sd + '' + i} x={960 + sd * (330 + i * 220)} y={900} s={0.7} t={t} ph={i + sd} />))}
          <Tag x={960} y={1010} text="the tune, in a birthday scene" s={pop(k('scene'))} size={48} fill={C.fire2} />
        </g>
      </g>
      <g opacity={B}>
        <rect width={W} height={H} fill="#e9c98f" />
        <PatentDoc x={560} y={560} s={0.95 * pop(k('y1934'))} rot={-4} title="LAWSUIT" year="1934" stamp={0} />
        <g opacity={prog(t, k('jessica'), 0.3)}>
          <Stick x={1080} y={980} s={1.1} t={t} head="#ffe2c4" arms={[[18, 10], [120, -10]]} />
          <Tag x={1450} y={330} text="Jessica Hill" s={pop(k('jessica'))} size={72} />
          <Tag x={1450} y={450} text="the sisters' younger sister" s={pop(k('jessica') + 0.4)} size={44} fill="#c8f0ff" rot={2} />
        </g>
        <g opacity={prog(t, k('sued'), 0.3)}><Stamp x={1450} y={640} s={0.8 * pop(k('sued'))} text="SUED" /></g>
        <g opacity={prog(t, k('gm'), 0.3)}><Tag x={1450} y={840} text="over the Good Morning melody" s={pop(k('gm'))} size={48} fill={C.fire2} /></g>
      </g>
      <g opacity={Cc}>
        <rect width={W} height={H} fill="#16102a" />
        <Camera x={420} y={980} s={1.6} />
        <Clapper x={820} y={380} s={1.0 * pop(k('fox'))} rot={-6} snap={prog(t, k('fox') + 0.4, 0.15)} label="1934" />
        <Title x={1340} y={260} size={92} s={pop(k('fox'))} fill={C.cream}>FOX PAID</Title>
        <g opacity={prog(t, k('temple'), 0.3)}>
          <Tag x={1340} y={420} text="a Shirley Temple film" s={pop(k('temple'))} size={56} />
          <Title x={1340} y={560} size={78} s={pop(k('temple') + 0.3)} fill={C.fire2}>BABY TAKE A BOW</Title>
        </g>
        <g opacity={prog(t, k('money'), 0.3)}>{[0, 1, 2].map((i) => <Title key={i} x={1140 + i * 200} y={820 + wob(t, 1, 12, i)} size={140} s={pop(k('money') + i * 0.2)} fill={C.green}>$</Title>)}</g>
      </g>
    </Stage>
  );
};

/* ===================== COPYRIGHT ===================== */
export const Copyright: React.FC = () => {
  const t = useT(); const pop = usePop(); const id = 'copyright'; const k = (n: string) => cue(id, n); const vis = useVis(id);
  const A = vis('y1935', 'fortune'), B = vis('fortune');
  return (
    <Stage frames={fr(id)} bg="#1d1410" zoom={[1, 1.05]}>
      <Defs />
      <g opacity={A}>
        <rect width={W} height={H} fill="#e9c98f" />
        <PatentDoc x={480} y={560} s={0.95 * pop(k('y1935'))} rot={-3} title="COPYRIGHT" year="1935" stamp={pop(k('reg'))} />
        <g opacity={prog(t, k('summy'), 0.3)}><Tag x={1320} y={200} text="Clayton F. Summy Company" s={pop(k('summy'))} size={60} /></g>
        <g opacity={prog(t, k('paper'), 0.3)}>
          <Title x={1320} y={350} size={76} s={pop(k('paper'))} fill={C.cream}>ON PAPER...</Title>
          <Piano x={1320} y={900} s={0.8 * pop(k('arr'))} hit={t > k('piano') ? Math.floor(t * 4) % 13 : -1} />
          <g opacity={prog(t, k('piano'), 0.3)}><Tag x={1320} y={480} text="an easy piano solo, with text" s={pop(k('piano'))} size={54} fill={C.fire2} rot={2} /></g>
        </g>
      </g>
      <g opacity={B}>
        <rect width={W} height={H} fill="url(#darkBg)" />
        <Title x={960} y={140} size={80} s={pop(k('fortune'))} fill={C.fire2}>THE FOUNDATION OF A FORTUNE</Title>
        <DateCard x={420} y={460} top="SOLD" big="1988" s={0.85 * pop(k('y1988'))} />
        <g opacity={prog(t, k('warner'), 0.3)}><Title x={1300} y={380} size={96} s={pop(k('warner'))} fill={C.cream}>WARNER BOUGHT</Title></g>
        <g opacity={prog(t, k('birch'), 0.3)}><Tag x={1300} y={520} text="Birch Tree Group" s={pop(k('birch'))} size={70} /></g>
        <g opacity={prog(t, k('price'), 0.3)}>
          <PriceTag x={1000} y={800} s={1.0 * pop(k('price'))} text="$25 MILLION" />
          <Tag x={1560} y={900} text="reported" s={pop(k('price') + 0.3)} size={50} rot={4} />
        </g>
      </g>
    </Stage>
  );
};
