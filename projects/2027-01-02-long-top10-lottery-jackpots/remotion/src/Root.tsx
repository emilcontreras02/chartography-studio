// Chartography: The 10 biggest lottery jackpots in US history (Jan 2, 2027). Documentary v5 Top 10, "game-show stage" look.
// Content: ../top10.json (copied to data.json); voice timing: timing.json (+ x cues from ../cues.py).
// No lottery logos and no winners: games are plain text, tickets and balls are generic, places are states only.
import React from 'react';
import {AbsoluteFill, Audio, Composition, Img, interpolate, spring, staticFile, useCurrentFrame} from 'remotion';
import '@fontsource/archivo-black/latin-400.css';
import '@fontsource/fira-sans/latin-400.css';
import '@fontsource/fira-sans/latin-700.css';
import D from './data.json';
import T from './timing.json';

const C = {ink: '#0b0f16', bg: '#0e1b2e', panel: '#14283c', cream: '#f6f1e7', muted: '#afb8c6', slate: '#5c7392', mint: '#3fd6a0', amber: '#f2b544', coral: '#ff8a65', red: '#d7263d', teal: '#0f3a44', gold: '#ffd36b'};
const HEAD = "'Archivo Black', sans-serif";
const BODY = "'Fira Sans', sans-serif";
const FPS = 30;
const fr = (s: number) => Math.round(s * FPS);
const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
type Item = {rank: number; game: string; when: string; where: string; adv: number; cash: number; tickets: number; seg: number};
const data = D as unknown as {items: Item[]; cta: {question: string; next: string}};
const ITEMS = [...data.items].sort((a, b) => b.rank - a.rank); // 10 -> 1
const BYCASH = [...data.items].sort((a, b) => b.cash - a.cash);
const SEG = T.seg.map(fr);
const END = fr(T.dur + 2.0);
const X = (T as unknown as {x: Record<string, number>}).x;
const cx = (k: string) => fr(X[k]);
const sp = (f: number, from: number, stiff = 140) => spring({frame: f - from, fps: FPS, config: {damping: 14, stiffness: stiff}});
const fade = (f: number, from: number, len = 10) => interpolate(f, [from - 3, from + len], [0, 1], clamp);
const ease = (x: number) => 1 - Math.pow(1 - x, 3);
const SHORT: Record<string, string> = {'South Carolina': 'S. Carolina', 'CA · FL · TN': 'CA/FL/TN', 'Missouri · Texas': 'MO/TX'};
const sh = (w: string) => SHORT[w] || w;
const advLabel = (v: number) => (v === 2.04 ? '$2.04B' : v === 1.35 ? '$1.35B' : `$${v.toFixed(3)}B`);
const cashLabel = (m: number) => `$${m % 1 === 0 ? m.toFixed(0) : m.toFixed(1)}M`;
const SRC = 'Sources: Wikipedia, "Lottery jackpot records" (Dec 14, 2026) · Powerball.com all-time list via IndyStar (Dec 27, 2026) · advertised = annuity, before taxes';
const SRC_6 = 'Sources: Wikipedia, "Lottery jackpot records" (Dec 14, 2026) · CNN Business (Nov 5, 2022) · payment steps = illustration';
const SRC_1 = 'Sources: Wikipedia, "Lottery jackpot records" (Dec 14, 2026) · IRS 24% minimum withholding · $758M = our math, before the final tax bill';
const SRC_R = 'Sources: Wikipedia (Dec 14, 2026) · IndyStar (Dec 27, 2026) · totals and cash ranking = our math';
const SRC_N = 'Sources: Powerball.com (as of Dec 30, 2026) · Fed range 4.00-4.25% after Dec 9, 2026 (Trend & Ticker, Dec 23) · Wikipedia (Dec 14, 2026)';
const CH: Record<number, [string, string]> = {3: ['PART ONE', 'The Billboard'], 8: ['PART TWO', 'The Promise'], 11: ['PART THREE', 'The Climb'], 15: ['PART FOUR', 'The Record']};

// ---------- generic pieces (no logos) ----------
const Ball: React.FC<{n: number | string; r?: number; col?: string; style?: React.CSSProperties}> = ({n, r = 40, col = C.cream, style}) => (
  <div style={{position: 'absolute', width: r * 2, height: r * 2, borderRadius: r, background: `radial-gradient(circle at 35% 30%, #ffffff, ${col} 55%, #8a8f99 100%)`, border: `4px solid ${C.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: HEAD, fontSize: r * 0.8, color: C.ink, ...style}}>{n}</div>
);

const Ticket: React.FC<{w?: number; game: string; line2?: string; col?: string; torn?: boolean; style?: React.CSSProperties}> = ({w = 300, game, line2, col = C.gold, torn, style}) => {
  const h = w * 0.5;
  return (
    <div style={{position: 'absolute', width: w, height: h, ...style}}>
      <div style={{position: 'absolute', inset: 0, background: `linear-gradient(135deg, ${col}, #e89a2a)`, border: `5px solid ${C.ink}`, borderRadius: 14, clipPath: torn ? 'polygon(0 0, 100% 0, 92% 18%, 100% 36%, 91% 55%, 100% 74%, 93% 100%, 0 100%)' : undefined}}>
        <div style={{position: 'absolute', left: w * 0.06, top: h * 0.1, fontFamily: HEAD, fontSize: w * 0.09, color: C.ink}}>{game.toUpperCase()}</div>
        <div style={{position: 'absolute', left: w * 0.06, top: h * 0.36, display: 'flex', gap: w * 0.025}}>
          {[7, 19, 23, 41, 56].map((n) => <div key={n} style={{width: w * 0.1, height: w * 0.1, borderRadius: w * 0.05, border: `3px solid ${C.ink}`, background: '#fff8e6'}} />)}
          <div style={{width: w * 0.1, height: w * 0.1, borderRadius: w * 0.05, border: `3px solid ${C.ink}`, background: C.coral}} />
        </div>
        {line2 && <div style={{position: 'absolute', left: w * 0.06, bottom: h * 0.08, fontFamily: BODY, fontWeight: 700, fontSize: w * 0.065, color: C.ink}}>{line2}</div>}
      </div>
    </div>
  );
};

const Background: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 108%, #6b4a14 0%, ${C.teal} 38%, #07131d 100%)`}}>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        {Array.from({length: 7}, (_, i) => {
          const a = -60 + i * 20 + 4 * Math.sin((f + i * 40) / 60);
          return <polygon key={i} points={`960,1180 ${960 + Math.tan((a - 5) * Math.PI / 180) * 1300},-100 ${960 + Math.tan((a + 5) * Math.PI / 180) * 1300},-100`} fill={C.gold} opacity={0.035} />;
        })}
        {Array.from({length: 26}, (_, i) => (
          <circle key={i} cx={(i * 337 + f * (0.3 + (i % 3) * 0.2)) % 1960 - 20} cy={90 + (i * 191) % 820} r={3 + (i % 4)} fill={i % 5 === 0 ? C.coral : C.cream} opacity={0.08 + 0.06 * Math.sin((f + i * 23) / 30)} />
        ))}
        {/* stage floor */}
        <ellipse cx={960} cy={1110} rx={1100} ry={120} fill="#05101a" opacity={0.6} />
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
  <div style={{position: 'absolute', bottom: 14, left: 60, right: 60, textAlign: 'center', fontFamily: BODY, fontSize: 19, color: C.muted, opacity: 0.9}}>{text}</div>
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
        return <span key={i} style={{display: 'inline-block', margin: '0 5px', padding: '0 8px', borderRadius: 10, background: on ? C.gold : 'transparent', color: on ? C.bg : '#fff', WebkitTextStroke: on ? '0px' : `8px ${C.bg}`}}>{w[0] as string}</span>;
      })}
    </div>
  );
};

const Pill: React.FC<{show: number; col: string; children: React.ReactNode; size?: number; style?: React.CSSProperties}> = ({show, col, children, size = 30, style}) => (
  <div style={{opacity: Math.min(1, show), transform: `translateY(${(1 - Math.min(1, show)) * 24}px)`, border: `4px solid ${col}`, color: col, borderRadius: 18, padding: '8px 22px', fontFamily: BODY, fontWeight: 700, fontSize: size, background: 'rgba(10,24,36,.92)', whiteSpace: 'nowrap', ...style}}>{children}</div>
);
const Stamp: React.FC<{show: number; children: React.ReactNode; col?: string; size?: number; style?: React.CSSProperties}> = ({show, children, col = C.red, size = 40, style}) => (
  <div style={{position: 'absolute', transform: `rotate(-5deg) scale(${1.6 - 0.6 * Math.min(1, show)})`, opacity: Math.min(1, show), border: `6px solid ${col}`, color: col, fontFamily: HEAD, fontSize: size, padding: '6px 22px', borderRadius: 10, background: 'rgba(7,19,29,.9)', whiteSpace: 'nowrap', ...style}}>{children}</div>
);

// ---------- billboard with marquee bulbs ----------
const Billboard: React.FC<{text: string; w?: number; h?: number; show?: number; sub?: string; style?: React.CSSProperties}> = ({text, w = 760, h = 230, show = 1, sub, style}) => {
  const f = useCurrentFrame();
  const n = Math.floor((w + h) / 34);
  const bulbs = Array.from({length: n * 2}, (_, i) => {
    const p = i / (n * 2);
    const per = 2 * (w + h);
    let d = p * per; let x = 0, y = 0;
    if (d < w) { x = d; y = 0; } else if ((d -= w) < h) { x = w; y = d; } else if ((d -= h) < w) { x = w - d; y = h; } else { d -= w; x = 0; y = h - d; }
    return {x, y, on: (i + Math.floor(f / 4)) % 3 !== 0};
  });
  return (
    <div style={{position: 'absolute', width: w, height: h, opacity: Math.min(1, show), transform: `scale(${0.9 + 0.1 * Math.min(1, show)})`, transformOrigin: 'left center', ...style}}>
      <div style={{position: 'absolute', inset: 0, background: '#1b0f05', border: `6px solid ${C.ink}`, borderRadius: 18, boxShadow: `0 0 60px rgba(255,211,107,.25)`}} />
      {bulbs.map((b, i) => <div key={i} style={{position: 'absolute', left: b.x - 7, top: b.y - 7, width: 14, height: 14, borderRadius: 7, background: b.on ? C.gold : '#5a4320', boxShadow: b.on ? `0 0 10px ${C.gold}` : 'none'}} />)}
      <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
        {sub && <div style={{fontFamily: BODY, fontWeight: 700, fontSize: h * 0.13, letterSpacing: 6, color: C.cream, opacity: 0.85}}>{sub}</div>}
        <div style={{fontFamily: HEAD, fontSize: h * 0.48, color: C.gold, lineHeight: 1, textShadow: `0 0 24px rgba(255,211,107,.55)`, fontVariantNumeric: 'tabular-nums'}}>{text}</div>
      </div>
    </div>
  );
};

// ---------- billboard vs cash bars ----------
const MAXM = 2040;
const Bars: React.FC<{it: Item; tAdv: number; tCash: number; top?: number; w?: number}> = ({it, tAdv, tCash, top = 560, w = 900}) => {
  const f = useCurrentFrame();
  const a = interpolate(f, [tAdv - 6, tAdv + 20], [0, 1], {...clamp, easing: ease});
  const c = interpolate(f, [tCash - 6, tCash + 20], [0, 1], {...clamp, easing: ease});
  const rows: [string, number, string, string, number][] = [
    ['BILLBOARD', it.adv * 1000, C.gold, advLabel(it.adv), a],
    ['CASH VALUE', it.cash, C.mint, it.tickets > 1 ? `${cashLabel(it.cash)} total` : cashLabel(it.cash), c],
  ];
  return (
    <div style={{position: 'absolute', left: 380, top, width: w + 200}}>
      {rows.map(([l, v, col, lab, p]) => (
        <div key={l} style={{display: 'flex', alignItems: 'center', height: 92, opacity: p > 0 ? 1 : 0.25}}>
          <div style={{width: 210, fontFamily: BODY, fontWeight: 700, fontSize: 26, color: C.cream, letterSpacing: 2}}>{l}</div>
          <div style={{width: (v / MAXM) * (w - 260) * p, height: 58, background: col, borderRadius: 10, border: `4px solid ${C.ink}`}} />
          <div style={{fontFamily: HEAD, fontSize: 38, color: col, marginLeft: 16, opacity: p}}>{lab}</div>
        </div>
      ))}
    </div>
  );
};

// ---------- persistent leaderboard (right) ----------
const Ladder: React.FC<{cur: number}> = ({cur}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', right: 34, top: 96, width: 430, background: 'rgba(7,17,26,.95)', border: `5px solid ${C.gold}`, borderRadius: 14, padding: '14px 16px'}}>
      <div style={{fontFamily: HEAD, fontSize: 24, textAlign: 'center', letterSpacing: 2, color: C.cream}}>BIGGEST US JACKPOTS</div>
      <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 17, textAlign: 'center', color: C.muted, marginBottom: 8}}>advertised jackpot · Powerball + Mega Millions</div>
      {ITEMS.map((it, i) => {
        const shown = f >= cx('v' + it.rank) - 4;
        const active = i === cur;
        return (
          <div key={it.rank} style={{display: 'flex', alignItems: 'center', height: 56, padding: '0 10px', borderRadius: 8, background: active ? C.gold : 'transparent', color: active ? C.bg : C.cream}}>
            <div style={{fontFamily: HEAD, fontSize: 22, width: 52}}>#{it.rank}</div>
            <div style={{fontWeight: 700, fontFamily: BODY, fontSize: 20, flex: 1, whiteSpace: 'nowrap'}}>{shown ? `${sh(it.where)} '${it.when.slice(-2)}` : '? ? ? ? ?'}</div>
            <div style={{fontFamily: HEAD, fontSize: 22, color: active ? C.bg : C.gold}}>{shown ? advLabel(it.adv) : ''}</div>
          </div>
        );
      })}
    </div>
  );
};

// ---------- scenes ----------
const ColdOpen: React.FC = () => {
  const f = useCurrentFrame();
  const v = interpolate(f, [cx('adv0') - 8, cx('adv0') + 26], [0, 2.04], {...clamp, easing: ease});
  const it = ITEMS[9];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 380, top: 104, opacity: fade(f, 2), fontFamily: BODY, fontWeight: 700, fontSize: 36, letterSpacing: 6, color: C.gold}}>NOVEMBER 7, 2022 · POWERBALL</div>
      <div style={{position: 'absolute', left: 380, top: 156, opacity: fade(f, cx('tech')), fontFamily: BODY, fontWeight: 700, fontSize: 30, color: C.muted}}>technical problems push the drawing to the next morning</div>
      {[3, 17, 29, 44, 61].map((n, i) => <Ball key={n} n={n} r={44} col={i === 4 ? C.coral : C.cream} style={{left: 1460 + (i % 3) * 120, top: 130 + Math.floor(i / 3) * 110 + interpolate(f, [8 + i * 6, 26 + i * 6], [-500, 0], {...clamp, easing: ease})}} />)}
      <Ticket w={330} game="Powerball" line2="1 ticket · California" style={{left: 1480, top: 400, opacity: fade(f, cx('ticket') - 4), transform: `rotate(${-6 + 2 * Math.sin(f / 20)}deg)`}} />
      <Billboard text={v < 0.01 ? '$?' : `$${v.toFixed(2)}B`} sub="ADVERTISED JACKPOT" show={fade(f, cx('adv0') - 10)} style={{left: 380, top: 230}} />
      <Bars it={it} tAdv={cx('adv0')} tCash={cx('half0')} top={560} />
      <Stamp show={sp(f, cx('half0') + 6)} col={C.red} style={{left: 400, top: 780}} size={40}>LESS THAN HALF</Stamp>
      <div style={{position: 'absolute', left: 860, top: 792, opacity: fade(f, cx('tax0') - 4), fontFamily: BODY, fontWeight: 700, fontStyle: 'italic', fontSize: 34, color: C.coral}}>...and that's before taxes</div>
    </AbsoluteFill>
  );
};

const Intro: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{paddingLeft: 380, paddingTop: 110, paddingRight: 120}}>
      <div style={{transform: `scale(${sp(f, cx('list') - 4)})`, transformOrigin: 'left top', fontFamily: HEAD, fontSize: 78, color: C.cream, lineHeight: 1.05}}>THE 10 BIGGEST<br /><span style={{color: C.gold}}>LOTTERY JACKPOTS</span><br />IN US HISTORY</div>
      <div style={{display: 'flex', gap: 22, marginTop: 34}}>
        <Pill show={sp(f, cx('one') - 4)} col={C.gold}>One measure: the advertised jackpot</Pill>
        <Pill show={sp(f, cx('bb') - 4)} col={C.cream}>= the billboard number</Pill>
      </div>
      <div style={{display: 'flex', gap: 22, marginTop: 22}}>
        <Pill show={sp(f, cx('src') - 4)} col={C.muted} size={26}>Wikipedia record list + Powerball.com all-time list</Pill>
      </div>
      <Stamp show={sp(f, cx('again') - 4)} col={C.mint} style={{left: 860, top: 690}} size={38}>THEN: RANKED BY REAL CASH</Stamp>
    </AbsoluteFill>
  );
};

const Chapter: React.FC<{seg: number}> = ({seg}) => {
  const f = useCurrentFrame();
  const t0 = SEG[seg];
  const [a, b] = CH[seg];
  const n = {3: 1, 8: 2, 11: 3, 15: 4}[seg] as number;
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', background: 'rgba(4,10,15,.9)'}}>
      <div style={{position: 'relative', width: 300, height: 110}}>
        {[0, 1, 2].map((i) => <Ball key={i} n={i === 1 ? n : ''} r={i === 1 ? 52 : 38} col={i === 1 ? C.gold : C.cream} style={{left: [10, 98, 210][i], top: (i === 1 ? 0 : 20) + interpolate(f, [t0 + i * 3, t0 + 14 + i * 3], [-300, 0], {...clamp, easing: ease})}} />)}
      </div>
      <div style={{opacity: fade(f, t0 + 4), fontFamily: BODY, fontWeight: 700, fontSize: 40, letterSpacing: 14, color: C.gold, marginTop: 26}}>{a}</div>
      <div style={{opacity: fade(f, t0 + 10), transform: `scale(${1.08 - 0.08 * sp(f, t0 + 10)})`, fontFamily: HEAD, fontSize: 104, color: C.cream, marginTop: 10}}>{b}</div>
    </AbsoluteFill>
  );
};

const Card: React.FC<{it: Item}> = ({it}) => {
  const f = useCurrentFrame();
  const t0 = SEG[it.seg];
  const a = sp(f, t0);
  const vt = cx('v' + it.rank);
  const v = interpolate(f, [vt - 8, vt + 22], [0, it.adv], {...clamp, easing: ease});
  return (
    <div style={{position: 'absolute', left: 380, top: 108, width: 1020, opacity: a, transform: `translateY(${(1 - a) * 40}px)`}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
        <div style={{background: C.gold, color: C.bg, fontFamily: HEAD, fontSize: 46, padding: '2px 18px', borderRadius: 12}}>#{it.rank}</div>
        <div style={{fontFamily: HEAD, fontSize: 58, color: C.cream, lineHeight: 1.05}}>{it.game}</div>
      </div>
      <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 28, color: C.muted, marginTop: 8}}>{it.when} · {it.where} · {it.tickets === 1 ? '1 winning ticket' : `${it.tickets} winning tickets`}</div>
      <Billboard text={vt > f + 8 ? '$?' : (v >= it.adv - 0.0005 ? advLabel(it.adv) : `$${v.toFixed(3)}B`)} w={620} h={190} show={fade(f, vt - 10)} style={{left: 0, top: 130}} />
    </div>
  );
};

// #7: sticky note "remember"
const Remember: React.FC = () => {
  const f = useCurrentFrame();
  const s = sp(f, cx('keep') - 4);
  return (
    <div style={{position: 'absolute', left: 1080, top: 300, width: 280, padding: '18px 20px', background: C.gold, color: C.ink, border: `4px solid ${C.ink}`, transform: `rotate(5deg) scale(${s})`, fontFamily: BODY, fontWeight: 700, fontSize: 30, lineHeight: 1.2, boxShadow: '0 12px 20px rgba(0,0,0,.4)'}}>
      REMEMBER:<br /><span style={{fontFamily: HEAD, fontSize: 44}}>$877.8M</span><br />cash
    </div>
  );
};

// #6: the promise - 30 growing payments + 3 tickets
const Promise30: React.FC = () => {
  const f = useCurrentFrame();
  const phaseB = f >= cx('pile') - 4;
  if (!phaseB) {
    return (
      <div style={{position: 'absolute', left: 380, top: 560, width: 1040}}>
        <div style={{display: 'flex', gap: 30}}>
          {['California', 'Florida', 'Tennessee'].map((s, i) => (
            <div key={s} style={{position: 'relative', width: 300, height: 220, opacity: sp(f, cx('three') + i * 6)}}>
              <Ticket w={300} game="Powerball" line2={s} style={{left: 0, top: 0, transform: `rotate(${(i - 1) * 4}deg)`}} />
              <div style={{position: 'absolute', left: 20, top: 166, fontFamily: HEAD, fontSize: 34, color: C.mint, opacity: fade(f, cx('each6') - 4)}}>$327.8M cash</div>
            </div>
          ))}
        </div>
        <Stamp show={sp(f, cx('first') - 4)} col={C.gold} style={{left: 0, top: -112}} size={30}>FIRST US JACKPOT OVER $1 BILLION</Stamp>
      </div>
    );
  }
  const shown = interpolate(f, [cx('pay30') - 4, cx('p5') + 10], [0, 30], clamp);
  return (
    <div style={{position: 'absolute', left: 380, top: 520, width: 1040}}>
      <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 26, color: C.muted}}>THE BILLBOARD NUMBER = 30 YEARLY PAYMENTS OVER 29 YEARS, EACH 5% BIGGER <span style={{color: C.slate}}>(shape = illustration)</span></div>
      <div style={{display: 'flex', alignItems: 'flex-end', gap: 6, height: 200, marginTop: 10, borderBottom: `4px solid ${C.slate}`}}>
        {Array.from({length: 30}, (_, i) => <div key={i} style={{width: 27, height: 40 * Math.pow(1.05, i) * (i < shown ? 1 : 0), background: i < shown ? C.gold : 'transparent', border: `3px solid ${C.ink}`, borderBottom: 'none', borderRadius: '4px 4px 0 0'}} />)}
      </div>
      <div style={{display: 'flex', gap: 16, marginTop: 18, flexWrap: 'wrap'}}>
        <Pill show={sp(f, cx('annu') - 4)} col={C.cream} size={26}>the lottery buys an annuity to pay it</Pill>
        <Pill show={sp(f, cx('rates') - 4)} col={C.coral} size={26}>higher rates = bigger promise, same cash</Pill>
      </div>
      <div style={{display: 'flex', gap: 16, marginTop: 14}}>
        <Pill show={sp(f, cx('p61') - 4)} col={C.gold} size={26}>2016: billboard only 61% above the cash</Pill>
        <Pill show={sp(f, cx('c6') - 4)} col={C.mint} size={26}>$983.5M cash in the pot</Pill>
      </div>
      <Stamp show={sp(f, cx('almost') - 4)} col={C.mint} style={{left: 660, top: -250}} size={28}>ALMOST THE RECORD</Stamp>
    </div>
  );
};

// #4: biggest gap meter
const GapMeter: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [cx('x228') - 6, cx('x228') + 24], [0, 1], {...clamp, easing: ease});
  return (
    <div style={{position: 'absolute', left: 380, top: 800, display: 'flex', alignItems: 'center', gap: 24, opacity: fade(f, cx('x228') - 6)}}>
      <div style={{fontFamily: HEAD, fontSize: 70, color: C.coral}}>{(1 + 1.28 * p).toFixed(2)}x</div>
      <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 28, color: C.cream}}>billboard ÷ cash <span style={{color: C.muted}}>(our math)</span></div>
      <Stamp show={sp(f, cx('gap') - 4)} col={C.red} style={{left: 640, top: -10}} size={30}>BIGGEST GAP ON THE LIST</Stamp>
    </div>
  );
};

// #3: two tickets
const TwoTickets: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: 1050, top: 300, width: 400}}>
      {['Missouri', 'Texas'].map((s, i) => <Ticket key={s} w={230} game="Powerball" line2={s} style={{left: i * 110, top: i * 105, opacity: sp(f, cx('two') + i * 8), transform: `rotate(${i ? 6 : -6}deg)`}} />)}
      <div style={{position: 'absolute', left: -670, top: 500, fontFamily: HEAD, fontSize: 34, color: C.mint, opacity: fade(f, cx('c3') - 4), whiteSpace: 'nowrap'}}>$410.3M cash each</div>
    </div>
  );
};

// #2: Christmas Eve tag
const Xmas: React.FC = () => {
  const f = useCurrentFrame();
  return <Stamp show={sp(f, cx('xmas') - 4)} col={C.mint} style={{left: 1060, top: 300}} size={34}>CHRISTMAS EVE 2025</Stamp>;
};

// #1: cash, then withholding
const Withhold: React.FC = () => {
  const f = useCurrentFrame();
  const W = 860;
  const c = interpolate(f, [cx('c1') - 6, cx('c1') + 20], [0, 1], {...clamp, easing: ease});
  const w = interpolate(f, [cx('irs') - 4, cx('irs') + 18], [0, 1], {...clamp, easing: ease});
  return (
    <div style={{position: 'absolute', left: 380, top: 560, width: 1060}}>
      <div style={{display: 'flex', alignItems: 'center', height: 90}}>
        <div style={{width: 210, fontFamily: BODY, fontWeight: 700, fontSize: 26, color: C.cream, letterSpacing: 2}}>BILLBOARD</div>
        <div style={{width: W * fade(f, cx('v1') - 6, 20), height: 58, background: C.gold, borderRadius: 10, border: `4px solid ${C.ink}`}} />
        <div style={{fontFamily: HEAD, fontSize: 38, color: C.gold, marginLeft: 16, opacity: fade(f, cx('v1'))}}>$2.04B</div>
      </div>
      <div style={{display: 'flex', alignItems: 'center', height: 90}}>
        <div style={{width: 210, fontFamily: BODY, fontWeight: 700, fontSize: 26, color: C.cream, letterSpacing: 2}}>CASH VALUE</div>
        <div style={{display: 'flex', width: W * (997.6 / 2040) * c, height: 58, border: `4px solid ${C.ink}`, borderRadius: 10, overflow: 'hidden'}}>
          <div style={{flex: 1 - 0.24 * w, background: C.mint}} />
          <div style={{flex: 0.24 * w, background: C.coral}} />
        </div>
        <div style={{fontFamily: HEAD, fontSize: 38, color: C.mint, marginLeft: 16, opacity: c}}>$997.6M</div>
      </div>
      <div style={{display: 'flex', gap: 16, marginTop: 16}}>
        <Pill show={sp(f, cx('irs') - 4)} col={C.coral} size={26}>IRS withholds 24%</Pill>
        <Pill show={sp(f, cx('net') - 4)} col={C.mint} size={26}>about $758M left (our math)</Pill>
        <Pill show={sp(f, cx('final') - 4)} col={C.muted} size={26}>before the final tax bill</Pill>
      </div>
    </div>
  );
};

const ItemScene: React.FC<{i: number}> = ({i}) => {
  const it = ITEMS[i];
  const f = useCurrentFrame();
  const r = it.rank;
  let special: React.ReactNode = <Bars it={it} tAdv={cx('v' + r)} tCash={cx('c' + r)} />;
  if (r === 6) special = <Promise30 />;
  if (r === 1) special = <Withhold />;
  return (
    <>
      <Card it={it} />
      {special}
      {r === 10 && <Stamp show={sp(f, cx('half10') - 4)} col={C.red} style={{left: 980, top: 760}} size={34}>LESS THAN HALF</Stamp>}
      {r === 7 && <Remember />}
      {r === 4 && <GapMeter />}
      {r === 3 && <TwoTickets />}
      {r === 2 && <Xmas />}
    </>
  );
};

// recap: billboard order vs cash order
const Recap: React.FC = () => {
  const f = useCurrentFrame();
  const phase = f >= cx('y26') - 4 ? 2 : f >= cx('rerank') - 4 ? 1 : 0;
  if (phase === 2) {
    return (
      <AbsoluteFill>
        <div style={{position: 'absolute', left: 380, top: 110, width: 1100}}>
          <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 28, color: C.muted, letterSpacing: 4}}>AND 2026?</div>
          <div style={{display: 'flex', gap: 18, marginTop: 14}}>
            <Pill show={sp(f, cx('y26'))} col={C.gold} size={30}>2026's biggest: $1.04B · Illinois · August</Pill>
            <Pill show={sp(f, cx('n15') - 4)} col={C.cream} size={30}>#15 all-time</Pill>
          </div>
        </div>
        <div style={{position: 'absolute', left: 380, top: 330, fontFamily: BODY, fontWeight: 700, fontSize: 26, color: C.muted, opacity: fade(f, cx('dec30') - 4), letterSpacing: 3}}>POWERBALL · AS OF DEC 30, 2026</div>
        <Billboard text="$146M" sub="ADVERTISED" w={460} h={180} show={fade(f, cx('m146') - 6)} style={{left: 380, top: 380}} />
        <div style={{position: 'absolute', left: 880, top: 410, opacity: fade(f, cx('m613') - 4)}}>
          <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 26, color: C.cream, letterSpacing: 3}}>CASH VALUE</div>
          <div style={{fontFamily: HEAD, fontSize: 96, color: C.mint, lineHeight: 1}}>$61.3M</div>
        </div>
        <div style={{position: 'absolute', left: 380, top: 640, display: 'flex', gap: 18}}>
          <Pill show={sp(f, cx('fed') - 4)} col={C.coral} size={28}>Fed raised rates Dec 9, 2026 (to 4.00-4.25%)</Pill>
        </div>
        <Stamp show={sp(f, cx('up') - 4)} col={C.gold} style={{left: 560, top: 760}} size={32}>RATES UP = BILLBOARD UP</Stamp>
      </AbsoluteFill>
    );
  }
  const k = (l: Item[]) => l;
  const ROWH = 66;
  const moved = (r: number) => r === 6 || r === 7 || r === 4;
  const delay = (r: number) => (r === 6 ? cx('jump') : r === 7 ? cx('sc') : r === 4 ? cx('fall') : cx('rerank') + 10);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 380, top: 96, display: 'flex', gap: 40, alignItems: 'baseline'}}>
        <div style={{fontFamily: HEAD, fontSize: 40, color: C.cream}}>ALL 10 ADDED UP</div>
        <div style={{fontFamily: HEAD, fontSize: 60, color: C.gold, opacity: fade(f, cx('s16') - 4)}}>$16.1B <span style={{fontSize: 26, fontFamily: BODY}}>billboard</span></div>
        <div style={{fontFamily: HEAD, fontSize: 60, color: C.mint, opacity: fade(f, cx('s82') - 4)}}>$8.2B <span style={{fontSize: 26, fontFamily: BODY}}>cash</span></div>
      </div>
      <Stamp show={sp(f, cx('rough') - 4)} col={C.red} style={{left: 1460, top: 90}} size={30}>ROUGHLY HALF</Stamp>
      <div style={{position: 'absolute', left: 380, top: 200, width: 1460}}>
        <div style={{display: 'flex', gap: 120}}>
          <div style={{width: 560}}>
            <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 24, color: C.gold, letterSpacing: 3, marginBottom: 6}}>BY BILLBOARD</div>
            {k(ITEMS).slice().reverse().map((it, i) => (
              <div key={it.rank} style={{height: ROWH, display: 'flex', alignItems: 'center', gap: 14, fontFamily: BODY, fontWeight: 700, fontSize: 26, color: moved(it.rank) && phase === 1 ? C.cream : C.muted}}>
                <div style={{fontFamily: HEAD, width: 50, color: C.gold}}>#{i + 1}</div>
                <div style={{flex: 1}}>{it.where} {it.when.slice(-4)}</div>
                <div style={{fontFamily: HEAD, color: C.gold}}>{advLabel(it.adv)}</div>
              </div>
            ))}
          </div>
          <div style={{width: 560, opacity: fade(f, cx('rerank') - 4)}}>
            <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 24, color: C.mint, letterSpacing: 3, marginBottom: 6}}>BY CASH VALUE (our math)</div>
            {BYCASH.map((it, i) => {
              const s = sp(f, delay(it.rank) - 4);
              const mv = sp(f, cx('rerank') + 6, 60);
              const from = it.rank - 1; // billboard row index
              const dy = (from - i) * ROWH * (1 - Math.min(1, mv));
              const tot = it.cash;
              return (
                <div key={it.rank} style={{height: ROWH, display: 'flex', alignItems: 'center', gap: 14, transform: `translateY(${dy}px)`, fontFamily: BODY, fontWeight: 700, fontSize: 26, color: moved(it.rank) ? '#fff' : C.cream, background: moved(it.rank) && s > 0.5 ? (it.rank === 4 ? 'rgba(255,138,101,.25)' : 'rgba(63,214,160,.22)') : 'transparent', borderRadius: 8, padding: '0 8px'}}>
                  <div style={{fontFamily: HEAD, width: 50, color: C.mint}}>#{i + 1}</div>
                  <div style={{flex: 1}}>{it.where} {it.when.slice(-4)}</div>
                  <div style={{fontFamily: HEAD, color: C.mint}}>{cashLabel(+tot.toFixed(1))}</div>
                  {moved(it.rank) && <div style={{fontFamily: HEAD, fontSize: 24, color: it.rank === 4 ? C.coral : C.mint, opacity: s}}>{it.rank === 4 ? '▼' : '▲'}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const CTA: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{alignItems: 'center', paddingTop: 110, textAlign: 'center'}}>
      <div style={{opacity: fade(f, cx('promise') - 4), fontFamily: HEAD, fontSize: 54, color: C.gold}}>The billboard is a promise.</div>
      <div style={{opacity: fade(f, cx('prize') - 4), fontFamily: HEAD, fontSize: 54, color: C.mint, marginTop: 6}}>The cash is the prize.</div>
      <div style={{transform: `scale(${sp(f, cx('q') - 4)})`, fontFamily: HEAD, fontSize: 64, color: C.cream, maxWidth: 1300, lineHeight: 1.1, marginTop: 34}}>{data.cta.question}</div>
      <div style={{opacity: sp(f, cx('tell') - 4), marginTop: 26, background: C.gold, color: C.bg, fontFamily: HEAD, fontSize: 40, padding: '12px 36px', borderRadius: 22}}>Tell us in the comments</div>
      <div style={{opacity: sp(f, cx('follow') - 4), marginTop: 24, fontFamily: HEAD, fontSize: 54, color: C.mint, transform: 'rotate(-2deg)'}}>"Follow the money."</div>
      <div style={{transform: `scale(${sp(f, cx('subscribe') - 4)})`, marginTop: 18, background: C.red, color: '#fff', fontFamily: HEAD, fontSize: 50, padding: '12px 42px', borderRadius: 22}}>SUBSCRIBE</div>
      <div style={{opacity: sp(f, cx('subscribe') + 20), marginTop: 16, fontFamily: BODY, fontWeight: 700, fontSize: 32, color: C.mint}}>{data.cta.next}</div>
      <div style={{opacity: sp(f, cx('next') - 4), marginTop: 10, fontFamily: BODY, fontWeight: 700, fontSize: 30, color: C.cream}}>Next Tuesday: the prices that jumped the most in 2026</div>
      <div style={{opacity: sp(f, cx('nia') - 4), marginTop: 10, fontFamily: BODY, fontWeight: 700, fontSize: 24, color: C.muted}}>This is not advice. The odds are terrible.</div>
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
  else if (segIdx === 18) { scene = <Recap />; src = f >= cx('y26') - 4 ? SRC_N : SRC_R; }
  else if (segIdx >= 19) { scene = <CTA />; src = ''; }
  else if (segIdx === 10) scene = <><Card it={ITEMS[4]} /><Ladder cur={4} /></>;
  else if (cur >= 0) {
    scene = <><ItemScene key={cur} i={cur} /><Ladder cur={cur} /></>;
    const r = ITEMS[cur].rank;
    src = r === 6 ? SRC_6 : r === 1 ? SRC_1 : SRC;
  }
  if (inChapter) src = '';
  const push = 1 + 0.025 * interpolate(f, [SEG[segIdx], SEG[segIdx] + fr(8)], [0, 1], clamp);
  const heroLine = T.who[segIdx] === 'hero' && f < fr(T.segEnd[segIdx]) + 6;
  const pose = segIdx <= 2 ? 'shock_shock' : segIdx === 7 ? 'think_talk' : segIdx === 9 ? 'think_worry' : segIdx === 13 ? 'shock_shock' : segIdx === 17 ? 'shock_shock' : segIdx === 18 ? 'point_smile' : segIdx >= 19 ? (segIdx === 21 ? 'wave_happy' : 'point_talk') : 'stand_smile';
  const showHero = !inChapter;
  return (
    <AbsoluteFill>
      <Background />
      <AbsoluteFill style={{transform: `scale(${push})`}}>{scene}</AbsoluteFill>
      {segIdx === 10 && <AbsoluteFill style={{background: 'rgba(4,10,15,.6)'}} />}
      {inChapter && <Chapter seg={segIdx} />}
      {showHero && (heroLine
        ? <Hero key={`h${segIdx}`} pose={segIdx === 1 ? 'shock_shock' : segIdx === 20 ? 'point_talk' : 'wave_talk'} x={segIdx === 10 ? 760 : 1690} y={segIdx === 10 ? 940 : 1020} h={segIdx === 10 ? 400 : 420} from={SEG[segIdx]} flip={segIdx !== 10} />
        : <Hero pose={pose} x={170} y={1070} h={segIdx === 0 ? 380 : 300} flip={pose.startsWith('point')} />)}
      {segIdx === 10 && <div style={{position: 'absolute', left: 980, top: 700, transform: `scale(${sp(f, SEG[10] + 20)})`, background: C.red, color: '#fff', fontFamily: HEAD, fontSize: 44, padding: '12px 34px', borderRadius: 16}}>SUBSCRIBE</div>}
      <Brand />
      <Captions />
      {src && <Source text={src} />}
      <Audio src={staticFile('vo.mp3')} />
    </AbsoluteFill>
  );
};

export const Thumb: React.FC = () => (
  <AbsoluteFill>
    <AbsoluteFill style={{background: 'radial-gradient(circle at 40% 80%, #8a5a12, #0f3a44 55%, #05101a 100%)'}} />
    <div style={{position: 'absolute', left: 44, top: 40}}>
      <div style={{position: 'relative', display: 'inline-block', fontFamily: HEAD, fontSize: 96, color: '#fff', lineHeight: 1, textShadow: '0 6px 0 rgba(0,0,0,.5)'}}>
        $2.04 BILLION
        <div style={{position: 'absolute', left: -10, right: -10, top: '46%', height: 14, background: C.red, transform: 'rotate(-6deg)', borderRadius: 7, boxShadow: '0 3px 0 rgba(0,0,0,.5)'}} />
      </div>
      <div style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: 26}}>
        <div style={{fontFamily: HEAD, fontSize: 70, color: C.gold}}>→</div>
        <div style={{background: C.red, color: '#fff', fontFamily: HEAD, fontSize: 112, padding: '0 22px', borderRadius: 16, lineHeight: 1.15, border: `5px solid ${C.ink}`}}>$997.6M</div>
      </div>
      <div style={{fontFamily: BODY, fontWeight: 700, fontStyle: 'italic', fontSize: 56, color: C.gold, marginTop: 18, transform: 'rotate(-3deg)', textShadow: '0 4px 0 rgba(0,0,0,.6)'}}>and THEN taxes?</div>
    </div>
    <Ticket w={360} game="Jackpot" torn style={{left: 520, top: 470, transform: 'rotate(-12deg)'}} />
    <Img src={staticFile('sprites/hero_shock_shock.png')} style={{position: 'absolute', right: 10, bottom: -8, height: 340, width: 204}} />
  </AbsoluteFill>
);

export const Root: React.FC = () => (
  <>
    <Composition id="Top10" component={Top10} durationInFrames={END} fps={FPS} width={1920} height={1080} />
    <Composition id="Thumb" component={Thumb} durationInFrames={1} fps={FPS} width={1280} height={720} />
  </>
);
