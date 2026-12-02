// Chartography DOCUMENTARY v5 long-form (Dec 5, 2026): How The Children's Place lost everything - $1.92B in sales to a $31M offer for every brand.
// Every number comes from the Researcher's VERIFIED 2026-12-02 lines (court filings via bondoro.com, SEC 8-K Nov 23, 2026, Schuckman Retail Wire, elevenflo).
// No caricatures (Mithaq/AlRajhi only as a name card). Original shopper family + Chip as host. No logos, no photos.
import React from 'react';
import {AbsoluteFill, Audio, Composition, Img, interpolate, spring, staticFile, useCurrentFrame, Easing} from 'remotion';
import '@fontsource/archivo-black/latin-400.css';
import '@fontsource/fira-sans/latin-400.css';
import '@fontsource/fira-sans/latin-700.css';
import T from './timing.json';

const C = {bg: '#0e1b2e', panel: '#16283f', panel2: '#22365a', cream: '#f6f1e7', muted: '#afb8c6', slate: '#5c7392', mint: '#3fd6a0', amber: '#f2b544', coral: '#ff8a65', red: '#ff5d5d', ink: '#0b1220', skin: '#f1c9a5', paper: '#ece6d6'};
const HEAD = "'Archivo Black', sans-serif";
const BODY = "'Fira Sans', sans-serif";
const FPS = 30;
const fr = (s: number) => Math.round(s * FPS);
const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const X = (T as unknown as {x: Record<string, number>}).x;
const cx = (k: string) => fr(X[k]);
const SEG = T.seg.map(fr);
const END = fr(T.dur + 2.0);
const sp = (f: number, from: number, stiff = 140) => spring({frame: f - from, fps: FPS, config: {damping: 13, stiffness: stiff}});
const fade = (f: number, from: number, len = 10) => interpolate(f, [from, from + len], [0, 1], clamp);

// ---------- shared ----------
const Background: React.FC<{glow?: string}> = ({glow = '#24395a'}) => {
  const f = useCurrentFrame();
  const dots = Array.from({length: 46}, (_, i) => {
    const x = (i * 347) % 1920, y = ((i * 211) % 1080 + f * (0.12 + (i % 5) * 0.05)) % 1080;
    return <circle key={i} cx={x} cy={1080 - y} r={1.5 + (i % 3)} fill={i % 7 === 0 ? C.mint : '#fff'} opacity={0.05 + (i % 4) * 0.02} />;
  });
  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at 35% 25%, ${glow}, ${C.bg} 72%)`}}>
      <svg width={1920} height={1080}>{dots}</svg>
    </AbsoluteFill>
  );
};
// slow documentary push-in on every scene
const Push: React.FC<{from: number; children: React.ReactNode}> = ({from, children}) => {
  const f = useCurrentFrame();
  const z = 1 + Math.min(0.04, (f - from) / 9000);
  return <AbsoluteFill style={{transform: `scale(${z})`, transformOrigin: '50% 45%'}}>{children}</AbsoluteFill>;
};

const Hero: React.FC<{pose: string; x: number; y: number; h: number; from?: number; flip?: boolean; shake?: boolean}> = ({pose, x, y, h, from = 0, flip, shake}) => {
  const f = useCurrentFrame();
  const s = sp(f, from, 170);
  const w = h * 0.6;
  const dx = shake ? Math.sin(f * 2.2) * 4 : 0;
  return (
    <Img src={staticFile(`sprites/hero_${pose}.png`)} style={{
      position: 'absolute', left: x - w / 2 + dx, top: y - h + Math.sin(f / 7) * 4 + (1 - s) * 60, width: w, height: h,
      transform: `scale(${flip ? -s : s}, ${s})`, transformOrigin: '50% 100%', filter: 'drop-shadow(0 14px 14px rgba(0,0,0,.35))',
    }} />
  );
};

const Brand: React.FC = () => (
  <div style={{position: 'absolute', top: 30, left: 60, fontFamily: HEAD, fontSize: 26, letterSpacing: 4, color: C.cream, opacity: 0.85}}>CHART<span style={{color: C.amber}}>OGRAPHY</span></div>
);
const Source: React.FC<{text: string}> = ({text}) => (
  <div style={{position: 'absolute', bottom: 16, left: 60, right: 60, textAlign: 'center', fontFamily: BODY, fontSize: 20, color: C.muted, opacity: 0.9}}>{text}</div>
);
const Pill: React.FC<{children: React.ReactNode; o?: number; bg?: string; color?: string; size?: number; style?: React.CSSProperties}> = ({children, o = 1, bg = C.amber, color = C.bg, size = 36, style}) => (
  <div style={{display: 'inline-block', opacity: o, transform: `scale(${0.85 + 0.15 * o})`, transformOrigin: 'left center', background: bg, color, fontFamily: HEAD, fontSize: size, padding: '10px 24px', borderRadius: 18, ...style}}>{children}</div>
);
const Abs: React.FC<{x: number; y: number; w?: number; o?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({x, y, w, o = 1, children, style}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, ...style}}>{children}</div>
);
const Bubble: React.FC<{x: number; y: number; o: number; children: React.ReactNode; size?: number; w?: number}> = ({x, y, o, children, size = 44, w}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, transform: `scale(${0.8 + 0.2 * o})`, transformOrigin: 'left bottom', background: C.cream, color: C.bg, fontFamily: HEAD, fontSize: size, padding: '14px 26px', borderRadius: 26, borderBottomLeftRadius: 6, boxShadow: '0 10px 24px rgba(0,0,0,.35)'}}>{children}</div>
);
const SubButton: React.FC<{at: number; x: number; y: number; size?: number}> = ({at, x, y, size = 64}) => {
  const f = useCurrentFrame();
  const s = sp(f, at, 180);
  const pulse = 1 + Math.max(0, Math.sin((f - at) / 6)) * 0.04;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `scale(${s * pulse})`, transformOrigin: 'left center', background: C.red, color: '#fff', fontFamily: HEAD, fontSize: size, padding: '18px 44px', borderRadius: 24, display: 'flex', alignItems: 'center', gap: 22, boxShadow: '0 14px 30px rgba(0,0,0,.4)'}}>
      <span style={{fontSize: size * 0.8}}>▶</span> SUBSCRIBE
    </div>
  );
};
const Num: React.FC<{v: number; d?: number; pre?: string; suf?: string}> = ({v, d = 2, pre = '', suf = ''}) => <>{pre}{v.toLocaleString('en-US', {minimumFractionDigits: d, maximumFractionDigits: d})}{suf}</>;

const CHUNKS: (typeof T.caps)[] = [];
{
  let cur: typeof T.caps = [];
  for (const w of T.caps) {
    cur.push(w);
    if (cur.length === 4 || /[.?!,:]$/.test(w[0] as string)) { CHUNKS.push(cur); cur = []; }
  }
  if (cur.length) CHUNKS.push(cur);
}
const Captions: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const ch = CHUNKS.find((c) => t >= (c[0][1] as number) && t < (c[c.length - 1][2] as number));
  if (!ch) return null;
  return (
    <div style={{position: 'absolute', top: 960, left: 300, right: 300, textAlign: 'center', fontFamily: HEAD, fontSize: 42, color: '#fff', WebkitTextStroke: `8px ${C.bg}`, paintOrder: 'stroke fill'}}>
      {ch.map((w, i) => {
        const on = t >= (w[1] as number) && (i === ch.length - 1 || t < (ch[i + 1][1] as number));
        return <span key={i} style={{display: 'inline-block', margin: '0 6px', padding: '0 8px', borderRadius: 10, background: on ? (w[3] === 'hero' ? C.mint : C.amber) : 'transparent', color: on ? C.bg : '#fff', WebkitTextStroke: on ? '0px' : `8px ${C.bg}`}}>{w[0] as string}</span>;
      })}
    </div>
  );
};

// ---------- characters: loose round-head caricatures with name labels ----------
type Mood = 'smile' | 'flat' | 'shock' | 'worry';
const Person: React.FC<{x: number; y: number; s?: number; hair: 'swoop' | 'bob'; hairColor: string; jacket: string; shirt: string; glasses?: boolean; label?: string; mood?: Mood; wave?: number; o?: number}> = ({x, y, s = 1, hair, hairColor, jacket, shirt, glasses, label, mood = 'flat', wave = 0, o = 1}) => {
  const f = useCurrentFrame();
  const bob = Math.sin(f / 9) * 3;
  const arm = wave ? Math.sin(f / 4) * 25 * wave : 0;
  return (
    <svg style={{position: 'absolute', left: x - 160 * s, top: y - 140 * s + bob, overflow: 'visible', opacity: o}} width={320 * s} height={520 * s} viewBox="-160 -140 320 520">
      <ellipse cx={0} cy={250} rx={95} ry={16} fill="#000" opacity={0.25} />
      <rect x={-42} y={150} width={34} height={100} rx={14} fill="#1c2433" />
      <rect x={8} y={150} width={34} height={100} rx={14} fill="#1c2433" />
      <path d="M -78 160 Q -80 40 0 30 Q 80 40 78 160 Z" fill={jacket} stroke="#0a0f18" strokeWidth={6} />
      <path d="M -22 36 L 0 92 L 22 36 Z" fill={shirt} />
      <g transform={`rotate(${-arm} -72 60)`}><rect x={-100} y={52} width={30} height={92} rx={14} fill={jacket} stroke="#0a0f18" strokeWidth={5} /></g>
      <rect x={70} y={52} width={30} height={92} rx={14} fill={jacket} stroke="#0a0f18" strokeWidth={5} />
      <circle cx={0} cy={-30} r={62} fill={C.skin} stroke="#0a0f18" strokeWidth={6} />
      {hair === 'swoop' && <path d="M -62 -38 Q -58 -104 4 -98 Q 66 -96 64 -30 Q 40 -70 -8 -62 Q -40 -58 -62 -38 Z" fill={hairColor} stroke="#0a0f18" strokeWidth={4} />}
      {hair === 'bob' && <path d="M -66 10 Q -80 -100 0 -98 Q 80 -100 66 10 L 50 10 Q 56 -56 0 -60 Q -56 -56 -50 10 Z" fill={hairColor} stroke="#0a0f18" strokeWidth={4} />}
      <ellipse cx={-21} cy={-30} rx={7} ry={mood === 'shock' ? 11 : 9} fill="#0a0f18" />
      <ellipse cx={21} cy={-30} rx={7} ry={mood === 'shock' ? 11 : 9} fill="#0a0f18" />
      {glasses && <g fill="none" stroke="#0a0f18" strokeWidth={4}><circle cx={-21} cy={-30} r={17} /><circle cx={21} cy={-30} r={17} /><path d="M -4 -30 L 4 -30" /></g>}
      {mood === 'smile' && <path d="M -20 2 Q 0 20 20 2" stroke="#0a0f18" strokeWidth={6} fill="none" strokeLinecap="round" />}
      {mood === 'flat' && <path d="M -16 6 L 16 6" stroke="#0a0f18" strokeWidth={6} strokeLinecap="round" />}
      {mood === 'worry' && <path d="M -18 10 Q 0 -2 18 10" stroke="#0a0f18" strokeWidth={6} fill="none" strokeLinecap="round" />}
      {mood === 'shock' && <ellipse cx={0} cy={8} rx={11} ry={14} fill="#0a0f18" />}
      {label && (
        <g transform="translate(0, 300)">
          <rect x={-170} y={-30} width={340} height={56} rx={14} fill={C.panel} stroke={C.amber} strokeWidth={3} />
          <text x={0} y={8} textAnchor="middle" fontFamily="Archivo Black" fontSize={30} fill={C.cream}>{label}</text>
        </g>
      )}
    </svg>
  );
};
const Doc: React.FC<{x: number; y: number; w: number; o?: number; rot?: number; children: React.ReactNode}> = ({x, y, w, o = 1, rot = 0, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, transform: `rotate(${rot}deg) translateY(${(1 - o) * 30}px)`, background: C.paper, borderRadius: 10, padding: '30px 38px', boxShadow: '0 20px 40px rgba(0,0,0,.45)', color: C.ink, fontFamily: BODY}}>{children}</div>
);
const Stamp: React.FC<{x: number; y: number; at: number; children: React.ReactNode; color?: string; size?: number}> = ({x, y, at, children, color = C.red, size = 50}) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const s = interpolate(f, [at, at + 6], [1.8, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  return <div style={{position: 'absolute', left: x, top: y, transform: `rotate(-8deg) scale(${s})`, border: `7px solid ${color}`, color, fontFamily: HEAD, fontSize: size, padding: '6px 22px', borderRadius: 12, background: 'rgba(255,255,255,0.04)'}}>{children}</div>;
};


const SRC = {
  b: "Source: The Children's Place court filings, via bondoro.com (Nov 12, 2026)",
  k: "Source: The Children's Place Form 8-K, Nov 23, 2026 (sec.gov)",
  cal: 'Sources: Schuckman Retail Wire, Nov 29, 2026 (citing Bloomberg Law) · elevenflo.com case calendar',
  bk: "Sources: court filings via bondoro.com (Nov 12, 2026) · Form 8-K, Nov 23, 2026 (sec.gov)",
};
const NAME = "THE CHILDREN'S PLACE";

// ---------- props ----------
const Storefront: React.FC<{x: number; y: number; s?: number; banner: number; dark?: number}> = ({x, y, s = 1, banner, dark = 0}) => {
  const f = useCurrentFrame();
  const sw = Math.sin(f / 10) * 1.5;
  return (
    <svg style={{position: 'absolute', left: x, top: y, overflow: 'visible'}} width={760 * s} height={600 * s} viewBox="0 0 760 600">
      <rect x={20} y={60} width={720} height={520} rx={10} fill="#2b3a55" stroke={C.ink} strokeWidth={8} />
      <rect x={60} y={20} width={640} height={86} rx={12} fill={C.cream} stroke={C.ink} strokeWidth={8} />
      <text x={380} y={78} textAnchor="middle" fontFamily="Archivo Black" fontSize={40} fill={C.bg}>{NAME}</text>
      {Array.from({length: 9}, (_, i) => <path key={i} d={`M ${20 + i * 80} 120 h 80 v 46 q -40 26 -80 0 z`} fill={i % 2 ? C.cream : C.coral} stroke={C.ink} strokeWidth={5} />)}
      <rect x={60} y={200} width={280} height={260} rx={6} fill="#f7d58a" opacity={0.85 - dark * 0.6} stroke={C.ink} strokeWidth={6} />
      <rect x={420} y={200} width={280} height={260} rx={6} fill="#f7d58a" opacity={0.85 - dark * 0.6} stroke={C.ink} strokeWidth={6} />
      {/* tiny clothes on racks */}
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${90 + i * 60} 300 l 18 -14 h 14 l 18 14 l -8 12 l -8 -5 v 40 h -36 v -40 l -8 5 z`} fill={[C.mint, C.coral, C.amber, '#8fb7ff'][i]} stroke={C.ink} strokeWidth={3} />)}
      {[0, 1, 2].map((i) => <rect key={i} x={460 + i * 70} y={380} width={44} height={30} rx={8} fill={[C.coral, C.mint, C.amber][i]} stroke={C.ink} strokeWidth={3} />)}
      <rect x={330} y={480} width={100} height={100} fill="#1c2433" stroke={C.ink} strokeWidth={6} />
      <g opacity={banner} transform={`translate(380 ${250 + (1 - banner) * -40}) rotate(${-4 + sw})`}>
        <rect x={-330} y={-50} width={660} height={100} rx={8} fill={C.red} stroke={C.ink} strokeWidth={6} />
        <text x={0} y={18} textAnchor="middle" fontFamily="Archivo Black" fontSize={52} fill="#fff">EVERYTHING MUST GO</text>
      </g>
    </svg>
  );
};
const DotField: React.FC<{x: number; y: number; n: number; lit: number; cols?: number; gap?: number; r?: number; color?: string}> = ({x, y, n, lit, cols = 32, gap = 22, r = 8, color = C.coral}) => (
  <svg style={{position: 'absolute', left: x, top: y}} width={cols * gap} height={Math.ceil(n / cols) * gap}>
    {Array.from({length: n}, (_, i) => <circle key={i} cx={(i % cols) * gap + gap / 2} cy={Math.floor(i / cols) * gap + gap / 2} r={r} fill={i < lit ? color : C.slate} opacity={i < lit ? 1 : 0.35} />)}
  </svg>
);
const Bar: React.FC<{x: number; y: number; w: number; h: number; p: number; color: string; label: string; value: string; vo?: number}> = ({x, y, w, h, p, color, label, value, vo = 1}) => (
  <>
    <div style={{position: 'absolute', left: x, top: y + h - h * p, width: w, height: h * p, background: color, borderRadius: '14px 14px 0 0', border: `5px solid ${C.ink}`}} />
    <div style={{position: 'absolute', left: x - 60, width: w + 120, top: y + h + 14, textAlign: 'center', fontFamily: BODY, fontWeight: 700, fontSize: 30, color: C.muted}}>{label}</div>
    <div style={{position: 'absolute', left: x - 80, width: w + 160, top: y + h - h * p - 86, textAlign: 'center', fontFamily: HEAD, fontSize: 58, color: C.cream, opacity: vo}}>{value}</div>
  </>
);
const Tag: React.FC<{x: number; y: number; o: number; rot?: number; children: React.ReactNode; bg?: string; size?: number}> = ({x, y, o, rot = -4, children, bg = C.amber, size = 64}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, transform: `rotate(${rot}deg) scale(${0.7 + 0.3 * o})`, transformOrigin: 'left center', background: bg, color: C.bg, fontFamily: HEAD, fontSize: size, padding: '14px 34px 14px 60px', borderRadius: '14px 40px 40px 14px', border: `6px solid ${C.ink}`, boxShadow: '0 14px 28px rgba(0,0,0,.4)'}}>
    <span style={{position: 'absolute', left: 20, top: '50%', width: 22, height: 22, marginTop: -11, borderRadius: 11, background: C.bg}} />{children}
  </div>
);
const Mom: React.FC<{x: number; y: number; s?: number; mood?: Mood; o?: number}> = (p) => <Person {...p} hair="bob" hairColor="#6b4a2e" jacket="#7a4b8f" shirt={C.cream} />;
const Kid: React.FC<{x: number; y: number; s?: number; mood?: Mood; o?: number}> = (p) => <Person {...p} hair="swoop" hairColor="#d9a441" jacket={C.mint} shirt={C.cream} />;
const Big: React.FC<{children: React.ReactNode; size?: number; color?: string}> = ({children, size = 150, color = C.cream}) => <div style={{fontFamily: HEAD, fontSize: size, color, lineHeight: 1}}>{children}</div>;
const Txt: React.FC<{children: React.ReactNode; size?: number; color?: string; w?: number}> = ({children, size = 40, color = C.cream}) => <div style={{fontFamily: BODY, fontWeight: 700, fontSize: size, color, lineHeight: 1.2}}>{children}</div>;
const RedBox: React.FC<{children: React.ReactNode; size?: number; o?: number}> = ({children, size = 150, o = 1}) => (
  <div style={{display: 'inline-block', opacity: o, transform: `rotate(-3deg) scale(${0.6 + 0.4 * o})`, transformOrigin: 'left center', background: C.red, color: '#fff', fontFamily: HEAD, fontSize: size, padding: '6px 34px', borderRadius: 20, border: `6px solid ${C.ink}`}}>{children}</div>
);

// ---------- scenes ----------
const ColdOpen: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Abs x={110} y={100} o={fade(f, 0, 8)}><div style={{fontFamily: HEAD, fontSize: 40, letterSpacing: 6, color: C.amber}}>NOVEMBER 6, 2026</div></Abs>
      <Storefront x={330} y={210} s={1.1} banner={sp(f, cx('sign') + 10, 120)} />
      <Mom x={1500} y={640} s={0.95} mood={f > cx('mustgo') ? 'worry' : 'flat'} o={fade(f, 20)} />
      <Kid x={1690} y={760} s={0.6} mood={f > cx('mustgo') ? 'shock' : 'smile'} o={fade(f, 30)} />
      <Abs x={1330} y={250} o={fade(f, cx('mustgo'))}><Txt size={30} color={C.muted}>(illustration)</Txt></Abs>
    </AbsoluteFill>
  );
};

const Stores: React.FC = () => {
  const f = useCurrentFrame();
  const lit = Math.round(interpolate(f, [cx('s512') - 4, cx('s512') + 40], [0, 512], clamp));
  return (
    <AbsoluteFill>
      <Abs x={110} y={110}><Big size={170}>{lit}</Big><Big size={60}>STORES CLOSING</Big></Abs>
      <DotField x={110} y={400} n={512} lit={lit} cols={32} gap={24} r={8} />
      <Abs x={950} y={150} o={fade(f, cx('w7200') - 4)}><Pill size={44}>~7,210 workers</Pill></Abs>
      <Abs x={950} y={250} o={fade(f, cx('y1969') - 4)}><Pill size={44} bg={C.slate} color={C.cream}>since 1969</Pill></Abs>
      <Abs x={950} y={350} o={fade(f, cx('s512'))}><Txt size={28} color={C.muted}>512 stores in North America (56 in Canada)</Txt></Abs>
      {f >= cx('hero1') - 6 && <Hero pose="shock_shock" x={1560} y={930} h={520} from={cx('hero1') - 6} shake />}
      <Bubble x={1150} y={440} o={fade(f, cx('hero1') - 4)}>Wait. All of them?</Bubble>
    </AbsoluteFill>
  );
};

const HookOffer: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Abs x={110} y={110} o={fade(f, cx('twodays') - 4)}><Pill size={40}>NOV 8, 2026</Pill></Abs>
      <Stamp x={130} y={230} at={cx('twodays') + 20} size={70}>BANKRUPTCY</Stamp>
      <Abs x={110} y={430} w={900} o={fade(f, cx('owner') - 4)}><Txt size={46}>Biggest owner's offer for <span style={{color: C.amber}}>every brand name</span>:</Txt></Abs>
      <Abs x={110} y={560}><RedBox size={170} o={sp(f, cx('m31a') - 2, 160)}>$31M</RedBox></Abs>
      <Abs x={1100} y={200} o={fade(f, cx('half') - 4)}>
        <Txt size={38} color={C.muted}>Paid for just 2 of those brands in 2019:</Txt>
        <Big size={150} color={C.mint}>$76M</Big>
        <div style={{marginTop: 30}}><Pill size={50} bg={C.coral} color={C.bg}>less than half</Pill></div>
      </Abs>
    </AbsoluteFill>
  );
};

const Filing: React.FC = () => {
  const f = useCurrentFrame();
  const later = f >= cx('nov8') - 6;
  return (
    <AbsoluteFill>
      {!later ? (
        <>
          <Storefront x={110} y={200} s={0.85} banner={0} />
          <Abs x={900} y={200} o={fade(f, cx('secaucus') - 30)}><Pill size={44} bg={C.slate} color={C.cream}>HQ: Secaucus, New Jersey</Pill></Abs>
          <Abs x={900} y={320} o={fade(f, cx('value') - 4)}><Pill size={44}>value clothes for kids</Pill></Abs>
          <Abs x={900} y={460} o={fade(f, cx('gym0') - 4)}><Tag x={0} y={0} o={1} size={60} bg={C.mint}>also owns: GYMBOREE</Tag></Abs>
          <Abs x={940} y={600} o={fade(f, cx('gym0') + 30)}><div style={{fontFamily: HEAD, fontSize: 48, color: C.amber, transform: 'rotate(-3deg)'}}>remember that name...</div></Abs>
        </>
      ) : (
        <>
          <Doc x={150} y={150} w={700} o={fade(f, cx('nov8') - 6)} rot={-2}>
            <div style={{fontSize: 26, fontWeight: 700, letterSpacing: 2}}>U.S. BANKRUPTCY COURT · NEW JERSEY</div>
            <div style={{fontSize: 64, fontFamily: HEAD, marginTop: 20}}>CHAPTER 11</div>
            <div style={{fontSize: 32, marginTop: 14}}>Filed November 8, 2026</div>
            <div style={{fontSize: 24, marginTop: 30, color: '#555'}}>(illustration of a filing)</div>
          </Doc>
          <Abs x={1000} y={200} o={fade(f, cx('closing') - 4)}><Txt size={44}>Closing sales started</Txt><Big size={110} color={C.amber}>NOV 6</Big></Abs>
          <Abs x={1000} y={520} o={fade(f, cx('gift') - 4)}>
            <div style={{width: 520, height: 300, borderRadius: 30, background: `linear-gradient(135deg, ${C.mint}, #2b9c78)`, border: `6px solid ${C.ink}`, padding: 30, boxSizing: 'border-box', position: 'relative'}}>
              <div style={{fontFamily: HEAD, fontSize: 46, color: C.bg}}>GIFT CARD</div>
              <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 32, color: C.bg, marginTop: 8}}>+ rewards</div>
              <svg style={{position: 'absolute', left: 0, top: 0}} width={520} height={300}><line x1={20} y1={280} x2={500} y2={20} stroke={C.red} strokeWidth={18 * fade(f, cx('dec12') - 4)} strokeLinecap="round" /></svg>
            </div>
            <div style={{marginTop: 18}}><Pill size={40} bg={C.red} color="#fff" o={fade(f, cx('dec12') - 4)}>stop working DEC 12</Pill></div>
          </Abs>
        </>
      )}
    </AbsoluteFill>
  );
};

const Layoffs: React.FC = () => {
  const f = useCurrentFrame();
  const a = Math.round(interpolate(f, [cx('j593') - 4, cx('j593') + 30], [0, 593], clamp));
  const b = Math.round(interpolate(f, [cx('j732') - 4, cx('j732') + 30], [0, 732], clamp));
  return (
    <AbsoluteFill>
      <Abs x={110} y={110} o={fade(f, cx('fort') - 6)}><Pill size={40} bg={C.slate} color={C.cream}>Fort Payne, Alabama · distribution center · closes Jan 5, 2027</Pill></Abs>
      <Abs x={110} y={220}><Big size={120} color={C.coral}>{a}</Big><Txt size={36} color={C.muted}>jobs in Alabama (all of them)</Txt></Abs>
      <DotField x={110} y={420} n={593} lit={a} cols={30} gap={18} r={6} />
      <Abs x={800} y={220} o={fade(f, cx('j732') - 4)}><Big size={120} color={C.coral}>{b}</Big><Txt size={36} color={C.muted}>in New Jersey (WARN notice)</Txt></Abs>
      <DotField x={800} y={420} n={732} lit={b} cols={30} gap={18} r={6} />
      <Abs x={1420} y={300} o={fade(f, cx('j1325') - 4)}><Txt size={40}>total layoffs</Txt><RedBox size={110} o={sp(f, cx('j1325') - 4)}>1,325</RedBox></Abs>
    </AbsoluteFill>
  );
};

const Peak: React.FC = () => {
  const f = useCurrentFrame();
  const p1 = interpolate(f, [cx('b192') - 6, cx('b192') + 20], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const p2 = interpolate(f, [cx('b121') - 6, cx('b121') + 20], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const H = 520;
  return (
    <AbsoluteFill>
      <Abs x={110} y={110} o={fade(f, cx('fy21') - 6)}><Txt size={44}>Yearly sales</Txt></Abs>
      <Bar x={300} y={260} w={260} h={H} p={p1} color={C.mint} label="fiscal 2021" value="$1.92B" vo={fade(f, cx('b192'))} />
      <Abs x={700} y={330} o={fade(f, cx('fall') - 4)}><div style={{fontFamily: HEAD, fontSize: 44, color: C.coral, transform: 'rotate(10deg)'}}>down every year →</div></Abs>
      <Bar x={1200} y={260} w={260} h={H} p={(1.21 / 1.92) * p2} color={C.coral} label="fiscal 2025" value="$1.21B" vo={fade(f, cx('b121'))} />
      <Abs x={1520} y={560} o={fade(f, cx('p37') - 4)}><RedBox size={80}>-37%</RedBox></Abs>
    </AbsoluteFill>
  );
};

const Blame: React.FC = () => {
  const f = useCurrentFrame();
  const items = ['weaker demand', 'rising costs', 'higher tariffs', 'online competition'];
  const step = (cx('online') - cx('blames')) / 5;
  const on = f >= cx('online') - 6;
  return (
    <AbsoluteFill>
      <Abs x={110} y={110}><Txt size={44}>What the company blames:</Txt></Abs>
      {items.map((t, i) => (
        <Abs key={t} x={110 + (i % 2) * 520} y={230 + Math.floor(i / 2) * 170} o={fade(f, cx('blames') + step * (i + 0.5))}>
          <div style={{width: 470, padding: '30px 30px', borderRadius: 22, background: C.panel2, border: `4px solid ${C.slate}`, fontFamily: HEAD, fontSize: 40, color: C.cream}}>{t}</div>
        </Abs>
      ))}
      <Abs x={1250} y={200} o={fade(f, cx('online') - 6)}>
        <svg width={420} height={420} viewBox="-210 -210 420 420">
          <circle r={160} fill="none" stroke={C.slate} strokeWidth={70} opacity={0.5} />
          <circle r={160} fill="none" stroke={C.mint} strokeWidth={70} strokeDasharray={`${2 * Math.PI * 160 * 0.51 * (on ? fade(f, cx('online'), 20) : 0)} 2000`} transform="rotate(-90)" />
          <text y={22} textAnchor="middle" fontFamily="Archivo Black" fontSize={70} fill={C.cream}>~51%</text>
        </svg>
        <div style={{textAlign: 'center', marginTop: 10}}><Txt size={34}>of fiscal 2025 retail sales: online</Txt></div>
      </Abs>
      <Mom x={1000} y={720} s={0.55} mood="worry" o={fade(f, cx('blames'))} />
    </AbsoluteFill>
  );
};

const Amazon: React.FC = () => {
  const f = useCurrentFrame();
  const H = 520;
  const before = f < cx('margin') - 6;
  if (before) {
    const p1 = interpolate(f, [cx('a1707') - 40, cx('a1707')], [0, 1], clamp);
    const p2 = interpolate(f, [cx('a1277') - 6, cx('a1277') + 20], [0, 1], clamp);
    return (
      <AbsoluteFill>
        <Abs x={110} y={110}><Txt size={44}>Amazon, its biggest wholesale customer, buys less</Txt></Abs>
        <Bar x={500} y={280} w={240} h={H} p={p1} color={C.slate} label="before" value="$170.7M" vo={fade(f, cx('a1707') - 4)} />
        <Bar x={1000} y={280} w={240} h={H} p={(127.7 / 170.7) * p2} color={C.coral} label="fiscal 2025" value="$127.7M" vo={fade(f, cx('a1277'))} />
      </AbsoluteFill>
    );
  }
  const c41 = fade(f, cx('cents41') - 4);
  const c30 = fade(f, cx('cents30') - 4);
  return (
    <AbsoluteFill>
      <Abs x={110} y={110}><Txt size={44}>Gross margin</Txt></Abs>
      <Abs x={110} y={200}><Big size={130} color={C.mint}>41.5%</Big></Abs>
      <Abs x={560} y={230} o={fade(f, cx('m299') - 4)}><Big size={90} color={C.muted}>→</Big></Abs>
      <Abs x={720} y={200} o={fade(f, cx('m299') - 4)}><Big size={130} color={C.coral}>29.9%</Big></Abs>
      <Abs x={110} y={460} o={c41}><Txt size={40}>Left from every $1 of sales after paying for the clothes:</Txt></Abs>
      <Abs x={110} y={560} o={c41}>
        <div style={{display: 'flex', gap: 60, alignItems: 'center'}}>
          <div style={{width: 230, height: 230, borderRadius: 115, background: C.amber, border: `8px solid ${C.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: HEAD, fontSize: 90, color: C.bg}}>41¢</div>
          <div style={{opacity: c30, fontFamily: HEAD, fontSize: 80, color: C.muted}}>→</div>
          <div style={{opacity: c30, width: 230 * 0.86, height: 230 * 0.86, borderRadius: 115, background: C.coral, border: `8px solid ${C.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: HEAD, fontSize: 80, color: C.bg}}>30¢</div>
        </div>
      </Abs>
      <Abs x={1250} y={560} o={c41}><Txt size={30} color={C.muted}>(rounded: 41.5% and 29.9%)</Txt></Abs>
    </AbsoluteFill>
  );
};

const SoftCTA: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Abs x={110} y={200} w={900} o={fade(f, cx('soft') - 4)}><Big size={84}>If this already surprised you...</Big></Abs>
      {f >= cx('soft') + 30 && <SubButton at={cx('soft') + 30} x={110} y={520} />}
      <Abs x={110} y={720} o={fade(f, cx('worse') - 4)}><div style={{fontFamily: HEAD, fontSize: 56, color: C.amber}}>the next part gets worse</div></Abs>
      <Hero pose="point_talk" x={1500} y={960} h={700} from={cx('soft') - 6} />
    </AbsoluteFill>
  );
};

const Rescue: React.FC = () => {
  const f = useCurrentFrame();
  const fly = interpolate(f, [cx('riyadh') - 4, cx('riyadh') + 50], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const px = 300 + (1350 - 300) * fly, py = 420 - Math.sin(fly * Math.PI) * 180;
  const deal = f >= cx('p56') - 6;
  return (
    <AbsoluteFill>
      <Abs x={110} y={110} o={fade(f, cx('feb24') - 6)}><Pill size={40}>FEBRUARY 2024</Pill></Abs>
      {!deal ? (
        <>
          <svg style={{position: 'absolute', left: 0, top: 0}} width={1920} height={1080}>
            <path d="M 300 420 Q 825 60 1350 420" fill="none" stroke={C.amber} strokeWidth={6} strokeDasharray="14 14" opacity={fade(f, cx('riyadh') - 4)} />
            <circle cx={1350} cy={420} r={18} fill={C.cream} /><circle cx={300} cy={420} r={18} fill={C.mint} />
            <circle cx={px} cy={py} r={16} fill={C.amber} opacity={fade(f, cx('riyadh') - 4)} />
          </svg>
          <Abs x={180} y={470} o={fade(f, cx('riyadh') - 4)}><Txt size={40}>Riyadh</Txt></Abs>
          <Abs x={1220} y={470}><Txt size={40}>New Jersey</Txt></Abs>
          <Abs x={500} y={620} o={fade(f, cx('mithaq') - 10)}>
            <div style={{padding: '26px 40px', borderRadius: 20, background: C.panel2, border: `4px solid ${C.amber}`}}>
              <Big size={64}>MITHAQ CAPITAL</Big>
              <Txt size={36} color={C.muted}>Riyadh · led by Turki AlRajhi</Txt>
            </div>
          </Abs>
        </>
      ) : (
        <>
          <Abs x={110} y={230}><Txt size={44}>Buys about</Txt><Big size={190} color={C.amber}>56%</Big><Txt size={40} color={C.muted}>of The Children's Place</Txt></Abs>
          <Abs x={110} y={640} o={fade(f, cx('m978') - 4)}><Txt size={40}>for about</Txt><RedBox size={110} o={sp(f, cx('m978') - 4)}>$97.8M</RedBox></Abs>
          <svg style={{position: 'absolute', left: 1050, top: 200}} width={560} height={560} viewBox="-280 -280 560 560">
            <circle r={220} fill={C.slate} opacity={0.5} />
            <path d={`M 0 0 L 0 -220 A 220 220 0 ${0.56 > 0.5 ? 1 : 0} 1 ${220 * Math.sin(2 * Math.PI * 0.56 * fade(f, cx('p56'), 25))} ${-220 * Math.cos(2 * Math.PI * 0.56 * fade(f, cx('p56'), 25))} Z`} fill={C.amber} stroke={C.ink} strokeWidth={6} />
          </svg>
          <Abs x={1050} y={800} w={560} o={fade(f, cx('control') - 4)} style={{textAlign: 'center'}}><Pill size={40} bg={C.cream}>controlling owner</Pill></Abs>
        </>
      )}
    </AbsoluteFill>
  );
};

const Stake: React.FC = () => {
  const f = useCurrentFrame();
  const share = interpolate(f, [cx('p61') - 6, cx('p61') + 20], [0.56, 0.611], clamp);
  const stack = Math.round(interpolate(f, [cx('m151') - 6, cx('m151') + 30], [0, 15], clamp));
  return (
    <AbsoluteFill>
      <svg style={{position: 'absolute', left: 140, top: 200}} width={500} height={500} viewBox="-250 -250 500 500">
        <circle r={210} fill={C.slate} opacity={0.5} />
        <path d={`M 0 0 L 0 -210 A 210 210 0 1 1 ${210 * Math.sin(2 * Math.PI * share)} ${-210 * Math.cos(2 * Math.PI * share)} Z`} fill={C.amber} stroke={C.ink} strokeWidth={6} />
        <text y={20} textAnchor="middle" fontFamily="Archivo Black" fontSize={70} fill={C.bg}>~{Math.round(share * 100)}%</text>
      </svg>
      <Abs x={140} y={740}><Txt size={36} color={C.muted}>Mithaq's stake, later</Txt></Abs>
      <Abs x={900} y={180} o={fade(f, cx('lends') - 4)}><Txt size={48}>It lends money too.</Txt></Abs>
      <div style={{position: 'absolute', left: 950, top: 300}}>
        {Array.from({length: stack}, (_, i) => <div key={i} style={{position: 'absolute', left: (i % 2) * 8, top: 400 - i * 26, width: 300, height: 40, borderRadius: 8, background: '#5fae7e', border: `4px solid ${C.ink}`}} />)}
      </div>
      <Abs x={1320} y={380} o={fade(f, cx('m151') - 4)}><Txt size={36} color={C.muted}>loans still owed at filing</Txt><Big size={120} color={C.coral}>~$151M</Big></Abs>
    </AbsoluteFill>
  );
};

const Losses: React.FC = () => {
  const f = useCurrentFrame();
  const H = 480;
  const owes = f >= cx('owes') - 6;
  if (!owes) {
    return (
      <AbsoluteFill>
        <Abs x={110} y={110}><Txt size={44}>Net loss, 12 months to Aug 1</Txt></Abs>
        <Bar x={1000} y={300} w={240} h={H} p={(27.3 / 133) * fade(f, cx('m27') - 4, 20)} color={C.slate} label="a year earlier" value="~$27M" vo={fade(f, cx('m27'))} />
        <Bar x={500} y={300} w={240} h={H} p={fade(f, cx('m133') - 4, 25)} color={C.coral} label="to Aug 1, 2026" value="~$133M" vo={fade(f, cx('m133'))} />
      </AbsoluteFill>
    );
  }
  const tilt = interpolate(f, [cx('liab') - 4, cx('liab') + 20], [0, 8], clamp);
  return (
    <AbsoluteFill>
      <Abs x={110} y={110}><Txt size={44}>It owes more than it owns <span style={{color: C.muted, fontSize: 32}}>(as of Aug 1, 2026)</span></Txt></Abs>
      <svg style={{position: 'absolute', left: 460, top: 260}} width={1000} height={600} viewBox="0 0 1000 600">
        <rect x={485} y={120} width={30} height={440} fill={C.slate} /><rect x={380} y={540} width={240} height={40} rx={10} fill={C.slate} />
        <g transform={`rotate(${tilt} 500 130)`}>
          <rect x={80} y={120} width={840} height={20} rx={8} fill={C.cream} />
          <g opacity={fade(f, cx('assets') - 4)}><path d="M 140 140 L 100 300 L 340 300 L 300 140" fill="none" stroke={C.cream} strokeWidth={4} /><rect x={90} y={290} width={260} height={30} rx={8} fill={C.mint} /><text x={220} y={260} textAnchor="middle" fontFamily="Archivo Black" fontSize={52} fill={C.mint}>$742M</text><text x={220} y={370} textAnchor="middle" fontFamily="Fira Sans" fontWeight={700} fontSize={32} fill={C.muted}>assets</text></g>
          <g opacity={fade(f, cx('liab') - 4)}><path d="M 700 140 L 660 300 L 900 300 L 860 140" fill="none" stroke={C.cream} strokeWidth={4} /><rect x={650} y={290} width={260} height={30} rx={8} fill={C.coral} /><text x={780} y={260} textAnchor="middle" fontFamily="Archivo Black" fontSize={52} fill={C.coral}>$881M</text><text x={780} y={370} textAnchor="middle" fontFamily="Fira Sans" fontWeight={700} fontSize={32} fill={C.muted}>liabilities</text></g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

const Gymboree: React.FC = () => {
  const f = useCurrentFrame();
  const brands = ['GYMBOREE', 'CRAZY 8', "THE CHILDREN'S PLACE", 'SUGAR & JADE', 'PJ PLACE'];
  const at = [cx('nov22') + 30, cx('nov22') + 50, cx('nov22') + 90, cx('sugar') - 4, cx('pj') - 4];
  const deal = f >= cx('nov22') - 6;
  return (
    <AbsoluteFill>
      {!deal ? (
        <>
          <Abs x={110} y={110} o={fade(f, cx('gym') - 4)}><Pill size={40}>APRIL 2019</Pill></Abs>
          <Tag x={160} y={300} o={fade(f, cx('gym') - 30)} size={90} bg={C.mint}>GYMBOREE</Tag>
          <Tag x={260} y={480} o={fade(f, cx('crazy8') - 4)} size={70} bg={C.amber}>+ CRAZY 8</Tag>
          <Abs x={1050} y={260} o={fade(f, cx('m76') - 4)}><Txt size={40} color={C.muted}>bought out of Gymboree's 2nd bankruptcy for</Txt><Big size={200} color={C.mint}>$76M</Big></Abs>
        </>
      ) : (
        <>
          <Abs x={110} y={110}><Pill size={40}>NOV 22, 2026 · AGREEMENT</Pill></Abs>
          <Abs x={110} y={200}><Txt size={44}>Mithaq signs a deal to buy the brand names:</Txt></Abs>
          {brands.map((b, i) => <Tag key={b} x={140 + (i % 2) * 900} y={300 + Math.floor(i / 2) * 150} o={fade(f, at[i])} size={46} rot={-2 + (i % 3)} bg={[C.mint, C.amber, C.cream, C.coral, '#8fb7ff'][i]}>{b}</Tag>)}
          <Abs x={1040} y={620} o={fade(f, cx('web') - 4)}><Pill size={40} bg={C.slate} color={C.cream}>+ websites + customer data</Pill></Abs>
        </>
      )}
    </AbsoluteFill>
  );
};

const Twist: React.FC = () => {
  const f = useCurrentFrame();
  const third = f >= cx('ctl') - 6;
  const H = 520;
  return (
    <AbsoluteFill>
      <Abs x={110} y={110}><Txt size={44}>Base price for every brand name (cash):</Txt></Abs>
      {!third ? (
        <>
          <Bar x={420} y={300} w={240} h={H} p={fade(f, cx('half2') - 30, 20)} color={C.mint} label="Gymboree + Crazy 8, 2019" value="$76M" vo={fade(f, cx('half2') - 20)} />
          <Bar x={900} y={300} w={240} h={H} p={(31 / 76) * fade(f, cx('m31') - 4, 20)} color={C.red} label="all 5 brands, 2026" value="$31M" vo={fade(f, cx('m31'))} />
          <Abs x={1240} y={580} o={fade(f, cx('half2') - 4)}><Pill size={44} bg={C.coral}>less than half</Pill></Abs>
          <Abs x={1240} y={220} o={fade(f, cx('buyer') - 4)} w={600}><Txt size={40}>The buyer:</Txt><Txt size={44} color={C.amber}>controlling shareholder</Txt><Txt size={44} color={C.amber} >{f > cx('lender') - 4 ? '+ its lender' : ''}</Txt></Abs>
        </>
      ) : (
        <>
          <Bar x={420} y={300} w={240} h={H} p={1} color={C.amber} label="paid for control, 2024" value="$97.8M" />
          <Bar x={900} y={300} w={240} h={H} p={(31 / 97.8) * fade(f, cx('ctl') + 30, 20)} color={C.red} label="every brand name, 2026" value="$31M" vo={fade(f, cx('ctl') + 30)} />
          <Abs x={1240} y={420} o={fade(f, cx('third') - 6)}><RedBox size={80} o={sp(f, cx('third') - 6)}>about 1/3</RedBox></Abs>
        </>
      )}
      {third && <Hero pose="shock_shock" x={1640} y={940} h={460} from={cx('ctl') - 6} shake />}
    </AbsoluteFill>
  );
};

const NotFinal: React.FC = () => {
  const f = useCurrentFrame();
  const days = [['DEC 9', 'bids due', cx('bids') - 30], ['DEC 11', 'auction', cx('auction') - 4], ['DEC 15', 'sale hearing', cx('hearing') - 4]] as const;
  const late = f >= cx('suspended') - 6;
  return (
    <AbsoluteFill>
      <Abs x={110} y={110} o={fade(f, cx('notfinal') - 6)}><Big size={80}>NOT FINAL</Big></Abs>
      <Abs x={110} y={220} o={fade(f, cx('court') - 4)}><Txt size={40} color={C.muted}>The court must approve it. Anyone can bid higher.</Txt></Abs>
      {!late ? days.map(([d, l, a], i) => (
        <Abs key={d} x={160 + i * 560} y={380} o={fade(f, a)}>
          <div style={{width: 440, borderRadius: 24, overflow: 'hidden', border: `6px solid ${C.ink}`, boxShadow: '0 14px 28px rgba(0,0,0,.4)'}}>
            <div style={{background: C.red, color: '#fff', fontFamily: HEAD, fontSize: 40, padding: '14px 0', textAlign: 'center'}}>{d.split(' ')[0]}</div>
            <div style={{background: C.cream, color: C.bg, fontFamily: HEAD, fontSize: 130, textAlign: 'center', padding: '10px 0'}}>{d.split(' ')[1]}</div>
          </div>
          <div style={{textAlign: 'center', width: 440, marginTop: 16}}><Txt size={40}>{l}</Txt></div>
        </Abs>
      )) : (
        <>
          <Stamp x={200} y={380} at={cx('suspended') - 4} size={64} color={C.coral}>TRADING SUSPENDED · NOV 16</Stamp>
          <Abs x={200} y={600} o={fade(f, cx('nothing') - 6)}><Txt size={52}>Shareholders <span style={{color: C.red}}>may get nothing</span></Txt></Abs>
        </>
      )}
    </AbsoluteFill>
  );
};

const Close: React.FC = () => {
  const f = useCurrentFrame();
  const q = f >= cx('q') - 6;
  return (
    <AbsoluteFill>
      {!q ? (
        <>
          <Abs x={110} y={160} o={fade(f, cx('end192') - 30)}><Txt size={40} color={C.muted}>sales in one year (fiscal 2021)</Txt><Big size={150} color={C.mint}>$1.92B</Big></Abs>
          <Abs x={110} y={500} o={fade(f, cx('whole') - 4)}><Txt size={40} color={C.muted}>the whole name could go for</Txt><div style={{height: 30}} /><RedBox size={150} o={sp(f, cx('whole') + 20)}>$31M</RedBox></Abs>
          <Storefront x={1050} y={250} s={0.85} banner={1} dark={fade(f, cx('unless') - 4, 40)} />
          <Abs x={1000} y={810} o={fade(f, cx('unless') - 4)}><Pill size={34}>unless a better bid comes by DEC 9</Pill></Abs>
        </>
      ) : (
        <>
          <Abs x={110} y={180} w={1100}><Big size={84}>Did you shop at The Children's Place growing up?</Big></Abs>
          <Abs x={110} y={560} o={fade(f, cx('comments') - 6)}><Pill size={46}>Tell us in the comments ↓</Pill></Abs>
          <Mom x={1450} y={560} s={0.9} mood="smile" />
          <Kid x={1660} y={700} s={0.6} mood="smile" />
        </>
      )}
    </AbsoluteFill>
  );
};

const CTA: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Abs x={110} y={160} o={fade(f, cx('follow') - 4)}><div style={{fontFamily: HEAD, fontSize: 90, color: C.amber, transform: 'rotate(-2deg)'}}>"Follow the money."</div></Abs>
      {f >= cx('subscribe') - 4 && <SubButton at={cx('subscribe') - 4} x={110} y={340} size={64} />}
      <Abs x={110} y={540} w={1150} o={fade(f, cx('tuesday') - 4)}>
        <div style={{fontFamily: HEAD, fontSize: 48, color: C.cream}}>NEXT TUESDAY:</div>
        <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 46, color: C.mint, marginTop: 6}}>Warren Buffett's $31,500 house.</div>
        <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 46, color: C.mint, opacity: fade(f, cx('fortune') - 4)}}>Where does his fortune go now?</div>
      </Abs>
      <Hero pose={f >= cx('subscribe') ? 'wave_happy' : 'point_smile'} x={1560} y={960} h={680} from={cx('follow') - 8} />
    </AbsoluteFill>
  );
};

const CHAPTERS = [
  {k: 'ch1', n: 1, title: 'Everything Must Go'},
  {k: 'ch2', n: 2, title: 'The $1.9 Billion Peak'},
  {k: 'ch3', n: 3, title: 'The Saudi Rescue'},
  {k: 'ch4', n: 4, title: 'The $31 Million Offer'},
];
const ChapterCard: React.FC = () => {
  const f = useCurrentFrame();
  const c = CHAPTERS.find((ch) => f >= cx(ch.k) - 6 && f < cx(ch.k) + 80);
  if (!c) return null;
  const a = cx(c.k) - 6;
  const o = Math.min(fade(f, a, 6), 1 - fade(f, a + 76, 10));
  return (
    <AbsoluteFill style={{background: 'rgba(8,14,26,0.94)', opacity: o, alignItems: 'center', justifyContent: 'center'}}>
      <div style={{fontFamily: HEAD, fontSize: 40, letterSpacing: 10, color: C.amber}}>CHAPTER {c.n}</div>
      <div style={{fontFamily: HEAD, fontSize: 96, color: C.cream, marginTop: 10}}>{c.title}</div>
      <div style={{height: 8, width: 700 * fade(f, a + 6, 20), background: C.amber, borderRadius: 4, marginTop: 20}} />
    </AbsoluteFill>
  );
};

// ---------- timeline ----------
type Sc = {from: number; el: React.ReactNode; src: string; glow?: string};
const SCENES: Sc[] = [
  {from: 0, el: <ColdOpen />, src: SRC.b, glow: '#3a2a24'},
  {from: cx('s512') - 6, el: <Stores />, src: SRC.b + ' · as of the Nov 8, 2026 petition'},
  {from: cx('twodays') - 6, el: <HookOffer />, src: SRC.bk, glow: '#3a1f24'},
  {from: cx('ch1') - 6, el: <Filing />, src: SRC.b + ' · gift cards: Schuckman Retail Wire, Nov 29, 2026'},
  {from: cx('fort') - 6, el: <Layoffs />, src: SRC.b},
  {from: cx('ch2') - 6, el: <Peak />, src: SRC.b, glow: '#16362e'},
  {from: cx('blames') - 6, el: <Blame />, src: SRC.b},
  {from: cx('amazon') - 6, el: <Amazon />, src: SRC.b},
  {from: cx('soft') - 6, el: <SoftCTA />, src: ''},
  {from: cx('ch3') - 6, el: <Rescue />, src: SRC.b, glow: '#3a3020'},
  {from: cx('p61') - 6, el: <Stake />, src: SRC.b},
  {from: cx('losses') - 6, el: <Losses />, src: SRC.b, glow: '#3a1f24'},
  {from: cx('ch4') - 6, el: <Gymboree />, src: SRC.bk},
  {from: cx('base') - 6, el: <Twist />, src: SRC.bk + ' · 1/3 = our math', glow: '#3a1f24'},
  {from: cx('notfinal') - 6, el: <NotFinal />, src: SRC.k + ' · ' + SRC.cal},
  {from: cx('end192') - 6, el: <Close />, src: SRC.bk},
  {from: SEG[19] - 6, el: <CTA />, src: ''},
];

export const Story: React.FC = () => {
  const f = useCurrentFrame();
  let i = 0;
  SCENES.forEach((s, k) => { if (f >= s.from) i = k; });
  const s = SCENES[i];
  return (
    <AbsoluteFill>
      <Background glow={s.glow} />
      <Push from={s.from}><AbsoluteFill key={i}>{s.el}</AbsoluteFill></Push>
      <ChapterCard />
      <Brand />
      <Captions />
      {s.src && <Source text={s.src} />}
      <Audio src={staticFile('vo.mp3')} />
    </AbsoluteFill>
  );
};

// ---------- thumbnail (Remotion fallback, 1280x720) ----------
export const Thumb: React.FC = () => (
  <AbsoluteFill>
    <AbsoluteFill style={{background: 'radial-gradient(circle at 72% 40%, #7a4a1c, #0e1b2e 66%)'}} />
    <div style={{position: 'absolute', left: 50, top: 50, width: 640}}>
      <div style={{fontFamily: HEAD, fontSize: 110, color: C.cream, lineHeight: 1, position: 'relative', display: 'inline-block'}}>
        $1.92B
        <div style={{position: 'absolute', left: -10, right: -10, top: '48%', height: 14, background: C.red, transform: 'rotate(-6deg)', borderRadius: 7}} />
      </div>
      <div style={{fontFamily: HEAD, fontSize: 80, color: C.amber, margin: '6px 0 0 40px'}}>↓</div>
      <div style={{display: 'inline-block', background: C.red, color: '#fff', fontFamily: HEAD, fontSize: 170, padding: '0 30px', borderRadius: 20, transform: 'rotate(-3deg)', border: `6px solid ${C.ink}`}}>$31M</div>
      <div style={{fontFamily: HEAD, fontSize: 64, color: C.mint, marginTop: 24}}>FOR ALL OF IT?</div>
    </div>
    <Storefront x={650} y={110} s={0.75} banner={1} />
    <Img src={staticFile('sprites/hero_shock_shock.png')} style={{position: 'absolute', right: 10, bottom: -6, height: 290, width: 174}} />
  </AbsoluteFill>
);

export const Root: React.FC = () => (
  <>
    <Composition id="Story" component={Story} durationInFrames={END} fps={FPS} width={1920} height={1080} />
    <Composition id="Thumb" component={Thumb} durationInFrames={1} fps={FPS} width={1280} height={720} />
  </>
);
