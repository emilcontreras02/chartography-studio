// Chartography DOCUMENTARY v5 long-form (Dec 8, 2026): Warren Buffett's $31,500 house and where his ~$158B goes now.
// Every number comes from the Researcher's VERIFIED 2026-12-02 lines (Berkshire statement Dec 1, 2026; Forbes; Al Jazeera; 24/7 Wall St; Men's Journal).
// REAL PEOPLE rule: Buffett only as a loose, calm round-head caricature (white hair, glasses, dark suit) with a name label; children, Abel and the Gates Foundation as name cards only. Grandpa and the 7 partners are generic illustrations.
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
const Person: React.FC<{x: number; y: number; s?: number; hair: 'swoop' | 'bob' | 'wisp'; tie?: string; brows?: boolean; hairColor: string; jacket: string; shirt: string; glasses?: boolean; label?: string; mood?: Mood; wave?: number; o?: number}> = ({x, y, s = 1, hair, hairColor, jacket, shirt, glasses, label, tie, brows, mood = 'flat', wave = 0, o = 1}) => {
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
      {hair === 'wisp' && <g fill={hairColor} stroke="#0a0f18" strokeWidth={4}><path d="M -64 -6 Q -76 -62 -40 -84 Q -44 -56 -50 -10 Z" /><path d="M 64 -6 Q 76 -62 40 -84 Q 44 -56 50 -10 Z" /><path d="M -40 -86 Q 0 -112 46 -84 Q 10 -96 -40 -86 Z" /></g>}
      {tie && <path d="M -9 40 L 9 40 L 14 110 L 0 128 L -14 110 Z" fill={tie} stroke="#0a0f18" strokeWidth={3} />}
      {hair === 'bob' && <path d="M -66 10 Q -80 -100 0 -98 Q 80 -100 66 10 L 50 10 Q 56 -56 0 -60 Q -56 -56 -50 10 Z" fill={hairColor} stroke="#0a0f18" strokeWidth={4} />}
      <ellipse cx={-21} cy={-30} rx={7} ry={mood === 'shock' ? 11 : 9} fill="#0a0f18" />
      <ellipse cx={21} cy={-30} rx={7} ry={mood === 'shock' ? 11 : 9} fill="#0a0f18" />
      {brows && <g stroke={hairColor === '#f4f1ea' ? '#9aa0a8' : '#0a0f18'} strokeWidth={8} strokeLinecap="round"><path d="M -38 -58 L -8 -54" /><path d="M 38 -58 L 8 -54" /></g>}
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
const Big: React.FC<{children: React.ReactNode; size?: number; color?: string}> = ({children, size = 150, color = C.cream}) => <div style={{fontFamily: HEAD, fontSize: size, color, lineHeight: 1}}>{children}</div>;
const Txt: React.FC<{children: React.ReactNode; size?: number; color?: string; w?: number}> = ({children, size = 40, color = C.cream}) => <div style={{fontFamily: BODY, fontWeight: 700, fontSize: size, color, lineHeight: 1.2}}>{children}</div>;
const RedBox: React.FC<{children: React.ReactNode; size?: number; o?: number}> = ({children, size = 150, o = 1}) => (
  <div style={{display: 'inline-block', opacity: o, transform: `rotate(-3deg) scale(${0.6 + 0.4 * o})`, transformOrigin: 'left center', background: C.red, color: '#fff', fontFamily: HEAD, fontSize: size, padding: '6px 34px', borderRadius: 20, border: `6px solid ${C.ink}`}}>{children}</div>
);
// ---------- this story ----------
const SRC = {
  brk: 'Source: Berkshire Hathaway statement, Dec 1, 2026 (berkshirehathaway.com)',
  fb: 'Source: Forbes real-time billionaires, as of Dec 1, 2026',
  aj: 'Source: Al Jazeera, Dec 1, 2026',
  w1: "Source: 24/7 Wall St., Dec 1, 2026",
  w2: 'Source: 24/7 Wall St., Dec 1, 2026 (Dec 1 close) · past returns do not predict future returns · not investment advice',
  mj: "Source: Men's Journal, Dec 1, 2026",
};
const Buffett: React.FC<{x: number; y: number; s?: number; mood?: Mood; o?: number; label?: boolean}> = ({label = true, ...p}) => (
  <Person {...p} hair="wisp" hairColor="#f4f1ea" jacket="#2c3445" shirt="#ffffff" tie="#b23a3a" glasses brows label={label ? 'WARREN BUFFETT' : undefined} />
);
const Grandpa: React.FC<{x: number; y: number; s?: number; mood?: Mood; o?: number}> = (p) => <Person {...p} hair="swoop" hairColor="#c9c9c9" jacket="#4f7a5a" shirt={C.cream} />;

const House: React.FC<{x: number; y: number; s?: number; o?: number; glow?: number}> = ({x, y, s = 1, o = 1, glow = 1}) => (
  <svg style={{position: 'absolute', left: x, top: y, overflow: 'visible', opacity: o}} width={560 * s} height={460 * s} viewBox="0 0 560 460">
    <ellipse cx={280} cy={440} rx={270} ry={18} fill="#000" opacity={0.25} />
    <rect x={60} y={190} width={440} height={250} fill="#d9cdb4" stroke={C.ink} strokeWidth={8} />
    <path d="M 30 200 L 280 40 L 530 200 Z" fill="#6b4a3a" stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
    <rect x={380} y={70} width={44} height={90} fill="#8a5a44" stroke={C.ink} strokeWidth={6} />
    {[[100, 230], [210, 230], [400, 230], [100, 330], [400, 330]].map(([wx, wy], i) => (
      <rect key={i} x={wx} y={wy} width={70} height={64} rx={4} fill="#f7d58a" opacity={0.3 + 0.6 * glow} stroke={C.ink} strokeWidth={5} />
    ))}
    <rect x={240} y={320} width={80} height={120} fill="#3a2a24" stroke={C.ink} strokeWidth={6} />
    <circle cx={305} cy={385} r={5} fill={C.amber} />
  </svg>
);
const Calendar: React.FC<{x: number; y: number; o: number; top: string; big: string; sub: string; w?: number}> = ({x, y, o, top, big, sub, w = 420}) => (
  <Abs x={x} y={y} o={o}>
    <div style={{width: w, borderRadius: 24, overflow: 'hidden', border: `6px solid ${C.ink}`, boxShadow: '0 14px 28px rgba(0,0,0,.4)', transform: `scale(${0.85 + 0.15 * o})`}}>
      <div style={{background: C.red, color: '#fff', fontFamily: HEAD, fontSize: 40, padding: '12px 0', textAlign: 'center'}}>{top}</div>
      <div style={{background: C.cream, color: C.bg, fontFamily: HEAD, fontSize: 120, textAlign: 'center', padding: '4px 0'}}>{big}</div>
      <div style={{background: C.cream, color: C.bg, fontFamily: HEAD, fontSize: 40, textAlign: 'center', paddingBottom: 14}}>{sub}</div>
    </div>
  </Abs>
);
const Card: React.FC<{x: number; y: number; o: number; w?: number; border?: string; children: React.ReactNode}> = ({x, y, o, w = 460, border = C.amber, children}) => (
  <Abs x={x} y={y} o={o} style={{transform: `translateY(${(1 - o) * 24}px)`}}>
    <div style={{width: w, padding: '22px 30px', borderRadius: 22, background: C.panel2, border: `4px solid ${border}`, boxSizing: 'border-box'}}>{children}</div>
  </Abs>
);
const Building: React.FC<{x: number; y: number; o: number; label: string; color?: string; w?: number}> = ({x, y, o, label, color = C.slate, w = 330}) => (
  <Abs x={x} y={y} o={o} style={{transform: `translateY(${(1 - o) * 30}px)`}}>
    <svg width={w} height={230} viewBox="0 0 330 230">
      <path d="M 20 70 L 165 10 L 310 70 Z" fill={C.cream} stroke={C.ink} strokeWidth={6} />
      {[50, 110, 170, 230].map((cx2) => <rect key={cx2} x={cx2} y={78} width={34} height={120} fill={C.cream} stroke={C.ink} strokeWidth={5} />)}
      <rect x={20} y={196} width={290} height={26} fill={color} stroke={C.ink} strokeWidth={6} />
    </svg>
    <div style={{width: w, textAlign: 'center', fontFamily: HEAD, fontSize: 26, color: C.cream, marginTop: 6, lineHeight: 1.15}}>{label}</div>
  </Abs>
);
const Count: React.FC<{f: number; at: number; to: number; len?: number; pre?: string; suf?: string; d?: number}> = ({f, at, to, len = 40, pre = '', suf = '', d = 0}) => {
  const v = interpolate(f, [at, at + len], [0, to], {...clamp, easing: Easing.out(Easing.cubic)});
  return <Num v={v} d={d} pre={pre} suf={suf} />;
};

// ---------- scenes ----------
const ColdOpen: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Abs x={110} y={100} o={fade(f, 0, 8)}><div style={{fontFamily: HEAD, fontSize: 40, letterSpacing: 6, color: C.amber}}>DECEMBER 1, 2026 · OMAHA, NEBRASKA</div></Abs>
      <Doc x={130} y={220} w={760} o={fade(f, cx('statement') - 6, 14)} rot={-2}>
        <div style={{fontSize: 26, fontWeight: 700, letterSpacing: 3}}>BERKSHIRE HATHAWAY INC. · STATEMENT</div>
        <div style={{fontSize: 46, fontFamily: HEAD, marginTop: 24, lineHeight: 1.15, opacity: fade(f, cx('peace') - 4)}}>Warren E. Buffett passed away peacefully.</div>
        <div style={{fontSize: 40, marginTop: 20, opacity: fade(f, cx('a96') - 4)}}>He was 96.</div>
        <div style={{fontSize: 22, marginTop: 26, color: '#666'}}>(illustration of the Dec 1, 2026 statement)</div>
      </Doc>
      <Abs x={1050} y={160} w={720} o={fade(f, 20, 30)}>
        <div style={{width: 640, height: 620, borderRadius: 30, background: 'radial-gradient(circle at 50% 35%, #3b3a2c, #172338 75%)', border: `10px solid #8a6a3a`, boxShadow: '0 20px 40px rgba(0,0,0,.5)'}} />
      </Abs>
      <Buffett x={1370} y={430} s={1.05} mood="smile" o={fade(f, 24, 30)} />
    </AbsoluteFill>
  );
};

const Fortune: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Abs x={110} y={130} o={fade(f, cx('forbes') - 6)}><Txt size={40} color={C.muted}>Forbes, as of Dec 1, 2026</Txt></Abs>
      <Abs x={110} y={200} o={fade(f, cx('b158') - 6)}><Big size={190} color={C.mint}>$<Count f={f} at={cx('b158') - 4} to={158} len={30} />B</Big></Abs>
      <Abs x={110} y={420} o={fade(f, cx('seventh') - 4)}><Pill size={44}>#7 richest person in the world</Pill></Abs>
      <House x={960} y={250} s={0.7} o={fade(f, cx('house') - 6)} />
      <Abs x={960} y={600} o={fade(f, cx('house') + 10)}><RedBox size={100} o={sp(f, cx('house') + 10)}>$31,500</RedBox></Abs>
      <Abs x={960} y={170} o={fade(f, cx('house') - 4)}><Txt size={40}>His house:</Txt></Abs>
      {f >= cx('hero1') - 8 && <Hero pose="shock_shock" x={1790} y={930} h={400} from={cx('hero1') - 8} shake />}
      <Bubble x={1330} y={150} o={fade(f, cx('hero1') - 6) * (1 - fade(f, cx('y1958') + 10))}>Wait. $31,000?</Bubble>
    </AbsoluteFill>
  );
};

const Deadline: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <House x={110} y={230} s={0.75} />
      <Abs x={140} y={140}><Pill size={40} bg={C.slate} color={C.cream}>bought in 1958</Pill></Abs>
      <Abs x={150} y={600} o={fade(f, cx('seventy') - 4)}><Txt size={48}>lived there <span style={{color: C.amber}}>nearly 70 years</span></Txt></Abs>
      <Abs x={900} y={180} o={fade(f, cx('somewhere') - 6)}><Txt size={52}>Now all that money has to go somewhere.</Txt></Abs>
      <Calendar x={1080} y={340} o={fade(f, cx('d2034') - 4)} top="DEADLINE" big="DEC 31" sub="2034" />
    </AbsoluteFill>
  );
};

const HouseScene: React.FC = () => {
  const f = useCurrentFrame();
  const many = f >= cx('fivem') - 6;
  if (many) {
    const lit = Math.round(interpolate(f, [cx('fivem') - 4, cx('fivem') + 40], [0, 600], clamp));
    return (
      <AbsoluteFill>
        <Abs x={110} y={120}><Txt size={44}>His fortune, counted in $31,500 houses:</Txt></Abs>
        <svg style={{position: 'absolute', left: 110, top: 220}} width={1000} height={560}>
          {Array.from({length: 600}, (_, i) => {
            const hx = (i % 40) * 25, hy = Math.floor(i / 40) * 36;
            return <path key={i} d={`M ${hx} ${hy + 12} L ${hx + 10} ${hy + 2} L ${hx + 20} ${hy + 12} V ${hy + 28} H ${hx} Z`} fill={i < lit ? C.amber : C.slate} opacity={i < lit ? 1 : 0.3} />;
          })}
        </svg>
        <Abs x={1150} y={260} o={fade(f, cx('fivem'))}><Txt size={40} color={C.muted}>about</Txt><Big size={100} color={C.amber}>5,000,000</Big><Txt size={44}>houses</Txt></Abs>
        <Abs x={1180} y={640} o={fade(f, cx('fivem') + 20)}><Txt size={28} color={C.muted}>(each icon stands for many houses)</Txt></Abs>
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill>
      <House x={110} y={200} s={0.95} />
      <Abs x={110} y={110} o={fade(f, cx('beds') - 6)}><Pill size={40} bg={C.slate} color={C.cream}>5 bedrooms · Omaha</Pill></Abs>
      <Abs x={780} y={230} o={fade(f, cx('k315b') - 6)}><Txt size={40} color={C.muted}>1958 price</Txt><Big size={140} color={C.cream}>$31,500</Big></Abs>
      <Abs x={780} y={470} o={fade(f, cx('today') - 6)}><Txt size={40} color={C.muted}>in today's money</Txt><Big size={140} color={C.mint}>~$329,500</Big></Abs>
    </AbsoluteFill>
  );
};

const Breakfast: React.FC = () => {
  const f = useCurrentFrame();
  const prices = [['$2.61', 'p261'], ['$2.95', 'p295'], ['$3.17', 'p317']] as const;
  return (
    <AbsoluteFill>
      <Abs x={110} y={120} o={fade(f, cx('mcd') - 6)}><Txt size={48}>Breakfast: McDonald's</Txt></Abs>
      <Abs x={110} y={200} o={fade(f, cx('order') - 4)}><Txt size={38} color={C.muted}>the order depended on how the market was doing</Txt></Abs>
      {prices.map(([p, k], i) => (
        <Abs key={k} x={150 + i * 540} y={360} o={fade(f, cx(k) - 4)} style={{transform: `translateY(${(1 - sp(f, cx(k) - 4)) * 40}px)`}}>
          <div style={{width: 420, height: 260, borderRadius: 30, background: '#a8432f', border: `6px solid ${C.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 14px 28px rgba(0,0,0,.4)'}}>
            <div style={{width: 300, height: 150, borderRadius: 80, background: C.paper, border: `5px solid ${C.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: HEAD, fontSize: 90, color: C.bg}}>{p}</div>
          </div>
        </Abs>
      ))}
      <Abs x={150} y={690} o={fade(f, cx('p317'))}><Txt size={30} color={C.muted}>(trays are an illustration)</Txt></Abs>
    </AbsoluteFill>
  );
};

const FirstStock: React.FC = () => {
  const f = useCurrentFrame();
  const chart = f >= cx('p40') - 6;
  return (
    <AbsoluteFill>
      <Abs x={110} y={110} o={fade(f, cx('y1942') - 6)}><Pill size={40}>1942 · AGE 11</Pill></Abs>
      <Abs x={110} y={220} o={fade(f, cx('saved') - 6)}>
        <svg width={300} height={230} viewBox="0 0 300 230">
          <ellipse cx={150} cy={130} rx={120} ry={90} fill="#f2a0b4" stroke={C.ink} strokeWidth={7} />
          <rect x={120} y={36} width={60} height={12} rx={6} fill={C.ink} />
          <circle cx={215} cy={110} r={8} fill={C.ink} />
          {[70, 200].map((lx) => <rect key={lx} x={lx} y={200} width={30} height={30} rx={6} fill="#f2a0b4" stroke={C.ink} strokeWidth={6} />)}
        </svg>
        <Big size={80} color={C.amber}>$114.75</Big><Txt size={34} color={C.muted}>saved since age 6</Txt>
      </Abs>
      {!chart ? (
        <div>
          {[0, 1, 2].map((i) => (
            <Abs key={i} x={700 + i * 90} y={200 + i * 90} o={fade(f, cx('three') + i * 8)}>
              <div style={{width: 520, height: 300, background: C.paper, border: `6px double #5b7a5b`, borderRadius: 12, padding: 26, boxSizing: 'border-box', boxShadow: '0 12px 24px rgba(0,0,0,.4)'}}>
                <div style={{fontFamily: HEAD, fontSize: 40, color: '#2f4f3a'}}>CITIES SERVICE</div>
                <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 28, color: '#444', marginTop: 8}}>1 share</div>
                <div style={{fontFamily: HEAD, fontSize: 70, color: C.bg, marginTop: 20, opacity: fade(f, cx('p38') - 4)}}>$38</div>
              </div>
            </Abs>
          ))}
          <Abs x={1560} y={240} o={fade(f, cx('three') + 24)}><Big size={120}>×3</Big></Abs>
        </div>
      ) : (
        <div>
          <svg style={{position: 'absolute', left: 700, top: 200}} width={1000} height={560}>
            <line x1={40} y1={500} x2={960} y2={500} stroke={C.slate} strokeWidth={4} />
            <path d="M 40 440 L 200 420 L 280 410" fill="none" stroke={C.mint} strokeWidth={10} strokeLinecap="round" />
            <path d={`M 280 410 L 450 330 L 620 250 L 800 130 L 940 60`} fill="none" stroke={C.coral} strokeWidth={10} strokeDasharray="1200" strokeDashoffset={1200 * (1 - fade(f, cx('climb') - 4, 40))} strokeLinecap="round" />
            <circle cx={280} cy={410} r={16} fill={C.amber} stroke={C.ink} strokeWidth={4} />
          </svg>
          <Abs x={860} y={470} o={fade(f, cx('p40') - 4)}><Pill size={40}>sold at $40</Pill></Abs>
          <Abs x={1280} y={180} o={fade(f, cx('climb') - 4)}><Txt size={40} color={C.coral}>then: several times higher</Txt></Abs>
          <Abs x={700} y={780} o={fade(f, cx('climb'))}><Txt size={26} color={C.muted}>(shape of the line is an illustration)</Txt></Abs>
        </div>
      )}
    </AbsoluteFill>
  );
};

const Partnership: React.FC = () => {
  const f = useCurrentFrame();
  const cols = ['#7a4b8f', '#4f7a5a', '#a8432f', '#3d6fa8', '#8a6a3a', '#5c7392', '#b2567a'];
  return (
    <AbsoluteFill>
      <Abs x={110} y={110} o={fade(f, cx('y1956') - 6)}><Pill size={40}>1956 · THE PARTNERSHIP</Pill></Abs>
      <svg style={{position: 'absolute', left: 110, top: 250}} width={1000} height={260}>
        {cols.map((c, i) => {
          const o = fade(f, cx('seven') + i * 4);
          return <g key={i} opacity={o} transform={`translate(${70 + i * 140} ${130 - (1 - o) * 30})`}>
            <path d="M -50 120 Q -50 40 0 40 Q 50 40 50 120 Z" fill={c} stroke={C.ink} strokeWidth={5} />
            <circle r={40} fill={C.skin} stroke={C.ink} strokeWidth={5} />
            <circle cx={-13} cy={-4} r={5} fill={C.ink} /><circle cx={13} cy={-4} r={5} fill={C.ink} />
            <path d="M -12 14 Q 0 22 12 14" stroke={C.ink} strokeWidth={4} fill="none" />
          </g>;
        })}
      </svg>
      <Abs x={150} y={560} o={fade(f, cx('seven') - 4)}><Txt size={40} color={C.muted}>7 relatives and friends</Txt></Abs>
      <Abs x={150} y={620} o={fade(f, cx('k105') - 4)}><Big size={130} color={C.mint}>$105,000</Big></Abs>
      <Buffett x={1450} y={330} s={0.8} mood="smile" o={fade(f, cx('d100') - 20)} label={false} />
      <Abs x={1270} y={680} o={fade(f, cx('d100') - 4)}><Txt size={40} color={C.muted}>Buffett's own money</Txt><div style={{height: 14}} /><RedBox size={110} o={sp(f, cx('d100'))}>$100</RedBox></Abs>
    </AbsoluteFill>
  );
};

const SoftCTA: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Abs x={110} y={200} w={900} o={fade(f, cx('soft') - 4)}><Big size={84}>If this already surprised you...</Big></Abs>
      {f >= cx('soft') + 30 && <SubButton at={cx('soft') + 30} x={110} y={520} />}
      <Abs x={110} y={720} o={fade(f, cx('bigger') - 4)}><div style={{fontFamily: HEAD, fontSize: 56, color: C.amber}}>the next part gets bigger</div></Abs>
      <Hero pose="point_talk" x={1500} y={960} h={700} from={cx('soft') - 6} />
    </AbsoluteFill>
  );
};

const Mill: React.FC = () => {
  const f = useCurrentFrame();
  const grow = f >= cx('p20') - 6;
  if (grow) {
    const H = 520;
    return (
      <AbsoluteFill>
        <Abs x={110} y={110}><Txt size={44}>Under Buffett: about <span style={{color: C.mint}}>20% a year</span></Txt></Abs>
        <Bar x={520} y={300} w={260} h={H} p={(1 / 1.2) * fade(f, cx('t1') - 6, 25)} color={C.slate} label="2024" value="$1T" vo={fade(f, cx('t1'))} />
        <Bar x={1040} y={300} w={260} h={H} p={fade(f, cx('t12') - 6, 25)} color={C.mint} label="Dec 1, 2026 close" value="~$1.2T" vo={fade(f, cx('t12'))} />
        <Abs x={1400} y={420} o={fade(f, cx('t12'))}><Txt size={34} color={C.muted}>Berkshire's market value</Txt></Abs>
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill>
      <svg style={{position: 'absolute', left: 900, top: 200}} width={900} height={560} viewBox="0 0 900 560">
        <rect x={60} y={200} width={700} height={320} fill="#7a3f33" stroke={C.ink} strokeWidth={8} />
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${60 + i * 140} 200 L ${130 + i * 140} 130 L ${200 + i * 140} 200 Z`} fill="#5a2f28" stroke={C.ink} strokeWidth={6} />)}
        <rect x={720} y={40} width={60} height={200} fill="#5a2f28" stroke={C.ink} strokeWidth={6} />
        {Array.from({length: 12}, (_, i) => <rect key={i} x={100 + (i % 6) * 110} y={250 + Math.floor(i / 6) * 120} width={60} height={80} fill="#f7d58a" opacity={0.35} stroke={C.ink} strokeWidth={4} />)}
        <circle cx={760 + Math.sin(f / 20) * 10} cy={10 - (f % 60) / 3} r={24} fill="#9aa0a8" opacity={0.4} />
      </svg>
      <Abs x={1000} y={790} o={fade(f, cx('mill') - 4)}><Txt size={34} color={C.muted}>a struggling New England textile mill (illustration)</Txt></Abs>
      <Abs x={110} y={170} o={fade(f, cx('y1962') - 6)}><Pill size={44} bg={C.slate} color={C.cream}>1962: first shares</Pill></Abs>
      <Abs x={110} y={290} o={fade(f, cx('y1962') + 20)}><Big size={84}>BERKSHIRE HATHAWAY</Big></Abs>
      <Stamp x={130} y={480} at={cx('y1965')} size={70} color={C.amber}>1965: TAKES CONTROL</Stamp>
    </AbsoluteFill>
  );
};

const Grandpa10k: React.FC = () => {
  const f = useCurrentFrame();
  const later = f >= cx('p197') - 6;
  if (later) {
    return (
      <AbsoluteFill>
        <Abs x={110} y={120}><Txt size={44}>Average return per year, end of 1964 to Dec 1, 2026</Txt></Abs>
        <Abs x={150} y={250} o={fade(f, cx('p197') - 4)}><Txt size={40} color={C.muted}>Berkshire</Txt><Big size={120} color={C.mint}>19.7%</Big></Abs>
        <Abs x={720} y={250} o={fade(f, cx('p105') - 4)}><Txt size={40} color={C.muted}>S&amp;P 500</Txt><Big size={120} color={C.slate}>10.5%</Big></Abs>
        <Abs x={150} y={520} o={fade(f, cx('y61') - 4)}><Pill size={44}>for 61 years</Pill></Abs>
        <Abs x={1330} y={250} o={fade(f, cx('x138') - 6)}><Txt size={40} color={C.muted}>end result</Txt><RedBox size={120} o={sp(f, cx('x138') - 4)}>~138×</RedBox><Txt size={40}>more money</Txt></Abs>
        <Abs x={150} y={680} o={fade(f, cx('past') - 4)}><div style={{padding: '14px 26px', border: `3px solid ${C.muted}`, borderRadius: 14, fontFamily: BODY, fontWeight: 700, fontSize: 34, color: C.cream}}>Past returns do not predict future returns. Not investment advice.</div></Abs>
      </AbsoluteFill>
    );
  }
  const H = 560;
  return (
    <AbsoluteFill>
      <Grandpa x={300} y={430} s={1} mood={f > cx('m697') ? 'shock' : 'smile'} />
      <Abs x={140} y={110}><Pill size={40}>END OF 1964</Pill></Abs>
      <Abs x={150} y={800} o={fade(f, cx('grandpa'))}><Txt size={28} color={C.muted}>(illustration)</Txt></Abs>
      <Abs x={540} y={250} o={fade(f, cx('grandpa') + 20)}><Tag x={0} y={0} o={1} size={60} bg={C.mint}>$10,000</Tag></Abs>
      <Bar x={1000} y={260} w={260} h={H} p={fade(f, cx('m697') - 8, 30)} color={C.mint} label="in Berkshire" value="" />
      <Abs x={880} y={150} o={fade(f, cx('m697') - 4)}><Big size={92} color={C.cream}>~$<Count f={f} at={cx('m697') - 4} to={697} len={30} />M</Big></Abs>
      <Bar x={1450} y={260} w={260} h={H} p={Math.max(0.012, (5 / 697) * fade(f, cx('m5') - 4, 20))} color={C.slate} label="in the S&P 500" value="" />
      <Abs x={1400} y={680} o={fade(f, cx('m5') - 4)}><Big size={92} color={C.cream}>~$5M</Big></Abs>
      <Abs x={1360} y={180} o={fade(f, cx('sp') - 4)}><Txt size={30} color={C.muted}>with dividends</Txt></Abs>
    </AbsoluteFill>
  );
};

const Shares: React.FC = () => {
  const f = useCurrentFrame();
  const fnd = f >= cx('four') - 6;
  if (!fnd) {
    return (
      <AbsoluteFill>
        <Abs x={110} y={110} o={fade(f, cx('gift') - 6)}><Pill size={40}>AFTER HIS LAST GIFT, NOV 2026</Pill></Abs>
        <Abs x={110} y={240} o={fade(f, cx('clA') - 4)}><Big size={130}><Count f={f} at={cx('clA') - 4} to={182140} len={40} /></Big><Txt size={44} color={C.muted}>Class A shares</Txt></Abs>
        <Abs x={110} y={500} o={fade(f, cx('clB') - 4)}><Big size={90}>+ <Count f={f} at={cx('clB') - 4} to={1162} len={30} /></Big><Txt size={40} color={C.muted}>Class B shares</Txt></Abs>
        <Abs x={1100} y={300} o={fade(f, cx('b160') - 6)}><Txt size={44}>worth more than</Txt><RedBox size={150} o={sp(f, cx('b160') - 4)}>$160B</RedBox></Abs>
      </AbsoluteFill>
    );
  }
  const names = ['Susan Thompson Buffett Foundation', "Susie's foundation", "Howard's foundation", "Peter's foundation"];
  const at = [cx('susan') - 4, cx('names') - 4, cx('names') + 8, cx('names') + 20];
  return (
    <AbsoluteFill>
      <Abs x={110} y={110}><Txt size={48}>All of it goes to <span style={{color: C.amber}}>4 family foundations</span></Txt></Abs>
      {names.map((n, i) => <Building key={n} x={110 + i * 430} y={330} o={fade(f, at[i])} label={n} color={i === 0 ? C.amber : C.mint} w={360} />)}
      <Abs x={560} y={680} o={fade(f, cx('kids') - 4)}><Txt size={36} color={C.muted}>three of them run by his children</Txt></Abs>
    </AbsoluteFill>
  );
};

const Deadline2034: React.FC = () => {
  const f = useCurrentFrame();
  const math = f >= cx('evenly') - 6;
  return (
    <AbsoluteFill>
      <Calendar x={110} y={140} o={fade(f, cx('d2034b') - 6)} top="DEADLINE" big="DEC 31" sub="2034" w={400} />
      {!math ? (
        <div>
          <Abs x={640} y={150} o={fade(f, cx('ages') - 4)}><Txt size={40} color={C.muted}>His children's ages</Txt></Abs>
          {[['73', 0], ['71', 8], ['68', 16]].map(([a, d], i) => (
            <Abs key={a} x={640 + i * 300} y={220} o={fade(f, cx('ages') + (d as number))}>
              <div style={{width: 250, padding: '18px 0', textAlign: 'center', borderRadius: 22, background: C.panel2, border: `4px solid ${C.amber}`, fontFamily: HEAD, fontSize: 100, color: C.cream}}>{a}</div>
            </Abs>
          ))}
          <Abs x={640} y={470} w={1150} o={fade(f, cx('quote') - 4)}>
            <div style={{fontFamily: HEAD, fontSize: 52, color: C.amber, lineHeight: 1.2, opacity: fade(f, cx('retire') - 20)}}>"My children are all above normal retirement age."</div>
            <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 32, color: C.muted, marginTop: 14}}>Warren Buffett, in writing</div>
          </Abs>
        </div>
      ) : (
        <div>
          <Abs x={640} y={170}><Txt size={44}>If the money moved evenly:</Txt></Abs>
          <Abs x={640} y={260} o={fade(f, cx('b20') - 4)}><Big size={170} color={C.mint}>~$20B</Big><Txt size={48}>a year, for 8 years</Txt></Abs>
          <Abs x={640} y={600} o={fade(f, cx('math') - 4)}><Pill size={40} bg={C.slate} color={C.cream}>our math: $160B ÷ 8 years</Pill></Abs>
        </div>
      )}
    </AbsoluteFill>
  );
};

const Gates: React.FC = () => {
  const f = useCurrentFrame();
  const pledge = f >= cx('pledge') - 6;
  const people = f >= cx('howard') - 6;
  if (people) {
    return (
      <AbsoluteFill>
        <Abs x={110} y={130}><Txt size={48}>Berkshire Hathaway today</Txt></Abs>
        <Card x={110} y={260} o={fade(f, cx('howard') - 4)} w={720}><Txt size={36} color={C.muted}>Chairman</Txt><Big size={80}>HOWARD BUFFETT</Big><Txt size={32} color={C.muted}>his son</Txt></Card>
        <Card x={900} y={260} o={fade(f, cx('abel') - 4)} w={720} border={C.mint}><Txt size={36} color={C.muted}>CEO</Txt><Big size={80}>GREG ABEL</Big><Txt size={32} color={C.muted}>worked with him for 27 years</Txt></Card>
      </AbsoluteFill>
    );
  }
  if (pledge) {
    return (
      <AbsoluteFill>
        <Abs x={110} y={130}><Pill size={40}>2010 · THE GIVING PLEDGE</Pill></Abs>
        <svg style={{position: 'absolute', left: 150, top: 240}} width={460} height={460} viewBox="-230 -230 460 460">
          <circle r={180} fill="none" stroke={C.slate} strokeWidth={70} opacity={0.5} />
          <circle r={180} fill="none" stroke={C.amber} strokeWidth={70} strokeDasharray={`${2 * Math.PI * 180 * 0.99 * fade(f, cx('p99') - 4, 30)} 2000`} transform="rotate(-90)" />
          <text y={26} textAnchor="middle" fontFamily="Archivo Black" fontSize={90} fill={C.cream}>99%</text>
        </svg>
        <Abs x={150} y={730} o={fade(f, cx('p99'))}><Txt size={36} color={C.muted}>of his wealth, promised</Txt></Abs>
        <Abs x={850} y={300} o={fade(f, cx('b60') - 4)}><Txt size={44}>already given away:</Txt><Big size={170} color={C.mint}>$60B+</Big></Abs>
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill>
      <Building x={150} y={260} o={fade(f, cx('hero2') - 10)} label="GATES FOUNDATION" color={C.slate} w={480} />
      <Stamp x={140} y={640} at={cx('nothing')} size={56} color={C.red}>$0 FROM HIS ESTATE</Stamp>
      <Abs x={820} y={240} w={980} o={fade(f, cx('gquote') - 30)}>
        <Txt size={36} color={C.muted}>Buffett, 2024:</Txt>
        <div style={{fontFamily: HEAD, fontSize: 60, color: C.amber, lineHeight: 1.2, marginTop: 10}}>"The Gates Foundation has no money coming after my death."</div>
      </Abs>
      {f >= cx('hero2') - 8 && f < cx('nothing') + 40 && <Hero pose="think_worry" x={1650} y={940} h={400} from={cx('hero2') - 8} />}
      <Bubble x={1220} y={560} o={fade(f, cx('hero2') - 6) * (1 - fade(f, cx('nothing') + 30))} size={38}>And the Gates Foundation?</Bubble>
    </AbsoluteFill>
  );
};

const Close: React.FC = () => {
  const f = useCurrentFrame();
  const q = f >= cx('q') - 6;
  if (q) {
    return (
      <AbsoluteFill>
        <Abs x={110} y={180} w={1100}><Big size={84}>Which Buffett lesson would you actually use?</Big></Abs>
        <Abs x={110} y={560} o={fade(f, cx('comments') - 6)}><Pill size={46}>Tell us in the comments ↓</Pill></Abs>
        <Buffett x={1500} y={420} s={0.95} mood="smile" />
      </AbsoluteFill>
    );
  }
  const items = [['~$158B', 'fortune', 'end158', C.mint], ['$31,500', 'house', 'endhouse', C.amber], ['~$3', 'breakfast', 'breakfast', C.coral]] as const;
  return (
    <AbsoluteFill>
      {items.map(([v, l, k, c], i) => (
        <Abs key={k} x={110 + i * 600} y={200} o={fade(f, cx(k) - 4)}><Big size={105} color={c}>{v}</Big><Txt size={44} color={C.muted}>{l}</Txt></Abs>
      ))}
      <Abs x={110} y={520} o={fade(f, cx('promised') - 6)}><Txt size={48}>99% promised away in 2010.</Txt></Abs>
      <Abs x={110} y={600} o={fade(f, cx('siblings') - 6)}><Txt size={48}>3 siblings, all past retirement age, have until <span style={{color: C.red}}>2034</span>.</Txt></Abs>
    </AbsoluteFill>
  );
};

const CTA: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Abs x={110} y={160} o={fade(f, cx('follow') - 4)}><div style={{fontFamily: HEAD, fontSize: 90, color: C.amber, transform: 'rotate(-2deg)'}}>"Follow the money."</div></Abs>
      {f >= cx('subscribe') - 4 && <SubButton at={cx('subscribe') - 4} x={110} y={340} size={64} />}
      <Abs x={110} y={540} w={1150} o={fade(f, cx('subscribe') + 20)}>
        <div style={{fontFamily: HEAD, fontSize: 48, color: C.cream}}>A NEW MONEY STORY EVERY</div>
        <div style={{fontFamily: HEAD, fontSize: 56, color: C.mint, marginTop: 6}}>TUESDAY + SATURDAY</div>
      </Abs>
      <Hero pose={f >= cx('saturday') ? 'wave_happy' : 'point_smile'} x={1560} y={960} h={680} from={cx('follow') - 8} />
    </AbsoluteFill>
  );
};

const CHAPTERS = [
  {k: 'ch1', n: 1, title: 'The $31,500 House'},
  {k: 'ch2', n: 2, title: 'The $100 Partnership'},
  {k: 'ch3', n: 3, title: 'The Textile Mill'},
  {k: 'ch4', n: 4, title: 'The 2034 Deadline'},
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
  {from: 0, el: <ColdOpen />, src: SRC.brk, glow: '#3a3020'},
  {from: cx('forbes') - 6, el: <Fortune />, src: SRC.fb + ' · house: ' + SRC.aj},
  {from: cx('y1958') - 6, el: <Deadline />, src: SRC.aj + ' · deadline: ' + SRC.mj},
  {from: cx('ch1') - 6, el: <HouseScene />, src: SRC.aj + ' · 5 million houses: ' + SRC.w1, glow: '#3a3020'},
  {from: cx('mcd') - 6, el: <Breakfast />, src: SRC.w1},
  {from: cx('ch2') - 6, el: <FirstStock />, src: SRC.aj + ' · ' + SRC.w1, glow: '#16362e'},
  {from: cx('y1956') - 6, el: <Partnership />, src: SRC.w1},
  {from: cx('soft') - 6, el: <SoftCTA />, src: ''},
  {from: cx('ch3') - 6, el: <Mill />, src: SRC.brk + ' · ' + SRC.aj + ' · $1.2T: CNBC via ' + SRC.w1, glow: '#3a1f24'},
  {from: cx('grandpa') - 6, el: <Grandpa10k />, src: SRC.w2, glow: '#16362e'},
  {from: cx('ch4') - 6, el: <Shares />, src: SRC.mj, glow: '#3a3020'},
  {from: cx('getthere') - 6, el: <Deadline2034 />, src: SRC.mj + ' · $20B a year = our math'},
  {from: cx('hero2') - 10, el: <Gates />, src: SRC.mj + ' · ' + SRC.fb + ' · ' + SRC.brk},
  {from: cx('end158') - 6, el: <Close />, src: SRC.fb + ' · ' + SRC.aj, glow: '#3a3020'},
  {from: cx('follow') - 8, el: <CTA />, src: ''},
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
    <AbsoluteFill style={{background: 'radial-gradient(circle at 70% 45%, #7a5a1c, #0d2a33 62%, #0e1b2e)'}} />
    <div style={{position: 'absolute', left: 50, top: 60, width: 620}}>
      <div style={{fontFamily: HEAD, fontSize: 96, color: C.cream, lineHeight: 1}}>$31,500</div>
      <div style={{fontFamily: HEAD, fontSize: 64, color: C.cream, lineHeight: 1.05}}>HOUSE</div>
      <div style={{display: 'inline-block', marginTop: 22, background: C.red, color: '#fff', fontFamily: HEAD, fontSize: 112, padding: '0 26px', borderRadius: 20, transform: 'rotate(-3deg)', border: `6px solid ${C.ink}`}}>$158B</div>
      <div style={{fontFamily: HEAD, fontSize: 76, color: C.amber, marginTop: 22}}>WHERE NOW?</div>
    </div>
    <Buffett x={900} y={230} s={1.3} mood="flat" label={false} />
    <div style={{position: 'absolute', left: 795, top: 330}}><House x={0} y={0} s={0.38} /></div>
    <Img src={staticFile('sprites/hero_shock_shock.png')} style={{position: 'absolute', right: 6, bottom: -6, height: 280, width: 168}} />
  </AbsoluteFill>
);

export const Root: React.FC = () => (
  <>
    <Composition id="Story" component={Story} durationInFrames={END} fps={FPS} width={1920} height={1080} />
    <Composition id="Thumb" component={Thumb} durationInFrames={1} fps={FPS} width={1280} height={720} />
  </>
);
