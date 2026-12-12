// Chartography: The 10 public companies holding the most bitcoin (Dec 15, 2026). Documentary v5 Top 10, vault / trading-desk look.
// Content: ../top10.json (copied to data.json); voice timing: timing.json (+ x cues from ../cues.py).
import React from 'react';
import {AbsoluteFill, Audio, Composition, Img, interpolate, spring, staticFile, useCurrentFrame} from 'remotion';
import '@fontsource/archivo-black/latin-400.css';
import '@fontsource/fira-sans/latin-400.css';
import '@fontsource/fira-sans/latin-700.css';
import D from './data.json';
import T from './timing.json';

const C = {ink: '#0b1220', bg: '#0e1b2e', panel: '#16283f', cream: '#f6f1e7', muted: '#afb8c6', slate: '#5c7392', mint: '#3fd6a0', amber: '#f2b544', coral: '#ff8a65', red: '#e63946', gold: '#e9b949', goldD: '#b7862a'};
const HEAD = "'Archivo Black', sans-serif";
const BODY = "'Fira Sans', sans-serif";
const FPS = 30;
const fr = (s: number) => Math.round(s * FPS);
const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
type Item = {rank: number; name: string; tag: string; btc: number; label: string; seg: number};
const data = D as unknown as {title: string[]; valueLabel: string; items: Item[]; source: string; price: number; cta: {question: string; next: string}};
const ITEMS = [...data.items].sort((a, b) => b.rank - a.rank); // 10 -> 1
const SEG = T.seg.map(fr);
const END = fr(T.dur + 2.0);
const X = (T as unknown as {x: Record<string, number>}).x;
const cx = (k: string) => fr(X[k]);
const sp = (f: number, from: number, stiff = 140) => spring({frame: f - from, fps: FPS, config: {damping: 14, stiffness: stiff}});
const fade = (f: number, from: number, len = 10) => interpolate(f, [from - 3, from + len], [0, 1], clamp);
const num = (v: number) => Math.round(v).toLocaleString('en-US');
const SRC_BT = data.source;
const SRC_CRASH = 'Sources: Reuters via Global Banking & Finance (Dec 7, 2026) · BitcoinTreasuries.net (Dec 9, 2026)';
const SRC_MSTR = 'Sources: BitcoinTreasuries.net (Dec 9, 2026) · FinanceFeeds, Strategy SEC filing of Dec 7, 2026 · value at $48,060 per BTC, our math';
const SRC_COST = 'Sources: TokenPost (avg. purchase costs, Dec 3, 2026) · FinanceFeeds (Dec 7, 2026) · BitcoinTreasuries.net (Dec 9) · % = our math · not investment advice';
const CH: Record<number, [string, string]> = {3: ['CHAPTER ONE', 'Under a Billion'], 11: ['CHAPTER TWO', 'The Photo Finish'], 15: ['CHAPTER THREE', 'The Biggest Bet'], 17: ['CHAPTER FOUR', 'The Early Buyers']};

// ---------- shared pieces ----------
const Background: React.FC = () => {
  const f = useCurrentFrame();
  const tick = 'BTC  $48,060  ·  DEC 9, 2026  ·  PUBLIC COMPANIES HOLD 1,238,995 BTC  ·  ';
  const off = (f * 2) % 1400;
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 40%, #1b2f4c 0%, ${C.bg} 55%, #070e1a 100%)`}}>
      <svg width={1920} height={1080} style={{position: 'absolute', opacity: 0.07}}>
        {Array.from({length: 25}, (_, i) => <line key={'v' + i} x1={i * 80} y1={0} x2={i * 80} y2={1080} stroke={C.cream} strokeWidth={1} />)}
        {Array.from({length: 14}, (_, i) => <line key={'h' + i} x1={0} y1={i * 80} x2={1920} y2={i * 80} stroke={C.cream} strokeWidth={1} />)}
      </svg>
      <div style={{position: 'absolute', top: 0, left: 0, right: 0, height: 30, background: 'rgba(0,0,0,.35)', overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: -off, top: 4, whiteSpace: 'nowrap', fontFamily: BODY, fontWeight: 700, fontSize: 18, letterSpacing: 2, color: C.gold, opacity: 0.7}}>{tick.repeat(6)}</div>
      </div>
    </AbsoluteFill>
  );
};

const Coin: React.FC<{size: number; crack?: number; style?: React.CSSProperties}> = ({size, crack = 0, style}) => (
  <svg width={size} height={size} viewBox="0 0 200 200" style={style}>
    <circle cx={100} cy={100} r={96} fill={C.goldD} />
    <circle cx={100} cy={96} r={92} fill={C.gold} />
    <circle cx={100} cy={96} r={74} fill="none" stroke={C.goldD} strokeWidth={6} />
    <text x={100} y={130} textAnchor="middle" fontFamily={HEAD} fontSize={96} fill={C.goldD}>B</text>
    <rect x={84} y={40} width={8} height={18} fill={C.goldD} /><rect x={104} y={40} width={8} height={18} fill={C.goldD} />
    <rect x={84} y={134} width={8} height={18} fill={C.goldD} /><rect x={104} y={134} width={8} height={18} fill={C.goldD} />
    {crack > 0 && <path d="M 118 6 L 104 52 L 124 86 L 96 124 L 116 160 L 102 196" stroke={C.ink} strokeWidth={7} fill="none" strokeLinejoin="round"
      strokeDasharray={260} strokeDashoffset={260 * (1 - crack)} />}
  </svg>
);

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
  <div style={{position: 'absolute', top: 46, left: 60, fontFamily: HEAD, fontSize: 26, letterSpacing: 4, color: C.cream, opacity: 0.85}}>
    CHART<span style={{color: C.amber}}>OGRAPHY</span>
  </div>
);
const Source: React.FC<{text: string}> = ({text}) => (
  <div style={{position: 'absolute', bottom: 16, left: 60, right: 60, textAlign: 'center', fontFamily: BODY, fontSize: 20, color: C.muted, opacity: 0.9}}>{text}</div>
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
    <div style={{position: 'absolute', top: 950, left: 300, right: 300, textAlign: 'center', fontFamily: HEAD, fontSize: 44, color: '#fff', WebkitTextStroke: `8px ${C.bg}`, paintOrder: 'stroke fill'}}>
      {ch.map((w, i) => {
        const on = t >= (w[1] as number) && (i === ch.length - 1 || t < (ch[i + 1][1] as number));
        return <span key={i} style={{display: 'inline-block', margin: '0 5px', padding: '0 8px', borderRadius: 10, background: on ? C.gold : 'transparent', color: on ? C.bg : '#fff', WebkitTextStroke: on ? '0px' : `8px ${C.bg}`}}>{w[0] as string}</span>;
      })}
    </div>
  );
};

const Pill: React.FC<{show: number; col: string; children: React.ReactNode; size?: number; style?: React.CSSProperties}> = ({show, col, children, size = 36, style}) => (
  <div style={{opacity: Math.min(1, show), transform: `translateY(${(1 - Math.min(1, show)) * 24}px)`, border: `4px solid ${col}`, color: col, borderRadius: 18, padding: '10px 24px', fontFamily: BODY, fontWeight: 700, fontSize: size, background: C.panel, ...style}}>{children}</div>
);

// ---------- scenes ----------
const ColdOpen: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = cx('big');
  const v = interpolate(f, [t0 - 6, t0 + 36], [0, 853000], {...clamp, easing: (x) => 1 - Math.pow(1 - x, 3)});
  if (f < cx('dec5') - 4) {
    const s1 = sp(f, cx('x35') - 2, 90);
    return (
      <AbsoluteFill style={{paddingLeft: 380, paddingTop: 110}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 40}}>
          <Coin size={200} style={{transform: `scale(${sp(f, 0)}) rotate(${(1 - sp(f, 0)) * -90}deg)`}} />
          <div>
            <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 36, letterSpacing: 5, color: C.amber}}>ONE COMPANY OWNS</div>
            <div style={{fontFamily: HEAD, fontSize: 150, color: C.mint, lineHeight: 1, fontVariantNumeric: 'tabular-nums'}}>{num(v)}</div>
            <div style={{fontFamily: HEAD, fontSize: 50, color: C.cream}}>BITCOIN</div>
          </div>
        </div>
        <div style={{marginTop: 60, width: 1300, opacity: fade(f, cx('x35') - 2)}}>
          {[['#1 alone', 853000, C.mint], ['The next nine combined', 240551, C.slate]].map(([l, n, col]) => (
            <div key={l as string} style={{display: 'flex', alignItems: 'center', gap: 20, marginBottom: 16}}>
              <div style={{width: 360, fontFamily: BODY, fontWeight: 700, fontSize: 32, color: C.cream}}>{l}</div>
              <div style={{width: ((n as number) / 853000) * 700 * s1, height: 60, borderRadius: 10, background: col as string}} />
              <div style={{fontFamily: HEAD, fontSize: 38, color: col as string}}>{num(n as number)}</div>
            </div>
          ))}
          <div style={{opacity: fade(f, cx('x35') + 20), fontFamily: HEAD, fontSize: 46, color: C.amber, marginTop: 6}}>About 3.5x <span style={{fontFamily: BODY, fontSize: 26, color: C.muted}}>(our math)</span></div>
        </div>
      </AbsoluteFill>
    );
  }
  const d = cx('dec5');
  return (
    <AbsoluteFill style={{paddingLeft: 380, paddingTop: 110}}>
      <div style={{opacity: fade(f, d), fontFamily: BODY, fontWeight: 700, fontSize: 40, letterSpacing: 6, color: C.amber}}>WEEKEND OF DECEMBER 5, 2026</div>
      <div style={{display: 'flex', alignItems: 'center', gap: 40, marginTop: 20}}>
        <Coin size={230} crack={interpolate(f, [cx('low41') - 6, cx('low41') + 14], [0, 1], clamp)} />
        <div style={{transform: `scale(${sp(f, cx('low41') - 4)})`, transformOrigin: 'left center'}}>
          <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 32, color: C.muted}}>bitcoin's low</div>
          <div style={{fontFamily: HEAD, fontSize: 130, color: C.coral, lineHeight: 1}}>$40,953</div>
          <div style={{opacity: fade(f, cx('jan24')), fontFamily: HEAD, fontSize: 40, color: C.cream, marginTop: 6}}>lowest since January 2024</div>
        </div>
        <svg width={120} height={220} style={{opacity: fade(f, cx('low41'))}}><path d="M 60 10 L 60 170 M 20 130 L 60 180 L 100 130" stroke={C.red} strokeWidth={18} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </div>
      <div style={{display: 'flex', gap: 24, marginTop: 50, flexWrap: 'wrap', width: 1420}}>
        <Pill show={sp(f, cx('ai') - 4)} col={C.amber} size={32}>Selloff began Dec 3: warnings AI could help crack encryption</Pill>
        <Pill show={sp(f, cx('down45') - 4)} col={C.coral} size={32}>Down about 45% in 2026</Pill>
        <Pill show={sp(f, cx('etf') - 4)} col={C.coral} size={32}>Nearly $7B pulled from bitcoin ETFs in a month</Pill>
      </div>
    </AbsoluteFill>
  );
};

const Intro: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = SEG[2];
  return (
    <AbsoluteFill style={{alignItems: 'center', paddingTop: 140, textAlign: 'center'}}>
      <div style={{transform: `scale(${sp(f, cx('ten') - 4)})`, fontFamily: HEAD, fontSize: 84, color: C.cream, lineHeight: 1.05, maxWidth: 1500}}>THE 10 PUBLIC COMPANIES<br />HOLDING THE <span style={{color: C.gold}}>MOST BITCOIN</span></div>
      <div style={{display: 'flex', gap: 26, marginTop: 50}}>
        <Pill show={sp(f, cx('ten') + 10)} col={C.cream}>Ranked by coins held</Pill>
        <Pill show={sp(f, cx('btt') - 4)} col={C.mint}>BitcoinTreasuries.net</Pill>
        <Pill show={sp(f, cx('p48') - 4)} col={C.gold}>Valued at $48,060 per BTC · Dec 9</Pill>
      </div>
      <div style={{opacity: fade(f, t0 + 30), marginTop: 50, transform: 'rotate(-3deg)', border: `5px solid ${C.red}`, color: C.red, fontFamily: HEAD, fontSize: 44, padding: '8px 26px', borderRadius: 12}}>NOT INVESTMENT ADVICE</div>
    </AbsoluteFill>
  );
};

const Chapter: React.FC<{seg: number}> = ({seg}) => {
  const f = useCurrentFrame();
  const t0 = SEG[seg];
  const [a, b] = CH[seg];
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', background: 'rgba(5,8,15,.85)'}}>
      <Coin size={110} style={{transform: `rotateY(${interpolate(f, [t0, t0 + 30], [180, 0], clamp)}deg)`}} />
      <div style={{opacity: fade(f, t0 + 4), fontFamily: BODY, fontWeight: 700, fontSize: 40, letterSpacing: 14, color: C.gold, marginTop: 26}}>{a}</div>
      <div style={{opacity: fade(f, t0 + 10), transform: `scale(${1.08 - 0.08 * sp(f, t0 + 10)})`, fontFamily: HEAD, fontSize: 120, color: C.cream, marginTop: 10}}>{b}</div>
    </AbsoluteFill>
  );
};

const Vault: React.FC<{cur: number}> = ({cur}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', right: 40, top: 96, width: 380}}>
      <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 22, letterSpacing: 4, color: C.gold, marginBottom: 10}}>THE VAULT · BTC HELD</div>
      {ITEMS.map((it, i) => {
        const shown = f >= SEG[it.seg];
        const active = i === cur;
        return (
          <div key={it.rank} style={{display: 'flex', alignItems: 'center', height: 58, marginBottom: 7, borderRadius: 10, padding: '0 14px',
            background: active ? C.gold : shown ? C.panel : 'rgba(255,255,255,0.04)', border: `2px solid ${active ? C.gold : 'rgba(233,185,73,.25)'}`}}>
            <div style={{fontFamily: HEAD, fontSize: 24, width: 60, color: active ? C.bg : C.gold}}>#{it.rank}</div>
            <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 22, color: active ? C.bg : C.cream, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', flex: 1}}>{shown ? (it.rank === 9 ? 'Trump Media' : it.name) : '? ? ?'}</div>
            {shown && <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 20, color: active ? C.bg : C.muted}}>{it.rank === 1 ? '853K' : (it.btc / 1000).toFixed(1) + 'K'}</div>}
          </div>
        );
      })}
    </div>
  );
};

// coin-stack bars for ranks 10..2 (same scale, 0..45,000 BTC)
const Stacks: React.FC<{cur: number}> = ({cur}) => {
  const f = useCurrentFrame();
  const MX = 45000, H = 300;
  return (
    <div style={{position: 'absolute', left: 340, top: 560, width: 1080, height: H + 70}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: H, height: 4, background: C.slate}} />
      {ITEMS.slice(0, 9).map((it, i) => {
        if (i > cur) return null;
        const s = i === cur ? sp(f, cx('v' + it.rank) - 4, 90) : 1;
        const h = (it.btc / MX) * H * s;
        const active = i === cur;
        return (
          <div key={it.rank} style={{position: 'absolute', left: i * 118, top: H - h, width: 90, height: h, borderRadius: '8px 8px 0 0',
            background: `repeating-linear-gradient(0deg, ${active ? C.gold : C.goldD} 0 14px, ${active ? '#f7d27a' : '#8f6a22'} 14px 17px)`, opacity: active ? 1 : 0.75}}>
            <div style={{position: 'absolute', top: h + 10, left: -10, width: 110, textAlign: 'center', fontFamily: HEAD, fontSize: 22, color: active ? C.gold : C.muted}}>#{it.rank}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 0, top: H + 44, fontFamily: BODY, fontSize: 22, color: C.muted}}>bitcoin held, same scale (0 to 45,000) · #1 is off this chart</div>
    </div>
  );
};

const Card: React.FC<{it: Item; t0: number}> = ({it, t0}) => {
  const f = useCurrentFrame();
  const a = sp(f, t0);
  const vt = cx('v' + it.rank);
  const hide = it.rank === 7 && f < vt - 10;
  const v = interpolate(f, [vt - 6, vt + 26], [0, it.btc], {...clamp, easing: (x) => 1 - Math.pow(1 - x, 3)});
  return (
    <div style={{position: 'absolute', left: 340, top: 100, width: 1080, opacity: a, transform: `translateY(${(1 - a) * 40}px)`}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 28}}>
        <div style={{width: 150, height: 150, borderRadius: 24, background: C.gold, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: HEAD, fontSize: 84, color: C.bg}}>#{it.rank}</div>
        <div style={{flex: 1}}>
          <div style={{fontFamily: HEAD, fontSize: it.name.length > 22 ? 54 : 78, color: C.cream, lineHeight: 1.05}}>{hide ? 'A rocket company?' : it.name}</div>
          <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 32, color: C.muted, marginTop: 6, opacity: hide ? 0 : 1}}>{it.tag}</div>
        </div>
      </div>
      <div style={{display: 'flex', alignItems: 'baseline', gap: 24, marginTop: 34, opacity: fade(f, vt - 4)}}>
        <div style={{fontFamily: HEAD, fontSize: 120, color: C.mint, lineHeight: 1, fontVariantNumeric: 'tabular-nums'}}>{num(v)}</div>
        <div style={{fontFamily: HEAD, fontSize: 40, color: C.cream}}>BTC</div>
        <div style={{opacity: fade(f, vt + 40), fontFamily: HEAD, fontSize: 46, color: C.gold, marginLeft: 20}}>{it.label}</div>
      </div>
    </div>
  );
};

const ItemScene: React.FC<{i: number; hideStacks?: boolean}> = ({i, hideStacks}) => {
  const f = useCurrentFrame();
  const it = ITEMS[i];
  return (
    <>
      <Card it={it} t0={SEG[it.seg]} />
      {it.rank === 7 && <div style={{position: 'absolute', left: 1000, top: 470, opacity: fade(f, cx('keep')), transform: `rotate(-3deg)`, fontFamily: HEAD, fontSize: 38, color: C.amber}}>keep this name in mind</div>}
      {it.rank === 5 && <div style={{position: 'absolute', left: 1000, top: 520, transform: `rotate(-4deg) scale(${sp(f, cx('billion1') - 4)})`, background: C.red, color: '#fff', fontFamily: HEAD, fontSize: 36, padding: '8px 22px', borderRadius: 12}}>FIRST $1B+ STASH</div>}
      {it.rank === 2 && <div style={{position: 'absolute', left: 340, top: 460, display: 'flex', gap: 16}}>
        <Pill show={sp(f, cx('each21') - 4)} col={C.gold} size={30}>#4, #3, #2: about $2.1B each</Pill>
        <Pill show={sp(f, cx('gap210') - 4)} col={C.coral} size={30}>210 coins apart</Pill>
      </div>}
      {!hideStacks && <Stacks cur={Math.min(i, 8)} />}
    </>
  );
};

const Bar: React.FC<{label: string; v: number; max: number; w: number; col: string; s: number; val: string}> = ({label, v, max, w, col, s, val}) => (
  <div style={{marginBottom: 22}}>
    <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 32, color: C.cream, marginBottom: 6}}>{label}</div>
    <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
      <div style={{width: Math.max(8, (v / max) * w * s), height: 70, borderRadius: 12, background: col}} />
      <div style={{fontFamily: HEAD, fontSize: 56, color: col, opacity: s}}>{val}</div>
    </div>
  </div>
);

const NumberOne: React.FC = () => {
  const f = useCurrentFrame();
  const vt = cx('v1');
  if (f < cx('paid64') - 4) {
    const v = interpolate(f, [vt - 6, vt + 36], [0, 853000], {...clamp, easing: (x) => 1 - Math.pow(1 - x, 3)});
    const p = interpolate(f, [cx('pct69') - 4, cx('pct69') + 30], [0, 0.688], clamp);
    const R = 120, L = 2 * Math.PI * R;
    return (
      <AbsoluteFill style={{paddingLeft: 360, paddingTop: 110}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 28}}>
          <div style={{width: 150, height: 150, borderRadius: 24, background: C.gold, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: HEAD, fontSize: 84, color: C.bg}}>#1</div>
          <div>
            <div style={{fontFamily: HEAD, fontSize: 84, color: C.cream, lineHeight: 1}}>Strategy</div>
            <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 32, color: C.muted}}>formerly MicroStrategy · US</div>
          </div>
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 70, marginTop: 40}}>
          <div style={{opacity: fade(f, vt - 4)}}>
            <div style={{fontFamily: HEAD, fontSize: 140, color: C.mint, lineHeight: 1, fontVariantNumeric: 'tabular-nums'}}>{num(v)}</div>
            <div style={{fontFamily: HEAD, fontSize: 40, color: C.cream}}>BTC</div>
            <div style={{opacity: fade(f, cx('worth41') - 4), fontFamily: HEAD, fontSize: 52, color: C.gold, marginTop: 18}}>worth about $41.0B <span style={{fontFamily: BODY, fontSize: 26, color: C.muted}}>at $48,060</span></div>
          </div>
          <div style={{position: 'relative', width: 300, height: 300, opacity: fade(f, cx('pct69') - 4)}}>
            <svg width={300} height={300}><circle cx={150} cy={150} r={R} stroke={C.slate} strokeWidth={42} fill="none" />
              <circle cx={150} cy={150} r={R} stroke={C.mint} strokeWidth={42} fill="none" strokeDasharray={`${L * p} ${L}`} transform="rotate(-90 150 150)" /></svg>
            <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: HEAD, fontSize: 62, color: C.mint}}>69%</div>
            <div style={{position: 'absolute', top: 306, left: -40, width: 380, textAlign: 'center', fontFamily: BODY, fontWeight: 700, fontSize: 24, color: C.muted}}>of all BTC held by public companies</div>
          </div>
        </div>
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{paddingLeft: 360, paddingTop: 100, paddingRight: 120}}>
      <div style={{fontFamily: HEAD, fontSize: 60, color: C.cream, marginBottom: 26}}>Strategy's bitcoin: paid vs. worth now</div>
      <Bar label="Paid (853,000 BTC)" v={64.32} max={64.32} w={950} col={C.slate} s={sp(f, cx('paid64') - 4, 90)} val="$64.32B" />
      <Bar label="Worth at $48,060 (Dec 9)" v={41.0} max={64.32} w={950} col={C.mint} s={sp(f, cx('paid64') + 20, 90)} val="about $41.0B" />
      <div style={{display: 'flex', gap: 24, alignItems: 'center', marginTop: 10}}>
        <Pill show={sp(f, cx('avg75') - 4)} col={C.gold} size={32}>Average cost: $75,409 a coin</Pill>
        <div style={{transform: `rotate(-4deg) scale(${sp(f, cx('under23') - 4)})`, background: C.red, color: '#fff', fontFamily: HEAD, fontSize: 64, padding: '8px 26px', borderRadius: 14}}>-$23B</div>
        <Pill show={sp(f, cx('pct36') - 4)} col={C.coral} size={32}>about 36% below cost (our math)</Pill>
      </div>
      <div style={{opacity: fade(f, cx('more500') - 4), marginTop: 30, fontFamily: HEAD, fontSize: 42, color: C.amber}}>+500 BTC bought Nov 30 to Dec 6 <span style={{fontFamily: BODY, fontSize: 28, color: C.muted}}>(about $24.1M)</span></div>
    </AbsoluteFill>
  );
};

// cost basis vs. today's price on one axis ($25K..$95K)
const Early: React.FC = () => {
  const f = useCurrentFrame();
  const LO = 25000, HI = 95000, W = 1150, x0 = 360;
  const px = (v: number) => ((v - LO) / (HI - LO)) * W;
  const rows: [string, number, string, string, string][] = [
    ['Tesla (#11) · 11,509 BTC', 33539, '+43%', C.mint, 'tc'],
    ['SpaceX (#7) · 18,712 BTC', 35325, '+36%', C.mint, 'sx'],
    ['Strategy (#1) · 853,000 BTC', 75409, '-36%', C.coral, 'mp'],
    ['Metaplanet (#4) · 44,000 BTC', 88551, '-46%', C.coral, 'mp'],
  ];
  const pX = px(48060);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: x0, top: 96, fontFamily: HEAD, fontSize: 58, color: C.cream}}>Elon Musk's two companies: <span style={{color: C.mint}}>about 30,000 BTC</span></div>
      <div style={{position: 'absolute', left: x0, top: 170, opacity: fade(f, cx('above') - 4), fontFamily: BODY, fontWeight: 700, fontSize: 32, color: C.muted}}>average price paid per coin vs. $48,060 on Dec 9 · % = our math</div>
      <div style={{position: 'absolute', left: x0, top: 260, width: W}}>
        <div style={{position: 'absolute', left: pX - 2, top: -20, width: 4, height: 520, background: C.gold, opacity: fade(f, SEG[18])}} />
        <div style={{position: 'absolute', left: pX - 110, top: 500, width: 220, textAlign: 'center', fontFamily: HEAD, fontSize: 28, color: C.gold, opacity: fade(f, SEG[18])}}>$48,060 today</div>
        {rows.map(([l, v, pct, col, k], i) => {
          const s = sp(f, cx(k) - 4 + (i === 2 ? -150 : i === 3 ? 6 : 0), 100);
          const show = f >= cx(k) - 4 + (i === 2 ? -150 : 0);
          return (
            <div key={l} style={{position: 'absolute', left: 0, top: i * 120, width: W, height: 100, opacity: show ? 1 : 0}}>
              <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 28, color: i === 2 ? C.muted : C.cream}}>{l}</div>
              <div style={{position: 'absolute', top: 54, left: Math.min(px(v), pX), width: Math.abs(pX - px(v)) * s, height: 26, background: col, opacity: i === 2 ? 0.5 : 0.9, borderRadius: 6}} />
              <div style={{position: 'absolute', top: 44, left: px(v) - 22, width: 44, height: 44, borderRadius: '50%', background: C.cream, border: `5px solid ${col}`}} />
              <div style={{position: 'absolute', top: 42, left: v < 48060 ? px(v) - 210 : px(v) + 36, width: 170, textAlign: v < 48060 ? 'right' : 'left', fontFamily: BODY, fontWeight: 700, fontSize: 26, color: C.muted}}>${num(v)}</div>
              <div style={{position: 'absolute', top: 34, left: v < 48060 ? pX + 20 : pX - 170, width: 150, textAlign: v < 48060 ? 'left' : 'right', fontFamily: HEAD, fontSize: 44, color: col, opacity: fade(f, (i === 0 ? cx('tsup') : i === 1 ? cx('sxup') : i === 3 ? cx('mpdn') : cx('mp')) - 4)}}>{pct}</div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: x0, top: 820, opacity: fade(f, cx('when') - 4), fontFamily: HEAD, fontSize: 52, color: C.amber}}>The difference: when they bought.</div>
    </AbsoluteFill>
  );
};

const Recap: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = cx('rc');
  return (
    <AbsoluteFill style={{padding: '96px 120px 0 360px'}}>
      <div style={{fontFamily: HEAD, fontSize: 60, color: C.gold, marginBottom: 18}}>RECAP · bitcoin held, Dec 9, 2026</div>
      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', columnGap: 40, rowGap: 12}}>
        {ITEMS.map((it, i) => (
          <div key={it.rank} style={{opacity: sp(f, t0 + 10 + i * 12), display: 'flex', alignItems: 'center', gap: 14, background: it.rank === 1 ? C.gold : C.panel, borderRadius: 12, padding: '8px 18px'}}>
            <div style={{fontFamily: HEAD, fontSize: 30, color: it.rank === 1 ? C.bg : C.gold, width: 60}}>#{it.rank}</div>
            <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 27, color: it.rank === 1 ? C.bg : C.cream, flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{it.rank === 9 ? 'Trump Media' : it.name}</div>
            <div style={{fontFamily: HEAD, fontSize: 28, color: it.rank === 1 ? C.bg : C.mint}}>{num(it.btc)}</div>
          </div>
        ))}
      </div>
      <div style={{display: 'flex', gap: 26, marginTop: 26}}>
        <div style={{transform: `scale(${sp(f, cx('tot') - 4)})`, background: C.mint, color: C.bg, fontFamily: HEAD, fontSize: 40, padding: '10px 26px', borderRadius: 14}}>Together: about 1.09M BTC <span style={{fontFamily: BODY, fontSize: 24}}>(our math)</span></div>
        <div style={{transform: `scale(${sp(f, cx('moved') - 4)})`, background: C.cream, color: C.bg, fontFamily: HEAD, fontSize: 40, padding: '10px 26px', borderRadius: 14}}>Prices move daily</div>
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
    </AbsoluteFill>
  );
};

export const Top10: React.FC = () => {
  const f = useCurrentFrame();
  const segIdx = SEG.reduce((acc, s, i) => (f >= s ? i : acc), 0);
  let cur = -1;
  ITEMS.forEach((it, i) => { if (f >= SEG[it.seg]) cur = i; });
  const inChapter = CH[segIdx] !== undefined;
  let scene: React.ReactNode = null; let src = SRC_BT;
  if (segIdx <= 1) { scene = <ColdOpen />; src = segIdx === 0 && f < cx('dec5') - 4 ? SRC_BT : SRC_CRASH; }
  else if (segIdx === 2) scene = <Intro />;
  else if (inChapter) scene = null;
  else if (segIdx === 16) { scene = <NumberOne />; src = SRC_MSTR; }
  else if (segIdx === 18) { scene = <Early />; src = SRC_COST; }
  else if (segIdx === 19) scene = <Recap />;
  else if (segIdx >= 20) scene = <CTA />;
  else if (cur >= 0) scene = <><ItemScene key={cur} i={cur} hideStacks={segIdx === 10} /><Vault cur={cur} /></>;
  if (inChapter) src = '';
  const push = 1 + 0.025 * interpolate(f, [SEG[segIdx], SEG[segIdx] + fr(8)], [0, 1], clamp);
  const heroLine = T.who[segIdx] === 'hero' && f < fr(T.segEnd[segIdx]) + 6;
  const pose = segIdx <= 1 ? 'shock_shock' : segIdx === 10 ? 'point_talk' : segIdx === 16 && f >= cx('under23') - 4 ? 'think_worry' : segIdx === 18 ? 'point_smile' : segIdx >= 20 ? (segIdx === 22 ? 'wave_happy' : 'point_talk') : 'stand_smile';
  const showHero = !inChapter && segIdx !== 19;
  return (
    <AbsoluteFill>
      <Background />
      <AbsoluteFill style={{transform: `scale(${push})`}}>{scene}</AbsoluteFill>
      {inChapter && <Chapter seg={segIdx} />}
      {showHero && (heroLine
        ? <Hero key={`h${segIdx}`} pose={segIdx === 1 ? 'shock_shock' : pose} x={segIdx === 10 ? 760 : 1690} y={segIdx === 10 ? 940 : 1020} h={segIdx === 10 ? 380 : 520} from={SEG[segIdx]} flip={segIdx !== 10} />
        : <Hero pose={pose} x={170} y={1070} h={segIdx === 0 ? 380 : 300} flip={pose.startsWith('point')} />)}
      {segIdx === 10 && <div style={{position: 'absolute', left: 950, top: 720, transform: `scale(${sp(f, SEG[10] + 20)})`, background: C.red, color: '#fff', fontFamily: HEAD, fontSize: 40, padding: '10px 30px', borderRadius: 16}}>SUBSCRIBE</div>}
      <Brand />
      <Captions />
      {src && <Source text={src} />}
      <Audio src={staticFile('vo.mp3')} />
    </AbsoluteFill>
  );
};

export const Thumb: React.FC = () => (
  <AbsoluteFill>
    <AbsoluteFill style={{background: 'radial-gradient(circle at 68% 45%, #7a4a1c, #13263f 58%, #08111f 100%)'}} />
    <div style={{position: 'absolute', left: 50, top: 46, width: 640}}>
      <div style={{fontFamily: HEAD, fontSize: 80, color: C.cream, lineHeight: 1}}>853,000 BTC</div>
      <div style={{display: 'inline-block', marginTop: 26, background: C.red, color: '#fff', fontFamily: HEAD, fontSize: 176, lineHeight: 1, padding: '8px 28px', borderRadius: 22, transform: 'rotate(-3deg)'}}>-$23B</div>
      <div style={{fontFamily: HEAD, fontSize: 80, color: C.gold, marginTop: 34, lineHeight: 1}}>#1 IS...?</div>
    </div>
    <Coin size={360} crack={1} style={{position: 'absolute', left: 700, top: 90, transform: 'rotate(10deg)', filter: 'drop-shadow(0 20px 20px rgba(0,0,0,.5))'}} />
    <svg width={150} height={260} style={{position: 'absolute', left: 470, top: 440}}><path d="M 75 10 L 75 210 M 25 160 L 75 230 L 125 160" stroke={C.red} strokeWidth={26} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
    <Img src={staticFile('sprites/hero_shock_shock.png')} style={{position: 'absolute', right: 8, bottom: -8, height: 290, width: 174}} />
  </AbsoluteFill>
);

export const Root: React.FC = () => (
  <>
    <Composition id="Top10" component={Top10} durationInFrames={END} fps={FPS} width={1920} height={1080} />
    <Composition id="Thumb" component={Thumb} durationInFrames={1} fps={FPS} width={1280} height={720} />
  </>
);
