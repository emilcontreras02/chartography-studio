// Chartography: The 12 Days of Christmas, priced for 2026 (Dec 19, 2026). Documentary v5 Top 10, gift-tag / receipt look.
// Content: ../top10.json (copied to data.json); voice timing: timing.json (+ x cues from ../cues.py).
import React from 'react';
import {AbsoluteFill, Audio, Composition, Img, interpolate, spring, staticFile, useCurrentFrame} from 'remotion';
import '@fontsource/archivo-black/latin-400.css';
import '@fontsource/fira-sans/latin-400.css';
import '@fontsource/fira-sans/latin-700.css';
import D from './data.json';
import T from './timing.json';

const C = {ink: '#1a1410', bg: '#0e1b2e', panel: '#16283f', cream: '#f6f1e7', paper: '#fbf6ea', muted: '#afb8c6', slate: '#5c7392', mint: '#3fd6a0', amber: '#f2b544', coral: '#ff8a65', red: '#d7263d', green: '#1f7a55', gold: '#e9b949', teal: '#5fb8c2'};
const HEAD = "'Archivo Black', sans-serif";
const BODY = "'Fira Sans', sans-serif";
const FPS = 30;
const fr = (s: number) => Math.round(s * FPS);
const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
type Item = {rank: number; name: string; day: number; qty: number; unit: string; price: string; v: number; chg: string; seg: number};
const data = D as unknown as {items: Item[]; cta: {question: string; next: string}};
const ITEMS = [...data.items].sort((a, b) => b.rank - a.rank); // 10 -> 1
const SEG = T.seg.map(fr);
const END = fr(T.dur + 2.0);
const X = (T as unknown as {x: Record<string, number>}).x;
const cx = (k: string) => fr(X[k]);
const sp = (f: number, from: number, stiff = 140) => spring({frame: f - from, fps: FPS, config: {damping: 14, stiffness: stiff}});
const fade = (f: number, from: number, len = 10) => interpolate(f, [from - 3, from + len], [0, 1], clamp);
const money = (v: number, cents = true) => '$' + v.toLocaleString('en-US', {minimumFractionDigits: cents ? 2 : 0, maximumFractionDigits: cents ? 2 : 0});
const TOTAL = 52983.24;
const KIND: Record<number, 'bird' | 'ring' | 'person'> = {10: 'bird', 9: 'bird', 8: 'bird', 7: 'bird', 6: 'ring', 5: 'person', 4: 'person', 3: 'person', 2: 'bird', 1: 'person'};
const KCOL = {bird: C.teal, ring: C.gold, person: C.coral};
const SHORT: Record<number, string> = {10: 'Partridge + pear tree', 9: 'Calling birds', 8: 'Turtle doves', 7: 'Geese-a-laying', 6: 'Gold rings', 5: 'Pipers piping', 4: 'Drummers drumming', 3: 'Ladies dancing', 2: 'Swans-a-swimming', 1: 'Lords-a-leaping'};
const SRC = 'Source: PNC Christmas Price Index 2026 (traditional prices), via PR Newswire, Dec 1, 2026 · per-unit and % shares = our math';
const SRC_CPI = 'Sources: PNC Christmas Price Index 2026 (PR Newswire, Dec 1, 2026) · US CPI Nov 2026, BLS via Yahoo Finance (Dec 10, 2026)';
const CH: Record<number, [string, string]> = {3: ['CHAPTER ONE', 'The Birds'], 10: ['CHAPTER TWO', 'The Band Gets a Raise'], 13: ['CHAPTER THREE', 'The Top of the Bill']};

// ---------- icons (generic, original) ----------
const Bird: React.FC<{s: number; col?: string}> = ({s, col = C.teal}) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <ellipse cx={48} cy={58} rx={32} ry={26} fill={col} stroke={C.ink} strokeWidth={4} />
    <circle cx={70} cy={36} r={17} fill={col} stroke={C.ink} strokeWidth={4} />
    <path d="M 85 34 L 98 39 L 85 43 Z" fill={C.amber} stroke={C.ink} strokeWidth={3} />
    <circle cx={73} cy={33} r={3.5} fill={C.ink} />
    <path d="M 22 54 Q 40 44 52 62" fill="none" stroke={C.ink} strokeWidth={4} />
    <path d="M 40 84 L 38 96 M 56 84 L 58 96" stroke={C.ink} strokeWidth={4} />
  </svg>
);
const Ring: React.FC<{s: number}> = ({s}) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <circle cx={50} cy={58} r={30} fill="none" stroke={C.ink} strokeWidth={18} />
    <circle cx={50} cy={58} r={30} fill="none" stroke={C.gold} strokeWidth={11} />
    <path d="M 38 22 L 50 8 L 62 22 L 50 32 Z" fill="#bfe9ff" stroke={C.ink} strokeWidth={4} />
  </svg>
);
const Person: React.FC<{s: number; col?: string; hop?: number}> = ({s, col = C.coral, hop = 0}) => (
  <svg width={s} height={s} viewBox="0 0 100 100" style={{transform: `translateY(${-hop}px)`}}>
    <path d="M 26 96 Q 26 56 50 56 Q 74 56 74 96 Z" fill={col} stroke={C.ink} strokeWidth={4} />
    <circle cx={50} cy={32} r={20} fill={C.cream} stroke={C.ink} strokeWidth={4} />
    <circle cx={43} cy={30} r={2.6} fill={C.ink} /><circle cx={57} cy={30} r={2.6} fill={C.ink} />
    <path d="M 43 39 Q 50 44 57 39" fill="none" stroke={C.ink} strokeWidth={3} />
  </svg>
);
const Icon: React.FC<{k: 'bird' | 'ring' | 'person'; s: number; hop?: number}> = ({k, s, hop}) =>
  k === 'bird' ? <Bird s={s} /> : k === 'ring' ? <Ring s={s} /> : <Person s={s} hop={hop} />;

const Pail: React.FC<{s: number}> = ({s}) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <path d="M 22 30 L 30 92 L 70 92 L 78 30 Z" fill="#cfd6df" stroke={C.ink} strokeWidth={5} />
    <path d="M 22 30 Q 50 4 78 30" fill="none" stroke={C.ink} strokeWidth={5} />
    <ellipse cx={50} cy={30} rx={28} ry={7} fill={C.cream} stroke={C.ink} strokeWidth={4} />
  </svg>
);

// ---------- shared pieces ----------
const Background: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 45% 35%, #1d3352 0%, ${C.bg} 55%, #070e1a 100%)`}}>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        {Array.from({length: 70}, (_, i) => {
          const x = (i * 337) % 1920 + Math.sin((f + i * 40) / 50) * 18;
          const y = ((i * 211) % 1080 + f * (0.6 + (i % 5) * 0.25)) % 1100 - 10;
          return <circle key={i} cx={x} cy={y} r={1.5 + (i % 3)} fill={C.cream} opacity={0.18} />;
        })}
        <path d="M 0 22 Q 240 60 480 22 T 960 22 T 1440 22 T 1920 22" fill="none" stroke="#33465f" strokeWidth={3} />
        {Array.from({length: 24}, (_, i) => {
          const x = 40 + i * 80; const y = 22 + Math.abs(Math.sin((x / 480) * Math.PI)) * 30;
          const on = (Math.floor(f / 20) + i) % 3 !== 0;
          return <circle key={'l' + i} cx={x} cy={y + 8} r={7} fill={[C.red, C.gold, C.mint][i % 3]} opacity={on ? 0.85 : 0.3} />;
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
    <div style={{position: 'absolute', top: 955, left: 300, right: 300, textAlign: 'center', fontFamily: HEAD, fontSize: 42, color: '#fff', WebkitTextStroke: `8px ${C.bg}`, paintOrder: 'stroke fill'}}>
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
  <div style={{position: 'absolute', transform: `rotate(-6deg) scale(${1.6 - 0.6 * Math.min(1, show)})`, opacity: Math.min(1, show), border: `6px solid ${col}`, color: col, fontFamily: HEAD, fontSize: size, padding: '6px 22px', borderRadius: 10, background: 'rgba(14,27,46,.75)', ...style}}>{children}</div>
);

// gift tag (cream card with a punched hole and string)
const Tag: React.FC<{w: number; h: number; children: React.ReactNode; style?: React.CSSProperties}> = ({w, h, children, style}) => (
  <div style={{position: 'absolute', width: w, height: h, ...style}}>
    <svg width={w + 40} height={h} style={{position: 'absolute', left: -40, top: 0}}>
      <path d={`M 40 0 L ${w + 30} 0 Q ${w + 40} 0 ${w + 40} 14 L ${w + 40} ${h - 14} Q ${w + 40} ${h} ${w + 30} ${h} L 40 ${h} L 0 ${h / 2 + 50} L 0 ${h / 2 - 50} Z`} fill={C.paper} stroke={C.ink} strokeWidth={5} />
      <circle cx={34} cy={h / 2} r={13} fill={C.bg} stroke={C.ink} strokeWidth={4} />
      <path d={`M 34 ${h / 2} Q -10 ${h / 2 - 60} -40 ${h / 2 - 90}`} fill="none" stroke={C.red} strokeWidth={5} />
    </svg>
    <div style={{position: 'absolute', inset: 0, padding: '26px 40px 0 60px'}}>{children}</div>
  </div>
);

// ---------- receipt (right) ----------
const Receipt: React.FC<{cur: number}> = ({cur}) => {
  const f = useCurrentFrame();
  const shownTot = ITEMS.reduce((a, it) => (f >= cx('v' + it.rank) ? a + it.v : a), 0);
  return (
    <div style={{position: 'absolute', right: 34, top: 92, width: 420}}>
      <svg width={420} height={760} style={{position: 'absolute', left: 0, top: 0}}>
        <path d={`M 0 0 L 420 0 L 420 740 ${Array.from({length: 14}, (_, i) => `L ${420 - (i * 30 + 15)} 760 L ${420 - (i + 1) * 30} 740`).join(' ')} Z`} fill={C.paper} opacity={0.97} />
      </svg>
      <div style={{position: 'relative', padding: '18px 22px', fontFamily: "'Fira Sans', monospace", color: C.ink}}>
        <div style={{fontFamily: HEAD, fontSize: 24, textAlign: 'center', letterSpacing: 2}}>TRUE LOVE'S RECEIPT</div>
        <div style={{fontSize: 17, textAlign: 'center', color: '#6b6257', marginBottom: 8}}>PNC index · 2026 traditional prices</div>
        <div style={{borderTop: `3px dashed ${C.ink}`, marginBottom: 8}} />
        {ITEMS.map((it, i) => {
          const shown = f >= SEG[it.seg];
          const active = i === cur;
          return (
            <div key={it.rank} style={{display: 'flex', alignItems: 'center', height: 54, padding: '0 10px', borderRadius: 8, background: active ? C.red : 'transparent', color: active ? '#fff' : C.ink}}>
              <div style={{fontFamily: HEAD, fontSize: 22, width: 52}}>#{it.rank}</div>
              <div style={{fontWeight: 700, fontSize: 21, flex: 1, whiteSpace: 'nowrap', overflow: 'hidden'}}>{shown ? SHORT[it.rank] : '. . . . .'}</div>
              <div style={{fontWeight: 700, fontSize: 21}}>{shown ? it.price.replace('.00', '') : ''}</div>
            </div>
          );
        })}
        <div style={{borderTop: `3px dashed ${C.ink}`, marginTop: 8, paddingTop: 8, display: 'flex', fontFamily: HEAD, fontSize: 22}}>
          <div style={{flex: 1}}>TOP 10 SO FAR</div><div>{money(shownTot)}</div>
        </div>
      </div>
    </div>
  );
};

// ---------- the bill: one of each gift, stacked ----------
const Bill: React.FC<{hl?: number[]; y?: number}> = ({hl, y = 776}) => {
  const f = useCurrentFrame();
  const W = 1060, x0 = 340;
  let acc = 0;
  return (
    <div style={{position: 'absolute', left: x0, top: y, width: W}}>
      <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 24, color: C.muted, marginBottom: 6}}>THE BILL, ONE OF EACH GIFT: <span style={{color: C.cream}}>$52,983.24</span> · share of the bill</div>
      <div style={{position: 'relative', width: W, height: 54, background: 'rgba(255,255,255,.07)', borderRadius: 10, overflow: 'hidden', border: '2px solid rgba(246,241,231,.25)'}}>
        {ITEMS.map((it) => {
          const t = cx('v' + it.rank);
          if (f < t - 4) return null;
          const w = (it.v / TOTAL) * W * sp(f, t - 4, 90);
          const left = acc; acc += (it.v / TOTAL) * W;
          const dim = hl && !hl.includes(it.rank);
          return <div key={it.rank} style={{position: 'absolute', left, top: 0, width: w, height: 54, background: KCOL[KIND[it.rank]], opacity: dim ? 0.25 : 0.95, borderRight: `2px solid ${C.bg}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: HEAD, fontSize: 20, color: C.ink}}>{w > 46 ? '#' + it.rank : ''}</div>;
        })}
      </div>
      <div style={{display: 'flex', gap: 26, marginTop: 6, fontFamily: BODY, fontWeight: 700, fontSize: 20, color: C.muted}}>
        <span><span style={{color: C.teal}}>■</span> birds</span><span><span style={{color: C.gold}}>■</span> rings</span><span><span style={{color: C.coral}}>■</span> people</span><span>grey = not shown yet / outside the top 10</span>
      </div>
    </div>
  );
};

// ---------- scenes ----------
const ColdOpen: React.FC = () => {
  const f = useCurrentFrame();
  const v = interpolate(f, [4, 34], [0, 17000], {...clamp, easing: (x) => 1 - Math.pow(1 - x, 3)});
  const pulse = 1 + 0.06 * Math.sin(Math.PI * interpolate(f, [cx('c17') - 4, cx('c17') + 12], [0, 1], clamp));
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 360, top: 110, opacity: fade(f, 4), fontFamily: BODY, fontWeight: 700, fontSize: 38, letterSpacing: 6, color: C.amber}}>DECEMBER 1, 2026</div>
      <div style={{position: 'absolute', left: 360, top: 162, opacity: fade(f, cx('y43') - 4), fontFamily: HEAD, fontSize: 40, color: C.cream}}>A Christmas carol gets priced · <span style={{color: C.gold}}>43rd year</span></div>
      <Tag w={980} h={330} style={{left: 380, top: 250, transform: `rotate(-2deg) scale(${sp(f, 0) * pulse})`}}>
        <div style={{fontFamily: HEAD, fontSize: 58, color: C.ink, lineHeight: 1}}>Ten Lords-a-Leaping</div>
        <div style={{display: 'flex', gap: 4, marginTop: 14}}>
          {Array.from({length: 10}, (_, i) => <Person key={i} s={70} hop={Math.max(0, Math.sin((f - i * 4) / 5)) * 14} />)}
        </div>
        <div style={{fontFamily: HEAD, fontSize: 104, color: C.red, lineHeight: 1, marginTop: 8, fontVariantNumeric: 'tabular-nums'}}>{money(v, false)}</div>
      </Tag>
      <div style={{position: 'absolute', left: 380, top: 640, display: 'flex', alignItems: 'center', gap: 20, opacity: fade(f, cx('p8') - 6)}}>
        <div style={{fontFamily: HEAD, fontSize: 44, color: C.cream}}>The cheapest gift?</div>
        <div style={{display: 'flex'}}>{Array.from({length: 8}, (_, i) => <Person key={i} s={64} col={C.mint} />)}</div>
        <div style={{fontFamily: HEAD, fontSize: 64, color: C.amber}}>?</div>
      </div>
    </AbsoluteFill>
  );
};

const Intro: React.FC = () => {
  const f = useCurrentFrame();
  const tot = interpolate(f, [cx('tot') - 6, cx('tot') + 30], [0, TOTAL], {...clamp, easing: (x) => 1 - Math.pow(1 - x, 3)});
  if (f < cx('ten') - 4) {
    return (
      <AbsoluteFill style={{paddingLeft: 360, paddingTop: 110}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 30, opacity: fade(f, cx('far') - 4)}}>
          <div style={{display: 'flex'}}>{[0, 1, 2].map((i) => <Person key={i} s={110} />)}</div>
          <div style={{fontFamily: HEAD, fontSize: 70, color: C.cream}}>&gt;</div>
          <div style={{display: 'flex'}}>{[0, 1, 2].map((i) => <Bird key={i} s={100} />)}</div>
          <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 30, color: C.muted, width: 260}}>people cost more than birds (all gifts added up)</div>
        </div>
        <div style={{marginTop: 40, opacity: fade(f, cx('idx') - 4), fontFamily: BODY, fontWeight: 700, fontSize: 36, letterSpacing: 4, color: C.amber}}>PNC CHRISTMAS PRICE INDEX · 2026</div>
        <div style={{marginTop: 10, opacity: fade(f, cx('tot') - 6), fontFamily: BODY, fontWeight: 700, fontSize: 34, color: C.cream}}>Every gift in the song, bought once:</div>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 30, opacity: fade(f, cx('tot') - 6)}}>
          <div style={{fontFamily: HEAD, fontSize: 150, color: C.mint, lineHeight: 1.05, fontVariantNumeric: 'tabular-nums'}}>{money(tot)}</div>
        </div>
        <Pill show={sp(f, cx('p27') - 4)} col={C.coral} size={40} style={{display: 'inline-block', marginTop: 20}}>up 2.7% from 2025</Pill>
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{paddingLeft: 360, paddingTop: 110, paddingRight: 120}}>
      <div style={{transform: `scale(${sp(f, cx('ten') - 4)})`, transformOrigin: 'left top', fontFamily: HEAD, fontSize: 76, color: C.cream, lineHeight: 1.05}}>THE 10 MOST EXPENSIVE GIFTS<br />IN <span style={{color: C.gold}}>THE 12 DAYS OF CHRISTMAS</span></div>
      <div style={{display: 'flex', gap: 22, marginTop: 34}}>
        <Pill show={sp(f, cx('ten') + 12)} col={C.cream}>Ranked by PNC's 2026 price</Pill>
        <Pill show={sp(f, cx('ten') + 22)} col={C.mint}>Traditional prices · Dec 1, 2026</Pill>
      </div>
      <div style={{display: 'flex', gap: 40, marginTop: 60, alignItems: 'center'}}>
        <div style={{opacity: fade(f, cx('hens') - 4), display: 'flex', alignItems: 'center', gap: 18}}>
          <div style={{display: 'flex'}}>{[0, 1, 2].map((i) => <Bird key={i} s={90} />)}</div>
          <div>
            <div style={{fontFamily: HEAD, fontSize: 40, color: C.cream}}>Three French Hens</div>
            <div style={{fontFamily: HEAD, fontSize: 48, color: C.teal}}>$360 <span style={{fontFamily: BODY, fontSize: 26, color: C.muted}}>· misses the cut</span></div>
          </div>
        </div>
        <div style={{opacity: fade(f, cx('later') - 4), transform: `rotate(4deg)`, border: `5px dashed ${C.amber}`, borderRadius: 16, padding: '14px 30px', fontFamily: HEAD, fontSize: 44, color: C.amber}}>+ one more... later</div>
      </div>
    </AbsoluteFill>
  );
};

const Chapter: React.FC<{seg: number}> = ({seg}) => {
  const f = useCurrentFrame();
  const t0 = SEG[seg];
  const [a, b] = CH[seg];
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', background: 'rgba(5,8,15,.86)'}}>
      <svg width={120} height={140} style={{transform: `rotate(${Math.sin((f - t0) / 8) * 8}deg)`, transformOrigin: '50% 0%'}}>
        <rect x={50} y={0} width={20} height={20} fill={C.gold} />
        <circle cx={60} cy={78} r={56} fill={C.red} stroke={C.ink} strokeWidth={5} />
        <path d="M 12 70 Q 60 96 108 70" fill="none" stroke={C.gold} strokeWidth={8} />
      </svg>
      <div style={{opacity: fade(f, t0 + 4), fontFamily: BODY, fontWeight: 700, fontSize: 40, letterSpacing: 14, color: C.gold, marginTop: 22}}>{a}</div>
      <div style={{opacity: fade(f, t0 + 10), transform: `scale(${1.08 - 0.08 * sp(f, t0 + 10)})`, fontFamily: HEAD, fontSize: 110, color: C.cream, marginTop: 10}}>{b}</div>
    </AbsoluteFill>
  );
};

const Card: React.FC<{it: Item}> = ({it}) => {
  const f = useCurrentFrame();
  const t0 = SEG[it.seg];
  const a = sp(f, t0);
  const vt = cx('v' + it.rank);
  const v = interpolate(f, [vt - 6, vt + 26], [0, it.v], {...clamp, easing: (x) => 1 - Math.pow(1 - x, 3)});
  const up = it.chg.startsWith('+');
  return (
    <Tag w={1000} h={330} style={{left: 380, top: 108, opacity: a, transform: `translateY(${(1 - a) * 40}px) rotate(-1.5deg)`}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 24}}>
        <div style={{width: 110, height: 110, borderRadius: '50%', background: C.red, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: HEAD, fontSize: 52, color: '#fff', flexShrink: 0}}>#{it.rank}</div>
        <div>
          <div style={{fontFamily: HEAD, fontSize: it.name.length > 22 ? 54 : 62, color: C.ink, lineHeight: 1.05}}>{it.name}</div>
          <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 28, color: '#6b6257', marginTop: 4}}>Day {it.day} of the song · {it.qty} {it.unit}</div>
        </div>
      </div>
      <div style={{display: 'flex', alignItems: 'center', gap: 30, marginTop: 22, opacity: fade(f, vt - 4)}}>
        <div style={{fontFamily: HEAD, fontSize: 108, color: C.green, lineHeight: 1, fontVariantNumeric: 'tabular-nums'}}>{money(v)}</div>
        <div style={{opacity: fade(f, vt + 30), background: up ? C.red : '#e3ddd0', color: up ? '#fff' : C.ink, fontFamily: HEAD, fontSize: 34, padding: '8px 20px', borderRadius: 12, whiteSpace: 'nowrap'}}>{up ? it.chg + ' vs 2025' : 'unchanged'}</div>
      </div>
    </Tag>
  );
};

const Qty: React.FC<{it: Item}> = ({it}) => {
  const f = useCurrentFrame();
  const t0 = SEG[it.seg] + 8;
  const k = KIND[it.rank];
  const s = it.qty > 9 ? 78 : 92;
  return (
    <div style={{position: 'absolute', left: 360, top: 474, display: 'flex', alignItems: 'flex-end', gap: 2}}>
      {Array.from({length: it.qty}, (_, i) => (
        <div key={i} style={{transform: `scale(${sp(f, t0 + i * 3, 200)})`}}><Icon k={k} s={s} hop={k === 'person' ? Math.max(0, Math.sin((f - i * 5) / 6)) * 8 : 0} /></div>
      ))}
      {it.rank === 10 && <svg width={110} height={110} viewBox="0 0 100 100" style={{transform: `scale(${sp(f, t0, 200)})`}}>
        <rect x={44} y={50} width={12} height={46} fill="#7a5230" /><circle cx={50} cy={38} r={34} fill="#4c9a5b" stroke={C.ink} strokeWidth={4} />
        <path d="M 30 40 Q 28 54 36 56 Q 44 54 40 40 Z" fill="#d8c24a" stroke={C.ink} strokeWidth={3} />
      </svg>}
      <div style={{fontFamily: HEAD, fontSize: 44, color: C.cream, marginLeft: 16, marginBottom: 20}}>x {it.qty}</div>
    </div>
  );
};

const Extras: React.FC<{rank: number}> = ({rank}) => {
  const f = useCurrentFrame();
  const row = (children: React.ReactNode) => <div style={{position: 'absolute', left: 360, top: 616, display: 'flex', gap: 18, alignItems: 'center'}}>{children}</div>;
  if (rank === 10) return row(<>
    <Pill show={sp(f, cx('partr') - 4)} col={C.teal} size={30}>Partridge $20.18</Pill>
    <Pill show={sp(f, cx('tree') - 4)} col={C.mint} size={30}>Pear tree $410.00</Pill>
    <Pill show={sp(f, cx('nochg') - 4)} col={C.cream} size={30}>bird: no change</Pill>
    <Pill show={sp(f, cx('tree25') - 4)} col={C.coral} size={30}>tree: +2.5%</Pill>
  </>);
  if (rank === 6) return row(<>
    <Pill show={sp(f, cx('r325') - 4)} col={C.coral} size={32}>2025: rings jumped +32.5%</Pill>
    <Pill show={sp(f, cx('nomove') - 4)} col={C.mint} size={32}>2026: +0.0%</Pill>
  </>);
  if (rank === 4) return <>
    {row(<>
      <div style={{transform: `rotate(-3deg) scale(${sp(f, cx('big') - 4)})`, background: C.red, color: '#fff', fontFamily: HEAD, fontSize: 30, padding: '8px 20px', borderRadius: 12}}>BIGGEST RAISE OF 2026</div>
      <Pill show={sp(f, cx('perdrum') - 4)} col={C.amber} size={30}>about $370.83 a drummer (our math)</Pill>
    </>)}
    <div style={{position: 'absolute', left: 360, top: 690, display: 'flex', gap: 18}}>
      <Pill show={sp(f, cx('perf') - 4)} col={C.coral} size={26}>whole index: performers +3.3%</Pill>
      <Pill show={sp(f, cx('goods') - 4)} col={C.teal} size={26}>physical goods +1.6%</Pill>
    </div>
  </>;
  if (rank === 2) return row(<>
    <Pill show={sp(f, cx('perswan') - 4)} col={C.amber} size={30}>about $1,912.50 a swan (our math)</Pill>
    <Pill show={sp(f, cx('core') - 4)} col={C.mint} size={30}>Core index, no swans: {fade(f, cx('c395') - 4) > 0.5 ? '$39,595.74' : '...'}</Pill>
  </>);
  if (rank === 1) return row(<>
    <Pill show={sp(f, cx('perlord') - 4)} col={C.amber} size={30}>$1,700 a lord</Pill>
    <Pill show={sp(f, cx('p32') - 4)} col={C.coral} size={30}>lords: about 32% of the bill</Pill>
    <Pill show={sp(f, cx('p57') - 4)} col={C.red} size={30}>lords + swans: about 57%</Pill>
  </>);
  return null;
};

const ItemScene: React.FC<{i: number}> = ({i}) => {
  const f = useCurrentFrame();
  const it = ITEMS[i];
  const hl = it.rank === 1 && f >= cx('p57') - 4 ? [1, 2] : it.rank === 1 && f >= cx('p32') - 4 ? [1] : undefined;
  return (
    <>
      <Card it={it} />
      <Qty it={it} />
      <Extras rank={it.rank} />
      <Bill hl={hl} />
    </>
  );
};

const Twist: React.FC = () => {
  const f = useCurrentFrame();
  if (f < cx('onemaid') - 4) {
    return (
      <AbsoluteFill>
        <div style={{position: 'absolute', left: 360, top: 104, opacity: fade(f, cx('other') - 4), fontFamily: BODY, fontWeight: 700, fontSize: 36, letterSpacing: 6, color: C.amber}}>THE OTHER END OF THE LIST · THE CHEAPEST GIFT</div>
        <Tag w={1000} h={300} style={{left: 380, top: 170, transform: `rotate(1.5deg) scale(${sp(f, cx('maids') - 6)})`}}>
          <div style={{fontFamily: HEAD, fontSize: 62, color: C.ink}}>Eight Maids-a-Milking</div>
          <div style={{display: 'flex', alignItems: 'center', gap: 30, marginTop: 10}}>
            <div style={{fontFamily: HEAD, fontSize: 116, color: C.green, opacity: fade(f, cx('m156') - 4)}}>$156.16</div>
            <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 32, color: '#6b6257', opacity: fade(f, cx('m156') + 20)}}>for all eight<br />(+3.0% vs 2025)</div>
          </div>
        </Tag>
        <div style={{position: 'absolute', left: 380, top: 520, display: 'flex', alignItems: 'flex-end', gap: 4}}>
          {Array.from({length: 8}, (_, i) => <div key={i} style={{transform: `scale(${sp(f, cx('maids') + i * 3, 200)})`, display: 'flex', flexDirection: 'column', alignItems: 'center'}}><Person s={96} col={C.mint} /><Pail s={46} /></div>)}
        </div>
      </AbsoluteFill>
    );
  }
  const W = 700;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 360, top: 104, fontFamily: HEAD, fontSize: 60, color: C.cream}}>One milkmaid vs. one partridge</div>
      <div style={{position: 'absolute', left: 360, top: 200, width: 1100}}>
        {[['One milkmaid', 19.52, 'about $19.52', C.mint, 'person', cx('onemaid')], ['One partridge', 20.18, '$20.18', C.teal, 'bird', cx('less') - 20]].map(([l, v, lab, col, k, t]) => (
          <div key={l as string} style={{display: 'flex', alignItems: 'center', gap: 20, marginBottom: 30, opacity: fade(f, (t as number) - 4)}}>
            <div style={{width: 110}}>{k === 'person' ? <Person s={100} col={C.mint} /> : <Bird s={100} />}</div>
            <div>
              <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 32, color: C.cream}}>{l}</div>
              <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
                <div style={{width: ((v as number) / 20.18) * W * sp(f, (t as number) - 4, 90), height: 56, borderRadius: 10, background: col as string}} />
                <div style={{fontFamily: HEAD, fontSize: 50, color: col as string}}>{lab}</div>
              </div>
            </div>
          </div>
        ))}
        <div style={{opacity: fade(f, cx('onemaid') + 10), fontFamily: BODY, fontSize: 24, color: C.muted}}>milkmaid = $156.16 / 8 (our math)</div>
      </div>
      <Stamp show={sp(f, cx('less') - 4)} style={{left: 1400, top: 330}} size={36}>LESS THAN THE BIRD</Stamp>
      <div style={{position: 'absolute', left: 360, top: 560, width: 1080, display: 'flex', gap: 18, flexWrap: 'wrap'}}>
        <Pill show={sp(f, cx('usda') - 4)} col={C.amber} size={30}>New in 2026: maids priced with USDA wage growth</Pill>
        <Pill show={sp(f, cx('y2009') - 4)} col={C.cream} size={30}>not the federal minimum wage (unchanged since 2009)</Pill>
      </div>
    </AbsoluteFill>
  );
};

// 364 gifts: day d brings 1+2+...+d gifts
const AllGifts: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = SEG[19];
  const tot = interpolate(f, [cx('c223') - 6, cx('c223') + 40], [0, 223602.76], {...clamp, easing: (x) => 1 - Math.pow(1 - x, 3)});
  const dot = 14, gap = 2;
  const per = 5; // dots per row inside a day column
  let n = 0;
  const fillT = interpolate(f, [cx('g364') - 10, cx('g364') + 50], [0, 364], clamp);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 360, top: 100, opacity: fade(f, t0), fontFamily: BODY, fontWeight: 700, fontSize: 34, letterSpacing: 4, color: C.amber}}>IF TRUE LOVE BUYS THE WHOLE SONG</div>
      <div style={{position: 'absolute', left: 360, top: 150, display: 'flex', alignItems: 'baseline', gap: 26}}>
        <div style={{fontFamily: HEAD, fontSize: 64, color: C.cream, opacity: fade(f, cx('g364') - 4)}}>{Math.round(fillT)} gifts</div>
        <div style={{fontFamily: HEAD, fontSize: 110, color: C.mint, opacity: fade(f, cx('c223') - 6), fontVariantNumeric: 'tabular-nums'}}>{money(tot)}</div>
      </div>
      <div style={{position: 'absolute', left: 340, top: 290, display: 'flex', alignItems: 'flex-end', gap: 12}}>
        {Array.from({length: 12}, (_, d) => {
          const cnt = ((d + 1) * (d + 2)) / 2;
          const rows = Math.ceil(cnt / per);
          return (
            <div key={d} style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
              <div style={{display: 'flex', flexWrap: 'wrap-reverse', width: per * (dot + gap), height: rows * (dot + gap)}}>
                {Array.from({length: cnt}, (_, j) => { n++; const on = n <= fillT; return <div key={j} style={{width: dot, height: dot, margin: gap / 2, borderRadius: 3, background: on ? (j === 0 ? C.amber : C.red) : 'rgba(255,255,255,.08)'}} />; })}
              </div>
              <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 20, color: C.muted, marginTop: 6}}>day {d + 1}</div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 360, top: 690, display: 'flex', gap: 18}}>
        <Pill show={sp(f, cx('p12') - 4)} col={C.amber} size={30}>partridge x 12</Pill>
        <Pill show={sp(f, cx('l3') - 4)} col={C.coral} size={30}>lords x 3 (30 lords)</Pill>
        <Pill show={sp(f, cx('p21') - 4)} col={C.mint} size={30}>+2.1% vs 2025</Pill>
      </div>
      <Stamp show={sp(f, cx('cash') - 4)} col={C.mint} style={{left: 1060, top: 600}} size={44}>...OR THE CASH?</Stamp>
    </AbsoluteFill>
  );
};

const Recap: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = cx('rc');
  const W = 760;
  return (
    <AbsoluteFill style={{padding: '96px 120px 0 360px'}}>
      <div style={{fontFamily: HEAD, fontSize: 54, color: C.gold, marginBottom: 14}}>RECAP · PNC 2026 traditional prices</div>
      {[...ITEMS].reverse().map((it, i) => {
        const k = KIND[it.rank];
        const dim = f >= cx('four5') - 4 && it.rank <= 5 && k !== 'person';
        const hi = f >= cx('four5') - 4 && it.rank <= 5 && k === 'person';
        return (
          <div key={it.rank} style={{display: 'flex', alignItems: 'center', height: 56, opacity: sp(f, t0 + 6 + i * 6)}}>
            <div style={{width: 60, fontFamily: HEAD, fontSize: 26, color: C.gold}}>#{it.rank}</div>
            <div style={{width: 300, fontFamily: BODY, fontWeight: 700, fontSize: 26, color: C.cream}}>{SHORT[it.rank]}</div>
            <div style={{width: (it.v / 17000) * W, height: 38, borderRadius: 8, background: KCOL[k], opacity: dim ? 0.45 : 1, outline: hi ? `4px solid ${C.cream}` : 'none'}} />
            <div style={{fontFamily: HEAD, fontSize: 26, color: C.cream, marginLeft: 14}}>{it.price.replace('.00', '')}</div>
          </div>
        );
      })}
      <div style={{display: 'flex', gap: 20, marginTop: 18}}>
        <Pill show={sp(f, cx('cpi') - 4)} col={C.coral} size={32}>US prices (CPI), Nov: +3.7%</Pill>
        <Pill show={sp(f, cx('song27') - 4)} col={C.mint} size={32}>The song: +2.7%</Pill>
        <Pill show={sp(f, cx('band') - 4)} col={C.amber} size={32}>Drummers +8.4% · Pipers +7.3%</Pill>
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
      <div style={{opacity: sp(f, t0 + 30), marginTop: 30, background: C.gold, color: C.bg, fontFamily: HEAD, fontSize: 44, padding: '14px 38px', borderRadius: 22}}>Tell us in the comments</div>
      <div style={{opacity: sp(f, cx('follow') - 4), marginTop: 30, fontFamily: HEAD, fontSize: 60, color: C.amber, transform: 'rotate(-2deg)'}}>"Follow the money."</div>
      <div style={{transform: `scale(${sp(f, cx('subscribe') - 4)})`, marginTop: 24, background: C.red, color: '#fff', fontFamily: HEAD, fontSize: 54, padding: '14px 42px', borderRadius: 22}}>SUBSCRIBE</div>
      <div style={{opacity: sp(f, cx('subscribe') + 20), marginTop: 22, fontFamily: BODY, fontWeight: 700, fontSize: 36, color: C.mint}}>{data.cta.next}</div>
      <div style={{opacity: sp(f, cx('next') - 4), marginTop: 14, fontFamily: BODY, fontWeight: 700, fontSize: 32, color: C.cream}}>Next Tuesday: the 10 states paying the most for gas this Christmas</div>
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
  else if (segIdx === 17 || segIdx === 18) scene = <Twist />;
  else if (segIdx === 19) scene = <AllGifts />;
  else if (segIdx === 20) { scene = <Recap />; src = SRC_CPI; }
  else if (segIdx >= 21) scene = <CTA />;
  else if (segIdx === 9) scene = <><ItemScene i={4} /><Receipt cur={4} /></>;
  else if (cur >= 0) scene = <><ItemScene key={cur} i={cur} /><Receipt cur={cur} /></>;
  if (inChapter) src = '';
  const push = 1 + 0.025 * interpolate(f, [SEG[segIdx], SEG[segIdx] + fr(8)], [0, 1], clamp);
  const heroLine = T.who[segIdx] === 'hero' && f < fr(T.segEnd[segIdx]) + 6;
  const pose = segIdx <= 2 ? 'shock_shock' : segIdx === 12 ? 'cheer_happy' : segIdx === 16 ? 'shock_shock' : segIdx === 17 || segIdx === 18 ? 'think_worry' : segIdx === 19 ? 'shrug_smile' : segIdx >= 21 ? (segIdx === 22 ? 'wave_happy' : 'point_talk') : 'stand_smile';
  const showHero = !inChapter && segIdx !== 20;
  return (
    <AbsoluteFill>
      <Background />
      <AbsoluteFill style={{transform: `scale(${push})`}}>{scene}</AbsoluteFill>
      {segIdx === 9 && <AbsoluteFill style={{background: 'rgba(5,8,15,.55)'}} />}
      {inChapter && <Chapter seg={segIdx} />}
      {showHero && (heroLine
        ? <Hero key={`h${segIdx}`} pose={segIdx === 1 ? 'shock_shock' : segIdx === 18 ? 'shrug_talk' : segIdx === 22 ? 'point_talk' : 'wave_talk'} x={segIdx === 9 ? 760 : 1690} y={segIdx === 9 ? 940 : 1020} h={segIdx === 9 ? 400 : 520} from={SEG[segIdx]} flip={segIdx !== 9} />
        : <Hero pose={pose} x={170} y={1070} h={segIdx === 0 ? 380 : 300} flip={pose.startsWith('point')} />)}
      {segIdx === 9 && <div style={{position: 'absolute', left: 980, top: 700, transform: `scale(${sp(f, SEG[9] + 20)})`, background: C.red, color: '#fff', fontFamily: HEAD, fontSize: 44, padding: '12px 34px', borderRadius: 16}}>SUBSCRIBE</div>}
      <Brand />
      <Captions />
      {src && <Source text={src} />}
      <Audio src={staticFile('vo.mp3')} />
    </AbsoluteFill>
  );
};

export const Thumb: React.FC = () => (
  <AbsoluteFill>
    <AbsoluteFill style={{background: 'radial-gradient(circle at 60% 40%, #7a4a1c, #13263f 58%, #08111f 100%)'}} />
    <div style={{position: 'absolute', left: 50, top: 40, width: 760}}>
      <div style={{fontFamily: HEAD, fontSize: 84, color: C.cream, lineHeight: 1}}>10 LORDS =</div>
      <div style={{display: 'inline-block', marginTop: 20, background: C.red, color: '#fff', fontFamily: HEAD, fontSize: 170, lineHeight: 1, padding: '8px 28px', borderRadius: 22, transform: 'rotate(-3deg)', border: `6px solid ${C.ink}`}}>$17,000</div>
    </div>
    <div style={{position: 'absolute', left: 60, top: 420, display: 'flex', gap: 2}}>
      {Array.from({length: 10}, (_, i) => <div key={i} style={{transform: `translateY(${i % 2 ? -26 : 0}px)`}}><Person s={84} /></div>)}
    </div>
    <div style={{position: 'absolute', left: 70, top: 560, display: 'flex', alignItems: 'center', gap: 14}}>
      <Pail s={96} />
      <div style={{fontFamily: HEAD, fontSize: 64, color: C.mint}}>8 maids: $156?!</div>
    </div>
    <Img src={staticFile('sprites/hero_shock_shock.png')} style={{position: 'absolute', right: 10, bottom: -8, height: 300, width: 180}} />
  </AbsoluteFill>
);

export const Root: React.FC = () => (
  <>
    <Composition id="Top10" component={Top10} durationInFrames={END} fps={FPS} width={1920} height={1080} />
    <Composition id="Thumb" component={Thumb} durationInFrames={1} fps={FPS} width={1280} height={720} />
  </>
);
