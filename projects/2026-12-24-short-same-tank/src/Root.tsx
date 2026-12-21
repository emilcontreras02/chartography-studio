import React from 'react';
import {AbsoluteFill, Audio, Composition, Img, interpolate, spring, staticFile, useCurrentFrame, Easing} from 'remotion';
import T from './timing.json';
import MAP from './map.json';
import '@fontsource/archivo-black/latin-400.css';
import '@fontsource/fira-sans/latin-400.css';
import '@fontsource/fira-sans/latin-700.css';

// CUT Short (Thu Dec 24, 2026) from the Dec 22 long-form "The 10 States Paying the Most for Gas This Christmas".
// New vertical layouts: two pumps on the same tank, a US map, cheap-end price signs, a 15-gallon stack. 0 voice credits.
// Numbers: Researcher's VERIFIED 2026-12-16 lines (AAA state averages, Dec 15, 2026); x15 gallons = our math.
// map.json: state outlines from us-atlas 3.0.1 (US Census cartographic boundaries, public domain). No logos, no real people.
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
      Source: AAA state averages, regular unleaded, as of Dec 15, 2026.<br />Fill-up totals and differences = our math (15 gallons).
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

// 1) Hook: same tank, two bills. Both payoff numbers on screen at frame 0; the pumps run as each price is spoken.
const Pump: React.FC<{x: number; color: string; name: string; total: number; price: string; from: number; to: number}> = ({x, color, name, total, price, from, to}) => {
  const f = useCurrentFrame();
  const g = grow(f, from, Math.max(1, to - from));
  return (
    <g>
      {/* pump body */}
      <rect x={x - 120} y={500} width={240} height={420} rx={26} fill={color} stroke={C.ink} strokeWidth={8} />
      <rect x={x - 96} y={526} width={192} height={150} rx={14} fill="#0b0f14" stroke={C.ink} strokeWidth={6} />
      <text x={x} y={585} textAnchor="middle" fontFamily="Archivo Black" fontSize={48} fill={C.gold}>{`$${(total * g).toFixed(2)}`}</text>
      <text x={x} y={640} textAnchor="middle" fontFamily="Fira Sans" fontWeight={700} fontSize={30} fill={C.cream}>{price} a gallon</text>
      <text x={x} y={750} textAnchor="middle" fontFamily="Archivo Black" fontSize={46} fill={C.ink}>{name}</text>
      <rect x={x - 80} y={785} width={160} height={16} rx={8} fill={C.ink} opacity={0.35} />
      <rect x={x - 80} y={820} width={160} height={16} rx={8} fill={C.ink} opacity={0.35} />
      <rect x={x - 145} y={905} width={290} height={34} rx={10} fill={C.slate} stroke={C.ink} strokeWidth={7} />
      {/* hose to the tank */}
      <path d={`M ${x + 120} 640 C ${x + 190} 650, ${x + 185} 860, ${x + 176} 985 L ${x + 100} 1020`} fill="none" stroke={C.ink} strokeWidth={16} strokeLinecap="round" />
      {/* the tank: same size on both sides */}
      <rect x={x - 150} y={1000} width={300} height={190} rx={34} fill="#0b1526" stroke={C.cream} strokeWidth={8} />
      <clipPath id={`tank${x}`}><rect x={x - 142} y={1008} width={284} height={174} rx={27} /></clipPath>
      <g clipPath={`url(#tank${x})`}>
        <path d={`M ${x - 160} ${1190 - 176 * g + Math.sin(f / 6) * 5} Q ${x - 70} ${1178 - 176 * g} ${x} ${1190 - 176 * g} T ${x + 160} ${1190 - 176 * g} V 1200 H ${x - 160} Z`} fill={C.gold} />
      </g>
      <text x={x} y={1112} textAnchor="middle" fontFamily="Archivo Black" fontSize={44} fill="#fff" stroke={C.ink} strokeWidth={9} paintOrder="stroke">15 gallons</text>
    </g>
  );
};
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 178, width: '100%', textAlign: 'center', fontFamily: HEAD, fontSize: 92, color: C.cream, lineHeight: 1}}>SAME <span style={{color: C.amber}}>TANK</span></div>
      <div style={{position: 'absolute', top: 300, left: 0, width: 1080, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 34}}>
        <div style={{transform: f >= Q.hi ? pop(f, Q.hi) : 'none'}}><RedBox size={128}>$83</RedBox></div>
        <div style={{fontFamily: HEAD, fontSize: 60, color: C.cream}}>vs</div>
        <div style={{transform: f >= Q.oh ? pop(f, Q.oh) : 'none'}}><span style={{display: 'inline-block', background: C.mint, color: C.ink, padding: '2px 26px', borderRadius: 18, border: `6px solid ${C.ink}`, fontFamily: HEAD, fontSize: 128}}>$42</span></div>
      </div>
      <svg width={1080} height={1260} style={{position: 'absolute', left: 0, top: 0}}>
        <Pump x={250} color={C.coral} name="HAWAII" total={83.07} price="$5.54" from={6} to={Q.hi + 14} />
        <Pump x={790} color={C.mint} name="OHIO" total={41.95} price="$2.80" from={Q.ohio} to={Q.oh + 14} />
      </svg>
      <Hero pose={f < Q.oh ? 'think_worry' : 'shock_shock'} x={525} y={975 + (f >= Q.wait && f < Q.wait + 40 ? Math.sin(f * 1.6) * 8 : 0)} h={330} />
    </AbsoluteFill>
  );
};

// 2) + 3) The map: nearly double, then the cheap end lights up state by state.
const CHEAP: [string, string, string, number][] = [['Ohio', 'Ohio', '$2.80', 2.7965], ['Oklahoma', 'Oklahoma', '$2.85', 2.8529], ['Georgia', 'Georgia', '$2.92', 2.9179], ['Arkansas', 'Arkansas', '$2.94', 2.9384], ['Texas', 'Texas', '$2.94', 2.943]];
const at = (i: number) => [Q.l1, Q.l2, Q.l3, Q.l4, Q.l4 + 24][i];
const MapScene: React.FC = () => {
  const f = useCurrentFrame();
  const cheap = f >= Q.cheap - 4;
  const arc = grow(f, Q.gap, 36);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 178, width: '100%', textAlign: 'center', fontFamily: HEAD, fontSize: 76, color: C.cream, lineHeight: 1.05, transform: pop(f, Q.dbl - 6)}}>
        {cheap ? <>The <span style={{color: C.mint}}>cheap end</span></> : <>Nearly <span style={{color: C.coral}}>double</span></>}
      </div>
      <svg width={1080} height={690} viewBox="0 0 1000 639" style={{position: 'absolute', left: 0, top: 260}}>
        <g transform="translate(12 12)">
          {MAP.map((s) => {
            const i = CHEAP.findIndex((c) => c[0] === s.n);
            const lit = s.n === 'Hawaii' || (s.n === 'Ohio' && !cheap) || (i >= 0 && cheap && f >= at(i));
            return <path key={s.n} d={s.d} fill={s.n === 'Hawaii' ? C.coral : lit ? C.mint : '#2b4468'} stroke={C.bg} strokeWidth={s.n === 'Hawaii' ? 0.5 : 1.6} />;
          })}
          <circle cx={299} cy={570} r={52 + Math.sin(f / 6) * 3} fill="none" stroke={C.coral} strokeWidth={5} />
          <path d="M 299 518 C 330 250, 560 90, 724 240" fill="none" stroke={C.amber} strokeWidth={7} strokeDasharray="16 12" strokeDashoffset={-f} opacity={cheap ? 0 : 1} clipPath="url(#arcclip)" />
          <clipPath id="arcclip"><rect x={240} y={0} width={500 * arc} height={620} /></clipPath>
          <g transform="translate(365 588)"><rect x={0} y={-36} width={152} height={52} rx={12} fill={C.coral} stroke={C.ink} strokeWidth={4} /><text x={76} y={4} textAnchor="middle" fontFamily="Archivo Black" fontSize={36} fill={C.ink}>$5.54</text></g>
          {!cheap ? <g transform="translate(724 300)"><rect x={-76} y={-36} width={152} height={52} rx={12} fill={C.mint} stroke={C.ink} strokeWidth={4} /><text x={0} y={4} textAnchor="middle" fontFamily="Archivo Black" fontSize={36} fill={C.ink}>$2.80</text></g> : null}
        </g>
      </svg>
      {!cheap ? (
        <div style={{position: 'absolute', top: 1010, left: 60, right: 330, fontFamily: BODY, fontWeight: 700, fontSize: 44, color: C.cream, lineHeight: 1.25, opacity: fade(f, Q.dbl)}}>
          One gallon of regular:<br /><span style={{color: C.coral}}>Hawaii $5.54</span><br /><span style={{color: C.mint}}>Ohio $2.80</span>
        </div>
      ) : (
        <div style={{position: 'absolute', top: 968, left: 60, width: 960}}>
          {[['Hawaii', 'Hawaii', '$5.54', 5.538] as [string, string, string, number], ...CHEAP].map((c, j) => {
            const on = j === 0 ? Q.cheap - 4 : at(j - 1);
            const g = grow(f, on, 14);
            return (
              <div key={c[0]} style={{display: 'flex', alignItems: 'center', height: 44, opacity: f >= on ? 1 : 0.28}}>
                <div style={{width: 200, fontFamily: BODY, fontWeight: 700, fontSize: 34, color: C.cream}}>{c[1]}</div>
                <div style={{width: Math.max(8, 560 * (c[3] / 5.538) * g), height: 32, background: j ? C.mint : C.coral, borderRadius: 8}} />
                <div style={{marginLeft: 16, fontFamily: HEAD, fontSize: 36, color: j ? C.mint : C.coral, opacity: fade(f, on + 6)}}>{c[2]}</div>
              </div>
            );
          })}
        </div>
      )}
      {!cheap ? <Hero pose="point_talk" x={880} y={1250} h={290} flip from={Q.dbl} /> : null}
    </AbsoluteFill>
  );
};

// 4) Punchline: $2.74 more x 15 gallons = about $41 more, nearly double.
const Extra: React.FC = () => {
  const f = useCurrentFrame();
  const sum = f >= Q.comes - 6;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 178, width: '100%', textAlign: 'center', fontFamily: HEAD, fontSize: 60, color: C.cream, lineHeight: 1.1}}>Hawaii pays <span style={{color: C.coral}}>$2.74 more</span></div>
      <div style={{position: 'absolute', top: 256, width: '100%', textAlign: 'center', fontFamily: BODY, fontWeight: 700, fontSize: 42, color: C.muted}}>than Ohio, on every gallon</div>
      <svg width={1080} height={620} style={{position: 'absolute', left: 0, top: 340}}>
        {Array.from({length: 15}, (_, i) => {
          const s = sp(f, Q.pays + 4 + i * 5, 12);
          const x = 130 + (i % 5) * 205, y = 100 + Math.floor(i / 5) * 200;
          return (
            <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
              <path d="M -62 -50 H 30 L 62 -18 V 74 Q 62 84 52 84 H -52 Q -62 84 -62 74 Z" fill={C.coral} stroke={C.ink} strokeWidth={7} strokeLinejoin="round" />
              <path d="M -36 -50 V -74 H 14 V -50" fill="none" stroke={C.slate} strokeWidth={11} />
              <text x={0} y={34} textAnchor="middle" fontFamily="Archivo Black" fontSize={27} fill={C.ink}>+$2.74</text>
            </g>
          );
        })}
      </svg>
      {sum ? (
        <>
          <div style={{position: 'absolute', top: 975, left: 60, fontFamily: BODY, fontWeight: 700, fontSize: 40, color: C.cream, opacity: fade(f, Q.comes - 6)}}>15 gallons later:</div>
          {f >= Q.c41 - 4 ? <div style={{position: 'absolute', top: 1035, left: 56, transform: pop(f, Q.c41 - 4), transformOrigin: '0% 50%'}}><RedBox size={104}>+$41</RedBox></div> : null}
          {f >= Q.c41 + 10 ? <div style={{position: 'absolute', top: 1080, left: 415, fontFamily: BODY, fontWeight: 700, fontSize: 42, color: C.cream}}>per fill-up</div> : null}
          {f >= Q.last - 2 ? <div style={{position: 'absolute', top: 968, left: 415, transform: `${pop(f, Q.last - 2)} rotate(-4deg)`, background: C.amber, color: C.ink, fontFamily: HEAD, fontSize: 38, padding: '6px 18px', borderRadius: 16, border: `6px solid ${C.ink}`}}>NEARLY DOUBLE</div> : null}
          <Hero pose="shock_shock" x={935} y={1262} h={270} from={Q.comes} />
        </>
      ) : null}
    </AbsoluteFill>
  );
};

const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{opacity: fade(f, VEND, 6)}}>
      <div style={{position: 'absolute', top: 290, width: '100%', textAlign: 'center', fontFamily: HEAD, fontSize: 84, color: C.cream, lineHeight: 1.12}}>What did <span style={{color: C.amber}}>you</span><br />pay this week?</div>
      <div style={{position: 'absolute', top: 500, width: '100%', textAlign: 'center', fontFamily: BODY, fontWeight: 700, fontSize: 42, color: C.muted}}>Tell us in the comments.</div>
      <div style={{position: 'absolute', top: 640, width: '100%', textAlign: 'center', fontFamily: HEAD, fontSize: 110, color: C.mint, lineHeight: 1, transform: `translateY(${Math.sin(f / 5) * 10}px)`}}>↑</div>
      <div style={{position: 'absolute', top: 770, width: '100%', textAlign: 'center', fontFamily: HEAD, fontSize: 72, color: C.mint, lineHeight: 1.1}}>Full story on<br />the channel</div>
      <Hero pose="point_smile" x={540} y={1400} h={400} from={VEND} />
    </AbsoluteFill>
  );
};

export const SameTank: React.FC = () => {
  const f = useCurrentFrame();
  const scene = f < Q.dbl - 6 ? <Hook /> : f < Q.pays - 6 ? <MapScene /> : f < VEND ? <Extra /> : <End />;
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
  <Composition id="SameTank" component={SameTank} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
);
