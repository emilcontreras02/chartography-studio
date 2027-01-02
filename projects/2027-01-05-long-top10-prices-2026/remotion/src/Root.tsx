// Chartography: The 10 prices that jumped the most in 2026 (Jan 5, 2027). Documentary v5 Top 10, store price-tag + receipt look.
// Content: ../top10.json (copied to data.json); voice timing: timing.json (+ x cues from ../cues.py).
import React from 'react';
import {AbsoluteFill, Audio, Composition, Img, interpolate, spring, staticFile, useCurrentFrame} from 'remotion';
import '@fontsource/archivo-black/latin-400.css';
import '@fontsource/fira-sans/latin-400.css';
import '@fontsource/fira-sans/latin-700.css';
import D from './data.json';
import T from './timing.json';

const C = {ink: '#0b0f16', bg: '#0e1b2e', panel: '#16283f', cream: '#f6f1e7', paper: '#fbf6ea', muted: '#afb8c6', slate: '#5c7392', mint: '#3fd6a0', amber: '#f2b544', coral: '#ff8a65', red: '#d7263d', steel: '#cfd6df'};
const HEAD = "'Archivo Black', sans-serif";
const BODY = "'Fira Sans', sans-serif";
const FPS = 30;
const fr = (s: number) => Math.round(s * FPS);
const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
type Item = {rank: number; name: string; short: string; group: string; pct: number; seg: number};
const data = D as unknown as {items: Item[]; cta: {question: string; next: string}};
const ITEMS = [...data.items].sort((a, b) => b.rank - a.rank); // 10 -> 1
const SEG = T.seg.map(fr);
const END = fr(T.dur + 2.0);
const X = (T as unknown as {x: Record<string, number>}).x;
const cx = (k: string) => fr(X[k]);
const sp = (f: number, from: number, stiff = 140) => spring({frame: f - from, fps: FPS, config: {damping: 14, stiffness: stiff}});
const fade = (f: number, from: number, len = 10) => interpolate(f, [from - 3, from + len], [0, 1], clamp);
const ease = (x: number) => 1 - Math.pow(1 - x, 3);
const ALL = 3.7;
const SRC = 'Source: BLS consumer price index (CPI-U), Table 2, Nov 2025 to Nov 2026, not seasonally adjusted · "x as fast" = our math';
const SRC_AAA = 'Sources: BLS CPI-U Table 2 (Nov 2026) · AAA national average, Dec 24, 2026 and 2026 yearly average';
const GCOL: Record<string, string> = {home: C.amber, travel: '#8fb6ff', energy: C.coral, food: C.mint, tech: '#c79bff'};
const GNAME: Record<string, string> = {home: 'Home & stuff', travel: 'Getting around', energy: 'Energy', food: 'Groceries', tech: 'Tech'};
const CH: Record<number, [string, string]> = {3: ['PART ONE', 'Around the House'], 7: ['PART TWO', 'Getting Around'], 12: ['PART THREE', 'The Top of the List']};

// ---------- original generic icons ----------
const Icon: React.FC<{k: string; s: number; col?: string}> = ({k, s, col = C.ink}) => {
  const st = {fill: 'none', stroke: col, strokeWidth: 6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  const g: Record<string, React.ReactNode> = {
    1: <><rect x={22} y={30} width={56} height={62} rx={8} {...st} /><path d="M 34 30 L 34 16 L 66 16 L 66 30" {...st} /><path d="M 50 46 C 40 60 42 76 50 78 C 58 76 60 60 50 46 Z" fill={C.coral} stroke={col} strokeWidth={5} /></>,
    2: <><path d="M 10 60 L 90 40 L 92 48 L 60 62 L 44 90 L 36 88 L 44 64 L 20 70 L 12 80 L 6 78 Z" fill={'#8fb6ff'} stroke={col} strokeWidth={5} strokeLinejoin="round" /></>,
    3: <><rect x={12} y={18} width={76} height={50} rx={6} fill={'#c79bff'} stroke={col} strokeWidth={5} /><path d="M 30 86 L 70 86 M 50 68 L 50 86" {...st} /><path d="M 30 38 L 40 46 L 30 54 M 48 54 L 66 54" stroke={col} strokeWidth={5} fill="none" /></>,
    4: <><circle cx={50} cy={58} r={32} fill={C.red} stroke={col} strokeWidth={5} /><path d="M 38 28 L 50 34 L 62 28 M 50 34 L 50 22" stroke={'#2f8f4e'} strokeWidth={7} fill="none" strokeLinecap="round" /></>,
    5: <><rect x={20} y={16} width={44} height={76} rx={6} fill={C.coral} stroke={col} strokeWidth={5} /><rect x={27} y={24} width={30} height={18} rx={3} fill={col} /><path d="M 64 40 L 78 48 L 78 76 Q 78 84 70 84" {...st} /></>,
    6: <><rect x={14} y={20} width={72} height={64} rx={4} fill={C.paper} stroke={col} strokeWidth={5} /><path d="M 24 34 L 76 34 M 24 48 L 50 48 M 24 60 L 50 60 M 24 72 L 50 72" stroke={col} strokeWidth={5} /><rect x={56} y={44} width={22} height={30} fill={C.slate} /></>,
    7: <><rect x={14} y={24} width={72} height={52} rx={10} fill={'#8fb6ff'} stroke={col} strokeWidth={5} /><rect x={22} y={32} width={56} height={20} rx={3} fill={C.paper} /><circle cx={30} cy={82} r={7} fill={col} /><circle cx={70} cy={82} r={7} fill={col} /></>,
    8: <><rect x={14} y={24} width={72} height={52} rx={4} fill={C.paper} stroke={col} strokeWidth={5} /><path d="M 14 26 L 50 54 L 86 26" {...st} /><rect x={66} y={30} width={14} height={16} fill={C.red} /></>,
    9: <><circle cx={50} cy={60} r={24} fill="none" stroke={C.amber} strokeWidth={9} /><path d="M 38 30 L 50 14 L 62 30 L 50 40 Z" fill={'#aee9ff'} stroke={col} strokeWidth={4} /></>,
    10: <><ellipse cx={46} cy={62} rx={34} ry={14} fill={C.paper} stroke={col} strokeWidth={5} /><path d="M 82 20 L 82 88 M 76 20 L 76 40 Q 82 48 88 40 L 88 20" stroke={col} strokeWidth={5} fill="none" /></>,
    egg: <><ellipse cx={50} cy={54} rx={28} ry={36} fill={C.paper} stroke={col} strokeWidth={5} /></>,
  };
  return <svg width={s} height={s} viewBox="0 0 100 100">{g[k]}</svg>;
};

// paper price tag with a string hole
const Tag: React.FC<{w: number; h: number; children: React.ReactNode; col?: string; style?: React.CSSProperties}> = ({w, h, children, col = C.paper, style}) => (
  <div style={{position: 'absolute', width: w, height: h, ...style}}>
    <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0, filter: 'drop-shadow(0 18px 24px rgba(0,0,0,.45))'}}>
      <path d={`M 90 6 L ${w - 8} 6 Q ${w - 4} 6 ${w - 4} 12 L ${w - 4} ${h - 12} Q ${w - 4} ${h - 6} ${w - 10} ${h - 6} L 90 ${h - 6} L 6 ${h / 2} Z`} fill={col} stroke={C.ink} strokeWidth={6} strokeLinejoin="round" />
      <circle cx={64} cy={h / 2} r={14} fill={C.bg} stroke={C.ink} strokeWidth={5} />
    </svg>
    <div style={{position: 'absolute', left: 110, top: 0, right: 30, bottom: 0}}>{children}</div>
  </div>
);

// ---------- shared pieces ----------
const Background: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 45% 30%, #1d3352 0%, ${C.bg} 55%, #070e1a 100%)`}}>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        {/* faint shelf lines and drifting % marks */}
        {[300, 620, 940].map((y) => <rect key={y} x={0} y={y} width={1920} height={6} fill={C.cream} opacity={0.035} />)}
        {Array.from({length: 26}, (_, i) => {
          const x = (i * 337) % 1920;
          const y = ((i * 211) - f * (0.4 + (i % 3) * 0.2)) % 1080;
          return <text key={i} x={x} y={y < 0 ? y + 1080 : y} fontSize={22 + (i % 4) * 10} fill={C.cream} opacity={0.05} fontFamily="Archivo Black">%</text>;
        })}
      </svg>
    </AbsoluteFill>
  );
};

const Hero: React.FC<{pose: string; x: number; y: number; h: number; from?: number; flip?: boolean}> = ({pose, x, y, h, from = 0, flip}) => {
  const f = useCurrentFrame();
  const s = sp(f, from, 170);
  const w = h * 0.6;
  return (
    <Img src={staticFile(`sprites/hero_${pose}.png`)} style={{
      position: 'absolute', left: x - w / 2, top: y - h + Math.sin(f / 7) * 4 + (1 - s) * 60, width: w, height: h,
      transform: `scale(${flip ? -s : s}, ${s})`, transformOrigin: '50% 100%', filter: 'drop-shadow(0 14px 14px rgba(0,0,0,.35))',
    }} />
  );
};

const Brand: React.FC = () => (
  <div style={{position: 'absolute', top: 52, left: 60, fontFamily: HEAD, fontSize: 26, letterSpacing: 4, color: C.cream, opacity: 0.85}}>
    CHART<span style={{color: C.amber}}>OGRAPHY</span>
  </div>
);
const Source: React.FC<{text: string}> = ({text}) => (
  <div style={{position: 'absolute', bottom: 14, left: 60, right: 60, textAlign: 'center', fontFamily: BODY, fontSize: 20, color: C.muted, opacity: 0.9}}>{text}</div>
);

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
        return <span key={i} style={{display: 'inline-block', margin: '0 5px', padding: '0 8px', borderRadius: 10, background: on ? C.red : 'transparent', color: '#fff', WebkitTextStroke: on ? '0px' : `8px ${C.bg}`}}>{w[0] as string}</span>;
      })}
    </div>
  );
};

const Pill: React.FC<{show: number; col: string; children: React.ReactNode; size?: number; style?: React.CSSProperties}> = ({show, col, children, size = 34, style}) => (
  <div style={{opacity: Math.min(1, show), transform: `translateY(${(1 - Math.min(1, show)) * 24}px)`, border: `4px solid ${col}`, color: col, borderRadius: 18, padding: '8px 22px', fontFamily: BODY, fontWeight: 700, fontSize: size, background: C.panel, whiteSpace: 'nowrap', ...style}}>{children}</div>
);
const Stamp: React.FC<{show: number; children: React.ReactNode; col?: string; size?: number; style?: React.CSSProperties}> = ({show, children, col = C.red, size = 40, style}) => (
  <div style={{position: 'absolute', transform: `rotate(-6deg) scale(${1.6 - 0.6 * Math.min(1, show)})`, opacity: Math.min(1, show), border: `6px solid ${col}`, color: col, fontFamily: HEAD, fontSize: size, padding: '6px 22px', borderRadius: 10, background: 'rgba(14,27,46,.85)', whiteSpace: 'nowrap', ...style}}>{children}</div>
);
const Pct: React.FC<{v: number; size: number; col?: string; sign?: string}> = ({v, size, col = C.red, sign = '+'}) => (
  <div style={{fontFamily: HEAD, fontSize: size, color: col, lineHeight: 1, fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap'}}>{sign}{v.toFixed(1)}%</div>
);

// ---------- persistent rank ladder (right) ----------
const Ladder: React.FC<{cur: number}> = ({cur}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', right: 34, top: 96, width: 430, background: 'rgba(251,246,234,.97)', border: `5px solid ${C.ink}`, borderRadius: 10, padding: '14px 16px', color: C.ink}}>
      <div style={{fontFamily: HEAD, fontSize: 24, textAlign: 'center', letterSpacing: 2}}>BIGGEST PRICE JUMPS</div>
      <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 17, textAlign: 'center', color: C.slate, marginBottom: 6}}>12 months to Nov 2026 · BLS CPI</div>
      <div style={{borderTop: `3px dashed ${C.ink}`, marginBottom: 6}} />
      {ITEMS.map((it, i) => {
        const shown = f >= cx('v' + it.rank) - 4;
        const active = i === cur;
        return (
          <div key={it.rank} style={{display: 'flex', alignItems: 'center', height: 54, padding: '0 10px', borderRadius: 6, background: active ? C.red : 'transparent', color: active ? '#fff' : C.ink}}>
            <div style={{fontFamily: HEAD, fontSize: 22, width: 52}}>#{it.rank}</div>
            <div style={{fontWeight: 700, fontFamily: BODY, fontSize: 21, flex: 1, whiteSpace: 'nowrap'}}>{shown ? it.short : '. . . . .'}</div>
            <div style={{fontFamily: HEAD, fontSize: 22, color: active ? '#fff' : C.red}}>{shown ? `+${it.pct.toFixed(1)}%` : ''}</div>
          </div>
        );
      })}
      <div style={{borderTop: `3px dashed ${C.ink}`, marginTop: 6, paddingTop: 8, display: 'flex', fontFamily: HEAD, fontSize: 20, color: '#1f8a63'}}>
        <div style={{flex: 1}}>ALL ITEMS</div><div>+3.7%</div>
      </div>
    </div>
  );
};

// ---------- bar strip: every item shown so far vs all items ----------
const Strip: React.FC<{y?: number; hl?: number}> = ({y = 640, hl}) => {
  const f = useCurrentFrame();
  const x0 = 360, W = 1060, H = 215, max = 55;
  const bw = 70, gap = (W - 170 - bw * 10) / 10;
  const py = (v: number) => (v / max) * H;
  return (
    <div style={{position: 'absolute', left: x0, top: y, width: W, height: H + 60}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, borderBottom: `3px solid ${C.slate}`}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: H - py(ALL), borderTop: `4px dashed ${C.mint}`}} />
        <div style={{position: 'absolute', left: 0, top: H - py(ALL) - 30, fontFamily: BODY, fontWeight: 700, fontSize: 20, color: C.mint}}>all items +3.7%</div>
        {ITEMS.map((it, i) => {
          const t = cx('v' + it.rank);
          if (f < t - 4) return null;
          const s = Math.min(1, sp(f, t - 4, 90));
          const dim = hl !== undefined && hl !== it.rank;
          return (
            <div key={it.rank} style={{position: 'absolute', left: 170 + i * (bw + gap), bottom: 0, width: bw, height: py(it.pct) * s, background: GCOL[it.group], borderRadius: '8px 8px 0 0', opacity: dim ? 0.35 : 1}}>
              <div style={{position: 'absolute', top: -30, left: -20, right: -20, textAlign: 'center', fontFamily: HEAD, fontSize: 20, color: C.cream}}>{it.pct.toFixed(1)}</div>
              <div style={{position: 'absolute', bottom: -30, left: -20, right: -20, textAlign: 'center', fontFamily: HEAD, fontSize: 20, color: C.muted}}>#{it.rank}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ---------- scenes ----------
const ColdOpen: React.FC = () => {
  const f = useCurrentFrame();
  const a = interpolate(f, [cx('all') - 10, cx('all') + 20], [0, ALL], {...clamp, easing: ease});
  const b = interpolate(f, [cx('one0') - 10, cx('one0') + 24], [0, 51.9], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 360, top: 104, opacity: fade(f, 2), fontFamily: BODY, fontWeight: 700, fontSize: 38, letterSpacing: 6, color: C.amber}}>NOVEMBER 2026 · 12 MONTHS OF PRICE TAGS</div>
      <Tag w={560} h={300} style={{left: 360, top: 200, opacity: fade(f, cx('all') - 10), transform: `rotate(-4deg) scale(${sp(f, cx('all') - 10)})`}}>
        <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 30, color: C.slate, marginTop: 40}}>ALL PRICES</div>
        <Pct v={a} size={120} col={'#1f8a63'} />
        <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 26, color: C.slate, opacity: fade(f, cx('normal'))}}>a normal-looking year</div>
      </Tag>
      <Tag w={640} h={340} style={{left: 990, top: 360, opacity: fade(f, cx('ten0') - 6), transform: `rotate(5deg) scale(${sp(f, cx('ten0') - 6)})`}}>
        <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 30, color: C.slate, marginTop: 40}}>ONE ITEM</div>
        <div style={{opacity: fade(f, cx('one0') - 10)}}><Pct v={b} size={118} /></div>
        <div style={{fontFamily: HEAD, fontSize: 56, color: C.ink, marginTop: 6}}>???</div>
      </Tag>
      <div style={{position: 'absolute', left: 470, top: 600, opacity: fade(f, cx('gas0') - 4), display: 'flex', alignItems: 'center', gap: 20}}>
        <div style={{position: 'relative'}}>
          <Icon k="5" s={170} />
          <svg width={170} height={170} style={{position: 'absolute', left: 0, top: 0}}><path d={`M 10 10 L ${10 + 150 * Math.min(1, sp(f, cx('gas0')))} ${10 + 150 * Math.min(1, sp(f, cx('gas0')))}`} stroke={C.red} strokeWidth={16} strokeLinecap="round" /></svg>
        </div>
        <div style={{fontFamily: HEAD, fontSize: 60, color: C.cream}}>NOT GAS</div>
      </div>
    </AbsoluteFill>
  );
};

const Intro: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{paddingLeft: 360, paddingTop: 110, paddingRight: 120}}>
      <div style={{transform: `scale(${sp(f, cx('list') - 4)})`, transformOrigin: 'left top', fontFamily: HEAD, fontSize: 84, color: C.cream, lineHeight: 1.05}}>THE 10 PRICES THAT<br />JUMPED THE MOST IN <span style={{color: C.red}}>2026</span></div>
      <div style={{display: 'flex', gap: 22, marginTop: 34}}>
        <Pill show={sp(f, cx('bls') - 4)} col={C.cream}>BLS consumer price index</Pill>
        <Pill show={sp(f, cx('span') - 4)} col={C.amber}>Nov 2025 → Nov 2026</Pill>
      </div>
      <div style={{display: 'flex', gap: 22, marginTop: 24}}>
        <Pill show={sp(f, cx('left') - 4)} col={C.muted} size={28}>left out: catch-all "other" categories, special indexes, tiny items</Pill>
      </div>
      <div style={{display: 'flex', gap: 40, marginTop: 50, alignItems: 'center'}}>
        <div style={{opacity: fade(f, cx('core') - 6), display: 'flex', flexDirection: 'column'}}>
          <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 30, color: C.muted}}>WITHOUT FOOD & ENERGY</div>
          <Pct v={2.9} size={120} col={C.mint} />
        </div>
        <div style={{opacity: fade(f, cx('core') + 6), display: 'flex', flexDirection: 'column'}}>
          <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 30, color: C.muted}}>ALL ITEMS</div>
          <Pct v={3.7} size={120} col={'#7fe3bf'} />
        </div>
        <Stamp show={sp(f, cx('beat') - 4)} style={{position: 'relative', marginLeft: 20}} size={38}>ALL 10 BEAT THIS BY A LOT</Stamp>
      </div>
    </AbsoluteFill>
  );
};

const Chapter: React.FC<{seg: number}> = ({seg}) => {
  const f = useCurrentFrame();
  const t0 = SEG[seg];
  const [a, b] = CH[seg];
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', background: 'rgba(5,8,15,.88)'}}>
      <div style={{transform: `rotate(${Math.sin((f - t0) / 10) * 5}deg)`, position: 'relative', width: 300, height: 150}}>
        <Tag w={300} h={150}><div style={{fontFamily: HEAD, fontSize: 54, color: C.red, marginTop: 40}}>+%</div></Tag>
      </div>
      <div style={{opacity: fade(f, t0 + 4), fontFamily: BODY, fontWeight: 700, fontSize: 40, letterSpacing: 14, color: C.amber, marginTop: 30}}>{a}</div>
      <div style={{opacity: fade(f, t0 + 10), transform: `scale(${1.08 - 0.08 * sp(f, t0 + 10)})`, fontFamily: HEAD, fontSize: 110, color: C.cream, marginTop: 10}}>{b}</div>
    </AbsoluteFill>
  );
};

const Card: React.FC<{it: Item}> = ({it}) => {
  const f = useCurrentFrame();
  const t0 = SEG[it.seg];
  const a = sp(f, t0);
  const vt = cx('v' + it.rank);
  const v = interpolate(f, [vt - 8, vt + 22], [0, it.pct], {...clamp, easing: ease});
  return (
    <Tag w={1040} h={470} style={{left: 340, top: 110, opacity: Math.min(1, a), transform: `translateY(${(1 - Math.min(1, a)) * 40}px) rotate(-1.5deg)`}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: 34}}>
        <div style={{fontFamily: HEAD, fontSize: 46, color: '#fff', background: C.red, padding: '2px 18px', borderRadius: 10}}>#{it.rank}</div>
        <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 24, color: '#fff', background: GCOL[it.group], padding: '4px 14px', borderRadius: 10, WebkitTextStroke: '0px'}}><span style={{color: C.ink}}>{GNAME[it.group]}</span></div>
      </div>
      <div style={{fontFamily: HEAD, fontSize: it.name.length > 20 ? 48 : 64, color: C.ink, marginTop: 14, lineHeight: 1.05, maxWidth: 880}}>{it.name.toUpperCase()}</div>
      <div style={{display: 'flex', alignItems: 'center', gap: 30, marginTop: it.name.length > 20 ? 6 : 16}}>
        <div style={{opacity: fade(f, vt - 8), display: 'flex', flexDirection: 'column'}}>
          <Pct v={v} size={it.name.length > 20 ? 128 : 146} />
          <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 26, color: C.slate, opacity: fade(f, vt + 10), marginTop: 6, whiteSpace: 'nowrap'}}>in 12 months · all items: +3.7%</div>
        </div>
        <div style={{marginLeft: 'auto', marginRight: 10, opacity: fade(f, t0 + 4), transform: `scale(${Math.min(1, sp(f, t0 + 4))})`}}><Icon k={String(it.rank)} s={170} /></div>
      </div>
    </Tag>
  );
};

const Extras: React.FC<{rank: number}> = ({rank}) => {
  const f = useCurrentFrame();
  const row = (children: React.ReactNode, top = 588) => <div style={{position: 'absolute', left: 360, top, display: 'flex', gap: 18, alignItems: 'center'}}>{children}</div>;
  if (rank === 10) return row(<Pill show={sp(f, cx('x3') - 4)} col={C.amber} size={30}>about 3x as fast as prices overall (our math)</Pill>);
  if (rank === 9) return row(<Pill show={sp(f, cx('eighth') - 4)} col={C.amber} size={30}>about 1/8 more than a year earlier</Pill>);
  if (rank === 7) return row(<>
    <Pill show={sp(f, cx('bus') - 4)} col={'#8fb6ff'} size={30}>bus · train · ride across town</Pill>
    <Pill show={sp(f, cx('x4') - 4)} col={C.cream} size={30}>4x+ the overall rate (our math)</Pill>
  </>);
  if (rank === 6) return row(<Pill show={sp(f, cx('fifth') - 4)} col={C.amber} size={30}>almost a fifth more</Pill>);
  if (rank === 4) return row(<>
    <Pill show={sp(f, cx('groc') - 4)} col={C.mint} size={30}>only grocery item in the top 10</Pill>
    <Pill show={sp(f, cx('fah') - 4)} col={C.cream} size={30}>food at home +3.1%</Pill>
    <Pill show={sp(f, cx('lett') - 4)} col={C.muted} size={30}>#11 lettuce +11.7%</Pill>
  </>);
  if (rank === 3) return row(<Pill show={sp(f, cx('x7') - 4)} col={'#c79bff'} size={30}>almost 7x as fast as prices overall (our math)</Pill>);
  if (rank === 2) return row(<>
    <Pill show={sp(f, cx('x8') - 4)} col={'#8fb6ff'} size={30}>about 8x as fast (our math)</Pill>
    <Pill show={sp(f, cx('f300') - 4)} col={C.amber} size={30}>ILLUSTRATION: a $300 fare → about $390</Pill>
  </>);
  if (rank === 1) return row(<>
    <Pill show={sp(f, cx('x14') - 4)} col={C.red} size={30}>about 14x as fast as prices overall (our math)</Pill>
    <Pill show={sp(f, cx('elec') - 4)} col={C.mint} size={30}>electricity +3.7%</Pill>
  </>);
  return null;
};

const GasScene: React.FC = () => {
  const f = useCurrentFrame();
  const it = ITEMS[5];
  if (f < cx('nov') - 6) return <><Card it={it} /><Strip y={690} /></>;
  const m = interpolate(f, [cx('nov') - 4, cx('nov') + 24], [0, 11.3], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 360, top: 104, fontFamily: HEAD, fontSize: 56, color: C.cream}}>GASOLINE · TWO CLOCKS</div>
      <div style={{position: 'absolute', left: 360, top: 200, display: 'flex', gap: 40}}>
        <div style={{width: 500, height: 280, background: C.panel, border: `5px solid ${C.coral}`, borderRadius: 18, padding: 24}}>
          <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 30, color: C.muted}}>12 MONTHS</div>
          <Pct v={22.2} size={104} col={C.coral} />
          <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 26, color: C.muted}}>Nov 2025 → Nov 2026</div>
        </div>
        <div style={{width: 500, height: 280, background: C.panel, border: `5px solid ${C.mint}`, borderRadius: 18, padding: 24, opacity: fade(f, cx('nov') - 4)}}>
          <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 30, color: C.muted}}>NOVEMBER ALONE</div>
          <Pct v={m} size={104} col={C.mint} sign="-" />
          <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 26, color: C.muted}}>Oct → Nov 2026 (BLS)</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 360, top: 530, display: 'flex', gap: 18, flexWrap: 'wrap', width: 1100}}>
        <Pill show={sp(f, cx('d335') - 6)} col={C.cream} size={32}>AAA, Dec 24: about $3.35 a gallon</Pill>
        <Pill show={sp(f, cx('c50') - 4)} col={C.coral} size={32}>+50¢ vs a year earlier</Pill>
      </div>
      <div style={{position: 'absolute', left: 360, top: 640, display: 'flex', gap: 30, alignItems: 'flex-end', opacity: fade(f, cx('y384') - 6)}}>
        {[['2026 average', 3.84, C.amber, 'y384'], ['2022 (record)', 3.96, C.red, 'rec']].map(([l, v, col, k]) => (
          <div key={l as string} style={{display: 'flex', alignItems: 'center', gap: 18, opacity: fade(f, cx(k as string) - 6)}}>
            <div style={{width: 230, fontFamily: BODY, fontWeight: 700, fontSize: 30, color: C.cream}}>{l as string}</div>
            <div style={{width: (v as number) / 3.96 * 480 * Math.min(1, sp(f, cx(k as string) - 6, 90)), height: 54, background: col as string, borderRadius: 10}} />
            <div style={{fontFamily: HEAD, fontSize: 40, color: col as string}}>${(v as number).toFixed(2)}</div>
          </div>
        ))}
      </div>
      <Stamp show={sp(f, cx('rec') + 6)} col={C.amber} style={{left: 1100, top: 700}} size={34}>12¢ SHORT OF THE RECORD</Stamp>
    </AbsoluteFill>
  );
};

const Twist: React.FC = () => {
  const f = useCurrentFrame();
  const rows: [string, number, string][] = [['Eggs', 11.8, 'egg118'], ['Phones & gadgets', 11.5, 'phone'], ['Health insurance', 10.2, 'ins'], ['Butter & margarine', 5.2, 'butter'], ['Used cars & trucks', 4.9, 'used'], ['Prescription drugs', 3.8, 'rx']];
  const W = 620;
  if (f < cx('egg118') - 8) {
    return (
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 150}}>
        <div style={{fontFamily: HEAD, fontSize: 70, color: C.amber, opacity: fade(f, cx('turn') - 4)}}>BEFORE THE TOP TWO...</div>
        <div style={{marginTop: 30, opacity: fade(f, cx('eggs') - 4), transform: `scale(${sp(f, cx('eggs') - 4)}) rotate(${Math.sin(f / 8) * 6}deg)`}}><Icon k="egg" s={300} /></div>
        <div style={{fontFamily: HEAD, fontSize: 50, color: C.cream, opacity: fade(f, cx('eggs') + 10)}}>REMEMBER EGGS?</div>
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 360, top: 100, fontFamily: HEAD, fontSize: 56, color: C.mint}}>WHAT GOT CHEAPER · 12 months to Nov 2026</div>
      <div style={{position: 'absolute', left: 360, top: 200}}>
        {rows.map(([l, v, k], i) => {
          const s = Math.min(1, sp(f, cx(k) - 4, 100));
          return (
            <div key={l} style={{display: 'flex', alignItems: 'center', height: 96, opacity: s}}>
              <div style={{width: 340, fontFamily: BODY, fontWeight: 700, fontSize: 34, color: C.cream}}>{l}</div>
              <div style={{width: (v / 11.8) * W * s, height: 56, borderRadius: 10, background: i === 0 ? C.mint : '#2a9d74'}} />
              <div style={{fontFamily: HEAD, fontSize: 42, color: C.mint, marginLeft: 16}}>-{v.toFixed(1)}%</div>
            </div>
          );
        })}
      </div>
      <Stamp show={sp(f, cx('plenty') - 4)} col={C.amber} style={{left: 1000, top: 800}} size={36}>SO WHY DID THE TOP 2 JUMP?</Stamp>
    </AbsoluteFill>
  );
};

const ItemScene: React.FC<{i: number}> = ({i}) => {
  const f = useCurrentFrame();
  const it = ITEMS[i];
  const one = it.rank === 1;
  if (one && f < cx('fuel') - 4) {
    return (
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
        <div style={{fontFamily: HEAD, fontSize: 90, color: C.cream, transform: `scale(${sp(f, cx('and1') - 4)})`}}>AND NUMBER ONE...</div>
      </AbsoluteFill>
    );
  }
  return (
    <>
      <Card it={it} />
      <Extras rank={it.rank} />
      <Strip y={690} hl={one ? 1 : undefined} />
      {one && <Stamp show={sp(f, cx('fuel') + 6)} col={C.red} style={{left: 800, top: 150}} size={34}>NOT GAS: HEATING OIL</Stamp>}
    </>
  );
};

const Recap: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = cx('rc');
  const W = 620;
  return (
    <AbsoluteFill style={{padding: '96px 120px 0 360px'}}>
      <div style={{fontFamily: HEAD, fontSize: 46, color: C.amber, marginBottom: 8}}>RECAP · 12-month change to Nov 2026</div>
      <div style={{display: 'flex', gap: 60}}>
        <div>
          {ITEMS.map((it, i) => (
            <div key={it.rank} style={{display: 'flex', alignItems: 'center', height: 54, opacity: Math.min(1, sp(f, t0 + 6 + i * 5))}}>
              <div style={{width: 60, fontFamily: HEAD, fontSize: 24, color: C.amber}}>#{it.rank}</div>
              <div style={{width: 300, fontFamily: BODY, fontWeight: 700, fontSize: 25, color: C.cream, whiteSpace: 'nowrap'}}>{it.short}</div>
              <div style={{width: (it.pct / 51.9) * W, height: 34, borderRadius: 8, background: GCOL[it.group]}} />
              <div style={{fontFamily: HEAD, fontSize: 25, color: C.cream, marginLeft: 14}}>+{it.pct.toFixed(1)}%</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{display: 'flex', gap: 18, marginTop: 14}}>
        <Pill show={sp(f, cx('energy') - 4)} col={C.coral} size={30}>energy +13.9%</Pill>
        <Pill show={sp(f, cx('shelter') - 4)} col={C.cream} size={30}>shelter +3.7%</Pill>
        <Pill show={sp(f, cx('rent') - 4)} col={C.cream} size={30}>rent +3.0%</Pill>
        <Pill show={sp(f, cx('avg') - 4)} col={C.mint} size={30}>all items +3.7%</Pill>
      </div>
    </AbsoluteFill>
  );
};

const CTA: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = cx('q');
  return (
    <AbsoluteFill style={{alignItems: 'center', paddingTop: 130, textAlign: 'center'}}>
      <div style={{transform: `scale(${sp(f, t0 - 4)})`, fontFamily: HEAD, fontSize: 78, color: C.cream, maxWidth: 1300, lineHeight: 1.1}}>{data.cta.question}</div>
      <div style={{opacity: sp(f, cx('tell') - 4), marginTop: 30, background: C.amber, color: C.bg, fontFamily: HEAD, fontSize: 44, padding: '14px 38px', borderRadius: 22}}>Tell us in the comments</div>
      <div style={{opacity: sp(f, cx('follow') - 4), marginTop: 30, fontFamily: HEAD, fontSize: 60, color: C.amber, transform: 'rotate(-2deg)'}}>"Follow the money."</div>
      <div style={{transform: `scale(${sp(f, cx('subscribe') - 4)})`, marginTop: 24, background: C.red, color: '#fff', fontFamily: HEAD, fontSize: 54, padding: '14px 42px', borderRadius: 22}}>SUBSCRIBE</div>
      <div style={{opacity: sp(f, cx('subscribe') + 20), marginTop: 22, fontFamily: BODY, fontWeight: 700, fontSize: 36, color: C.mint}}>{data.cta.next}</div>
      <div style={{opacity: sp(f, cx('next') - 4), marginTop: 14, fontFamily: BODY, fontWeight: 700, fontSize: 32, color: C.cream}}>Next Saturday: another money story</div>
    </AbsoluteFill>
  );
};

export const Top10: React.FC = () => {
  const f = useCurrentFrame();
  const segIdx = SEG.reduce((acc, s, i) => (f >= s ? i : acc), 0);
  let cur = -1;
  ITEMS.forEach((it, i) => { if (f >= SEG[it.seg]) cur = i; });
  const inChapter = CH[segIdx] !== undefined;
  let scene: React.ReactNode = null; let src = SRC;
  if (segIdx <= 1) scene = <ColdOpen />;
  else if (segIdx === 2) scene = <Intro />;
  else if (inChapter) scene = null;
  else if (segIdx === 10) { scene = <><GasScene />{f < cx('nov') - 6 && <Ladder cur={5} />}</>; if (f >= cx('xmas') - 6) src = SRC_AAA; }
  else if (segIdx === 11) scene = <><Card it={ITEMS[5]} /><Ladder cur={5} /></>;
  else if (segIdx === 15) scene = <Twist />;
  else if (segIdx === 18) scene = <Recap />;
  else if (segIdx >= 19) scene = <CTA />;
  else if (cur >= 0) scene = <><ItemScene key={cur} i={cur} />{!(segIdx === 17 && f < cx('fuel') - 4) && <Ladder cur={cur} />}</>;
  if (inChapter) src = '';
  const push = 1 + 0.025 * interpolate(f, [SEG[segIdx], SEG[segIdx] + fr(8)], [0, 1], clamp);
  const heroLine = T.who[segIdx] === 'hero' && f < fr(T.segEnd[segIdx]) + 6;
  const pose = segIdx <= 2 ? 'shock_shock' : segIdx === 15 ? 'think_worry' : segIdx === 17 ? 'shock_shock' : segIdx === 16 ? 'shrug_smile' : segIdx >= 19 ? (segIdx === 21 ? 'wave_happy' : 'point_talk') : 'stand_smile';
  const showHero = !inChapter && segIdx !== 18;
  return (
    <AbsoluteFill>
      <Background />
      <AbsoluteFill style={{transform: `scale(${push})`}}>{scene}</AbsoluteFill>
      {segIdx === 11 && <AbsoluteFill style={{background: 'rgba(5,8,15,.6)'}} />}
      {inChapter && <Chapter seg={segIdx} />}
      {showHero && (heroLine
        ? <Hero key={`h${segIdx}`} pose={segIdx === 1 ? 'shock_shock' : segIdx === 20 ? 'point_talk' : 'wave_talk'} x={segIdx === 11 ? 760 : segIdx === 1 ? 1700 : 1690} y={segIdx === 11 ? 940 : 1020} h={segIdx === 11 ? 400 : 500} from={SEG[segIdx]} flip={segIdx !== 11} />
        : <Hero pose={pose} x={170} y={1070} h={segIdx === 0 ? 380 : 300} flip={pose.startsWith('point')} />)}
      {segIdx === 11 && <div style={{position: 'absolute', left: 980, top: 700, transform: `scale(${sp(f, SEG[11] + 20)})`, background: C.red, color: '#fff', fontFamily: HEAD, fontSize: 44, padding: '12px 34px', borderRadius: 16}}>SUBSCRIBE</div>}
      <Brand />
      <Captions />
      {src && <Source text={src} />}
      <Audio src={staticFile('vo.mp3')} />
    </AbsoluteFill>
  );
};

export const Thumb: React.FC = () => (
  <AbsoluteFill>
    <AbsoluteFill style={{background: 'radial-gradient(circle at 40% 45%, #7a4a1c, #13263f 58%, #08111f 100%)'}} />
    <Tag w={820} h={470} style={{left: 20, top: 40, transform: 'rotate(-4deg)'}}>
      <div style={{fontFamily: HEAD, fontSize: 70, color: '#fff', background: C.red, display: 'inline-block', padding: '0 20px', borderRadius: 10, marginTop: 36}}>#1 IS...?</div>
      <div style={{fontFamily: HEAD, fontSize: 150, color: C.red, lineHeight: 1, marginTop: 30}}>+51.9%</div>
      <div style={{fontFamily: HEAD, fontSize: 56, color: C.ink, marginTop: 6}}>IN ONE YEAR</div>
    </Tag>
    <div style={{position: 'absolute', left: 870, top: 60, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div style={{position: 'relative'}}>
        <Icon k="5" s={170} col={C.ink} />
        <svg width={170} height={170} style={{position: 'absolute', left: 0, top: 0}}><path d="M 14 14 L 156 156 M 156 14 L 14 156" stroke={C.red} strokeWidth={18} strokeLinecap="round" /></svg>
      </div>
      <div style={{fontFamily: HEAD, fontSize: 46, color: C.cream, marginTop: 0}}>NOT GAS</div>
    </div>
    <div style={{position: 'absolute', left: 70, top: 560, fontFamily: HEAD, fontSize: 52, color: C.mint, transform: 'rotate(-3deg)'}}>eggs? -11.8%</div>
    <Img src={staticFile('sprites/hero_shock_shock.png')} style={{position: 'absolute', right: 8, bottom: -8, height: 330, width: 198}} />
  </AbsoluteFill>
);

export const Root: React.FC = () => (
  <>
    <Composition id="Top10" component={Top10} durationInFrames={END} fps={FPS} width={1920} height={1080} />
    <Composition id="Thumb" component={Thumb} durationInFrames={1} fps={FPS} width={1280} height={720} />
  </>
);
