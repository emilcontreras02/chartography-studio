import React from 'react';
import {AbsoluteFill, Audio, Composition, Img, interpolate, spring, staticFile, useCurrentFrame, Easing} from 'remotion';
import T from './timing.json';
import '@fontsource/archivo-black/latin-400.css';
import '@fontsource/fira-sans/latin-400.css';
import '@fontsource/fira-sans/latin-700.css';

// CUT Short (Thu Dec 10, 2026) from the Dec 8 long-form "Buffett Lived in a $31,500 House. Where $158B Goes Now":
// the "grandpa's $10,000 in 1964" stretch. New vertical layouts (jar of $5M coins, two-curve race), 0 voice credits.
// Numbers: Researcher's VERIFIED 2026-12-02 lines (24/7 Wall St., Dec 1, 2026 close). Grandpa is a generic illustration.
const C = {bg: '#0e1b2e', panel: '#16283f', panel2: '#22365a', cream: '#f6f1e7', muted: '#afb8c6', slate: '#5c7392', mint: '#3fd6a0', amber: '#f2b544', coral: '#ff8a65', red: '#ff5d5d', ink: '#0b1220', skin: '#f1c9a5'};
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

const Background: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at 50% 38%, #1f4a48, ${C.bg} 70%)`}}>
      <svg width={1080} height={1920}>
        {Array.from({length: 30}, (_, i) => <circle key={i} cx={(i * 337) % 1080} cy={1920 - (((i * 211) % 1920) + f * (0.3 + (i % 4) * 0.1)) % 1920} r={2 + (i % 3)} fill={i % 5 ? '#fff' : C.mint} opacity={0.07} />)}
      </svg>
    </AbsoluteFill>
  );
};
const Hero: React.FC<{pose: string; x: number; y: number; h: number; from?: number; flip?: boolean}> = ({pose, x, y, h, from = 0, flip}) => {
  const f = useCurrentFrame();
  const s = from <= 0 ? 1 : sp(f, from, 11);
  const w = h * 0.6;
  return <Img src={staticFile(`sprites/hero_${pose}.png`)} style={{position: 'absolute', left: x - w / 2, top: y - h + Math.sin(f / 7) * 5 + (1 - s) * 80, width: w, height: h, transform: `scale(${flip ? -s : s}, ${s})`, transformOrigin: '50% 100%', filter: 'drop-shadow(0 18px 18px rgba(0,0,0,.35))'}} />;
};
const Brand: React.FC = () => (
  <div style={{position: 'absolute', top: 96, left: 0, right: 0, textAlign: 'center', fontFamily: HEAD, fontSize: 30, color: C.cream, letterSpacing: 5, opacity: 0.85}}>CHART<span style={{color: C.amber}}>OGRAPHY</span></div>
);
const Source: React.FC = () => {
  const f = useCurrentFrame();
  if (f >= VEND) return null;
  return <div style={{position: 'absolute', top: 1430, left: 60, right: 60, textAlign: 'center', fontFamily: BODY, fontSize: 25, color: C.muted, lineHeight: 1.3}}>Source: 24/7 Wall St., Dec 1, 2026 (Dec 1 close) · S&amp;P 500 with dividends<br />Past returns do not predict future returns. Not investment advice.</div>;
};
const CHUNKS: (typeof T.caps)[] = [];
{
  let cur: typeof T.caps = [];
  for (const w of T.caps) { cur.push(w); if (cur.length === 3 || /[.?!,:]$/.test(w[0] as string)) { CHUNKS.push(cur); cur = []; } }
  if (cur.length) CHUNKS.push(cur);
}
const Captions: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  if (useCurrentFrame() >= VEND) return null;
  const ch = CHUNKS.find((c) => t >= (c[0][1] as number) && t < (c[c.length - 1][2] as number));
  if (!ch) return null;
  return (
    <div style={{position: 'absolute', top: 1255, left: 40, right: 40, textAlign: 'center', fontFamily: HEAD, fontSize: 62, lineHeight: 1.15, color: '#fff', WebkitTextStroke: `10px ${C.bg}`, paintOrder: 'stroke fill'}}>
      {ch.map((w, i) => {
        const on = t >= (w[1] as number) && (i === ch.length - 1 || t < (ch[i + 1][1] as number));
        return <span key={i} style={{display: 'inline-block', margin: '0 8px', padding: '0 10px', borderRadius: 14, background: on ? C.amber : 'transparent', color: on ? C.bg : (w[4] ? C.mint : '#fff'), WebkitTextStroke: on ? '0px' : `10px ${C.bg}`}}>{w[0] as string}</span>;
      })}
    </div>
  );
};

// Generic grandpa (illustration, not a real person): round-head style.
const Grandpa: React.FC<{x: number; y: number; s?: number; shock?: boolean}> = ({x, y, s = 1, shock}) => {
  const f = useCurrentFrame();
  const bob = Math.sin(f / 9) * 3;
  return (
    <svg style={{position: 'absolute', left: x - 160 * s, top: y - 140 * s + bob, overflow: 'visible'}} width={320 * s} height={420 * s} viewBox="-160 -140 320 420">
      <ellipse cx={0} cy={250} rx={95} ry={16} fill="#000" opacity={0.25} />
      <rect x={-42} y={150} width={34} height={100} rx={14} fill="#1c2433" />
      <rect x={8} y={150} width={34} height={100} rx={14} fill="#1c2433" />
      <path d="M -78 160 Q -80 40 0 30 Q 80 40 78 160 Z" fill="#4f7a5a" stroke="#0a0f18" strokeWidth={6} />
      <path d="M -22 36 L 0 92 L 22 36 Z" fill={C.cream} />
      <rect x={-100} y={52} width={30} height={92} rx={14} fill="#4f7a5a" stroke="#0a0f18" strokeWidth={5} />
      <rect x={70} y={52} width={30} height={92} rx={14} fill="#4f7a5a" stroke="#0a0f18" strokeWidth={5} />
      <circle cx={0} cy={-30} r={62} fill={C.skin} stroke="#0a0f18" strokeWidth={6} />
      <path d="M -62 -38 Q -58 -104 4 -98 Q 66 -96 64 -30 Q 40 -70 -8 -62 Q -40 -58 -62 -38 Z" fill="#c9c9c9" stroke="#0a0f18" strokeWidth={4} />
      <ellipse cx={-21} cy={-30} rx={7} ry={shock ? 11 : 9} fill="#0a0f18" />
      <ellipse cx={21} cy={-30} rx={7} ry={shock ? 11 : 9} fill="#0a0f18" />
      {shock ? <ellipse cx={0} cy={8} rx={11} ry={14} fill="#0a0f18" /> : <path d="M -20 2 Q 0 20 20 2" stroke="#0a0f18" strokeWidth={6} fill="none" strokeLinecap="round" />}
    </svg>
  );
};

// ---------- scenes ----------
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 190, width: '100%', textAlign: 'center'}}>
        <div style={{fontFamily: HEAD, fontSize: 58, color: C.cream, lineHeight: 1.1}}>Grandpa's <span style={{color: C.mint}}>$10,000</span> (1964)</div>
        <div style={{fontFamily: HEAD, fontSize: 60, color: C.amber, lineHeight: 1.1, marginTop: 6}}>↓</div>
        <div style={{display: 'inline-block', background: C.red, color: '#fff', fontFamily: HEAD, fontSize: 108, padding: '0 30px', borderRadius: 22, border: `6px solid ${C.ink}`, transform: `rotate(-2deg) scale(${1 + 0.03 * Math.sin(f / 5)})`}}>$697 MILLION</div>
        <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 40, color: C.muted, marginTop: 18}}>S&amp;P 500: about $5 million</div>
      </div>
      <Grandpa x={330} y={860} s={1} shock={f > Q.m697} />
      <div style={{position: 'absolute', top: 1140, left: 200, width: 260, textAlign: 'center', fontFamily: BODY, fontSize: 28, color: C.muted}}>(illustration)</div>
      <div style={{position: 'absolute', top: 760, left: 560, width: 460, textAlign: 'center', opacity: fade(f, Q.k10 - 4)}}>
        <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 34, color: C.muted}}>in Warren Buffett's company</div>
        {f < Q.m697 - 4 ? <div style={{fontFamily: HEAD, fontSize: 80, color: C.cream, lineHeight: 1.15}}>$10,000</div> : <div style={{fontFamily: HEAD, fontSize: 80, color: C.mint, lineHeight: 1.15, transform: `scale(${sp(f, Q.m697 - 4)})`}}>~$697M</div>}
        <div style={{display: 'inline-block', marginTop: 8, background: C.amber, color: C.bg, fontFamily: HEAD, fontSize: 36, padding: '2px 18px', borderRadius: 12}}>{f >= Q.m697 - 4 ? 'AT THE DEC 1, 2026 CLOSE' : 'END OF 1964'}</div>
      </div>
      <Hero pose="shock_shock" x={890} y={770} h={240} />
    </AbsoluteFill>
  );
};

// Jar of coins: 1 coin = about $5 million. S&P = 1 coin; Berkshire = 139 coins (697 / 5).
const Jars: React.FC = () => {
  const f = useCurrentFrame();
  const bk = Math.round(139 * grow(f, Q.same + 4, 40));
  const cols = 10, g = 46;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 190, width: '100%', textAlign: 'center'}}>
        <div style={{fontFamily: HEAD, fontSize: 56, color: C.cream, lineHeight: 1.1}}>Same $10,000. Two jars.</div>
        <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 36, color: C.muted, marginTop: 8}}>each coin = about $5 million</div>
      </div>
      {/* S&P jar */}
      <div style={{position: 'absolute', left: 70, top: 780, width: 220, height: 320, border: `6px solid ${C.slate}`, borderTop: 'none', borderRadius: '0 0 30px 30px'}} />
      <svg style={{position: 'absolute', left: 70, top: 780}} width={220} height={320}>
        <circle cx={110} cy={290} r={20} fill={C.slate} stroke={C.ink} strokeWidth={3} opacity={fade(f, Q.m5 - 4)} />
      </svg>
      <div style={{position: 'absolute', left: 30, width: 300, top: 640, textAlign: 'center', opacity: fade(f, Q.sp - 4)}}>
        <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 32, color: C.muted}}>S&amp;P 500<br />with dividends</div>
        <div style={{fontFamily: HEAD, fontSize: 52, color: C.cream, opacity: fade(f, Q.m5 - 4)}}>~$5M</div>
      </div>
      {/* Berkshire jar */}
      <div style={{position: 'absolute', left: 400, top: 420, width: cols * g + 30, height: 680, border: `6px solid ${C.mint}`, borderTop: 'none', borderRadius: '0 0 30px 30px'}} />
      <svg style={{position: 'absolute', left: 415, top: 420}} width={cols * g} height={680}>
        {Array.from({length: bk}, (_, i) => <circle key={i} cx={(i % cols) * g + g / 2} cy={672 - Math.floor(i / cols) * g - g / 2} r={19} fill={C.mint} stroke={C.ink} strokeWidth={3} />)}
      </svg>
      <div style={{position: 'absolute', left: 400, width: cols * g + 30, top: 330, textAlign: 'center'}}>
        <span style={{fontFamily: BODY, fontWeight: 700, fontSize: 32, color: C.muted}}>Buffett's company </span>
        <span style={{fontFamily: HEAD, fontSize: 52, color: C.mint}}>~$697M</span>
      </div>
    </AbsoluteFill>
  );
};

// Two-curve race, end of 1964 to Dec 1, 2026 (shape = implied steady growth to each verified end value; linear scale).
const Race: React.FC = () => {
  const f = useCurrentFrame();
  const p = grow(f, Q.p197 - 4, Q.end - Q.p197);
  const W = 720, H = 470, X0 = 110, Y0 = 1090;
  const yMax = 697e6;
  const curve = (end: number, upto: number) => {
    const pts: string[] = [];
    for (let i = 0; i <= 61 * upto; i += 0.5) {
      const v = 10000 * Math.pow(end / 10000, i / 61);
      pts.push(`${X0 + (i / 61) * W},${Y0 - (v / yMax) * H}`);
    }
    return pts.join(' ');
  };
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 190, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 60}}>
        <div style={{textAlign: 'center', opacity: fade(f, Q.p197 - 4)}}><div style={{fontFamily: BODY, fontWeight: 700, fontSize: 32, color: C.muted}}>Buffett's company</div><div style={{fontFamily: HEAD, fontSize: 100, color: C.mint, lineHeight: 1.05}}>19.7%</div><div style={{fontFamily: BODY, fontWeight: 700, fontSize: 30, color: C.muted}}>a year</div></div>
        <div style={{textAlign: 'center', opacity: fade(f, Q.p105 - 4)}}><div style={{fontFamily: BODY, fontWeight: 700, fontSize: 32, color: C.muted}}>S&amp;P 500</div><div style={{fontFamily: HEAD, fontSize: 100, color: C.slate, lineHeight: 1.05}}>10.5%</div><div style={{fontFamily: BODY, fontWeight: 700, fontSize: 30, color: C.muted}}>a year</div></div>
      </div>
      <svg style={{position: 'absolute', left: 0, top: 0}} width={1080} height={1250}>
        <line x1={X0} x2={X0 + W} y1={Y0} y2={Y0} stroke={C.slate} strokeWidth={4} />
        <polyline points={curve(5e6, p)} fill="none" stroke={C.slate} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
        <polyline points={curve(697e6, p)} fill="none" stroke={C.mint} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
        <text x={X0 + W + 14} y={Y0 - H + 14 * p} fontFamily="Archivo Black" fontSize={40} fill={C.mint} opacity={fade(f, Q.end - 10)}>~$697M</text>
        <text x={X0 + W + 14} y={Y0 + 10} fontFamily="Archivo Black" fontSize={40} fill={C.cream} opacity={fade(f, Q.end - 10)}>~$5M</text>
        <text x={X0} y={Y0 + 48} fontFamily="Fira Sans" fontWeight={700} fontSize={32} fill={C.muted}>end of 1964</text>
        <text x={X0 + W} y={Y0 + 48} textAnchor="end" fontFamily="Fira Sans" fontWeight={700} fontSize={32} fill={C.muted}>Dec 1, 2026</text>
      </svg>
      <div style={{position: 'absolute', top: 560, left: 130, opacity: fade(f, Q.y61 - 4), transform: `scale(${0.8 + 0.2 * fade(f, Q.y61 - 4)})`, transformOrigin: 'left center'}}>
        <span style={{display: 'inline-block', background: C.amber, color: C.bg, fontFamily: HEAD, fontSize: 46, padding: '4px 22px', borderRadius: 14}}>61 YEARS</span>
      </div>
      <div style={{position: 'absolute', top: 650, left: 130, width: 420, fontFamily: HEAD, fontSize: 42, color: C.amber, opacity: fade(f, Q.gap - 4), transform: 'rotate(-3deg)', lineHeight: 1.1}}>one small gap,<br />every year</div>
      <div style={{position: 'absolute', top: 470, left: 470, textAlign: 'center', opacity: fade(f, Q.x138 - 6)}}>
        <div style={{display: 'inline-block', background: C.red, color: '#fff', fontFamily: HEAD, fontSize: 96, padding: '0 28px', borderRadius: 20, border: `6px solid ${C.ink}`, transform: `rotate(-4deg) scale(${interpolate(sp(f, Q.x138 - 4, 9), [0, 1], [1.6, 1])})`}}>~138×</div>
        <div style={{fontFamily: HEAD, fontSize: 40, color: C.cream, marginTop: 8}}>more money</div>
      </div>
    </AbsoluteFill>
  );
};

const Lesson: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 260, left: 90, right: 90, padding: '26px 34px', border: `4px solid ${C.muted}`, borderRadius: 22, background: C.panel2, opacity: fade(f, Q.past - 4), fontFamily: HEAD, fontSize: 52, color: C.cream, textAlign: 'center', lineHeight: 1.15}}>
        Past returns don't predict future ones.
      </div>
      <div style={{position: 'absolute', top: 560, width: '100%', textAlign: 'center', opacity: fade(f, Q.comp - 6)}}>
        <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 40, color: C.muted}}>just what</div>
        <div style={{fontFamily: HEAD, fontSize: 112, color: C.mint, lineHeight: 1.05, transform: `scale(${sp(f, Q.comp - 4)})`}}>COMPOUNDING</div>
        <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 40, color: C.muted, opacity: fade(f, Q.man - 4)}}>did in one man's company</div>
      </div>
      <Hero pose="think_talk" x={540} y={1210} h={300} from={Q.past} />
    </AbsoluteFill>
  );
};

const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{alignItems: 'center', paddingTop: 290, textAlign: 'center', opacity: fade(f, VEND, 6)}}>
      <div style={{fontFamily: HEAD, fontSize: 70, color: C.cream, lineHeight: 1.1}}>Full story on<br />the channel ↑</div>
      <div style={{fontFamily: HEAD, fontSize: 72, color: C.mint, marginTop: 50, lineHeight: 1.05}}>$10,000 → ~$697M</div>
      <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 36, color: C.muted, marginTop: 14}}>end of 1964 to Dec 1, 2026</div>
      <Hero pose="point_smile" x={540} y={1440} h={330} from={VEND} />
    </AbsoluteFill>
  );
};

export const BuffettGrandpa: React.FC = () => {
  const f = useCurrentFrame();
  const scene = f < Q.same - 6 ? <Hook /> : f < Q.p197 - 6 ? <Jars /> : f < Q.past - 6 ? <Race /> : f < VEND ? <Lesson /> : <End />;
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
  <Composition id="BuffettGrandpa" component={BuffettGrandpa} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
);
