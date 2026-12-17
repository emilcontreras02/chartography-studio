import React from 'react';
import {AbsoluteFill, Audio, Composition, Img, interpolate, spring, staticFile, useCurrentFrame, Easing} from 'remotion';
import T from './timing.json';
import '@fontsource/archivo-black/latin-400.css';
import '@fontsource/fira-sans/latin-400.css';
import '@fontsource/fira-sans/latin-700.css';

// CUT Short (Sun Dec 20, 2026) from the Dec 19 long-form "What the 12 Days of Christmas Really Cost in 2026".
// New vertical layouts (receipt + 364-gift grid hook, 'the gifts repeat' rows + one-of-each vs all-364 bars, cash punchline). 0 voice credits.
// Numbers: Researcher's VERIFIED 2026-12-13/16 lines (PNC Christmas Price Index 2026 via PR Newswire). No logos, no real people.
const C = {bg: '#0e1b2e', panel: '#16284a', cream: '#f6f1e7', muted: '#afb8c6', slate: '#5c7392', mint: '#3fd6a0', amber: '#f2b544', gold: '#f7c948', coral: '#ff8a65', red: '#ff5d5d', ink: '#0b1220'};
const HEAD = "'Archivo Black', sans-serif";
const BODY = "'Fira Sans', sans-serif";
const FPS = 30;
const fr = (s: number) => Math.round(s * FPS);
const Q = Object.fromEntries(Object.entries(T.cues).map(([k, v]) => [k, fr(v as number)])) as Record<string, number>;
const VEND = fr(T.dur);
const TOTAL = VEND + fr(2.4);
const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const sp = (f: number, from: number, d = 12) => spring({frame: f - from, fps: FPS, config: {damping: d, stiffness: 150}});
const fade = (f: number, from: number, len = 8) => interpolate(f, [from, from + len], [0, 1], clamp);
const grow = (f: number, from: number, len: number) => interpolate(f, [from, from + len], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
const pop = (f: number, from: number) => `scale(${interpolate(sp(f, from, 10), [0, 1], [1.45, 1])})`;

const Background: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 30%, #23406a, ${C.bg} 60%, #07101c 100%)`}}>
      <svg width={1080} height={1920}>
        {/* falling snow */}
        {Array.from({length: 40}, (_, i) => (
          <circle key={i} cx={(i * 97 + Math.sin((f + i * 13) / 25) * 18 + 1080) % 1080} cy={((i * 211) + f * (1.2 + (i % 4) * 0.4)) % 1920} r={3 + (i % 3) * 2} fill="#fff" opacity={0.12} />
        ))}
      </svg>
    </AbsoluteFill>
  );
};
const Hero: React.FC<{pose: string; x: number; y: number; h: number; from?: number; flip?: boolean}> = ({pose, x, y, h, from = 0, flip}) => {
  const f = useCurrentFrame();
  const s = from <= 0 ? 1 : sp(f, from, 11);
  const w = h * 0.6;
  return <Img src={staticFile(`sprites/hero_${pose}.png`)} style={{position: 'absolute', left: x - w / 2, top: y - h + Math.sin(f / 7) * 5 + (1 - s) * 80, width: w, height: h, objectFit: 'contain', transform: `scale(${s}) scaleX(${flip ? -1 : 1})`, transformOrigin: '50% 100%', filter: 'drop-shadow(0 18px 18px rgba(0,0,0,.35))'}} />;
};
const Brand: React.FC = () => (
  <div style={{position: 'absolute', top: 110, left: 0, right: 0, textAlign: 'center', fontFamily: HEAD, fontSize: 30, color: C.cream, letterSpacing: 5, opacity: 0.85}}>CHART<span style={{color: C.amber}}>OGRAPHY</span></div>
);
const Source: React.FC = () => {
  const f = useCurrentFrame();
  if (f >= VEND) return null;
  return (
    <div style={{position: 'absolute', top: 1425, left: 60, right: 60, textAlign: 'center', fontFamily: BODY, fontSize: 25, color: C.muted, lineHeight: 1.3}}>
      Source: PNC Christmas Price Index 2026 (traditional prices, Dec 1, 2026).<br />Gift counts per day from the carol.
    </div>
  );
};
const CHUNKS: (typeof T.caps)[] = [];
{
  let cur: typeof T.caps = [];
  for (const w of T.caps) { cur.push(w); if (cur.length === 3 || /[.?!,:]$/.test(w[0] as string)) { CHUNKS.push(cur); cur = []; } }
  if (cur.length) CHUNKS.push(cur);
}
const Captions: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (f >= VEND) return null;
  const ch = CHUNKS.find((c) => t >= (c[0][1] as number) && t < (c[c.length - 1][2] as number));
  if (!ch) return null;
  return (
    <div style={{position: 'absolute', top: 1265, left: 40, right: 40, textAlign: 'center', fontFamily: HEAD, fontSize: 60, lineHeight: 1.15, color: '#fff', WebkitTextStroke: `10px ${C.bg}`, paintOrder: 'stroke fill'}}>
      {ch.map((w, i) => {
        const on = t >= (w[1] as number) && (i === ch.length - 1 || t < (ch[i + 1][1] as number));
        return <span key={i} style={{display: 'inline-block', margin: '0 8px', padding: '0 10px', borderRadius: 14, background: on ? C.amber : 'transparent', color: on ? C.bg : (w[4] ? C.mint : '#fff'), WebkitTextStroke: on ? '0px' : `10px ${C.bg}`}}>{w[0] as string}</span>;
      })}
    </div>
  );
};

const RedBox: React.FC<{children: React.ReactNode; size?: number}> = ({children, size = 96}) => (
  <span style={{display: 'inline-block', background: C.red, color: '#fff', padding: '2px 26px', borderRadius: 18, border: `6px solid ${C.ink}`, fontFamily: HEAD, fontSize: size}}>{children}</span>
);

// 1) Hook: True Love's receipt, payoff number on screen at frame 0, then 364 gift boxes fill the grid.
const COLS = 28, ROWS = 13, CELL = 29;
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const fill = interpolate(f, [Q.every, Q.g364 + 10], [0, 364], clamp);
  const gx = (1080 - COLS * CELL) / 2, gy = 820;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 180, width: '100%', textAlign: 'center', fontFamily: HEAD, fontSize: 64, color: C.cream, lineHeight: 1.1}}>
        Your <span style={{color: C.amber}}>true love's</span> bill
      </div>
      <div style={{position: 'absolute', top: 290, width: '100%', textAlign: 'center'}}><RedBox size={104}>$223,602.76</RedBox></div>
      <div style={{position: 'absolute', top: 440, left: 70, width: 620, height: 330, background: C.cream, borderRadius: 10, border: `6px solid ${C.ink}`, boxShadow: '0 22px 40px rgba(0,0,0,.45)', padding: '22px 34px', boxSizing: 'border-box', transform: `rotate(-2deg)`}}>
        <div style={{fontFamily: HEAD, fontSize: 34, color: C.ink, letterSpacing: 2}}>RECEIPT</div>
        <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 32, color: '#43506a', marginTop: 6}}>The 12 Days of Christmas</div>
        <div style={{borderTop: `4px dashed #9aa3b3`, margin: '14px 0'}} />
        <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: BODY, fontWeight: 700, fontSize: 36, color: C.ink}}>
          <span>Gifts</span><span style={{fontFamily: HEAD, color: f >= Q.g364 - 4 ? C.red : C.ink}}>364</span>
        </div>
        <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: BODY, fontWeight: 700, fontSize: 36, color: C.ink, marginTop: 10}}>
          <span>Total, 2026</span><span style={{fontFamily: HEAD}}>$223,602.76</span>
        </div>
      </div>
      <svg width={1080} height={420} style={{position: 'absolute', left: 0, top: gy}}>
        {Array.from({length: 364}, (_, i) => {
          const on = i < fill;
          const x = gx + (i % COLS) * CELL, y = Math.floor(i / COLS) * CELL;
          return (
            <g key={i} opacity={on ? 1 : 0.13}>
              <rect x={x + 3} y={y + 5} width={CELL - 6} height={CELL - 8} rx={3} fill={i % 3 === 0 ? C.mint : i % 3 === 1 ? C.amber : C.coral} />
              <rect x={x + CELL / 2 - 2} y={y + 5} width={4} height={CELL - 8} fill={C.ink} opacity={0.6} />
            </g>
          );
        })}
      </svg>
      <Hero pose={f >= Q.c223 ? 'shock_shock' : 'think_worry'} x={880} y={800} h={330} />
    </AbsoluteFill>
  );
};

// 2) The gifts repeat: partridge x12, lords x3, then one-of-each vs all-364 bars and +2.1%.
const Tree: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g>
    <rect x={x - 5} y={y + 40} width={10} height={16} fill="#8a5a2b" />
    <path d={`M ${x} ${y} L ${x + 26} ${y + 44} L ${x - 26} ${y + 44} Z`} fill={C.mint} stroke={C.ink} strokeWidth={4} />
    <circle cx={x + 4} cy={y + 24} r={9} fill="#b07a4a" stroke={C.ink} strokeWidth={3} />
  </g>
);
const Lord: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g>
    <circle cx={x} cy={y} r={9} fill={C.cream} stroke={C.ink} strokeWidth={3} />
    <path d={`M ${x - 9} ${y + 30} L ${x} ${y + 10} L ${x + 9} ${y + 30} Z`} fill={C.amber} stroke={C.ink} strokeWidth={3} />
  </g>
);
const Repeat: React.FC = () => {
  const f = useCurrentFrame();
  const bars = f >= Q.up - 6;
  const b1 = grow(f, Q.up - 6, 14), b2 = grow(f, Q.up + 4, 20);
  const MAXW = 880;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 175, width: '100%', textAlign: 'center', fontFamily: HEAD, fontSize: 66, color: C.cream}}>The gifts <span style={{color: C.amber}}>repeat.</span></div>
      <div style={{position: 'absolute', top: 300, left: 60, fontFamily: BODY, fontWeight: 700, fontSize: 38, color: C.cream, opacity: fade(f, Q.p12 - 8)}}>
        Partridge in a pear tree <span style={{fontFamily: HEAD, color: C.mint, fontSize: 50}}>x12</span>
      </div>
      <svg width={1080} height={80} style={{position: 'absolute', left: 0, top: 365}}>
        {Array.from({length: 12}, (_, i) => (f >= Q.p12 + i * 2 ? <Tree key={i} x={95 + i * 80} y={8} /> : null))}
      </svg>
      <div style={{position: 'absolute', top: 470, left: 60, fontFamily: BODY, fontWeight: 700, fontSize: 38, color: C.cream, opacity: fade(f, Q.l3 - 8)}}>
        Ten lords a-leaping <span style={{fontFamily: HEAD, color: C.mint, fontSize: 50}}>x3</span> <span style={{color: C.muted, fontSize: 30}}>= 30 lords</span>
      </div>
      <svg width={1080} height={70} style={{position: 'absolute', left: 0, top: 540}}>
        {Array.from({length: 30}, (_, i) => (f >= Q.l3 + Math.floor(i / 10) * 6 ? <Lord key={i} x={80 + i * 30 + Math.floor(i / 10) * 24} y={16 + ((f + i * 5) % 20 < 10 ? 0 : -6)} /> : null))}
      </svg>
      {bars ? (
        <div style={{position: 'absolute', top: 680, left: 100, width: MAXW}}>
          <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 34, color: C.muted}}>One of each gift</div>
          <div style={{display: 'flex', alignItems: 'center', marginTop: 8}}>
            <div style={{height: 70, width: MAXW * (52983.24 / 223602.76) * b1, background: C.slate, borderRadius: 10, border: `5px solid ${C.ink}`}} />
            <div style={{marginLeft: 18, fontFamily: HEAD, fontSize: 46, color: C.cream, opacity: b1}}>$52,983.24</div>
          </div>
          <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 34, color: C.muted, marginTop: 26}}>All 364 gifts</div>
          <div style={{marginTop: 8, height: 70, width: MAXW * b2, background: C.mint, borderRadius: 10, border: `5px solid ${C.ink}`}} />
          <div style={{marginTop: 10, fontFamily: HEAD, fontSize: 60, color: C.mint, opacity: fade(f, Q.up + 18)}}>$223,602.76</div>
        </div>
      ) : null}
      {f >= Q.p21 - 4 ? (
        <div style={{position: 'absolute', top: 1085, right: 80, transform: `${pop(f, Q.p21 - 4)} rotate(-5deg)`, background: C.amber, color: C.ink, fontFamily: HEAD, fontSize: 52, padding: '4px 24px', borderRadius: 18, border: `6px solid ${C.ink}`}}>+2.1% vs 2025</div>
      ) : null}
    </AbsoluteFill>
  );
};

// 3) Punchline: the cash.
const Bill: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x={-150} y={-60} width={300} height={120} rx={10} fill="#8fd9a8" stroke={C.ink} strokeWidth={6} />
    <circle cx={0} cy={0} r={36} fill="none" stroke={C.ink} strokeWidth={5} />
    <text x={0} y={16} textAnchor="middle" fontFamily="Archivo Black" fontSize={46} fill={C.ink}>$</text>
  </g>
);
const Cash: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 200, width: '100%', textAlign: 'center', fontFamily: HEAD, fontSize: 76, color: C.cream, lineHeight: 1.1}}>
        Or just<br /><span style={{color: C.mint}}>take the cash?</span>
      </div>
      <svg width={1080} height={620} style={{position: 'absolute', left: 0, top: 460}}>
        {Array.from({length: 6}, (_, i) => {
          const s = sp(f, Q.most + i * 3, 12);
          return <g key={i} opacity={s}><Bill x={360} y={480 - i * 46 - (1 - s) * 60} r={(i % 2 ? 4 : -4)} /></g>;
        })}
      </svg>
      <Hero pose="cheer_happy" x={830} y={1180} h={330} from={Q.most} />
    </AbsoluteFill>
  );
};

const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{opacity: fade(f, VEND, 6)}}>
      <div style={{position: 'absolute', top: 290, width: '100%', textAlign: 'center', fontFamily: HEAD, fontSize: 84, color: C.cream, lineHeight: 1.12}}>364 gifts,<br />or <span style={{color: C.mint}}>the cash?</span></div>
      <div style={{position: 'absolute', top: 500, width: '100%', textAlign: 'center', fontFamily: BODY, fontWeight: 700, fontSize: 42, color: C.muted}}>Tell us in the comments.</div>
      <div style={{position: 'absolute', top: 640, width: '100%', textAlign: 'center', fontFamily: HEAD, fontSize: 110, color: C.mint, lineHeight: 1, transform: `translateY(${Math.sin(f / 5) * 10}px)`}}>↑</div>
      <div style={{position: 'absolute', top: 770, width: '100%', textAlign: 'center', fontFamily: HEAD, fontSize: 72, color: C.mint, lineHeight: 1.1}}>Full story on<br />the channel</div>
      <Hero pose="point_smile" x={540} y={1400} h={400} from={VEND} />
    </AbsoluteFill>
  );
};

export const TrueLove364: React.FC = () => {
  const f = useCurrentFrame();
  const scene = f < Q.rep - 6 ? <Hook /> : f < Q.most - 6 ? <Repeat /> : f < VEND ? <Cash /> : <End />;
  return (
    <AbsoluteFill>
      <Background />
      {scene}
      <Brand />
      <Captions />
      <Source />
      <Audio src={staticFile('vo.mp3')} />
    </AbsoluteFill>
  );
};

export const Root: React.FC = () => (
  <Composition id="TrueLove364" component={TrueLove364} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
);
