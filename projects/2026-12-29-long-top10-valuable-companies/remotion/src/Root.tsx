// Chartography: The 10 most valuable companies on Earth (Dec 29, 2026). Documentary v5 Top 10, night-skyline look.
// Content: ../top10.json (copied to data.json); voice timing: timing.json (+ x cues from ../cues.py).
// No company logos: every company is NAME + TICKER TEXT on a generic, unbranded tower.
import React from 'react';
import {AbsoluteFill, Audio, Composition, Img, interpolate, spring, staticFile, useCurrentFrame} from 'remotion';
import '@fontsource/archivo-black/latin-400.css';
import '@fontsource/fira-sans/latin-400.css';
import '@fontsource/fira-sans/latin-700.css';
import D from './data.json';
import T from './timing.json';

const C = {ink: '#0b0f16', bg: '#0e1b2e', panel: '#16283f', cream: '#f6f1e7', muted: '#afb8c6', slate: '#5c7392', mint: '#3fd6a0', amber: '#f2b544', coral: '#ff8a65', red: '#d7263d', blue: '#8fb6ff'};
const HEAD = "'Archivo Black', sans-serif";
const BODY = "'Fira Sans', sans-serif";
const FPS = 30;
const fr = (s: number) => Math.round(s * FPS);
const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
type Item = {rank: number; name: string; short: string; tick: string; home: string; t: number; label: string; col: string; seg: number; isNew?: boolean};
const data = D as unknown as {items: Item[]; cta: {question: string; next: string}};
const ITEMS = [...data.items].sort((a, b) => b.rank - a.rank); // 10 -> 1
const SEG = T.seg.map(fr);
const END = fr(T.dur + 2.0);
const X = (T as unknown as {x: Record<string, number>}).x;
const cx = (k: string) => fr(X[k]);
const sp = (f: number, from: number, stiff = 140) => spring({frame: f - from, fps: FPS, config: {damping: 14, stiffness: stiff}});
const fade = (f: number, from: number, len = 10) => interpolate(f, [from - 3, from + len], [0, 1], clamp);
const ease = (x: number) => 1 - Math.pow(1 - x, 3);
const SRC = 'Source: CompaniesMarketCap.com, market cap at the US close, Dec 22, 2026 · public companies only · not investment advice';
const SRC_A = 'Sources: Quartz (Dec 18, 2026) · Motley Fool (Dec 22, 2026) · CompaniesMarketCap (Dec 22) · % and gaps = our math';
const SRC_N = 'Source: Motley Fool, "Stock market today", Dec 22, 2026 · CompaniesMarketCap (Dec 22)';
const SRC_S = 'Sources: CompaniesMarketCap (Dec 22, 2026) · Wikipedia, Wealth of Elon Musk · Quartz (Dec 18, 2026)';
const SRC_R = 'Source: CompaniesMarketCap.com, Dec 22, 2026 · totals and shares = our math · not investment advice';
const CH: Record<number, [string, string]> = {3: ['PART ONE', 'A Photo Finish'], 7: ['PART TWO', 'The Rocket'], 11: ['PART THREE', 'The Giants'], 15: ['PART FOUR', 'The Top']};

// ---------- generic tower (no logos) ----------
const Tower: React.FC<{w: number; h: number; col: string; label?: string; glow?: boolean; lit?: number; seed?: number}> = ({w, h, col, label, glow, lit = 1, seed = 1}) => {
  const rows = Math.max(1, Math.floor((h - 30) / 26));
  const cols = Math.max(1, Math.floor((w - 16) / 22));
  return (
    <div style={{width: w, height: h, position: 'relative', filter: glow ? `drop-shadow(0 0 ${Math.max(10, w / 5)}px ${col})` : 'drop-shadow(0 10px 12px rgba(0,0,0,.45))'}}>
      <div style={{position: 'absolute', left: w * 0.38, top: -18, width: w * 0.24, height: 20, background: col, opacity: 0.9, borderRadius: '4px 4px 0 0'}} />
      <div style={{position: 'absolute', inset: 0, background: `linear-gradient(180deg, ${col} 0%, ${C.panel} 92%)`, border: `4px solid ${C.ink}`, borderRadius: '6px 6px 0 0', overflow: 'hidden'}}>
        {Array.from({length: rows * cols}, (_, i) => {
          const on = ((i * 7 + seed * 13) % 5) < 3 * lit;
          return <div key={i} style={{position: 'absolute', left: 8 + (i % cols) * 22, top: 26 + Math.floor(i / cols) * 26, width: 12, height: 14, borderRadius: 2, background: on ? '#fff6d8' : '#0b1626', opacity: on ? 0.75 : 0.5}} />;
        })}
      </div>
      {label && <div style={{position: 'absolute', left: 0, right: 0, top: 10, textAlign: 'center', fontFamily: HEAD, fontSize: Math.min(22, w / 4.2), color: '#fff', textShadow: '0 2px 0 rgba(0,0,0,.6)'}}>{label}</div>}
    </div>
  );
};

const NewTag: React.FC<{show: number; style?: React.CSSProperties}> = ({show, style}) => (
  <div style={{position: 'absolute', transform: `rotate(-8deg) scale(${Math.min(1, show)})`, background: C.amber, color: C.bg, fontFamily: HEAD, fontSize: 20, padding: '2px 10px', borderRadius: 8, border: `3px solid ${C.ink}`, ...style}}>NEW</div>
);

// ---------- shared pieces ----------
const Background: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, #050b16 0%, ${C.bg} 55%, #17304f 100%)`}}>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        {Array.from({length: 70}, (_, i) => (
          <circle key={i} cx={(i * 337) % 1920} cy={(i * 151) % 560} r={1 + (i % 3) * 0.7} fill={C.cream} opacity={0.12 + 0.12 * Math.sin((f + i * 23) / 25)} />
        ))}
        {/* far skyline silhouettes */}
        {Array.from({length: 26}, (_, i) => {
          const w = 50 + (i * 37) % 60; const h = 60 + (i * 53) % 140;
          return <rect key={'b' + i} x={i * 76 - 10} y={1080 - h} width={w} height={h} fill="#0a1424" opacity={0.7} />;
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
    <div style={{position: 'absolute', top: 962, left: 320, right: 320, textAlign: 'center', fontFamily: HEAD, fontSize: 40, color: '#fff', WebkitTextStroke: `8px ${C.bg}`, paintOrder: 'stroke fill'}}>
      {ch.map((w, i) => {
        const on = t >= (w[1] as number) && (i === ch.length - 1 || t < (ch[i + 1][1] as number));
        return <span key={i} style={{display: 'inline-block', margin: '0 5px', padding: '0 8px', borderRadius: 10, background: on ? C.amber : 'transparent', color: on ? C.bg : '#fff', WebkitTextStroke: on ? '0px' : `8px ${C.bg}`}}>{w[0] as string}</span>;
      })}
    </div>
  );
};

const Pill: React.FC<{show: number; col: string; children: React.ReactNode; size?: number; style?: React.CSSProperties}> = ({show, col, children, size = 30, style}) => (
  <div style={{opacity: Math.min(1, show), transform: `translateY(${(1 - Math.min(1, show)) * 24}px)`, border: `4px solid ${col}`, color: col, borderRadius: 18, padding: '8px 22px', fontFamily: BODY, fontWeight: 700, fontSize: size, background: C.panel, whiteSpace: 'nowrap', ...style}}>{children}</div>
);
const Stamp: React.FC<{show: number; children: React.ReactNode; col?: string; size?: number; style?: React.CSSProperties}> = ({show, children, col = C.red, size = 40, style}) => (
  <div style={{position: 'absolute', transform: `rotate(-5deg) scale(${1.6 - 0.6 * Math.min(1, show)})`, opacity: Math.min(1, show), border: `6px solid ${col}`, color: col, fontFamily: HEAD, fontSize: size, padding: '6px 22px', borderRadius: 10, background: 'rgba(14,27,46,.88)', whiteSpace: 'nowrap', ...style}}>{children}</div>
);

// ---------- persistent leaderboard (right) ----------
const Ladder: React.FC<{cur: number}> = ({cur}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', right: 34, top: 96, width: 430, background: 'rgba(8,15,28,.95)', border: `5px solid ${C.slate}`, borderRadius: 14, padding: '14px 16px'}}>
      <div style={{fontFamily: HEAD, fontSize: 24, textAlign: 'center', letterSpacing: 2, color: C.cream}}>WORLD'S MOST VALUABLE</div>
      <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 17, textAlign: 'center', color: C.muted, marginBottom: 8}}>market cap · close of Dec 22, 2026</div>
      {ITEMS.map((it, i) => {
        const shown = f >= cx('v' + it.rank) - 4;
        const active = i === cur;
        return (
          <div key={it.rank} style={{display: 'flex', alignItems: 'center', height: 56, padding: '0 10px', borderRadius: 8, background: active ? C.amber : 'transparent', color: active ? C.bg : C.cream}}>
            <div style={{fontFamily: HEAD, fontSize: 22, width: 52}}>#{it.rank}</div>
            <div style={{fontWeight: 700, fontFamily: BODY, fontSize: 22, flex: 1, whiteSpace: 'nowrap'}}>{shown ? it.short : '? ? ? ? ?'}{shown && it.isNew ? <span style={{fontSize: 14, marginLeft: 8, padding: '1px 6px', borderRadius: 5, background: active ? C.bg : C.amber, color: active ? C.amber : C.bg}}>NEW</span> : null}</div>
            <div style={{fontFamily: HEAD, fontSize: 22, color: active ? C.bg : C.mint}}>{shown ? it.label : ''}</div>
          </div>
        );
      })}
    </div>
  );
};

// ---------- skyline: towers rise as each company is named ----------
const Skyline: React.FC<{y?: number; scale?: number; glowNew?: number}> = ({y = 600, scale = 1, glowNew = 0}) => {
  const f = useCurrentFrame();
  const maxH = 280 * scale;
  const W = 86 * scale;
  return (
    <div style={{position: 'absolute', left: 380, top: y}}>
      <div style={{display: 'flex', gap: 12 * scale, alignItems: 'flex-end', height: maxH + 60 * scale, borderBottom: `4px solid ${C.slate}`}}>
        {ITEMS.map((it) => {
          const t = cx('v' + it.rank);
          if (f < t - 4) return <div key={it.rank} style={{width: W, height: 26 * scale, border: `3px dashed ${C.slate}`, borderBottom: 'none', borderRadius: '6px 6px 0 0', opacity: 0.6}} />;
          const s = sp(f, t - 4, 90);
          const h = Math.max(20, (it.t / 4.968) * maxH * Math.min(1, s));
          return (
            <div key={it.rank} style={{width: W, display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative'}}>
              <div style={{fontFamily: HEAD, fontSize: 17 * scale, color: it.col, marginBottom: 22 * scale, whiteSpace: 'nowrap'}}>{it.label}</div>
              <Tower w={W - 10} h={h} col={it.col} glow={!!it.isNew && glowNew > 0} seed={it.rank} />
              {it.isNew && <NewTag show={sp(f, t + 10)} style={{top: 40 * scale, right: -14}} />}
            </div>
          );
        })}
      </div>
      <div style={{display: 'flex', gap: 12 * scale, marginTop: 6}}>
        {ITEMS.map((it) => <div key={it.rank} style={{width: W, textAlign: 'center', fontFamily: HEAD, fontSize: 17 * scale, color: f >= cx('v' + it.rank) - 4 ? C.cream : C.slate, whiteSpace: 'nowrap', overflow: 'hidden'}}>{f >= cx('v' + it.rank) - 4 ? it.tick : `#${it.rank}`}</div>)}
      </div>
    </div>
  );
};

// ---------- scenes ----------
const ColdOpen: React.FC = () => {
  const f = useCurrentFrame();
  const v = interpolate(f, [cx('tot') - 8, cx('tot') + 30], [0, 27.4], {...clamp, easing: ease});
  const heights = [178, 184, 184, 187, 201, 293, 325, 339, 349, 497];
  const newOn = f >= cx('may') - 4;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 380, top: 104, opacity: fade(f, 2), fontFamily: BODY, fontWeight: 700, fontSize: 36, letterSpacing: 6, color: C.amber}}>DECEMBER 22, 2026 · THE CLOSING BELL</div>
      <div style={{position: 'absolute', left: 380, top: 160, opacity: fade(f, cx('tot') - 8)}}>
        <div style={{fontFamily: HEAD, fontSize: 170, color: C.mint, lineHeight: 1, fontVariantNumeric: 'tabular-nums'}}>${v.toFixed(1)}T</div>
        <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 34, color: C.cream}}>10 companies, added together <span style={{color: C.muted}}>(our math)</span></div>
      </div>
      <div style={{position: 'absolute', left: 380, top: 430, display: 'flex', gap: 14, alignItems: 'flex-end', height: 420}}>
        {heights.map((h, i) => {
          const isNew = i === 1 || i === 4;
          return (
            <div key={i} style={{position: 'relative', transform: `scaleY(${sp(f, 6 + i * 4, 90)})`, transformOrigin: '50% 100%'}}>
              <Tower w={84} h={h * 0.8} col={isNew && newOn ? C.amber : C.slate} glow={isNew && newOn} lit={0.8} seed={i} label="?" />
              {isNew && <NewTag show={sp(f, cx('may') + 4)} style={{top: -30, right: -14}} />}
            </div>
          );
        })}
      </div>
      <Stamp show={sp(f, cx('may') + 14)} col={C.amber} style={{left: 1040, top: 300}} size={38}>NOT ON THE STOCK MARKET IN MAY</Stamp>
    </AbsoluteFill>
  );
};

const Intro: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{paddingLeft: 380, paddingTop: 110, paddingRight: 120}}>
      <div style={{transform: `scale(${sp(f, cx('list') - 4)})`, transformOrigin: 'left top', fontFamily: HEAD, fontSize: 80, color: C.cream, lineHeight: 1.05}}>THE 10 MOST VALUABLE<br /><span style={{color: C.mint}}>COMPANIES</span> ON EARTH</div>
      <div style={{display: 'flex', gap: 22, marginTop: 34}}>
        <Pill show={sp(f, cx('one') - 4)} col={C.mint}>One measure: market value</Pill>
        <Pill show={sp(f, cx('one') + 20)} col={C.cream}>CompaniesMarketCap · close of Dec 22</Pill>
      </div>
      <div style={{display: 'flex', gap: 22, marginTop: 22}}>
        <Pill show={sp(f, cx('priv') - 4)} col={C.coral}>Public companies only</Pill>
      </div>
      <Stamp show={sp(f, cx('round') - 4)} col={C.amber} style={{left: 900, top: 600}} size={40}>ONE GAP: ALMOST A ROUNDING ERROR</Stamp>
    </AbsoluteFill>
  );
};

const Chapter: React.FC<{seg: number}> = ({seg}) => {
  const f = useCurrentFrame();
  const t0 = SEG[seg];
  const [a, b] = CH[seg];
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', background: 'rgba(4,8,15,.9)'}}>
      <div style={{display: 'flex', gap: 14, alignItems: 'flex-end'}}>
        {[[C.blue, 90], [C.amber, 140], [C.mint, 115]].map(([c, h], i) => <div key={i} style={{transform: `scaleY(${sp(f, t0 + i * 4, 120)})`, transformOrigin: '50% 100%'}}><Tower w={70} h={h as number} col={c as string} seed={i} /></div>)}
      </div>
      <div style={{opacity: fade(f, t0 + 4), fontFamily: BODY, fontWeight: 700, fontSize: 40, letterSpacing: 14, color: C.amber, marginTop: 26}}>{a}</div>
      <div style={{opacity: fade(f, t0 + 10), transform: `scale(${1.08 - 0.08 * sp(f, t0 + 10)})`, fontFamily: HEAD, fontSize: 104, color: C.cream, marginTop: 10}}>{b}</div>
    </AbsoluteFill>
  );
};

const Card: React.FC<{it: Item; compact?: boolean}> = ({it, compact}) => {
  const f = useCurrentFrame();
  const t0 = SEG[it.seg];
  const a = sp(f, t0);
  const vt = cx('v' + it.rank);
  const v = interpolate(f, [vt - 8, vt + 22], [0, it.t], {...clamp, easing: ease});
  const big = compact ? 110 : 150;
  return (
    <div style={{position: 'absolute', left: 380, top: 108, width: 1020, opacity: a, transform: `translateY(${(1 - a) * 40}px)`}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
        <div style={{background: C.amber, color: C.bg, fontFamily: HEAD, fontSize: 46, padding: '2px 18px', borderRadius: 12}}>#{it.rank}</div>
        <div style={{fontFamily: HEAD, fontSize: it.name.length > 14 ? 54 : 62, color: C.cream, lineHeight: 1.05}}>{it.name}</div>
        {it.isNew && <div style={{background: C.amber, color: C.bg, fontFamily: HEAD, fontSize: 26, padding: '2px 12px', borderRadius: 8, transform: 'rotate(-4deg)'}}>NEW</div>}
      </div>
      <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 28, color: C.muted, marginTop: 8}}>{it.tick} · {it.home}</div>
      <div style={{opacity: fade(f, vt - 8), fontFamily: HEAD, fontSize: big, color: it.col, lineHeight: 1, marginTop: 14, fontVariantNumeric: 'tabular-nums'}}>${v.toFixed(3)}T</div>
      <div style={{opacity: fade(f, vt + 18), fontFamily: BODY, fontWeight: 700, fontSize: 28, color: C.cream}}>market value, trillions of US dollars</div>
    </div>
  );
};

// #9 Anthropic: share price path
const PricePath: React.FC = () => {
  const f = useCurrentFrame();
  const pts = [
    {k: 'ipo', d: 'Nov 19 · IPO', p: 83, x: 0},
    {k: 'rec', d: 'Dec 18 · record', p: 155.07, x: 0.9},
    {k: 'p137', d: 'Dec 22', p: 137.85, x: 1.4},
  ];
  const W = 540, H = 230, L = 380, TOP = 560;
  const px = (x: number) => 80 + (x / 1.4) * W;
  const py = (p: number) => H - ((p - 60) / 110) * H;
  const shown = pts.filter((q) => f >= cx(q.k) - 4);
  return (
    <div style={{position: 'absolute', left: L, top: TOP, width: 1040, height: 340}}>
      <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 24, color: C.muted, opacity: fade(f, cx('ipo') - 4)}}>ANT SHARE PRICE (US$)</div>
      <svg width={900} height={300} style={{position: 'absolute', top: 36, left: 0, overflow: 'visible'}}>
        <line x1={60} y1={H + 10} x2={W + 120} y2={H + 10} stroke={C.slate} strokeWidth={3} />
        {shown.slice(1).map((q, i) => {
          const a = shown[i];
          const pr = interpolate(f, [cx(q.k) - 4, cx(q.k) + 14], [0, 1], clamp);
          return <line key={q.k} x1={px(a.x)} y1={py(a.p)} x2={px(a.x) + (px(q.x) - px(a.x)) * pr} y2={py(a.p) + (py(q.p) - py(a.p)) * pr} stroke={q.k === 'p137' ? C.coral : C.mint} strokeWidth={8} strokeLinecap="round" />;
        })}
        {shown.map((q) => (
          <g key={q.k} opacity={fade(f, cx(q.k))}>
            <circle cx={px(q.x)} cy={py(q.p)} r={12} fill={C.amber} stroke={C.ink} strokeWidth={4} />
            <text x={px(q.x)} y={py(q.p) - 26} textAnchor="middle" fontFamily={HEAD} fontSize={36} fill={C.cream}>${q.p.toFixed(2)}</text>
            <text x={px(q.x)} y={H + 44} textAnchor="middle" fontFamily={BODY} fontWeight={700} fontSize={22} fill={C.muted}>{q.d}</text>
          </g>
        ))}
      </svg>
      <div style={{position: 'absolute', left: 720, top: 30, display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-start'}}>
        <Pill show={sp(f, cx('p87') - 4)} col={C.mint} size={24}>+87% IPO to record</Pill>
        <Pill show={sp(f, cx('p66') - 4)} col={C.amber} size={24}>still +66% vs IPO</Pill>
        <Pill show={sp(f, cx('b59') - 4)} col={C.blue} size={24}>$59B ahead of TSMC</Pill>
      </div>
    </div>
  );
};

// #8 photo finish
const PhotoFinish: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = cx('v8');
  const W = 900;
  const p = interpolate(f, [t0 - 6, t0 + 30], [0, 1], {...clamp, easing: ease});
  const zoom = interpolate(f, [cx('tiny') - 6, cx('tiny') + 20], [0, 1], {...clamp, easing: ease});
  const rows: [string, number, string][] = [['#8 Broadcom', 1.838, C.coral], ['#9 Anthropic', 1.837, C.amber]];
  return (
    <div style={{position: 'absolute', left: 380, top: 480, width: 1040}}>
      <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 26, color: C.muted, marginBottom: 12}}>PHOTO FINISH · market value, Dec 22</div>
      {rows.map(([l, v, c]) => (
        <div key={l} style={{display: 'flex', alignItems: 'center', height: 74}}>
          <div style={{width: 230, fontFamily: BODY, fontWeight: 700, fontSize: 30, color: C.cream}}>{l}</div>
          <div style={{width: (v / 1.9) * (W - 280) * p, height: 50, background: c, borderRadius: 10}} />
          <div style={{fontFamily: HEAD, fontSize: 34, color: c, marginLeft: 14, opacity: p}}>${v.toFixed(3)}T</div>
        </div>
      ))}
      <div style={{position: 'absolute', left: 230 + (1.8375 / 1.9) * (W - 280), top: 40, width: 6, height: 170, background: C.cream, opacity: 0.8 * p}} />
      <Stamp show={sp(f, cx('apart') - 4)} col={C.red} style={{left: 420, top: 300}} size={34}>ABOUT $1 BILLION APART</Stamp>
      <div style={{position: 'absolute', left: 40, top: 390, opacity: zoom, fontFamily: HEAD, fontSize: 44, color: C.cream}}>= 0.05% of their value <span style={{fontFamily: BODY, fontSize: 26, color: C.muted}}>(our math)</span></div>
    </div>
  );
};

// #6 SpaceX: from private to top 10
const Timeline: React.FC = () => {
  const f = useCurrentFrame();
  const steps: [string, string, string, string][] = [
    ['noprice', 'MAY 2026', 'no stock price', C.slate],
    ['jun', 'JUNE 12', 'SpaceX goes public', C.amber],
    ['nov', 'NOV 19', 'Anthropic goes public', C.amber],
    ['both', 'DEC 22', 'both in the top 10', C.mint],
  ];
  return (
    <div style={{position: 'absolute', left: 380, top: 520, width: 1040}}>
      <div style={{position: 'absolute', left: 20, right: 60, top: 40, height: 6, background: C.slate, borderRadius: 3}} />
      <div style={{display: 'flex', justifyContent: 'space-between', paddingRight: 40}}>
        {steps.map(([k, d, l, c]) => (
          <div key={k} style={{width: 230, opacity: sp(f, cx(k) - 4), transform: `translateY(${(1 - Math.min(1, sp(f, cx(k) - 4))) * 20}px)`}}>
            <div style={{width: 36, height: 36, borderRadius: 18, background: c, border: `5px solid ${C.ink}`, marginTop: 25}} />
            <div style={{fontFamily: HEAD, fontSize: 30, color: c, marginTop: 12}}>{d}</div>
            <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 26, color: C.cream, whiteSpace: 'normal'}}>{l}</div>
          </div>
        ))}
      </div>
      <div style={{display: 'flex', gap: 18, marginTop: 34}}>
        <Pill show={sp(f, cx('musk') - 4)} col={C.cream} size={26}>The listing made Elon Musk the first person worth over $1 trillion</Pill>
      </div>
    </div>
  );
};

// #4 Nvidia: Dec 22 drop
const NvidiaDay: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: 380, top: 470, width: 1040}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 26, opacity: fade(f, cx('fell') - 4)}}>
        <svg width={90} height={110} viewBox="0 0 90 110" style={{transform: `translateY(${interpolate(f, [cx('fell') - 4, cx('fell') + 16], [-30, 0], clamp)}px)`}}>
          <rect x={30} y={0} width={30} height={60} fill={C.coral} />
          <polygon points="0,55 90,55 45,108" fill={C.coral} />
        </svg>
        <div style={{fontFamily: HEAD, fontSize: 110, color: C.coral, lineHeight: 1}}>-4.6%</div>
        <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 30, color: C.cream}}>Nvidia stock<br />on Dec 22</div>
      </div>
      <div style={{display: 'flex', gap: 16, marginTop: 22, flexWrap: 'wrap', width: 1040}}>
        <Pill show={sp(f, cx('rules') - 4)} col={C.amber} size={26}>tighter proposed China chip rules</Pill>
        <Pill show={sp(f, cx('down') - 4)} col={C.amber} size={26}>S&P Global Ratings downgrade</Pill>
        <Pill show={sp(f, cx('nas') - 4)} col={C.muted} size={26}>Nasdaq -1.08%</Pill>
      </div>
      <div style={{display: 'flex', gap: 16, marginTop: 16}}>
        <Pill show={sp(f, cx('house') - 4)} col={C.cream} size={26}>House chip export bill (Dec 21)</Pill>
        <Pill show={sp(f, cx('vote') - 4)} col={C.mint} size={26}>passed 331-0</Pill>
        <Pill show={sp(f, cx('sign') - 4)} col={C.muted} size={26}>awaits the President</Pill>
      </div>
    </div>
  );
};

// #1 Apple vs #7 + #8 stacked
const Balance: React.FC = () => {
  const f = useCurrentFrame();
  const k = 330 / 4.968;
  const s1 = sp(f, cx('put') - 4, 90);
  const s2 = sp(f, cx('put') + 12, 90);
  return (
    <div style={{position: 'absolute', left: 520, top: 520, display: 'flex', gap: 120, alignItems: 'flex-end', height: 400}}>
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <div style={{fontFamily: HEAD, fontSize: 30, color: C.mint, marginBottom: 26}}>$4.968T</div>
        <Tower w={140} h={4.968 * k * Math.min(1, sp(f, cx('v1') - 4, 90))} col={C.mint} glow={f >= cx('alone') - 4} seed={1} />
        <div style={{fontFamily: HEAD, fontSize: 28, color: C.cream, marginTop: 6}}>APPLE</div>
      </div>
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: fade(f, cx('put') - 4)}}>
        <div style={{fontFamily: HEAD, fontSize: 30, color: C.amber, marginBottom: 26, opacity: fade(f, cx('sum') - 4)}}>$3.71T</div>
        <div style={{transform: `scaleY(${s2})`, transformOrigin: '50% 100%'}}><Tower w={140} h={1.838 * k} col={C.coral} label="AVGO" seed={8} /></div>
        <div style={{transform: `scaleY(${s1})`, transformOrigin: '50% 100%'}}><Tower w={140} h={1.873 * k} col={'#b9a2ff'} label="META" seed={7} /></div>
        <div style={{fontFamily: HEAD, fontSize: 28, color: C.cream, marginTop: 6}}>#7 + #8</div>
      </div>
      <Stamp show={sp(f, cx('alone') - 4)} col={C.mint} style={{left: 300, top: -30}} size={34}>APPLE ALONE IS BIGGER</Stamp>
    </div>
  );
};

const Extras: React.FC<{rank: number}> = ({rank}) => {
  const f = useCurrentFrame();
  if (rank === 10) return <Stamp show={sp(f, cx('nonus') - 4)} col={C.blue} style={{left: 380, top: 470}} size={32}>THE ONLY NON-US COMPANY</Stamp>;
  if (rank === 9) return <Stamp show={sp(f, cx('largest') - 4)} col={C.amber} style={{left: 380, top: 462}} size={30}>LARGEST IPO ON RECORD</Stamp>;
  if (rank === 5) return <div style={{position: 'absolute', left: 380, top: 470}}><Pill show={sp(f, cx('more') - 4)} col={C.amber} size={28}>about $924B more than #6 SpaceX (our math)</Pill></div>;
  if (rank === 3) return <div style={{position: 'absolute', left: 380, top: 470}}><Pill show={sp(f, cx('behind') - 4)} col={C.coral} size={28}>about $104B behind #2 (our math)</Pill></div>;
  return null;
};

const ItemScene: React.FC<{i: number}> = ({i}) => {
  const it = ITEMS[i];
  const special = it.rank === 9 ? <PricePath /> : it.rank === 8 ? <PhotoFinish /> : it.rank === 6 ? <Timeline /> : it.rank === 4 ? <NvidiaDay /> : it.rank === 1 ? <Balance /> : <Skyline y={[5, 3].includes(it.rank) ? 560 : 540} />;
  return (
    <>
      <Card it={it} compact={[9, 8, 6, 4, 1].includes(it.rank)} />
      <Extras rank={it.rank} />
      {special}
    </>
  );
};

const Recap: React.FC = () => {
  const f = useCurrentFrame();
  const phaseB = f >= cx('full') - 4;
  const share = interpolate(f, [cx('pct') - 6, cx('pct') + 20], [0, 0.188], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 380, top: 100, display: 'flex', alignItems: 'baseline', gap: 26}}>
        <div style={{fontFamily: HEAD, fontSize: 44, color: C.cream}}>THE TOP 10, ADDED UP</div>
        <div style={{fontFamily: HEAD, fontSize: 80, color: C.mint, opacity: fade(f, cx('sum27') - 4)}}>$27.4T</div>
      </div>
      {!phaseB && <Skyline y={300} scale={1.18} glowNew={1} />}
      {phaseB && (
        <div style={{position: 'absolute', left: 380, top: 240, width: 1040}}>
          <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 28, color: C.muted}}>ALL 11,101 LISTED COMPANIES · about $145.6T</div>
          <div style={{width: 1040, height: 90, background: C.slate, borderRadius: 14, marginTop: 12, position: 'relative', overflow: 'hidden', opacity: fade(f, cx('full') - 4)}}>
            <div style={{width: 1040 * share, height: 90, background: C.mint}} />
          </div>
          <div style={{display: 'flex', gap: 30, alignItems: 'baseline', marginTop: 14, opacity: fade(f, cx('pct') - 4)}}>
            <div style={{fontFamily: HEAD, fontSize: 90, color: C.mint}}>~19%</div>
            <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 32, color: C.cream}}>of all that value sits in just these 10</div>
          </div>
          <div style={{display: 'flex', gap: 18, marginTop: 30}}>
            <Pill show={sp(f, cx('nine') - 4)} col={C.blue} size={28}>9 of the 10 are American</Pill>
          </div>
          <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 26, color: C.muted, marginTop: 30, opacity: fade(f, cx('out') - 4)}}>JUST OUTSIDE THE TOP 10</div>
          <div style={{display: 'flex', gap: 18, marginTop: 10}}>
            <Pill show={sp(f, cx('out') + 6)} col={C.cream} size={28}>#11 Saudi Aramco · $1.700T</Pill>
            <Pill show={sp(f, cx('tesla') - 4)} col={C.cream} size={28}>#12 Tesla · $1.536T</Pill>
          </div>
          <Stamp show={sp(f, cx('move') - 4)} col={C.amber} style={{left: 640, top: 560}} size={32}>MOVES EVERY TRADING DAY</Stamp>
        </div>
      )}
    </AbsoluteFill>
  );
};

const Ending: React.FC = () => {
  // "In May, this list had no room..." -> skyline with the two newcomers glowing
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Skyline y={300} scale={1.18} glowNew={1} />
      <div style={{position: 'absolute', left: 380, top: 120, fontFamily: HEAD, fontSize: 54, color: C.cream, opacity: fade(f, cx('room0') - 4)}}>May: no room. December: <span style={{color: C.amber}}>room for both.</span></div>
    </AbsoluteFill>
  );
};

const CTA: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = cx('q');
  return (
    <AbsoluteFill style={{alignItems: 'center', paddingTop: 130, textAlign: 'center'}}>
      <div style={{transform: `scale(${sp(f, t0 - 4)})`, fontFamily: HEAD, fontSize: 76, color: C.cream, maxWidth: 1300, lineHeight: 1.1}}>{data.cta.question}</div>
      <div style={{opacity: sp(f, t0 + 30), marginTop: 30, background: C.amber, color: C.bg, fontFamily: HEAD, fontSize: 44, padding: '14px 38px', borderRadius: 22}}>Tell us in the comments</div>
      <div style={{opacity: sp(f, cx('follow') - 4), marginTop: 30, fontFamily: HEAD, fontSize: 60, color: C.mint, transform: 'rotate(-2deg)'}}>"Follow the money."</div>
      <div style={{transform: `scale(${sp(f, cx('subscribe') - 4)})`, marginTop: 24, background: C.red, color: '#fff', fontFamily: HEAD, fontSize: 54, padding: '14px 42px', borderRadius: 22}}>SUBSCRIBE</div>
      <div style={{opacity: sp(f, cx('subscribe') + 20), marginTop: 22, fontFamily: BODY, fontWeight: 700, fontSize: 36, color: C.mint}}>{data.cta.next}</div>
      <div style={{opacity: sp(f, cx('next') - 4), marginTop: 14, fontFamily: BODY, fontWeight: 700, fontSize: 32, color: C.cream}}>Next Saturday: the first money story of 2027</div>
      <div style={{opacity: sp(f, cx('nia') - 4), marginTop: 14, fontFamily: BODY, fontWeight: 700, fontSize: 26, color: C.muted}}>This is not investment advice.</div>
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
  if (segIdx <= 1) { scene = <ColdOpen />; src = SRC_R; }
  else if (segIdx === 2) scene = <Intro />;
  else if (inChapter) scene = null;
  else if (segIdx === 18) { scene = f >= cx('room0') - 4 ? <Ending /> : <Recap />; src = SRC_R; }
  else if (segIdx >= 19) { scene = <CTA />; src = ''; }
  else if (segIdx === 10) scene = <><Card it={ITEMS[4]} /><Ladder cur={4} /></>;
  else if (cur >= 0) {
    scene = <><ItemScene key={cur} i={cur} /><Ladder cur={cur} /></>;
    const r = ITEMS[cur].rank;
    src = r === 9 ? SRC_A : r === 4 ? SRC_N : r === 6 ? SRC_S : SRC;
  }
  if (inChapter) src = '';
  const push = 1 + 0.025 * interpolate(f, [SEG[segIdx], SEG[segIdx] + fr(8)], [0, 1], clamp);
  const heroLine = T.who[segIdx] === 'hero' && f < fr(T.segEnd[segIdx]) + 6;
  const pose = segIdx <= 2 ? 'shock_shock' : segIdx === 6 ? 'think_worry' : segIdx === 9 ? 'point_smile' : segIdx === 13 ? 'think_worry' : segIdx === 17 ? 'shock_shock' : segIdx === 18 ? 'stand_smile' : segIdx >= 19 ? (segIdx === 21 ? 'wave_happy' : 'point_talk') : 'stand_smile';
  const showHero = !inChapter;
  return (
    <AbsoluteFill>
      <Background />
      <AbsoluteFill style={{transform: `scale(${push})`}}>{scene}</AbsoluteFill>
      {segIdx === 10 && <AbsoluteFill style={{background: 'rgba(4,8,15,.6)'}} />}
      {inChapter && <Chapter seg={segIdx} />}
      {showHero && (heroLine
        ? <Hero key={`h${segIdx}`} pose={segIdx === 1 ? 'shock_shock' : segIdx === 20 ? 'point_talk' : 'wave_talk'} x={segIdx === 10 ? 760 : segIdx === 1 ? 1650 : 1690} y={segIdx === 10 ? 940 : 1020} h={segIdx === 10 ? 400 : 500} from={SEG[segIdx]} flip={segIdx !== 10} />
        : <Hero pose={pose} x={170} y={1070} h={segIdx === 0 ? 380 : 300} flip={pose.startsWith('point')} />)}
      {segIdx === 10 && <div style={{position: 'absolute', left: 980, top: 700, transform: `scale(${sp(f, SEG[10] + 20)})`, background: C.red, color: '#fff', fontFamily: HEAD, fontSize: 44, padding: '12px 34px', borderRadius: 16}}>SUBSCRIBE</div>}
      <Brand />
      <Captions />
      {src && <Source text={src} />}
      <Audio src={staticFile('vo.mp3')} />
    </AbsoluteFill>
  );
};

export const Thumb: React.FC = () => {
  const hs = [150, 170, 175, 180, 210, 300, 330, 345, 355, 470];
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: 'radial-gradient(circle at 45% 70%, #7a5418, #13263f 55%, #060d18 100%)'}} />
      <div style={{position: 'absolute', left: 40, top: 30}}>
        <div style={{fontFamily: HEAD, fontSize: 104, color: '#fff', lineHeight: 1, textShadow: '0 6px 0 rgba(0,0,0,.5)'}}>#1 IS...?</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 14}}>
          <div style={{background: C.red, color: '#fff', fontFamily: HEAD, fontSize: 104, padding: '0 22px', borderRadius: 16, lineHeight: 1.15, border: `5px solid ${C.ink}`}}>$27T</div>
          <div style={{fontFamily: HEAD, fontSize: 44, color: C.cream, lineHeight: 1.05}}>10<br />COMPANIES</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 30, bottom: 0, display: 'flex', gap: 10, alignItems: 'flex-end'}}>
        {hs.map((h, i) => {
          const isNew = i === 1 || i === 4;
          return (
            <div key={i} style={{position: 'relative'}}>
              <Tower w={74} h={h * 0.9} col={isNew ? C.amber : i === 9 ? C.mint : C.slate} glow={isNew || i === 9} seed={i} label={i === 9 ? '?' : undefined} />
              {isNew && <NewTag show={1} style={{top: -34, right: -12}} />}
            </div>
          );
        })}
      </div>
      <Img src={staticFile('sprites/hero_shock_shock.png')} style={{position: 'absolute', right: 0, bottom: -8, height: 330, width: 198}} />
    </AbsoluteFill>
  );
};

export const Root: React.FC = () => (
  <>
    <Composition id="Top10" component={Top10} durationInFrames={END} fps={FPS} width={1920} height={1080} />
    <Composition id="Thumb" component={Thumb} durationInFrames={1} fps={FPS} width={1280} height={720} />
  </>
);
