import React from 'react';
import {AbsoluteFill, Audio, Composition, Img, interpolate, spring, staticFile, useCurrentFrame, Easing} from 'remotion';
import T from './timing.json';
import '@fontsource/archivo-black/latin-400.css';
import '@fontsource/fira-sans/latin-400.css';
import '@fontsource/fira-sans/latin-700.css';

// CUT Short (Sun Dec 27, 2026) from the Dec 26 long-form "The 10 Best-Selling Video Games of All Time".
// New vertical layouts: a 60M race, an estimate counter, official vs estimate, the top-10 line, 869 days as dots. 0 voice credits.
// Numbers: Researcher's VERIFIED 2026-12-20/23 lines (Yahoo Finance Dec 10, Vice Dec 16, Wikipedia Dec 23); 3.6M gap = our math.
// Games appear only as title text on generic unbranded boxes. No logos, no box art, no characters, no real people.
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
      Sources: Alinea Analytics estimates (Yahoo Finance, Dec 10; Vice, as of Dec 14, 2026),<br />Take-Two, Wikipedia best-sellers list (Dec 23). Gap to #10 = our math.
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

// A generic, unbranded game box: title text only.
const Box: React.FC<{x: number; y: number; w: number; h: number; title: string; sub: string; color: string; glow?: boolean}> = ({x, y, w, h, title, sub, color, glow}) => (
  <g transform={`translate(${x} ${y})`}>
    {glow ? <rect x={-14} y={-14} width={w + 28} height={h + 28} rx={30} fill={C.mint} opacity={0.22} /> : null}
    <rect x={0} y={0} width={w} height={h} rx={18} fill={color} stroke={C.ink} strokeWidth={8} />
    <rect x={16} y={16} width={w - 32} height={h * 0.62} rx={10} fill="#0b1526" stroke={C.ink} strokeWidth={5} />
    <text x={w / 2} y={h * 0.3} textAnchor="middle" fontFamily="Archivo Black" fontSize={w * 0.112} fill={C.cream}>GRAND THEFT</text>
    <text x={w / 2} y={h * 0.43} textAnchor="middle" fontFamily="Archivo Black" fontSize={w * 0.112} fill={C.cream}>AUTO</text>
    <text x={w / 2} y={h * 0.62} textAnchor="middle" fontFamily="Archivo Black" fontSize={w * 0.24} fill={glow ? C.mint : C.amber}>{title}</text>
    <text x={w / 2} y={h * 0.86} textAnchor="middle" fontFamily="Fira Sans" fontWeight={700} fontSize={w * 0.1} fill={C.ink}>{sub}</text>
  </g>
);

// 1) Hook: both payoff numbers on screen at frame 0; a race to 60 million copies.
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const g5 = grow(f, 4, Math.max(1, Q.d869 + 20 - 4));
  const g6 = grow(f, Q.six, Math.max(1, Q.d21 + 12 - Q.six));
  const Lane = ({x, g, days, label, col}: {x: number; g: number; days: number; label: string; col: string}) => (
    <g>
      <rect x={x - 70} y={470} width={140} height={430} rx={18} fill="#0b1526" stroke={C.slate} strokeWidth={5} />
      <rect x={x - 58} y={888 - 406 * g} width={116} height={406 * g} rx={12} fill={col} />
      <text x={x} y={960} textAnchor="middle" fontFamily="Archivo Black" fontSize={62} fill={col}>{Math.round(days * g)}</text>
      <text x={x} y={1004} textAnchor="middle" fontFamily="Fira Sans" fontWeight={700} fontSize={32} fill={C.cream}>days · {label}</text>
    </g>
  );
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 170, left: 0, width: 1080, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 26}}>
        <div style={{transform: f >= Q.d869 ? pop(f, Q.d869) : 'none'}}><span style={{whiteSpace: 'nowrap', display: 'inline-block'}}><RedBox size={80}>869 DAYS</RedBox></span></div>
        <div style={{fontFamily: HEAD, fontSize: 54, color: C.cream}}>vs</div>
        <div style={{transform: f >= Q.d21 ? pop(f, Q.d21) : 'none'}}><span style={{display: 'inline-block', background: C.mint, color: C.ink, padding: '2px 26px', borderRadius: 18, border: `6px solid ${C.ink}`, fontFamily: HEAD, fontSize: 80, whiteSpace: 'nowrap'}}>21 DAYS</span></div>
      </div>
      <div style={{position: 'absolute', top: 318, width: '100%', textAlign: 'center', fontFamily: BODY, fontWeight: 700, fontSize: 40, color: C.muted}}>GTA 5 vs GTA 6 · the race to 60 million copies</div>
      <svg width={1080} height={1260} style={{position: 'absolute', left: 0, top: 0}}>
        <line x1={120} x2={960} y1={482} y2={482} stroke={C.amber} strokeWidth={5} strokeDasharray="18 12" />
        <text x={540} y={455} textAnchor="middle" fontFamily="Archivo Black" fontSize={38} fill={C.amber}>60 MILLION COPIES</text>
        <Lane x={250} g={g5} days={869} label="GTA 5" col={C.coral} />
        <Lane x={830} g={g6} days={21} label="GTA 6 (est.)" col={C.mint} />
        <Box x={400} y={560} w={280} h={380} title={f >= Q.six ? 'VI' : 'V'} sub={f >= Q.six ? 'est. 21 days' : '869 days'} color={f >= Q.six ? C.mint : C.coral} glow={f >= Q.six} />
      </svg>
      <Hero pose={f < Q.d21 ? 'think_worry' : 'shock_shock'} x={540} y={1250 + (f >= Q.d21 && f < Q.d21 + 40 ? Math.sin(f * 1.6) * 8 : 0)} h={240} />
    </AbsoluteFill>
  );
};

// 2) It's an estimate: Alinea's sell-through count by Dec 14.
const Estimate: React.FC = () => {
  const f = useCurrentFrame();
  const n = interpolate(f, [Q.m614 - 8, Q.m614 + 30], [0, 61.4], {...clamp, easing: Easing.out(Easing.cubic)});
  const boxes = Math.round(interpolate(f, [Q.est, Q.m614 + 30], [0, 14], clamp));
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 178, width: '100%', textAlign: 'center', transform: `${pop(f, Q.est)} rotate(-3deg)`}}>
        <span style={{display: 'inline-block', border: `8px solid ${C.amber}`, color: C.amber, fontFamily: HEAD, fontSize: 92, padding: '0 34px', borderRadius: 16}}>AN ESTIMATE</span>
      </div>
      <div style={{position: 'absolute', top: 330, width: '100%', textAlign: 'center', fontFamily: BODY, fontWeight: 700, fontSize: 40, color: C.cream, opacity: fade(f, Q.est + 10)}}>
        Alinea Analytics · copies people <span style={{color: C.mint}}>actually bought</span>
      </div>
      <svg width={1080} height={700} style={{position: 'absolute', left: 0, top: 410}}>
        {Array.from({length: boxes}, (_, i) => {
          const x = 70 + (i % 2) * 120, y = 600 - Math.floor(i / 2) * 82;
          return <g key={i} transform={`translate(${x} ${y})`}><rect width={108} height={74} rx={10} fill={i % 3 ? C.slate : C.mint} stroke={C.ink} strokeWidth={5} /><text x={54} y={48} textAnchor="middle" fontFamily="Archivo Black" fontSize={26} fill={C.ink}>GTA VI</text></g>;
        })}
      </svg>
      <div style={{position: 'absolute', top: 470, left: 360, fontFamily: BODY, fontWeight: 700, fontSize: 44, color: C.muted, opacity: fade(f, Q.est + 14)}}>By December 14, 2026</div>
      <div style={{position: 'absolute', top: 540, left: 350, fontFamily: HEAD, fontSize: 150, color: f >= Q.m614 - 8 ? C.mint : C.slate, lineHeight: 1, opacity: fade(f, Q.est + 14)}}>{f >= Q.m614 - 8 ? `${n.toFixed(1)}M` : '??.?M'}</div>
      {f >= Q.m614 + 10 ? <div style={{position: 'absolute', top: 705, left: 362, fontFamily: BODY, fontWeight: 700, fontSize: 44, color: C.cream}}>copies (estimated)</div> : null}
      {f >= Q.b54 - 4 ? <div style={{position: 'absolute', top: 800, left: 356, transform: pop(f, Q.b54 - 4), transformOrigin: '0% 50%'}}><RedBox size={104}>$5.4B</RedBox></div> : null}
      {f >= Q.b54 + 8 ? <div style={{position: 'absolute', top: 955, left: 362, fontFamily: BODY, fontWeight: 700, fontSize: 40, color: C.cream}}>estimated revenue</div> : null}
      <Hero pose="point_talk" x={900} y={1250} h={250} flip from={Q.bought} />
    </AbsoluteFill>
  );
};

// 3) Official vs estimate: Take-Two confirmed 32.5M (pre-launch) -> #29 on Wikipedia's list.
const Official: React.FC = () => {
  const f = useCurrentFrame();
  const gO = grow(f, Q.m325 - 6, 24);
  const Card = ({x, title, who, val, frac, col, on}: {x: number; title: string; who: string; val: string; frac: number; col: string; on: number}) => (
    <div style={{position: 'absolute', top: 330, left: x, width: 440, height: 690, background: C.panel, border: `6px solid ${col}`, borderRadius: 28, opacity: f >= on ? 1 : 0.3}}>
      <div style={{marginTop: 26, textAlign: 'center', fontFamily: HEAD, fontSize: 46, color: col}}>{title}</div>
      <div style={{textAlign: 'center', fontFamily: BODY, fontWeight: 700, fontSize: 32, color: C.muted}}>{who}</div>
      <div style={{position: 'absolute', bottom: 150, left: 120, width: 200, height: 360 * frac, background: col, borderRadius: 14}} />
      <div style={{position: 'absolute', bottom: 50, width: '100%', textAlign: 'center', fontFamily: HEAD, fontSize: 80, color: C.cream}}>{val}</div>
    </div>
  );
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 178, width: '100%', textAlign: 'center', fontFamily: HEAD, fontSize: 74, color: C.cream, transform: pop(f, Q.take - 6)}}>Official <span style={{color: C.amber}}>vs</span> estimate</div>
      <Card x={70} title="OFFICIAL" who="Take-Two · sold before launch" val="32.5M" frac={(32.5 / 61.4) * gO} col={C.amber} on={Q.take - 6} />
      <Card x={570} title="ESTIMATE" who="Alinea · by Dec 14" val="61.4M" frac={1} col={C.mint} on={Q.take - 6} />
      {f >= Q.wiki - 4 ? (
        <div style={{position: 'absolute', top: 640, left: 110, width: 360, transform: `${pop(f, Q.n29 - 6)} rotate(-5deg)`, background: C.cream, color: C.ink, borderRadius: 18, border: `6px solid ${C.ink}`, padding: '14px 10px', textAlign: 'center'}}>
          <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 30}}>Wikipedia's list</div>
          <div style={{fontFamily: HEAD, fontSize: 96, lineHeight: 1, color: f >= Q.n29 - 6 ? C.red : C.ink}}>{f >= Q.n29 - 6 ? '#29' : '#?'}</div>
        </div>
      ) : null}
      <Hero pose="shrug_talk" x={540} y={1250} h={200} from={Q.wiki} />
    </AbsoluteFill>
  );
};

// 4) The top-10 line: 65M; the estimate sits about 3.6M short. PS5 + Xbox only, no PC date.
const Ladder: React.FC = () => {
  const f = useCurrentFrame();
  const W = 700 / 65;
  const rows: [string, number, string, number][] = [['#9  Skyrim', 65, C.slate, Q.onest - 6], ['#10  The Witcher 3', 65, C.slate, Q.onest], ['GTA 6 (estimate)', 61.4, C.mint, Q.onest + 10]];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 178, width: '100%', textAlign: 'center', fontFamily: HEAD, fontSize: 70, color: C.cream, lineHeight: 1.05, transform: pop(f, Q.onest - 6)}}>The <span style={{color: C.amber}}>top 10</span> line</div>
      <div style={{position: 'absolute', top: 268, width: '100%', textAlign: 'center', fontFamily: BODY, fontWeight: 700, fontSize: 36, color: C.muted}}>lifetime copies sold</div>
      <div style={{position: 'absolute', top: 370, left: 70}}>
        {rows.map(([n, v, col, on], i) => (
          <div key={n} style={{marginBottom: 34, opacity: f >= on ? 1 : 0.25}}>
            <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 36, color: C.cream}}>{n}</div>
            <div style={{display: 'flex', alignItems: 'center'}}>
              <div style={{width: Math.max(8, v * W * grow(f, on, 16)), height: 58, background: col, borderRadius: 10, border: `4px solid ${C.ink}`}} />
              <div style={{marginLeft: i === 2 ? 64 : 16, fontFamily: HEAD, fontSize: 44, color: i === 2 ? C.mint : C.cream}}>{v === 61.4 ? '61.4M' : '65M'}</div>
            </div>
          </div>
        ))}
      </div>
      <svg width={1080} height={1260} style={{position: 'absolute', left: 0, top: 0}}>
        <line x1={70 + 65 * W} x2={70 + 65 * W} y1={360} y2={760} stroke={C.amber} strokeWidth={5} strokeDasharray="12 10" />
        {f >= Q.m36 - 4 ? <g opacity={fade(f, Q.m36 - 4)}>
          <line x1={70 + 61.4 * W} x2={70 + 65 * W} y1={790} y2={790} stroke={C.coral} strokeWidth={8} />
          <line x1={70 + 61.4 * W} x2={70 + 61.4 * W} y1={772} y2={808} stroke={C.coral} strokeWidth={8} />
          <line x1={70 + 65 * W} x2={70 + 65 * W} y1={772} y2={808} stroke={C.coral} strokeWidth={8} />
        </g> : null}
      </svg>
      {f >= Q.m36 - 4 ? <div style={{position: 'absolute', top: 830, left: 360, transform: pop(f, Q.m36 - 4), transformOrigin: '50% 0%'}}><RedBox size={72}>3.6M short</RedBox><div style={{fontFamily: BODY, fontWeight: 700, fontSize: 28, color: C.muted, marginTop: 6, textAlign: 'center'}}>our math: 65M - 61.4M</div></div> : null}
      {f >= Q.ps5 - 4 ? <div style={{position: 'absolute', top: 1035, left: 70, transform: pop(f, Q.ps5 - 4), transformOrigin: '0% 50%', background: C.panel, border: `5px solid ${C.mint}`, borderRadius: 16, padding: '8px 22px', fontFamily: HEAD, fontSize: 44, color: C.cream}}>PS5 + Xbox only</div> : null}
      {f >= Q.pc - 4 ? <div style={{position: 'absolute', top: 1130, left: 70, transform: pop(f, Q.pc - 4), transformOrigin: '0% 50%', background: C.panel, border: `5px solid ${C.coral}`, borderRadius: 16, padding: '8px 22px', fontFamily: HEAD, fontSize: 44, color: C.cream}}>PC: no date announced</div> : null}
      <Hero pose="think_talk" x={910} y={1250} h={250} flip from={Q.n10} />
    </AbsoluteFill>
  );
};

// 5) Punchline: 869 days as dots; 21 of them light up.
const Punch: React.FC = () => {
  const f = useCurrentFrame();
  const filled = Math.round(interpolate(f, [Q.bro, Q.yrs + 30], [0, 869], clamp));
  const lit = f >= Q.weeks - 6;
  const COLS = 33, S = 28;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 170, width: '100%', textAlign: 'center', fontFamily: HEAD, fontSize: 64, color: C.cream, lineHeight: 1.1}}>
        {lit ? <><span style={{color: C.coral}}>2+ years</span> vs <span style={{color: C.mint}}>3 weeks</span></> : <>GTA 5: <span style={{color: C.coral}}>{filled} days</span></>}
      </div>
      {!lit ? <div style={{position: 'absolute', top: 252, width: '100%', textAlign: 'center', fontFamily: BODY, fontWeight: 700, fontSize: 34, color: C.muted}}>each dot = one day to 60 million copies</div> : null}
      <svg width={1080} height={900} style={{position: 'absolute', left: 0, top: 320}}>
        {Array.from({length: 869}, (_, i) => {
          const x = 92 + (i % COLS) * S, y = 20 + Math.floor(i / COLS) * S;
          const g6 = lit && i < 21;
          return <circle key={i} cx={x} cy={y} r={g6 ? 12 : 9} fill={g6 ? C.mint : i < filled ? (lit ? '#7a4a44' : C.coral) : '#22385a'} />;
        })}
      </svg>
      {lit ? <div style={{position: 'absolute', top: 252, left: 250, transform: `${pop(f, Q.weeks - 6)} rotate(-3deg)`, background: C.mint, color: C.ink, fontFamily: HEAD, fontSize: 34, padding: '4px 16px', borderRadius: 14, border: `5px solid ${C.ink}`}}>GTA 6: about 21 days (est.)</div> : null}
      <Hero pose="shock_shock" x={965} y={1262} h={170} from={Q.weeks - 6} />
    </AbsoluteFill>
  );
};

const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{opacity: fade(f, VEND, 6)}}>
      <div style={{position: 'absolute', top: 290, width: '100%', textAlign: 'center', fontFamily: HEAD, fontSize: 84, color: C.cream, lineHeight: 1.12}}>Did <span style={{color: C.amber}}>you</span> get it<br />for Christmas?</div>
      <div style={{position: 'absolute', top: 500, width: '100%', textAlign: 'center', fontFamily: BODY, fontWeight: 700, fontSize: 42, color: C.muted}}>Tell us in the comments.</div>
      <div style={{position: 'absolute', top: 640, width: '100%', textAlign: 'center', fontFamily: HEAD, fontSize: 110, color: C.mint, lineHeight: 1, transform: `translateY(${Math.sin(f / 5) * 10}px)`}}>↑</div>
      <div style={{position: 'absolute', top: 770, width: '100%', textAlign: 'center', fontFamily: HEAD, fontSize: 72, color: C.mint, lineHeight: 1.1}}>Full story on<br />the channel</div>
      <Hero pose="point_smile" x={540} y={1400} h={400} from={VEND} />
    </AbsoluteFill>
  );
};

export const Gta869: React.FC = () => {
  const f = useCurrentFrame();
  const scene = f < Q.est - 6 ? <Hook /> : f < Q.take - 6 ? <Estimate /> : f < Q.onest - 6 ? <Official /> : f < Q.bro - 6 ? <Ladder /> : f < VEND ? <Punch /> : <End />;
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
  <Composition id="Gta869" component={Gta869} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
);
