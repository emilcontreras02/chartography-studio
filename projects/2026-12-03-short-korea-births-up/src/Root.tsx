import React from 'react';
import {AbsoluteFill, Audio, Composition, Img, interpolate, spring, staticFile, useCurrentFrame, Easing} from 'remotion';
import T from './timing.json';
import '@fontsource/archivo-black/latin-400.css';
import '@fontsource/fira-sans/latin-400.css';
import '@fontsource/fira-sans/latin-700.css';

// CUT Short (Dec 3, 2026) from the Dec 1 long-form "The 10 Countries Running Out of Babies": the #1 South Korea twist. New vertical layouts.
const C = {bg: '#0e1b2e', panel: '#16283f', cream: '#f6f1e7', muted: '#afb8c6', slate: '#5c7392', mint: '#3fd6a0', amber: '#f2b544', coral: '#ff8a65', red: '#ff5d5d', ink: '#0b1220'};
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

const Background: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at 50% 35%, #233f66, ${C.bg} 72%)`}}>
      <svg width={1080} height={1920}>
        {Array.from({length: 14}, (_, i) => <line key={i} x1={0} x2={1080} y1={260 + i * 90} y2={260 + i * 90} stroke="#ffffff" opacity={0.03} />)}
        {Array.from({length: 30}, (_, i) => <circle key={i} cx={(i * 337) % 1080} cy={1920 - (((i * 211) % 1920) + f * (0.3 + (i % 4) * 0.1)) % 1920} r={2 + (i % 3)} fill={i % 5 ? '#fff' : C.mint} opacity={0.07} />)}
      </svg>
    </AbsoluteFill>
  );
};
const Hero: React.FC<{pose: string; x: number; y: number; h: number; from?: number; flip?: boolean}> = ({pose, x, y, h, from = 0, flip}) => {
  const f = useCurrentFrame();
  const s = sp(f, from, 11);
  const w = h * 0.6;
  return <Img src={staticFile(`sprites/hero_${pose}.png`)} style={{position: 'absolute', left: x - w / 2, top: y - h + Math.sin(f / 7) * 5 + (1 - s) * 80, width: w, height: h, transform: `scale(${flip ? -s : s}, ${s})`, transformOrigin: '50% 100%', filter: 'drop-shadow(0 18px 18px rgba(0,0,0,.35))'}} />;
};
const Brand: React.FC = () => (
  <div style={{position: 'absolute', top: 96, left: 0, right: 0, textAlign: 'center', fontFamily: HEAD, fontSize: 30, color: C.cream, letterSpacing: 5, opacity: 0.85}}>CHART<span style={{color: C.amber}}>OGRAPHY</span></div>
);
const Source: React.FC = () => {
  const f = useCurrentFrame();
  if (f >= VEND) return null;
  const s = 'Sources: World Bank, fertility rate and population (2023) · Korea Ministry of Data and Statistics via The Korea Times (Feb 25, 2026)';
  return <div style={{position: 'absolute', top: 1440, left: 60, right: 60, textAlign: 'center', fontFamily: BODY, fontSize: 25, color: C.muted}}>{s}</div>;
};
const CHUNKS: (typeof T.caps)[] = [];
{
  let cur: typeof T.caps = [];
  for (const w of T.caps) { cur.push(w); if (cur.length === 3 || /[.?!,:]$/.test(w[0] as string)) { CHUNKS.push(cur); cur = []; } }
  if (cur.length) CHUNKS.push(cur);
}
const Captions: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const ch = CHUNKS.find((c) => t >= (c[0][1] as number) && t < (c[c.length - 1][2] as number));
  if (!ch) return null;
  return (
    <div style={{position: 'absolute', top: 1255, left: 40, right: 40, textAlign: 'center', fontFamily: HEAD, fontSize: 64, lineHeight: 1.15, color: '#fff', WebkitTextStroke: `10px ${C.bg}`, paintOrder: 'stroke fill'}}>
      {ch.map((w, i) => {
        const on = t >= (w[1] as number) && (i === ch.length - 1 || t < (ch[i + 1][1] as number));
        return <span key={i} style={{display: 'inline-block', margin: '0 8px', padding: '0 10px', borderRadius: 14, background: on ? C.amber : 'transparent', color: on ? C.bg : (w[4] ? C.mint : '#fff'), WebkitTextStroke: on ? '0px' : `10px ${C.bg}`}}>{w[0] as string}</span>;
      })}
    </div>
  );
};


// ---------- scenes (absolute frames) ----------
const Woman: React.FC<{x: number; y: number; c: string; o: number}> = ({x, y, c, o}) => (
  <g transform={`translate(${x},${y}) scale(${0.6 + 0.4 * o})`} opacity={o}>
    <circle cx={0} cy={-70} r={26} fill={c} stroke={C.ink} strokeWidth={5} />
    <path d="M -34 40 L -22 -36 Q 0 -46 22 -36 L 34 40 Z" fill={c} stroke={C.ink} strokeWidth={5} />
  </g>
);
const Baby: React.FC<{x: number; y: number; o: number}> = ({x, y, o}) => (
  <g transform={`translate(${x},${y}) scale(${0.6 + 0.4 * o})`} opacity={o}>
    <ellipse cx={0} cy={10} rx={30} ry={22} fill={C.amber} stroke={C.ink} strokeWidth={5} />
    <circle cx={-22} cy={-14} r={18} fill={C.cream} stroke={C.ink} strokeWidth={5} />
  </g>
);
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 230, width: '100%', textAlign: 'center'}}>
        <div style={{display: 'inline-block', background: C.red, color: '#fff', fontFamily: HEAD, fontSize: 60, padding: '4px 30px', borderRadius: 16, transform: 'rotate(-2deg)'}}>LOWEST ON EARTH</div>
        <div style={{fontFamily: HEAD, fontSize: 250, color: C.mint, lineHeight: 1.05, marginTop: 10}}>0.72</div>
        <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 40, color: C.cream}}>babies per woman · South Korea</div>
        <div style={{fontFamily: HEAD, fontSize: 76, color: C.amber, marginTop: 12, transform: `rotate(-3deg) scale(${1 + 0.04 * Math.sin(f / 5)})`}}>...then UP?</div>
      </div>
      <div style={{position: 'absolute', top: 820, left: 60, width: 640, fontFamily: BODY, fontWeight: 700, fontSize: 34, color: C.muted, opacity: fade(f, Q.zero - 4)}}>exact: 0.721 (2023, World Bank)</div>
      <div style={{position: 'absolute', top: 875, left: 60, width: 800, whiteSpace: 'nowrap', fontFamily: HEAD, fontSize: 48, color: C.cream, opacity: fade(f, Q.pop - 4)}}>about 51.7 million people</div>
      <svg style={{position: 'absolute', left: 0, top: 985}} width={760} height={260}>
        {[0, 1, 2, 3].map((i) => <Woman key={i} x={110 + i * 150} y={110} c={C.slate} o={fade(f, Q.three - 2 + i * 3)} />)}
        {[0, 1, 2].map((i) => <Baby key={i} x={130 + i * 150} y={220} o={fade(f, Q.three + 14 + i * 4)} />)}
        <g transform="translate(570,210)" opacity={fade(f, Q.three + 30)}><line x1={-30} y1={-30} x2={30} y2={30} stroke={C.red} strokeWidth={9} /><line x1={30} y1={-30} x2={-30} y2={30} stroke={C.red} strokeWidth={9} /></g>
      </svg>
      <Hero pose="shock_shock" x={890} y={1230} h={280} />
    </AbsoluteFill>
  );
};

const YRS: [string, number][] = [['2021', 0.81], ['2022', 0.78], ['2023', 0.72], ['2024', 0.75], ['2025', 0.8]];
const Twist: React.FC = () => {
  const f = useCurrentFrame();
  const X = (i: number) => 140 + i * 200;
  const Y = (v: number) => 900 - (v - 0.68) * 3000;
  const shown = [Q.twist + 4, Q.twist + 10, Q.twist + 16, Q.y2025, Q.p08];
  const pts = YRS.map(([, v], i) => [X(i), Y(v)]);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 230, width: '100%', textAlign: 'center'}}>
        <div style={{display: 'inline-block', background: C.red, color: '#fff', fontFamily: HEAD, fontSize: 70, padding: '6px 34px', borderRadius: 18, transform: `rotate(-3deg) scale(${sp(f, Q.twist - 4)})`}}>THE TWIST</div>
        <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 36, color: C.muted, marginTop: 14}}>South Korea, babies per woman</div>
      </div>
      <svg style={{position: 'absolute', left: 0, top: 0}} width={1080} height={1250}>
        <line x1={80} x2={1000} y1={1000} y2={1000} stroke={C.slate} strokeWidth={3} />
        {YRS.map(([y], i) => <text key={y} x={X(i)} y={1050} textAnchor="middle" fontFamily="Fira Sans" fontWeight={700} fontSize={34} fill={i === 4 ? C.mint : C.muted}>{y}</text>)}
        {pts.slice(1).map((p, i) => {
          const o = interpolate(f, [shown[i + 1] - 8, shown[i + 1]], [0, 1], clamp);
          const a = pts[i];
          return <line key={i} x1={a[0]} y1={a[1]} x2={a[0] + (p[0] - a[0]) * o} y2={a[1] + (p[1] - a[1]) * o} stroke={i >= 2 ? C.mint : C.coral} strokeWidth={10} strokeLinecap="round" />;
        })}
        {pts.map((p, i) => {
          const o = fade(f, shown[i] - 2, 6);
          const last = i === 4;
          return (
            <g key={i} opacity={o}>
              <circle cx={p[0]} cy={p[1]} r={last ? 22 : 15} fill={i === 2 ? C.red : last ? C.mint : C.cream} stroke={C.ink} strokeWidth={5} />
              <text x={p[0]} y={p[1] + (i === 2 ? 70 : -36)} textAnchor="middle" fontFamily="Archivo Black" fontSize={last ? 64 : 40} fill={i === 2 ? C.red : last ? C.mint : C.cream}>{YRS[i][1].toFixed(2)}</text>
            </g>
          );
        })}
        <text x={X(2)} y={Y(0.72) + 118} textAnchor="middle" fontFamily="Fira Sans" fontWeight={700} fontSize={30} fill={C.red} opacity={fade(f, Q.twist + 16)}>record low</text>
      </svg>
    </AbsoluteFill>
  );
};

const Births: React.FC = () => {
  const f = useCurrentFrame();
  const n = Math.round(254457 * interpolate(f, [Q.births - 4, Q.births + 40], [0.6, 1], {...clamp, easing: Easing.out(Easing.cubic)}));
  const tags: [string, string, string][] = [['most', 'most since 2021', C.cream], ['rise', 'biggest yearly jump since 2015', C.amber]];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 250, width: '100%', textAlign: 'center'}}>
        <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 40, color: C.muted}}>babies born in South Korea, 2025</div>
        <div style={{fontFamily: HEAD, fontSize: 170, color: C.mint, lineHeight: 1.1}}>{n.toLocaleString('en-US')}</div>
        <div style={{display: 'inline-block', marginTop: 20, background: C.mint, color: C.bg, fontFamily: HEAD, fontSize: 80, padding: '6px 34px', borderRadius: 18, opacity: fade(f, Q.plus - 4), transform: `scale(${sp(f, Q.plus - 4)})`}}>+16,140</div>
        <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 36, color: C.cream, marginTop: 14, opacity: fade(f, Q.plus + 6)}}>vs 2024</div>
      </div>
      {tags.map(([k, t, c], i) => (
        <div key={k} style={{position: 'absolute', top: 870 + i * 130, left: 0, right: 0, textAlign: 'center', opacity: fade(f, Q[k] - 4), transform: `translateY(${(1 - fade(f, Q[k] - 4)) * 30}px)`}}>
          <span style={{border: `6px solid ${c}`, color: c, borderRadius: 18, padding: '6px 28px', fontFamily: HEAD, fontSize: 52}}>{t}</span>
        </div>
      ))}
    </AbsoluteFill>
  );
};

const Trend: React.FC = () => {
  const f = useCurrentFrame();
  const up = interpolate(f, [Q.moved - 4, Q.moved + 20], [0, 1], {...clamp, easing: Easing.out(Easing.back(1.6))});
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 260, width: '100%', textAlign: 'center', fontFamily: HEAD, fontSize: 92, color: C.cream, lineHeight: 1.1}}>
        ONE YEAR<br /><span style={{color: C.amber}}>IS NOT A TREND</span>
      </div>
      <svg style={{position: 'absolute', left: 0, top: 560, opacity: fade(f, Q.moved - 6)}} width={1080} height={520}>
        <polyline points="140,420 340,380 540,470" fill="none" stroke={C.slate} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
        <line x1={540} y1={470} x2={540 + 300 * up} y2={470 - 330 * up} stroke={C.mint} strokeWidth={14} strokeLinecap="round" />
        <polygon points="0,-34 30,22 -30,22" fill={C.mint} transform={`translate(${540 + 300 * up},${470 - 330 * up}) rotate(43)`} opacity={up > 0.05 ? 1 : 0} />
        <text x={880} y={90} textAnchor="end" fontFamily="Archivo Black" fontSize={56} fill={C.mint} opacity={fade(f, Q.moved + 8)}>...but it moved up</text>
      </svg>
      <Hero pose="think_worry" x={200} y={1230} h={250} from={Q.trend - 6} />
    </AbsoluteFill>
  );
};

const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{alignItems: 'center', paddingTop: 300, textAlign: 'center', opacity: fade(f, VEND, 6)}}>
      <div style={{fontFamily: HEAD, fontSize: 70, color: C.cream, lineHeight: 1.1}}>Full story on<br />the channel ↑</div>
      <div style={{fontFamily: HEAD, fontSize: 84, color: C.mint, marginTop: 60, lineHeight: 1.05}}>0.72 → 0.80</div>
      <div style={{fontFamily: HEAD, fontSize: 60, color: C.amber, lineHeight: 1.15, marginTop: 20}}>One year, or a<br />turning point?</div>
      <Hero pose="point_smile" x={540} y={1440} h={330} from={VEND} />
    </AbsoluteFill>
  );
};

export const KoreaUp: React.FC = () => {
  const f = useCurrentFrame();
  const scene = f < Q.twist - 4 ? <Hook /> : f < Q.births - 6 ? <Twist /> : f < Q.trend - 6 ? <Births /> : f < VEND ? <Trend /> : <End />;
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
  <Composition id="KoreaUp" component={KoreaUp} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
);
