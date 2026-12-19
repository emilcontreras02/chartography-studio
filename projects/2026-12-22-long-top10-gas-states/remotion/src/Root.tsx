// Chartography: The 10 states paying the most for gas this Christmas (Dec 22, 2026). Documentary v5 Top 10, gas-station price-board look.
// Content: ../top10.json (copied to data.json); voice timing: timing.json (+ x cues from ../cues.py).
import React from 'react';
import {AbsoluteFill, Audio, Composition, Img, interpolate, spring, staticFile, useCurrentFrame} from 'remotion';
import '@fontsource/archivo-black/latin-400.css';
import '@fontsource/fira-sans/latin-400.css';
import '@fontsource/fira-sans/latin-700.css';
import D from './data.json';
import T from './timing.json';

const C = {ink: '#0b0f16', bg: '#0e1b2e', panel: '#16283f', cream: '#f6f1e7', muted: '#afb8c6', slate: '#5c7392', mint: '#3fd6a0', amber: '#f2b544', coral: '#ff8a65', red: '#d7263d', led: '#ffb43b', steel: '#cfd6df'};
const HEAD = "'Archivo Black', sans-serif";
const BODY = "'Fira Sans', sans-serif";
const FPS = 30;
const fr = (s: number) => Math.round(s * FPS);
const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
type Item = {rank: number; name: string; abbr: string; region: string; price: string; v: number; seg: number};
const data = D as unknown as {items: Item[]; cta: {question: string; next: string}};
const ITEMS = [...data.items].sort((a, b) => b.rank - a.rank); // 10 -> 1
const SEG = T.seg.map(fr);
const END = fr(T.dur + 2.0);
const X = (T as unknown as {x: Record<string, number>}).x;
const cx = (k: string) => fr(X[k]);
const sp = (f: number, from: number, stiff = 140) => spring({frame: f - from, fps: FPS, config: {damping: 14, stiffness: stiff}});
const fade = (f: number, from: number, len = 10) => interpolate(f, [from - 3, from + len], [0, 1], clamp);
const ease = (x: number) => 1 - Math.pow(1 - x, 3);
const NAT = 3.3967;
const SRC = 'Source: AAA state gas price averages, regular unleaded, as of Dec 15, 2026 · differences = our math';
const SRC_Y = 'Sources: AAA (Dec 15, 2026) · Yahoo Finance / GasBuddy, "Gas prices" Dec 15, 2026';
const RCOL: Record<string, string> = {West: C.coral, Northeast: '#8fb6ff', Midwest: C.amber};
const CH: Record<number, [string, string]> = {3: ['CHAPTER ONE', 'Just Above Average'], 8: ['CHAPTER TWO', 'Out West'], 13: ['CHAPTER THREE', 'The Top of the Pump']};

// ---------- generic original icons ----------
const Pump: React.FC<{s: number; col?: string; price?: string}> = ({s, col = C.red, price}) => (
  <svg width={s * 0.72} height={s} viewBox="0 0 72 100">
    <rect x={8} y={8} width={42} height={86} rx={6} fill={col} stroke={C.ink} strokeWidth={4} />
    <rect x={14} y={16} width={30} height={20} rx={3} fill={C.ink} />
    {price && <text x={29} y={31} fontSize={10} fill={C.led} textAnchor="middle" fontFamily="Archivo Black">{price}</text>}
    <rect x={2} y={90} width={54} height={8} rx={3} fill={C.slate} stroke={C.ink} strokeWidth={3} />
    <path d="M 50 40 L 62 46 L 62 76 Q 62 84 56 84" fill="none" stroke={C.ink} strokeWidth={5} />
    <rect x={56} y={34} width={12} height={16} rx={3} fill={C.slate} stroke={C.ink} strokeWidth={3} />
  </svg>
);

// fuel tank gauge: fills to `p` (0..1), label below
const Tank: React.FC<{w: number; h: number; p: number; col: string}> = ({w, h, p, col}) => (
  <svg width={w} height={h + 20} viewBox={`0 0 ${w} ${h + 20}`}>
    <rect x={4} y={14} width={w - 8} height={h - 4} rx={26} fill="rgba(255,255,255,.06)" stroke={C.steel} strokeWidth={5} />
    <clipPath id={`c${w}${col}`}><rect x={9} y={19} width={w - 18} height={h - 14} rx={22} /></clipPath>
    <rect x={9} y={19 + (h - 14) * (1 - p)} width={w - 18} height={(h - 14) * p} fill={col} clipPath={`url(#c${w}${col})`} opacity={0.9} />
    <rect x={w / 2 - 22} y={0} width={44} height={18} rx={5} fill={C.steel} stroke={C.ink} strokeWidth={3} />
  </svg>
);

// ---------- shared pieces ----------
const Background: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 45% 30%, #1d3352 0%, ${C.bg} 55%, #070e1a 100%)`}}>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        {/* faint highway lane lines moving toward the viewer */}
        {Array.from({length: 9}, (_, i) => {
          const y = 1080 - ((f * 3 + i * 130) % 1170);
          return <rect key={i} x={952} y={y} width={16} height={60} fill={C.cream} opacity={0.05} />;
        })}
        {Array.from({length: 40}, (_, i) => {
          const x = (i * 337) % 1920 + Math.sin((f + i * 40) / 60) * 10;
          const y = (i * 211) % 1080;
          return <circle key={'s' + i} cx={x} cy={y} r={1 + (i % 3)} fill={C.cream} opacity={0.08 + 0.08 * Math.abs(Math.sin((f + i * 17) / 40))} />;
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
  <div style={{position: 'absolute', transform: `rotate(-6deg) scale(${1.6 - 0.6 * Math.min(1, show)})`, opacity: Math.min(1, show), border: `6px solid ${col}`, color: col, fontFamily: HEAD, fontSize: size, padding: '6px 22px', borderRadius: 10, background: 'rgba(14,27,46,.8)', whiteSpace: 'nowrap', ...style}}>{children}</div>
);

// LED price digits ($5.54 with a small 9/10 like real station signs)
const Led: React.FC<{v: number; size: number; col?: string}> = ({v, size, col = C.led}) => (
  <div style={{display: 'flex', alignItems: 'flex-start', fontFamily: HEAD, fontSize: size, color: col, lineHeight: 1, textShadow: `0 0 ${size / 6}px ${col}88`, fontVariantNumeric: 'tabular-nums'}}>
    ${v.toFixed(2)}
  </div>
);

// station price sign: dark board on a pole
const Sign: React.FC<{w: number; h: number; children: React.ReactNode; style?: React.CSSProperties}> = ({w, h, children, style}) => (
  <div style={{position: 'absolute', width: w, height: h, ...style}}>
    <div style={{position: 'absolute', inset: 0, background: '#111821', border: `8px solid ${C.steel}`, borderRadius: 22, boxShadow: '0 20px 40px rgba(0,0,0,.45)'}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 66, background: C.red, borderRadius: '16px 16px 0 0', margin: 8}} />
    <div style={{position: 'absolute', inset: 0, padding: '18px 40px 0 40px'}}>{children}</div>
  </div>
);

// ---------- persistent rank ladder (right) ----------
const Ladder: React.FC<{cur: number}> = ({cur}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', right: 34, top: 96, width: 420, background: 'rgba(17,24,33,.92)', border: `5px solid ${C.steel}`, borderRadius: 18, padding: '14px 16px'}}>
      <div style={{fontFamily: HEAD, fontSize: 24, textAlign: 'center', letterSpacing: 2, color: C.cream}}>PRICIEST GAS · DEC 15</div>
      <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 17, textAlign: 'center', color: C.muted, marginBottom: 8}}>regular unleaded, state average (AAA)</div>
      {ITEMS.map((it, i) => {
        const shown = f >= cx('v' + it.rank) - 4;
        const active = i === cur;
        return (
          <div key={it.rank} style={{display: 'flex', alignItems: 'center', height: 56, padding: '0 10px', borderRadius: 8, background: active ? C.red : 'transparent', color: C.cream}}>
            <div style={{fontFamily: HEAD, fontSize: 22, width: 52}}>#{it.rank}</div>
            <div style={{fontWeight: 700, fontFamily: BODY, fontSize: 22, flex: 1, whiteSpace: 'nowrap'}}>{shown ? it.name : '. . . . .'}</div>
            <div style={{fontFamily: HEAD, fontSize: 22, color: active ? '#fff' : C.led}}>{shown ? it.price : ''}</div>
          </div>
        );
      })}
      <div style={{borderTop: `3px dashed ${C.slate}`, marginTop: 8, paddingTop: 8, display: 'flex', fontFamily: HEAD, fontSize: 20, color: C.mint}}>
        <div style={{flex: 1}}>US AVERAGE</div><div>$3.40</div>
      </div>
    </div>
  );
};

// ---------- price strip: every state shown so far vs the national average ----------
const Strip: React.FC<{hl?: number[]; y?: number}> = ({hl, y = 640}) => {
  const f = useCurrentFrame();
  const x0 = 360, W = 1060, lo = 3.0, hi = 5.7;
  const px = (v: number) => ((v - lo) / (hi - lo)) * W;
  return (
    <div style={{position: 'absolute', left: x0, top: y, width: W, height: 260}}>
      <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 22, color: C.muted, marginBottom: 6}}>PRICE PER GALLON · each line is one state</div>
      <div style={{position: 'absolute', top: 40, left: 0, width: W, height: 150, borderBottom: `3px solid ${C.slate}`}}>
        <div style={{position: 'absolute', left: px(NAT), top: -6, bottom: 0, borderLeft: `4px dashed ${C.mint}`}} />
        <div style={{position: 'absolute', left: px(NAT) + 10, top: -4, fontFamily: BODY, fontWeight: 700, fontSize: 20, color: C.mint}}>US avg $3.40</div>
        {ITEMS.map((it, i) => {
          const t = cx('v' + it.rank);
          if (f < t - 4) return null;
          const s = sp(f, t - 4, 110);
          const dim = hl && !hl.includes(it.rank);
          const hgt = 50 + (i % 4) * 26;
          return (
            <div key={it.rank} style={{position: 'absolute', left: px(it.v) - 2, bottom: 0, width: 4, height: hgt * s, background: RCOL[it.region], opacity: dim ? 0.25 : 1}}>
              <div style={{position: 'absolute', bottom: hgt, left: -40, width: 84, textAlign: 'center', fontFamily: HEAD, fontSize: 20, color: RCOL[it.region], opacity: dim ? 0.3 : s}}>{it.abbr}</div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', top: 196, left: 0, width: W, display: 'flex', justifyContent: 'space-between', fontFamily: BODY, fontWeight: 700, fontSize: 20, color: C.muted}}>
        {[3, 3.5, 4, 4.5, 5, 5.5].map((v) => <span key={v} style={{position: 'absolute', left: px(v) - 24}}>${v.toFixed(2)}</span>)}
      </div>
      <div style={{position: 'absolute', top: 226, left: 0, display: 'flex', gap: 22, fontFamily: BODY, fontWeight: 700, fontSize: 19, color: C.muted}}>
        {Object.entries(RCOL).map(([k, c]) => <span key={k}><span style={{color: c}}>■</span> {k}</span>)}
      </div>
    </div>
  );
};

// ---------- scenes ----------
const ColdOpen: React.FC = () => {
  const f = useCurrentFrame();
  const a = interpolate(f, [cx('h83') - 30, cx('h83') + 6], [0, 1], {...clamp, easing: ease});
  const b = interpolate(f, [cx('o42') - 20, cx('o42') + 10], [0, 1], {...clamp, easing: ease});
  const Col = ({label, v, p, col, show}: {label: string; v: number; p: number; col: string; show: number}) => (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: show, width: 420}}>
      <div style={{fontFamily: HEAD, fontSize: 54, color: C.cream}}>{label}</div>
      <Tank w={300} h={330} p={p * (v / 83.07)} col={col} />
      <div style={{fontFamily: HEAD, fontSize: 104, color: col, lineHeight: 1, fontVariantNumeric: 'tabular-nums'}}>${(v * p).toFixed(2)}</div>
    </div>
  );
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 360, top: 104, opacity: fade(f, 2), fontFamily: BODY, fontWeight: 700, fontSize: 38, letterSpacing: 6, color: C.amber}}>DECEMBER 15, 2026 · ONE 15-GALLON TANK</div>
      <div style={{position: 'absolute', left: 340, top: 175, display: 'flex', gap: 120, alignItems: 'flex-start'}}>
        <Col label="HAWAII" v={83.07} p={Math.max(a, 0.02)} col={C.coral} show={fade(f, 0)} />
        <Col label="OHIO" v={41.95} p={Math.max(b, 0.02)} col={C.mint} show={fade(f, cx('o42') - 24)} />
      </div>
      <Stamp show={sp(f, SEG[1] + 6)} style={{left: 690, top: 420}} size={50}>NEARLY 2x</Stamp>
      <div style={{position: 'absolute', left: 360, top: 900, fontFamily: BODY, fontSize: 22, color: C.muted, opacity: fade(f, cx('o42'))}}>tank cost = AAA state average x 15 gallons (our math)</div>
    </AbsoluteFill>
  );
};

const Intro: React.FC = () => {
  const f = useCurrentFrame();
  if (f < cx('ten') - 4) {
    const v = interpolate(f, [cx('nat') - 8, cx('nat') + 24], [3.82, NAT], {...clamp, easing: ease});
    return (
      <AbsoluteFill>
        <div style={{position: 'absolute', left: 360, top: 104, opacity: fade(f, cx('aaa') - 4), fontFamily: BODY, fontWeight: 700, fontSize: 36, letterSpacing: 5, color: C.amber}}>AAA · NATIONAL AVERAGE, REGULAR</div>
        <Sign w={760} h={380} style={{left: 360, top: 170, transform: `scale(${sp(f, cx('aaa') - 4)})`, transformOrigin: 'left top'}}>
          <div style={{fontFamily: HEAD, fontSize: 40, color: '#fff', height: 60, letterSpacing: 4}}>USA · DEC 15</div>
          <div style={{marginTop: 50, opacity: fade(f, cx('nat') - 8)}}><Led v={v} size={170} /></div>
          <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 26, color: C.muted, marginTop: 6}}>exact: $3.3967 a gallon</div>
        </Sign>
        <div style={{position: 'absolute', left: 1160, top: 230, display: 'flex', flexDirection: 'column', gap: 26}}>
          <Pill show={sp(f, cx('m43') - 4)} col={C.mint} size={36}>-43¢ vs a month ago ($3.82)</Pill>
          <Pill show={sp(f, cx('y49') - 4)} col={C.coral} size={36}>+49¢ vs a year ago</Pill>
        </div>
        <div style={{position: 'absolute', left: 360, top: 600, display: 'flex', gap: 10, opacity: fade(f, cx('y49'))}}>
          {Array.from({length: 7}, (_, i) => <div key={i} style={{transform: `scale(${sp(f, cx('y49') + i * 3, 200)})`}}><Pump s={130} col={[C.red, C.slate, C.amber][i % 3]} /></div>)}
        </div>
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{paddingLeft: 360, paddingTop: 110, paddingRight: 120}}>
      <div style={{transform: `scale(${sp(f, cx('ten') - 4)})`, transformOrigin: 'left top', fontFamily: HEAD, fontSize: 80, color: C.cream, lineHeight: 1.05}}>THE 10 STATES PAYING<br />THE MOST FOR <span style={{color: C.led}}>GAS</span></div>
      <div style={{display: 'flex', gap: 22, marginTop: 34}}>
        <Pill show={sp(f, cx('ten') + 14)} col={C.cream}>Ranked by AAA state average</Pill>
        <Pill show={sp(f, cx('ten') + 26)} col={C.mint}>Regular unleaded · Dec 15, 2026</Pill>
      </div>
      <div style={{marginTop: 50, display: 'flex', alignItems: 'center', gap: 30, opacity: fade(f, cx('own') - 4)}}>
        <Pump s={170} col={C.slate} />
        <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 36, color: C.muted, width: 640}}>State averages. Your own station may be higher or lower.</div>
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
      <div style={{transform: `rotate(${Math.sin((f - t0) / 10) * 4}deg)`}}><Pump s={170} /></div>
      <div style={{opacity: fade(f, t0 + 4), fontFamily: BODY, fontWeight: 700, fontSize: 40, letterSpacing: 14, color: C.led, marginTop: 22}}>{a}</div>
      <div style={{opacity: fade(f, t0 + 10), transform: `scale(${1.08 - 0.08 * sp(f, t0 + 10)})`, fontFamily: HEAD, fontSize: 110, color: C.cream, marginTop: 10}}>{b}</div>
    </AbsoluteFill>
  );
};

const Card: React.FC<{it: Item}> = ({it}) => {
  const f = useCurrentFrame();
  const t0 = SEG[it.seg];
  const a = sp(f, t0);
  const vt = cx('v' + it.rank);
  const v = interpolate(f, [vt - 8, vt + 20], [NAT, it.v], {...clamp, easing: ease});
  const diff = it.v - NAT;
  return (
    <Sign w={1020} h={470} style={{left: 360, top: 104, opacity: a, transform: `translateY(${(1 - a) * 40}px)`}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 22, height: 60}}>
        <div style={{fontFamily: HEAD, fontSize: 42, color: '#fff'}}>#{it.rank}</div>
        <div style={{fontFamily: HEAD, fontSize: 42, color: '#fff', letterSpacing: 2}}>{it.name.toUpperCase()}</div>
        <div style={{marginLeft: 'auto', fontFamily: BODY, fontWeight: 700, fontSize: 24, color: '#fff', background: 'rgba(0,0,0,.25)', padding: '4px 14px', borderRadius: 10}}>{it.region}</div>
      </div>
      <div style={{display: 'flex', alignItems: 'center', gap: 40, marginTop: 46}}>
        <div style={{opacity: fade(f, vt - 8)}}><Led v={v} size={160} /></div>
        <div style={{opacity: fade(f, vt + 20), display: 'flex', flexDirection: 'column', gap: 10}}>
          <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 26, color: C.muted}}>REGULAR · STATE AVG</div>
          <div style={{background: C.red, color: '#fff', fontFamily: HEAD, fontSize: 32, padding: '6px 18px', borderRadius: 12, whiteSpace: 'nowrap'}}>{diff >= 1 ? `+$${diff.toFixed(2)}` : `+${Math.round(diff * 100)}¢`} vs US avg</div>
        </div>
      </div>
      <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 22, color: C.muted, marginTop: 18, opacity: fade(f, vt + 20)}}>AAA exact: ${it.v.toFixed(4)} · difference vs $3.3967 = our math</div>
    </Sign>
  );
};

const Extras: React.FC<{rank: number}> = ({rank}) => {
  const f = useCurrentFrame();
  const row = (children: React.ReactNode, top = 590) => <div style={{position: 'absolute', left: 360, top, display: 'flex', gap: 18, alignItems: 'center'}}>{children}</div>;
  if (rank === 10) return row(<>
    <Pill show={sp(f, cx('mid') - 4)} col={C.amber} size={30}>The only Midwest state in the top 10</Pill>
    <Pill show={sp(f, cx('il19') - 4)} col={C.coral} size={30}>about 19¢ above average</Pill>
  </>);
  if (rank === 7) return row(<>
    <Pill show={sp(f, cx('ne') - 4)} col={'#8fb6ff'} size={30}>VT · NY · PA: three Northeast states in a row</Pill>
    <Pill show={sp(f, cx('ten_c') - 4)} col={C.cream} size={30}>all within about 10¢</Pill>
  </>);
  if (rank === 6) return row(<>
    <Pill show={sp(f, cx('dc') - 4)} col={C.cream} size={30}>Footnote: Washington, D.C. $3.89</Pill>
    <Pill show={sp(f, cx('nots') - 4)} col={C.muted} size={30}>not a state, so off the list</Pill>
  </>);
  if (rank === 4) return <Stamp show={sp(f, cx('first4') - 4)} style={{left: 1010, top: 420}} size={40}>FIRST STATE OVER $4</Stamp>;
  if (rank === 2) return row(<>
    <Pill show={sp(f, cx('jump') - 4)} col={C.red} size={30}>Biggest jump on the list: +85¢ over Nevada</Pill>
    <Pill show={sp(f, cx('cad') - 4)} col={C.amber} size={30}>Diesel: $7.04</Pill>
  </>);
  if (rank === 1) return row(<>
    <Pill show={sp(f, cx('hid') - 4)} col={C.amber} size={30}>Diesel: $7.18</Pill>
    <Pill show={sp(f, cx('hi214') - 4)} col={C.red} size={30}>+$2.14 a gallon vs US average</Pill>
  </>);
  return null;
};

const ItemScene: React.FC<{i: number}> = ({i}) => {
  const f = useCurrentFrame();
  const it = ITEMS[i];
  const hl = it.rank === 1 && f >= cx('west') - 4 ? [1, 2, 3, 4, 5, 6] : it.rank === 7 && f >= cx('ne') - 4 ? [7, 8, 9] : undefined;
  return (
    <>
      <Card it={it} />
      <Extras rank={it.rank} />
      <Strip hl={hl} y={[10, 7, 6, 2, 1].includes(it.rank) ? 680 : 640} />
      {it.rank === 1 && <Stamp show={sp(f, cx('west') - 4)} col={C.coral} style={{left: 800, top: 470}} size={40}>TOP 6 = ALL WEST</Stamp>}
    </>
  );
};

const TankScene: React.FC = () => {
  const f = useCurrentFrame();
  const rows: [string, number, string, string][] = [['Hawaii', 83.07, C.coral, 't83'], ['California', 77.87, C.coral, 't78'], ['US average', 50.95, C.mint, 't51'], ['Ohio', 41.95, '#7fe3bf', 't42']];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 360, top: 100, fontFamily: HEAD, fontSize: 60, color: C.cream, opacity: fade(f, cx('tank') - 4)}}>One 15-gallon fill-up</div>
      <div style={{position: 'absolute', left: 360, top: 186, display: 'flex', gap: 46, alignItems: 'flex-end'}}>
        {rows.map(([l, v, col, k]) => {
          const p = interpolate(f, [cx(k) - 6, cx(k) + 24], [0, 1], {...clamp, easing: ease});
          return (
            <div key={l} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', width: 230, opacity: fade(f, cx(k) - 6)}}>
              <Tank w={170} h={300} p={p * (v / 83.07)} col={col} />
              <div style={{fontFamily: HEAD, fontSize: 58, color: col, fontVariantNumeric: 'tabular-nums'}}>${(v * p).toFixed(2)}</div>
              <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 30, color: C.cream}}>{l}</div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 360, top: 690, display: 'flex', gap: 18}}>
        <Pill show={sp(f, cx('g274') - 4)} col={C.amber} size={32}>+$2.74 a gallon</Pill>
        <Pill show={sp(f, cx('f41') - 4)} col={C.coral} size={32}>+$41 a fill-up</Pill>
        <Pill show={sp(f, cx('dbl') - 4)} col={C.red} size={32}>1.98x: nearly double</Pill>
      </div>
      <div style={{position: 'absolute', left: 360, top: 790, fontFamily: BODY, fontSize: 22, color: C.muted, opacity: fade(f, cx('tank'))}}>AAA state averages, Dec 15, 2026, x 15 gallons (our math)</div>
    </AbsoluteFill>
  );
};

const Cheap: React.FC = () => {
  const f = useCurrentFrame();
  const rows: [string, number, string][] = [['Ohio', 2.7965, 'cheap'], ['Oklahoma', 2.8529, 'ok'], ['Georgia', 2.9179, 'ga'], ['Arkansas', 2.9384, 'ar'], ['Texas', 2.9430, 'ar']];
  const W = 560;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 360, top: 100, fontFamily: HEAD, fontSize: 56, color: C.mint}}>THE CHEAP END · Dec 15</div>
      <div style={{position: 'absolute', left: 360, top: 200}}>
        {[['Hawaii (#1)', 5.538, 'cheap'] as [string, number, string], ...rows].map(([l, v, k], i) => {
          const s = sp(f, cx(k) - 4 + (i === 5 ? 8 : 0), 100);
          return (
            <div key={l} style={{display: 'flex', alignItems: 'center', height: 92, opacity: Math.min(1, s)}}>
              <div style={{width: 250, fontFamily: BODY, fontWeight: 700, fontSize: 34, color: C.cream}}>{l}</div>
              <div style={{width: (v / 5.538) * W * Math.min(1, s), height: 54, borderRadius: 10, background: i === 0 ? C.coral : C.mint}} />
              <div style={{fontFamily: HEAD, fontSize: 40, color: i === 0 ? C.coral : C.mint, marginLeft: 16}}>${v.toFixed(2)}</div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 1360, top: 300, opacity: fade(f, cx('ok'))}}><Pump s={260} col={C.mint} price="$2.80" /></div>
    </AbsoluteFill>
  );
};

const Record: React.FC = () => {
  const f = useCurrentFrame();
  const months = ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 360, top: 100, fontFamily: HEAD, fontSize: 58, color: C.cream, opacity: fade(f, cx('fall') - 4)}}>Falling now... after a record year</div>
      <div style={{position: 'absolute', left: 360, top: 210, display: 'flex', gap: 16}}>
        {months.map((m, i) => {
          const rec = i >= 2 && i <= 4;
          const nov = i === 5;
          const show = rec ? sp(f, cx('aso') - 4 + (i - 2) * 6) : nov ? sp(f, cx('nov') - 4) : fade(f, cx('rec') - 4);
          const col = rec ? C.red : nov ? C.amber : C.panel;
          return (
            <div key={m} style={{width: 140, height: 230, borderRadius: 16, background: col, border: `4px solid ${C.steel}`, opacity: Math.max(0.25, Math.min(1, show)), transform: `scale(${0.9 + 0.1 * Math.min(1, show)})`,
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 8}}>
              <div style={{fontFamily: HEAD, fontSize: 40, color: '#fff'}}>{m}</div>
              <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 22, color: '#fff', textAlign: 'center', marginTop: 8}}>{rec ? 'above $4 all month' : nov ? 'priciest Nov on record' : ''}</div>
            </div>
          );
        })}
      </div>
      <Stamp show={sp(f, cx('aso') + 30)} style={{left: 520, top: 470}} size={34}>FIRST TIME EVER: 3 FULL MONTHS ABOVE $4</Stamp>
      <div style={{position: 'absolute', left: 360, top: 600, display: 'flex', gap: 18}}>
        <Pill show={sp(f, cx('drop') - 4)} col={C.mint} size={34}>-43¢ in a month ($3.82 to $3.39)</Pill>
        <Pill show={sp(f, cx('last') - 4)} col={C.coral} size={34}>still +49¢ vs last Christmas</Pill>
      </div>
    </AbsoluteFill>
  );
};

const Recap: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = cx('rc');
  const W = 700;
  return (
    <AbsoluteFill style={{padding: '96px 120px 0 360px'}}>
      <div style={{fontFamily: HEAD, fontSize: 50, color: C.led, marginBottom: 10}}>RECAP · AAA, regular, Dec 15, 2026</div>
      {[...ITEMS].reverse().map((it, i) => {
        const over4 = f >= cx('four4') - 4 && it.v > 4;
        const dim = f >= cx('top6') - 4 && it.region !== 'West';
        return (
          <div key={it.rank} style={{display: 'flex', alignItems: 'center', height: 54, opacity: sp(f, t0 + 6 + i * 5)}}>
            <div style={{width: 60, fontFamily: HEAD, fontSize: 26, color: C.led}}>#{it.rank}</div>
            <div style={{width: 250, fontFamily: BODY, fontWeight: 700, fontSize: 26, color: C.cream}}>{it.name}</div>
            <div style={{width: (it.v / 5.538) * W, height: 36, borderRadius: 8, background: RCOL[it.region], opacity: dim ? 0.35 : 1, outline: over4 ? `4px solid ${C.cream}` : 'none'}} />
            <div style={{fontFamily: HEAD, fontSize: 26, color: C.cream, marginLeft: 14}}>{it.price}</div>
          </div>
        );
      })}
      <div style={{display: 'flex', gap: 18, marginTop: 14}}>
        <Pill show={sp(f, cx('four4') - 4)} col={C.cream} size={30}>4 states above $4</Pill>
        <Pill show={sp(f, cx('top6') - 4)} col={C.coral} size={30}>top 6 = all West</Pill>
        <Pill show={sp(f, cx('two') - 4)} col={C.mint} size={30}>1 tank in Hawaii = nearly 2 in Ohio</Pill>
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
      <div style={{opacity: sp(f, t0 + 30), marginTop: 30, background: C.led, color: C.bg, fontFamily: HEAD, fontSize: 44, padding: '14px 38px', borderRadius: 22}}>Tell us in the comments</div>
      <div style={{opacity: sp(f, cx('follow') - 4), marginTop: 30, fontFamily: HEAD, fontSize: 60, color: C.amber, transform: 'rotate(-2deg)'}}>"Follow the money."</div>
      <div style={{transform: `scale(${sp(f, cx('subscribe') - 4)})`, marginTop: 24, background: C.red, color: '#fff', fontFamily: HEAD, fontSize: 54, padding: '14px 42px', borderRadius: 22}}>SUBSCRIBE</div>
      <div style={{opacity: sp(f, cx('subscribe') + 20), marginTop: 22, fontFamily: BODY, fontWeight: 700, fontSize: 36, color: C.mint}}>{data.cta.next}</div>
      <div style={{opacity: sp(f, cx('next') - 4), marginTop: 14, fontFamily: BODY, fontWeight: 700, fontSize: 32, color: C.cream}}>Next Saturday: one more money story before the new year</div>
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
  if (segIdx <= 1 || (segIdx === 2 && f < cx('aaa') - 4)) scene = <ColdOpen />;
  else if (segIdx === 2) scene = <Intro />;
  else if (inChapter) scene = null;
  else if (segIdx === 17) scene = <TankScene />;
  else if (segIdx === 18) scene = <Cheap />;
  else if (segIdx === 19) { scene = <Record />; src = SRC_Y; }
  else if (segIdx === 20) scene = <Recap />;
  else if (segIdx >= 21) scene = <CTA />;
  else if (segIdx === 12) scene = <><ItemScene i={6} /><Ladder cur={6} /></>;
  else if (cur >= 0) scene = <><ItemScene key={cur} i={cur} /><Ladder cur={cur} /></>;
  if (segIdx === 2 && f < cx('m43') - 4) src = SRC;
  if (segIdx === 2 && f >= cx('m43') - 4 && f < cx('ten') - 4) src = SRC_Y;
  if (inChapter) src = '';
  const push = 1 + 0.025 * interpolate(f, [SEG[segIdx], SEG[segIdx] + fr(8)], [0, 1], clamp);
  const heroLine = T.who[segIdx] === 'hero' && f < fr(T.segEnd[segIdx]) + 6;
  const pose = segIdx <= 2 ? 'shock_shock' : segIdx === 16 ? 'shock_shock' : segIdx === 17 ? 'think_worry' : segIdx === 18 ? 'cheer_happy' : segIdx === 19 ? 'shrug_smile' : segIdx >= 21 ? (segIdx === 22 ? 'wave_happy' : 'point_talk') : 'stand_smile';
  const showHero = !inChapter && segIdx !== 20;
  return (
    <AbsoluteFill>
      <Background />
      <AbsoluteFill style={{transform: `scale(${push})`}}>{scene}</AbsoluteFill>
      {segIdx === 12 && <AbsoluteFill style={{background: 'rgba(5,8,15,.6)'}} />}
      {inChapter && <Chapter seg={segIdx} />}
      {showHero && (heroLine
        ? <Hero key={`h${segIdx}`} pose={segIdx === 1 ? 'shock_shock' : segIdx === 22 ? 'point_talk' : 'wave_talk'} x={segIdx === 12 ? 760 : segIdx === 1 ? 1650 : 1690} y={segIdx === 12 ? 940 : 1020} h={segIdx === 12 ? 400 : 500} from={SEG[segIdx]} flip={segIdx !== 12} />
        : <Hero pose={pose} x={170} y={1070} h={segIdx === 0 ? 380 : 300} flip={pose.startsWith('point')} />)}
      {segIdx === 12 && <div style={{position: 'absolute', left: 980, top: 700, transform: `scale(${sp(f, SEG[12] + 20)})`, background: C.red, color: '#fff', fontFamily: HEAD, fontSize: 44, padding: '12px 34px', borderRadius: 16}}>SUBSCRIBE</div>}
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
    <div style={{position: 'absolute', left: 40, top: 30, width: 820, height: 520, background: '#111821', border: `10px solid ${C.steel}`, borderRadius: 26}}>
      <div style={{height: 88, background: C.red, borderRadius: '14px 14px 0 0', display: 'flex', alignItems: 'center', paddingLeft: 30, fontFamily: HEAD, fontSize: 64, color: '#fff'}}>#1 IS...?</div>
      <div style={{display: 'flex', justifyContent: 'center', marginTop: 50}}><Led v={5.538} size={230} /></div>
      <div style={{textAlign: 'center', fontFamily: HEAD, fontSize: 60, color: C.cream, marginTop: 8}}>A GALLON</div>
    </div>
    <div style={{position: 'absolute', left: 900, top: 330, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <Pump s={150} col={C.mint} price="$2.80" />
      <div style={{fontFamily: HEAD, fontSize: 34, color: C.mint, marginTop: 4}}>$2.80?</div>
    </div>
    <Img src={staticFile('sprites/hero_shock_shock.png')} style={{position: 'absolute', right: 8, bottom: -8, height: 330, width: 198}} />
  </AbsoluteFill>
);

export const Root: React.FC = () => (
  <>
    <Composition id="Top10" component={Top10} durationInFrames={END} fps={FPS} width={1920} height={1080} />
    <Composition id="Thumb" component={Thumb} durationInFrames={1} fps={FPS} width={1280} height={720} />
  </>
);
