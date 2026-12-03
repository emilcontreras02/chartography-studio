import React from 'react';
import {AbsoluteFill, Audio, Composition, Img, interpolate, spring, staticFile, useCurrentFrame, Easing} from 'remotion';
import T from './timing.json';
import '@fontsource/archivo-black/latin-400.css';
import '@fontsource/fira-sans/latin-400.css';
import '@fontsource/fira-sans/latin-700.css';

// CUT Short (Dec 6, 2026) from the Dec 5 long-form "How The Children's Place Lost Everything": the $31M vs $76M twist. New vertical layouts.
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
  const s = 'Sources: The Children\'s Place SEC Form 8-K (Nov 23, 2026) · court filings via Bondoro (Nov 12, 2026) · ElevenFlo case calendar';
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
  if (useCurrentFrame() >= VEND) return null;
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
const Tag: React.FC<{x: number; y: number; w: number; label: string; price?: string; c: string; o: number; rot?: number}> = ({x, y, w, label, price, c, o, rot = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, transform: `translateY(${(1 - o) * 40}px) rotate(${rot}deg)`, background: C.cream, borderRadius: 18, border: `6px solid ${C.ink}`, boxShadow: '0 14px 24px rgba(0,0,0,.35)', padding: '14px 20px', textAlign: 'center'}}>
    <div style={{position: 'absolute', left: 18, top: 18, width: 22, height: 22, borderRadius: 11, background: C.bg}} />
    <div style={{fontFamily: HEAD, fontSize: 40, color: C.bg, lineHeight: 1.1}}>{label}</div>
    {price && <div style={{fontFamily: HEAD, fontSize: 64, color: c, lineHeight: 1.1}}>{price}</div>}
  </div>
);

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 210, width: '100%', textAlign: 'center'}}>
        <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 44, color: C.muted}}>Gymboree + Crazy 8 in 2019</div>
        <div style={{fontFamily: HEAD, fontSize: 150, color: C.cream, lineHeight: 1.05, position: 'relative', display: 'inline-block'}}>
          $76M
          <div style={{position: 'absolute', left: -10, right: -10, top: '50%', height: 14, background: C.red, transform: `rotate(-8deg) scaleX(${interpolate(f, [4, 14], [0, 1], clamp)})`, borderRadius: 7}} />
        </div>
        <div style={{marginTop: 10}}><span style={{display: 'inline-block', background: C.red, color: '#fff', fontFamily: HEAD, fontSize: 170, padding: '0 36px', borderRadius: 22, transform: `rotate(-2deg) scale(${1 + 0.03 * Math.sin(f / 5)})`}}>$31M?</span></div>
        <div style={{fontFamily: HEAD, fontSize: 52, color: C.amber, marginTop: 18}}>now for all 5 brands</div>
      </div>
      <div style={{position: 'absolute', top: 1010, left: 60, width: 640, fontFamily: BODY, fontWeight: 700, fontSize: 36, color: C.mint, opacity: fade(f, Q.p76 - 4)}}>2019 price: $76 million<br />for Gymboree + Crazy 8</div>
      <Hero pose="shock_shock" x={880} y={1230} h={290} />
    </AbsoluteFill>
  );
};

const BRANDS: [string, string][] = [['gym', 'Gymboree'], ['crazy', 'Crazy 8'], ['plus', "The Children's Place"], ['sugar', 'Sugar & Jade'], ['pj', 'PJ Place']];
const Deal: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = Q.nov22 - 4;
  const at = (k: string) => (k === 'gym' || k === 'crazy' ? t0 + (k === 'crazy' ? 6 : 0) : Q[k] - 4);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 200, width: '100%', textAlign: 'center'}}>
        <div style={{display: 'inline-block', background: C.amber, color: C.bg, fontFamily: HEAD, fontSize: 52, padding: '4px 28px', borderRadius: 14}}>NOV 22, 2026</div>
        <div style={{fontFamily: HEAD, fontSize: 58, color: C.cream, marginTop: 16, lineHeight: 1.1}}>Mithaq Capital's offer<br /><span style={{color: C.muted, fontFamily: BODY, fontWeight: 700, fontSize: 38}}>the company's biggest owner</span></div>
      </div>
      <div style={{position: 'absolute', top: 460, left: 150, right: 150, height: 560, border: `6px dashed ${C.slate}`, borderRadius: 30}} />
      {BRANDS.map(([k, n], i) => (
        <Tag key={k} x={190} y={490 + i * 105} w={700} label={n} c={C.bg} o={fade(f, at(k), 8)} rot={i % 2 ? 2 : -2} />
      ))}
      <div style={{position: 'absolute', top: 1050, left: 0, right: 0, textAlign: 'center', opacity: fade(f, Q.web - 4)}}>
        <span style={{display: 'inline-block', border: `5px solid ${C.mint}`, color: C.mint, borderRadius: 16, padding: '4px 22px', fontFamily: HEAD, fontSize: 40}}>+ websites + customer data</span>
      </div>
    </AbsoluteFill>
  );
};

const Price: React.FC = () => {
  const f = useCurrentFrame();
  const g = (from: number) => interpolate(f, [from, from + 18], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const H = 560;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 220, width: '100%', textAlign: 'center'}}>
        <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 42, color: C.muted}}>base price for all 5 brands</div>
        <div style={{fontFamily: HEAD, fontSize: 190, color: C.mint, lineHeight: 1.05, transform: `scale(${sp(f, Q.p31 - 4)})`}}>$31M</div>
      </div>
      <svg style={{position: 'absolute', left: 0, top: 560}} width={1080} height={680}>
        <line x1={120} x2={960} y1={620} y2={620} stroke={C.slate} strokeWidth={4} />
        <rect x={210} width={240} y={620 - H * g(Q.half - 6)} height={H * g(Q.half - 6)} rx={14} fill={C.slate} />
        <rect x={630} width={240} y={620 - H * (31 / 76) * g(Q.half + 6)} height={H * (31 / 76) * g(Q.half + 6)} rx={14} fill={C.mint} />
        <text x={330} y={620 - H * g(Q.half - 6) - 24} textAnchor="middle" fontFamily="Archivo Black" fontSize={58} fill={C.cream} opacity={g(Q.half - 6)}>$76M</text>
        <text x={750} y={620 - H * (31 / 76) - 24} textAnchor="middle" fontFamily="Archivo Black" fontSize={58} fill={C.mint} opacity={g(Q.half + 6)}>$31M</text>
        <text x={330} y={665} textAnchor="middle" fontFamily="Fira Sans" fontWeight={700} fontSize={32} fill={C.muted}>2 brands, 2019</text>
        <text x={750} y={665} textAnchor="middle" fontFamily="Fira Sans" fontWeight={700} fontSize={32} fill={C.muted}>5 brands, 2026</text>
      </svg>
      <div style={{position: 'absolute', top: 820, left: 560, width: 420, textAlign: 'center', fontFamily: HEAD, fontSize: 50, color: C.amber, opacity: fade(f, Q.half + 14), transform: 'rotate(-4deg)'}}>less than half</div>
    </AbsoluteFill>
  );
};

const Buyer: React.FC = () => {
  const f = useCurrentFrame();
  const g = (from: number) => interpolate(f, [from, from + 18], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const W = 800;
  const badges: [string, string, string][] = [['buyer', 'CONTROLLING SHAREHOLDER', C.amber], ['lender', 'AND ITS LENDER', C.coral]];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 210, width: '100%', textAlign: 'center', fontFamily: HEAD, fontSize: 62, color: C.cream}}>Who is the buyer?</div>
      {badges.map(([k, t, c], i) => (
        <div key={k} style={{position: 'absolute', top: 330 + i * 110, left: 0, right: 0, textAlign: 'center', opacity: fade(f, Q[k] - 4), transform: `scale(${0.8 + 0.2 * fade(f, Q[k] - 4)})`}}>
          <span style={{border: `6px solid ${c}`, color: c, borderRadius: 18, padding: '4px 26px', fontFamily: HEAD, fontSize: 48}}>{t}</span>
        </div>
      ))}
      <div style={{position: 'absolute', top: 620, left: 140, opacity: fade(f, Q.control - 4)}}>
        <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 36, color: C.muted}}>paid for control of the company (2024)</div>
        <div style={{width: W * g(Q.control), height: 90, background: C.slate, borderRadius: 14, marginTop: 10, display: 'flex', alignItems: 'center', paddingLeft: 24, fontFamily: HEAD, fontSize: 52, color: C.cream, whiteSpace: 'nowrap', overflow: 'visible'}}>about $97.8M</div>
      </div>
      <div style={{position: 'absolute', top: 850, left: 140, opacity: fade(f, Q.every - 4)}}>
        <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 36, color: C.muted}}>offer for every brand name (2026)</div>
        <div style={{display: 'flex', alignItems: 'center', marginTop: 10}}>
          <div style={{width: W * (31 / 97.8) * g(Q.every), height: 90, background: C.mint, borderRadius: 14}} />
          <div style={{fontFamily: HEAD, fontSize: 52, color: C.mint, marginLeft: 24}}>$31M</div>
        </div>
      </div>
      <div style={{position: 'absolute', top: 1090, left: 140, fontFamily: HEAD, fontSize: 56, color: C.amber, opacity: fade(f, Q.third - 4), transform: 'rotate(-3deg)'}}>≈ one third</div>
      <Hero pose="think_talk" x={900} y={1230} h={250} from={Q.buyer} />
    </AbsoluteFill>
  );
};

const Court: React.FC = () => {
  const f = useCurrentFrame();
  const items: [string, string][] = [['court', 'Court must approve'], ['bid', 'Anyone can bid higher']];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 230, width: '100%', textAlign: 'center'}}>
        <span style={{display: 'inline-block', border: `10px solid ${C.red}`, color: C.red, fontFamily: HEAD, fontSize: 110, padding: '0 34px', borderRadius: 20, transform: `rotate(-6deg) scale(${interpolate(sp(f, Q.final - 3, 9), [0, 1], [1.8, 1])})`, opacity: fade(f, Q.final - 3, 4)}}>NOT FINAL</span>
      </div>
      {items.map(([k, t], i) => (
        <div key={k} style={{position: 'absolute', top: 500 + i * 110, left: 120, fontFamily: HEAD, fontSize: 54, color: C.cream, opacity: fade(f, Q[k] - 4), transform: `translateX(${(1 - fade(f, Q[k] - 4)) * -40}px)`}}>
          <span style={{color: C.mint}}>✓ </span>{t}
        </div>
      ))}
      <div style={{position: 'absolute', top: 760, left: 120, width: 360, opacity: fade(f, Q.due - 4), transform: `scale(${sp(f, Q.due - 4)})`, transformOrigin: '50% 50%'}}>
        <div style={{background: C.red, color: '#fff', fontFamily: HEAD, fontSize: 40, textAlign: 'center', padding: '8px 0', borderRadius: '20px 20px 0 0', border: `6px solid ${C.ink}`, borderBottom: 'none'}}>BIDS DUE</div>
        <div style={{background: C.cream, color: C.bg, fontFamily: HEAD, fontSize: 120, textAlign: 'center', borderRadius: '0 0 20px 20px', border: `6px solid ${C.ink}`, lineHeight: 1.2}}>DEC 9</div>
      </div>
      <Hero pose="think_worry" x={810} y={1230} h={290} from={Q.final} />
    </AbsoluteFill>
  );
};

const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{alignItems: 'center', paddingTop: 300, textAlign: 'center', opacity: fade(f, VEND, 6)}}>
      <div style={{fontFamily: HEAD, fontSize: 70, color: C.cream, lineHeight: 1.1}}>Full story on<br />the channel ↑</div>
      <div style={{fontFamily: HEAD, fontSize: 84, color: C.mint, marginTop: 60, lineHeight: 1.05}}>$76M → $31M</div>
      <div style={{fontFamily: HEAD, fontSize: 60, color: C.amber, lineHeight: 1.15, marginTop: 20}}>Will anyone<br />bid more?</div>
      <Hero pose="point_smile" x={540} y={1440} h={330} from={VEND} />
    </AbsoluteFill>
  );
};

export const Gymboree31: React.FC = () => {
  const f = useCurrentFrame();
  const scene = f < Q.nov22 - 6 ? <Hook /> : f < Q.base - 6 ? <Deal /> : f < Q.buyer - 6 ? <Price /> : f < Q.final - 6 ? <Buyer /> : f < VEND ? <Court /> : <End />;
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
  <Composition id="Gymboree31" component={Gymboree31} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
);
