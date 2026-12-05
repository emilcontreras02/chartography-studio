import React from 'react';
import {C, FONT, W, H, Stage, Defs, MJ, Stick, Title, Tag, Note, Mark, cue, useT, usePop, prog, clamp, wob, talkAt, rnd, sceneById, House} from './lib';
import {DateCard, Bubble, Globe, Newspaper, Monitor, HandMic, Gavel, Book, Magnifier, CD, SilverBox, Vault, PriceTag, Pill, Console, LivePhone, Contract} from './art';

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
/** "no download / no stream" icon with a red cross */
const NoIcon: React.FC<{x: number; y: number; s?: number; label: string; kind: 'dl' | 'st'}> = ({x, y, s = 1, label, kind}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <circle r={90} fill={C.cream} stroke={C.ink} strokeWidth={7} />
    {kind === 'dl' ? <path d="M 0 -50 L 0 30 M -32 0 L 0 34 L 32 0 M -45 52 L 45 52" stroke={C.ink} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      : <path d="M -26 -40 L 40 0 L -26 40 Z" fill={C.ink} />}
    <path d="M -70 -70 L 70 70" stroke={C.red} strokeWidth={16} strokeLinecap="round" />
    <text y={140} fontFamily={FONT.title} fontSize={36} textAnchor="middle" fill={C.cream} stroke={C.ink} strokeWidth={7} paintOrder="stroke">{label}</text>
  </g>
);
export const Stamp: React.FC<{x: number; y: number; s?: number; text: string; rot?: number; color?: string}> = ({x, y, s = 1, text, rot = -12, color = C.red}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-text.length * 38 - 30} y={-80} width={text.length * 76 + 60} height={160} rx={14} fill="rgba(255,255,255,.85)" stroke={color} strokeWidth={14} />
    <text x={0} y={8} fontFamily={FONT.title} fontSize={110} textAnchor="middle" dominantBaseline="middle" fill={color}>{text}</text>
  </g>
);

/* ===================== HOOK ===================== */
export const Hook: React.FC = () => {
  const t = useT(); const pop = usePop(); const id = 'hook'; const k = (n: string) => cue(id, n); const vis = useVis(id);
  const A = vis('album', 'sold'), B = vis('sold', 'contract'), Cc = vis('contract', 'stick'), D = vis('stick');
  return (
    <Stage frames={fr(id)} bg="#141020" zoom={[1, 1.06]}>
      <Defs />
      <g opacity={A}>
        <rect width={W} height={H} fill="url(#nightSky)" />
        <SilverBox x={620} y={640} s={1.05 * pop(k('album'))} open={prog(t, k('one'), 0.8)} cds={prog(t, k('one'), 0.5)} t={t} glow={0.6} />
        <g opacity={prog(t, k('tracks'), 0.3)}><Title x={1440} y={250} size={110} s={pop(k('tracks'))} fill={C.fire2}>31 TRACKS</Title></g>
        <g opacity={prog(t, k('famous'), 0.3)}><Tag x={1440} y={400} text="by one of hip-hop's most famous groups" s={pop(k('famous'))} size={44} /></g>
        <g opacity={prog(t, k('one'), 0.3)}><Title x={1440} y={560} size={120} s={pop(k('one'))} fill={C.red} stroke="#fff" sw={14}>ONLY 1 COPY</Title></g>
        <g opacity={prog(t, k('nodl'), 0.3)}>
          <NoIcon x={1300} y={800} s={pop(k('nodl'))} label="NO DOWNLOAD" kind="dl" />
          <NoIcon x={1600} y={800} s={pop(k('nodl') + 0.6)} label="NO STREAM" kind="st" />
        </g>
      </g>
      <g opacity={B}>
        <rect width={W} height={H} fill="url(#darkBg)" />
        <DateCard x={420} y={260} top="AUCTION" big="2015" s={0.8 * pop(k('sold'))} />
        <PriceTag x={620} y={600} s={1.0 * pop(k('sold') + 0.4)} text="$2,000,000" />
        <g opacity={prog(t, k('seized'), 0.3)}>
          <SilverBox x={1430} y={560} s={0.7} />
          <Stamp x={1430} y={560} s={pop(k('seized'))} text="SEIZED" />
          <Tag x={1430} y={860} text="by the U.S. government" s={pop(k('seized') + 0.3)} size={56} fill={C.fire2} />
        </g>
      </g>
      <g opacity={Cc}>
        <rect width={W} height={H} fill="#e9c98f" />
        <Contract x={700} y={560} s={pop(k('contract'))} rot={-4} />
        <g opacity={prog(t, k('year'), 0.3)}>
          <Title x={1380} y={420} size={84} s={pop(k('year'))} fill={C.cream}>NO RELEASE</Title>
          <Title x={1380} y={560} size={84} s={pop(k('year') + 0.1)} fill={C.cream}>UNTIL</Title>
          <Title x={1380} y={730} size={170} s={pop(k('year') + 0.2)} fill={C.red} stroke="#fff" sw={16}>2103</Title>
        </g>
      </g>
      <g opacity={D}>
        <rect width={W} height={H} fill="#16102a" />
        <Halo x={-200 + 640 * prog(t, k('stick') - 0.2, 1.3)} y={640} r={260} />
        <MJ x={-200 + 640 * prog(t, k('stick') - 0.2, 1.3)} y={940} s={0.85} t={t} walk={t < k('stick') + 1.1 && t > k('stick') - 0.2 ? 1 : 0} pose={t > k('murray') ? 'shock' : 'point'} talk={talkAt(id, t)} />
        <Title x={1260} y={190} size={88} s={pop(k('stick'))} fill={C.fire2}>BY THE END:</Title>
        <g opacity={prog(t, k('owns'), 0.3)}><Tag x={1260} y={360} text="who owns it now" s={pop(k('owns'))} size={64} rot={-2} /></g>
        <g opacity={prog(t, k('ps'), 0.3)}>
          <Console x={1080} y={620} s={0.55 * pop(k('ps'))} t={t} on={1} />
          <Tag x={1480} y={620} text="played in public... from a PlayStation" s={pop(k('ps') + 0.2)} size={44} rot={2} w={620} />
        </g>
        <g opacity={prog(t, k('murray'), 0.3)}>
          <Title x={1260} y={880} size={80} s={pop(k('murray'))} fill={C.red} stroke="#fff" sw={12}>THE BILL MURRAY CLAUSE?</Title>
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

/* ===================== SECRET ===================== */
export const Secret: React.FC = () => {
  const t = useT(); const pop = usePop(); const id = 'secret'; const k = (n: string) => cue(id, n); const vis = useVis(id);
  const A = vis('title', 'man'), B = vis('man', 'circle'), Cc = vis('circle');
  return (
    <Stage frames={fr(id)} bg="#1d1410" zoom={[1, 1.05]}>
      <Defs />
      <g opacity={A}>
        <rect width={W} height={H} fill="url(#nightSky)" />
        {Array.from({length: 40}).map((_, i) => <circle key={i} cx={rnd(i) * W} cy={rnd(i + 50) * 600} r={3 + rnd(i + 9) * 3} fill="#fff" opacity={0.4 + 0.4 * Math.sin(t * 2 + i)} />)}
        <Title x={960} y={330} size={104} s={pop(k('title'))} fill={C.cream}>ONCE UPON A TIME</Title>
        <Title x={960} y={470} size={130} s={pop(k('title') + 0.25)} fill={C.fire2}>IN SHAOLIN</Title>
        <g opacity={prog(t, k('group'), 0.3)}><Tag x={960} y={680} text="by the Wu-Tang Clan" s={pop(k('group'))} size={72} /></g>
        <SilverBox x={960} y={930} s={0.45 * pop(k('title') + 0.4)} />
      </g>
      <g opacity={B}>
        <rect width={W} height={H} fill="#e9c98f" />
        <Halo x={520} y={600} r={290} fill="#f0a35c" />
        <Stick x={520} y={940} s={1.7} t={t} arms={[[25, 10], [150, 30]]} />
        <HandMic x={640} y={540} s={0.5} rot={20} />
        <g opacity={prog(t, k('man'), 0.3)}><Title x={1300} y={230} size={96} s={pop(k('man'))} fill={C.red} stroke="#fff" sw={12}>A SUPERFAN</Title></g>
        <g opacity={prog(t, k('dutch'), 0.3)}><Tag x={1300} y={420} text="Dutch Moroccan producer" s={pop(k('dutch'))} size={62} /></g>
        <g opacity={prog(t, k('dutch') + 0.6, 0.3)}><Title x={1300} y={590} size={70} s={pop(k('dutch') + 0.6)} fill={C.cream}>TARIK AZZOUGARH</Title></g>
        <g opacity={prog(t, k('name'), 0.3)}>
          <Bubble x={1300} y={790} w={700} text="aka CILVARINGZ" s={pop(k('name'))} size={60} tail="l" />
        </g>
      </g>
      <g opacity={Cc}>
        <rect width={W} height={H} fill="#2b2a5c" />
        {[0, 1, 2, 3, 4].map((i) => <Stick key={i} x={240 + i * 150} y={900} s={0.9} t={t + i} arms={[[30, 20], [30, 20]]} head={i === 2 ? '#ffd27a' : C.cream} />)}
        <circle cx={540} cy={680} r={360} fill="none" stroke={C.fire2} strokeWidth={10} strokeDasharray="30 18" opacity={0.8} transform={`rotate(${t * 10} 540 680)`} />
        <g opacity={prog(t, k('six'), 0.3)}><Title x={1380} y={230} size={110} s={pop(k('six'))} fill={C.fire2}>~6 YEARS</Title></g>
        <g opacity={prog(t, k('secret'), 0.3)}><Stamp x={1380} y={400} s={0.8 * pop(k('secret'))} text="SECRET" rot={-6} /></g>
        <g opacity={prog(t, k('staten'), 0.3)}><Tag x={1380} y={640} text="recorded: Staten Island, New York" s={pop(k('staten'))} size={54} fill={C.cream} /></g>
        <g opacity={prog(t, k('marrakesh'), 0.3)}><Tag x={1380} y={800} text="production: Marrakesh, Morocco" s={pop(k('marrakesh'))} size={54} fill={C.fire2} rot={2} /></g>
      </g>
    </Stage>
  );
};

/* ===================== BOX ===================== */
export const BoxScene: React.FC = () => {
  const t = useT(); const pop = usePop(); const id = 'box'; const k = (n: string) => cue(id, n); const vis = useVis(id);
  const A = vis('never', 'y14'), B = vis('y14', 'box'), Cc = vis('box');
  return (
    <Stage frames={fr(id)} bg="#1d1410" zoom={[1, 1.05]}>
      <Defs />
      <g opacity={A}>
        <rect width={W} height={H} fill="#f1e3c6" />
        <rect x={340} y={200} width={560} height={640} fill="#8a5d34" stroke={C.ink} strokeWidth={10} />
        <rect x={380} y={240} width={480} height={560} fill="#1e3c5a" stroke={C.ink} strokeWidth={6} />
        <SilverBox x={620} y={560} s={0.6 * pop(k('art'))} glow={0.5} />
        <g opacity={prog(t, k('never'), 0.3)}><Title x={1400} y={260} size={76} s={pop(k('never'))} fill={C.cream}>NOT A NORMAL ALBUM</Title></g>
        <g opacity={prog(t, k('art'), 0.3)}><Title x={1400} y={430} size={110} s={pop(k('art'))} fill={C.red} stroke="#fff" sw={12}>A WORK OF ART</Title></g>
        <g opacity={prog(t, k('painting'), 0.3)}><Tag x={1400} y={620} text="one copy, like a painting" s={pop(k('painting'))} size={66} /></g>
      </g>
      <g opacity={B}>
        <rect width={W} height={H} fill="url(#darkBg)" />
        <DateCard x={380} y={230} top="PRESSED" big="2014" s={0.75 * pop(k('y14'))} />
        <g opacity={prog(t, k('pressed'), 0.3)}>
          <CD x={260} y={640} s={1.1 * pop(k('pressed'))} spin={t * 0.2} />
          <CD x={560} y={660} s={1.1 * pop(k('pressed') + 0.2)} spin={-t * 0.2} />
          <Tag x={410} y={880} text="2 CDs" s={pop(k('pressed') + 0.3)} size={64} />
        </g>
        <g opacity={prog(t, k('vault'), 0.3)}>
          <Vault x={1260} y={560} s={0.95 * pop(k('vault'))} spin={prog(t, k('vault') + 0.5, 1.5) * 0.5} />
          <Tag x={1260} y={950} text="a vault in Casablanca" s={pop(k('casablanca'))} size={56} fill={C.fire2} />
        </g>
        <g opacity={prog(t, k('deleted'), 0.3)}>
          <Panel x={1660} y={230} w={420} h={170} s={pop(k('deleted'))} rot={4} fill="#fff">
            <text y={-20} fontFamily={FONT.title} fontSize={40} textAnchor="middle" fill={C.ink}>master files</text>
            <text y={45} fontFamily={FONT.title} fontSize={54} textAnchor="middle" fill={C.red}>DELETED</text>
          </Panel>
        </g>
      </g>
      <g opacity={Cc}>
        <rect width={W} height={H} fill="#2b2a5c" />
        <SilverBox x={620} y={640} s={1.15 * pop(k('box'))} open={prog(t, k('box') + 0.8, 1)} cds={prog(t, k('box') + 0.8, 0.6)} t={t} glow={0.7} />
        <g opacity={prog(t, k('nickel'), 0.3)}><Tag x={620} y={230} text="hand-carved nickel-silver box" s={pop(k('nickel'))} size={56} /></g>
        <g opacity={prog(t, k('manuscript'), 0.3)}><Book x={1380} y={480} s={0.9 * pop(k('manuscript'))} rot={-6} title="LYRICS" sub="leather-bound" /></g>
        <g opacity={prog(t, k('cert'), 0.3)}>
          <Panel x={1480} y={860} w={560} h={170} s={pop(k('cert'))} rot={3} fill="#f6ecd2">
            <text y={-18} fontFamily={FONT.title} fontSize={40} textAnchor="middle" fill={C.ink}>CERTIFICATE OF</text>
            <text y={38} fontFamily={FONT.title} fontSize={48} textAnchor="middle" fill={C.red}>AUTHENTICITY</text>
          </Panel>
        </g>
      </g>
    </Stage>
  );
};

/* ===================== AUCTION ===================== */
export const Auction: React.FC = () => {
  const t = useT(); const pop = usePop(); const id = 'auction'; const k = (n: string) => cue(id, n); const vis = useVis(id);
  const A = vis('event', 'bid'), B = vis('bid', 'price'), Cc = vis('price', 'catch'), D = vis('catch');
  return (
    <Stage frames={fr(id)} bg="#1d1410" zoom={[1, 1.05]}>
      <Defs />
      <g opacity={A}>
        <rect width={W} height={H} fill="#e9c98f" />
        <rect x={0} y={840} width={W} height={240} fill="#c99a63" />
        <SilverBox x={960} y={560} s={0.6} glow={0.6} />
        <rect x={760} y={680} width={400} height={170} fill="#8a5d34" stroke={C.ink} strokeWidth={8} />
        {[0, 1, 2, 3].map((i) => <Stick key={i} x={240 + i * 150 + (i > 1 ? 1100 - 300 : 0)} y={960} s={1.0} t={t + i} hat={i % 2 ? 'none' : 'crown'} flip={i > 1} arms={[[20, 10], [40, 60]]} />)}
        <g opacity={prog(t, k('event'), 0.3)}><Title x={960} y={170} size={72} s={pop(k('event'))} fill={C.cream}>PRIVATE LISTENING EVENT</Title></g>
        <g opacity={prog(t, k('nyc'), 0.3)}><Tag x={960} y={290} text="for art collectors, New York City" s={pop(k('nyc'))} size={54} /></g>
        <g opacity={prog(t, k('auction'), 0.3)}>
          <Monitor x={1580} y={430} s={0.5 * pop(k('auction'))} dark>
            <text y={-40} fontFamily={FONT.title} fontSize={70} textAnchor="middle" fill="#9ee6ff">AUCTION</text>
            <text y={50} fontFamily={FONT.hand} fontWeight={700} fontSize={64} textAnchor="middle" fill="#fff">Paddle8</text>
          </Monitor>
        </g>
      </g>
      <g opacity={B}>
        <rect width={W} height={H} fill="url(#darkBg)" />
        <DateCard x={560} y={420} top="WINNING BID ACCEPTED" big="MAY 3" s={pop(k('bid'))} rot={-4} />
        <g opacity={prog(t, k('completed'), 0.3)}><DateCard x={1360} y={640} top="SALE COMPLETED" big="AUG 26" s={pop(k('completed'))} rot={3} /></g>
        <g opacity={prog(t, k('completed') + 1.2, 0.3)}><Tag x={1360} y={900} text="to a private buyer" s={pop(k('completed') + 1.2)} size={60} fill={C.fire2} /></g>
        <Title x={560} y={150} size={70} fill={C.cream}>2015</Title>
      </g>
      <g opacity={Cc}>
        <rect width={W} height={H} fill="#6f9a4a" />
        {Array.from({length: 16}).map((_, i) => <text key={i} x={rnd(i) * W} y={((rnd(i + 3) * H + t * 120 * (0.5 + rnd(i + 7))) % (H + 100)) - 50} fontFamily={FONT.title} fontSize={70} fill="#4b7234" opacity={0.7}>$</text>)}
        <PriceTag x={900} y={430} s={1.3 * pop(k('price') + 0.3)} text="$2,000,000" fill="#2e6d3a" />
        <g opacity={prog(t, k('expensive'), 0.3)}>
          <Title x={960} y={780} size={76} s={pop(k('expensive'))} fill={C.fire2}>MOST EXPENSIVE WORK OF</Title>
          <Title x={960} y={890} size={76} s={pop(k('expensive') + 0.15)} fill={C.fire2}>MUSIC EVER SOLD</Title>
        </g>
      </g>
      <g opacity={D}>
        <rect width={W} height={H} fill="#e9c98f" />
        <Contract x={560} y={560} s={pop(k('catch'))} rot={-3} big={t > k('exploit') ? '2103' : '????'} />
        <g opacity={prog(t, k('catch'), 0.3)}><Title x={1360} y={260} size={110} s={pop(k('catch'))} fill={C.red} stroke="#fff" sw={12}>THE CATCH</Title></g>
        <g opacity={prog(t, k('exploit'), 0.3)}><Tag x={1360} y={460} text="no commercial use until 2103" s={pop(k('exploit'))} size={58} /></g>
        <g opacity={prog(t, k('years'), 0.3)}><Title x={1360} y={680} size={150} s={pop(k('years'))} fill={C.fire2}>88 YEARS</Title></g>
        <Halo x={1360} y={880} r={110} fill="#ffd27a" />
        <MJ x={1360} y={1010} s={0.45} t={t} pose="shock" talk={talkAt(id, t)} />
      </g>
    </Stage>
  );
};

/* ===================== BUYER ===================== */
export const Buyer: React.FC = () => {
  const t = useT(); const pop = usePop(); const id = 'buyer'; const k = (n: string) => cue(id, n); const vis = useVis(id);
  const A = vis('who', 'famous'), B = vis('famous', 'rza'), Cc = vis('rza');
  return (
    <Stage frames={fr(id)} bg="#1d1410" zoom={[1, 1.05]}>
      <Defs />
      <g opacity={A}>
        <rect width={W} height={H} fill="#16102a" />
        <circle cx={560} cy={560} r={300} fill="#2b2a5c" stroke={C.ink} strokeWidth={8} />
        <Stick x={560} y={860} s={1.6} t={t} color="#0a0a12" head={t > k('name') ? C.cream : '#0a0a12'} arms={[[20, 10], [20, 10]]} />
        <g opacity={1 - prog(t, k('name'), 0.3)}><Title x={560} y={430} size={160} fill={C.fire2}>?</Title></g>
        <Title x={1340} y={200} size={84} s={pop(k('who'))} fill={C.cream}>THE MYSTERY BUYER</Title>
        <g opacity={prog(t, k('dec'), 0.3)}>
          <Newspaper x={1060} y={640} s={0.62 * pop(k('dec'))} rot={-5} head="BUSINESSWEEK" />
          <DateCard x={1580} y={460} top="REVEALED" big="DEC 9" s={0.6 * pop(k('dec') + 0.2)} rot={4} />
        </g>
        <g opacity={prog(t, k('name'), 0.3)}>
          <Title x={1520} y={720} size={80} s={pop(k('name'))} fill={C.red} stroke="#fff" sw={12}>MARTIN SHKRELI</Title>
          <Tag x={1520} y={860} text="head of Turing Pharmaceuticals" s={pop(k('turing'))} size={52} />
        </g>
      </g>
      <g opacity={B}>
        <rect width={W} height={H} fill="#e9c98f" />
        <Pill x={480} y={520} s={2.2 * pop(k('drug'))} rot={-25} />
        <g opacity={prog(t, k('famous'), 0.3)}><Title x={960} y={150} size={70} s={pop(k('famous'))} fill={C.cream}>ALREADY FAMOUS FOR...</Title></g>
        <g opacity={prog(t, k('drug'), 0.3)}><Tag x={480} y={800} text="a drug called Daraprim" s={pop(k('drug'))} size={58} /></g>
        <g opacity={prog(t, k('drug') + 0.5, 0.3)}><PriceTag x={1380} y={420} s={0.8 * pop(k('drug') + 0.5)} text="$13.50" fill="#6f9a4a" rot={-4} /></g>
        <g opacity={prog(t, k('pill'), 0.3)}>
          <path d="M 1380 540 L 1380 620" stroke={C.ink} strokeWidth={14} />
          <path d="M 1340 600 L 1380 650 L 1420 600" stroke={C.ink} strokeWidth={14} fill="none" strokeLinejoin="round" />
          <PriceTag x={1380} y={780} s={1.0 * pop(k('pill'))} text="$750" fill={C.red} rot={3} />
          <Tag x={1380} y={960} text="per pill" s={pop(k('pill') + 0.2)} size={58} fill={C.fire2} />
        </g>
      </g>
      <g opacity={Cc}>
        <rect width={W} height={H} fill="#2b2a5c" />
        <Halo x={560} y={600} r={280} fill="#f0a35c" />
        <Stick x={560} y={920} s={1.6} t={t} arms={[[25, 10], [120, -10]]} />
        <g opacity={prog(t, k('rza'), 0.3)}><Bubble x={1330} y={380} w={820} text="Wu-Tang's RZA told Bloomberg:" s={pop(k('rza'))} size={48} tail="l" /></g>
        <g opacity={prog(t, k('charity'), 0.3)}>
          <Panel x={1330} y={680} w={860} h={240} s={pop(k('charity'))} fill={C.fire2}>
            <Title x={0} y={-40} size={52} fill={C.ink} stroke={C.fire2} sw={2}>A SIGNIFICANT PORTION</Title>
            <Title x={0} y={45} size={52} fill={C.ink} stroke={C.fire2} sw={2}>TO CHARITY</Title>
          </Panel>
        </g>
      </g>
    </Stage>
  );
};
