import React from 'react';
import {AbsoluteFill, Audio, Composition, Img, interpolate, spring, staticFile, useCurrentFrame, Easing} from 'remotion';
import T from './timing.json';
import '@fontsource/archivo-black/latin-400.css';
import '@fontsource/fira-sans/latin-400.css';
import '@fontsource/fira-sans/latin-700.css';

// CUT Short (Sun Dec 13, 2026) from the Dec 12 long-form "The 10 Biggest Opening Weekends Ever, Before Doomsday".
// New vertical layouts (ticket duel, popcorn bucket filling past the old record, photo-finish lanes). 0 voice credits.
// Numbers: Researcher's VERIFIED 2026-12-06 / 2026-12-09 lines. Titles as text only: no characters, logos or posters.
const C = {bg: '#0e1b2e', panel2: '#22365a', cream: '#f6f1e7', ticket: '#f3e5c3', muted: '#afb8c6', slate: '#5c7392', mint: '#3fd6a0', amber: '#f2b544', coral: '#ff8a65', red: '#ff5d5d', ink: '#0b1220'};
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
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 34%, #2a4470, ${C.bg} 62%, #08101d 100%)`}}>
      <svg width={1080} height={1920}>
        {/* projector beam */}
        <path d="M 540 -40 L 60 1220 L 1020 1220 Z" fill="#fff" opacity={0.035 + 0.008 * Math.sin(f / 4)} />
        {/* two rows of theater seats */}
        {[0, 1].map((r) => Array.from({length: 8}, (_, i) => (
          <path key={`${r}-${i}`} d={`M ${i * 150 - 60 + r * 75} 1920 v -${250 - r * 110} q 0 -50 50 -50 h 36 q 50 0 50 50 v ${250 - r * 110} Z`} fill={r ? '#3a1a24' : '#2a141d'} stroke="#12080d" strokeWidth={5} />
        )))}
      </svg>
    </AbsoluteFill>
  );
};
const Hero: React.FC<{pose: string; x: number; y: number; h: number; from?: number}> = ({pose, x, y, h, from = 0}) => {
  const f = useCurrentFrame();
  const s = from <= 0 ? 1 : sp(f, from, 11);
  const w = h * 0.6;
  return <Img src={staticFile(`sprites/hero_${pose}.png`)} style={{position: 'absolute', left: x - w / 2, top: y - h + Math.sin(f / 7) * 5 + (1 - s) * 80, width: w, height: h, objectFit: 'contain', transform: `scale(${s})`, transformOrigin: '50% 100%', filter: 'drop-shadow(0 18px 18px rgba(0,0,0,.35))'}} />;
};
const Brand: React.FC = () => (
  <div style={{position: 'absolute', top: 110, left: 0, right: 0, textAlign: 'center', fontFamily: HEAD, fontSize: 30, color: C.cream, letterSpacing: 5, opacity: 0.85}}>CHART<span style={{color: C.amber}}>OGRAPHY</span></div>
);
const Source: React.FC = () => {
  const f = useCurrentFrame();
  if (f >= VEND) return null;
  return (
    <div style={{position: 'absolute', top: 1425, left: 60, right: 60, textAlign: 'center', fontFamily: BODY, fontSize: 25, color: C.muted, lineHeight: 1.3}}>
      {f >= Q.next - 6
        ? <>Sources: Deadline (via Fiction Horizon, Dec 9, 2026) and Box Office Pro<br />(via The Main Street Mouse, Dec 3, 2026). Forecasts, not results.</>
        : <>Source: Box Office Mojo via Wikipedia (checked Dec 9, 2026)<br />US + Canada, first 3 days, not adjusted for inflation</>}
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

const Ticket: React.FC<{top: number; title: string; year: string; amount: string; color: string; rot: number; scale?: number; dim?: number}> = ({top, title, year, amount, color, rot, scale = 1, dim = 1}) => (
  <div style={{position: 'absolute', left: 80, top, width: 920, height: 250, transform: `rotate(${rot}deg) scale(${scale})`, opacity: dim}}>
    <div style={{position: 'absolute', inset: 0, background: C.ticket, borderRadius: 26, border: `7px solid ${C.ink}`, boxShadow: '0 20px 40px rgba(0,0,0,.4)'}} />
    <div style={{position: 'absolute', left: 36, top: 26, fontFamily: BODY, fontWeight: 700, fontSize: 36, color: '#6b4a1a'}}>{title} <span style={{opacity: 0.75}}>({year})</span></div>
    <div style={{position: 'absolute', left: 32, top: 72, fontFamily: HEAD, fontSize: 138, color, lineHeight: 1.05}}>{amount}</div>
    <div style={{position: 'absolute', right: 150, top: 14, bottom: 14, borderLeft: `6px dashed ${C.ink}`}} />
    <div style={{position: 'absolute', right: 7, top: 7, bottom: 7, width: 142, background: C.amber, borderRadius: '0 19px 19px 0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: HEAD, fontSize: 64, color: C.ink}}>{title.startsWith('Spider') ? '#1' : '#2'}</div>
  </div>
);

// 1) Ticket duel: both numbers on screen from frame 0.
const Duel: React.FC = () => {
  const f = useCurrentFrame();
  const pulse = 1 + 0.04 * sp(f, Q.m360 - 4, 6) * Math.exp(-(Math.max(0, f - Q.m360)) / 25);
  const record = f >= Q.big - 4;
  const gap = f >= Q.won - 4;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 185, width: '100%', textAlign: 'center', fontFamily: HEAD, fontSize: 62, lineHeight: 1.1, color: C.cream}}>
        {record ? <>Biggest opening<br /><span style={{color: C.amber}}>weekend in history</span></> : <>Who won the biggest<br /><span style={{color: C.amber}}>weekend in movies?</span></>}
      </div>
      <Ticket top={375} title="Spider-Man: Brand New Day" year="2026" amount="$360M" color="#0f8a60" rot={-2} scale={pulse} />
      {f >= Q.days - 4 ? <div style={{position: 'absolute', top: 452, left: 628, width: 190, textAlign: 'center', transform: `scale(${interpolate(sp(f, Q.days - 4, 10), [0, 1], [1.7, 1])}) rotate(-8deg)`, fontFamily: HEAD, fontSize: 44, lineHeight: 1.05, color: C.red, border: `7px solid ${C.red}`, borderRadius: 16, padding: '8px 0'}}>IN 3<br />DAYS</div> : null}
      <div style={{position: 'absolute', top: 641, left: 400, width: 100, textAlign: 'center', fontFamily: HEAD, fontSize: 54, color: C.cream}}>vs</div>
      <Ticket top={725} title="Avengers: Endgame" year="2019" amount="$357M" color="#41536d" rot={1.5} />
      {gap
        ? <div style={{position: 'absolute', top: 1030, left: 60, width: 700, textAlign: 'center', transform: `scale(${interpolate(sp(f, Q.won - 4, 10), [0, 1], [1.5, 1])}) rotate(-2deg)`}}>
            <div style={{display: 'inline-block', background: C.red, color: '#fff', fontFamily: HEAD, fontSize: 70, whiteSpace: 'nowrap', padding: '10px 28px', borderRadius: 22, border: `6px solid ${C.ink}`}}>BY UNDER $3M</div>
          </div>
        : <div style={{position: 'absolute', top: 1040, left: 60, width: 700, textAlign: 'center'}}>
            <div style={{display: 'inline-block', background: C.red, color: '#fff', fontFamily: HEAD, fontSize: 84, padding: '6px 34px', borderRadius: 22, border: `6px solid ${C.ink}`}}>BY $3M?</div>
          </div>}
      <Hero pose="shock_shock" x={880} y={1245} h={260} />
    </AbsoluteFill>
  );
};

// 2) Popcorn bucket: fill level is to scale from $0 to $360.1M; old record line at $357.1M.
const Bucket: React.FC = () => {
  const f = useCurrentFrame();
  const v = 72 * grow(f, Q.m72 - 6, 26) + (169.8 - 72) * grow(f, Q.m169 - 6, 36) + (360.1 - 169.8) * grow(f, Q.m360b - 20, 44);
  const Y0 = 1200, H = 660, yv = (x: number) => Y0 - (x / 360.1) * H;
  const top = yv(v);
  const half = (y: number) => 170 + ((Y0 - y) / H) * 70; // bucket half width
  const CX = 330;
  const label = f >= Q.sun - 4 ? 'BY SUNDAY' : f >= Q.open - 4 ? 'OPENING DAY' : 'THURSDAY NIGHT';
  const sub = f >= Q.sun - 4 ? 'all three days' : f >= Q.open - 4 ? 'previews included' : 'previews alone';
  const show = v < 1 ? '$0' : f >= Q.m360b + 24 ? '$360.1M' : f >= Q.m169 + 30 && f < Q.sun ? '$169.8M' : `$${Math.round(v)}M`;
  const rec = f >= Q.sun - 4 ? null : f >= Q.rec2 - 4 ? ['OPENING DAY RECORD', 'Endgame: $157.5M', Q.rec2] : f >= Q.rec1 - 4 && f < Q.open - 4 ? ['PREVIEW RECORD', 'Endgame: $60M', Q.rec1] : null;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 185, width: '100%', textAlign: 'center'}}>
        <div style={{display: 'inline-block', background: C.amber, color: C.ink, fontFamily: HEAD, fontSize: 60, padding: '2px 30px', borderRadius: 16}}>{label}</div>
        <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 38, color: C.muted, marginTop: 10}}>{sub}</div>
      </div>
      <svg width={1080} height={1250} style={{position: 'absolute', left: 0, top: 0}}>
        <defs>
          <clipPath id="b"><path d={`M ${CX - 170} ${Y0} L ${CX - 248} ${Y0 - H - 70} L ${CX + 248} ${Y0 - H - 70} L ${CX + 170} ${Y0} Z`} /></clipPath>
        </defs>
        <g clipPath="url(#b)">
          <rect x={0} y={400} width={700} height={800} fill="#1a2c49" />
          <rect x={0} y={top} width={700} height={Math.max(0, Y0 - top)} fill={C.mint} />
          {Array.from({length: 7}, (_, i) => <rect key={i} x={CX - 248 + i * 76} y={top} width={34} height={Math.max(0, Y0 - top)} fill="#fff" opacity={0.16} />)}
        </g>
        {v > 1 ? Array.from({length: 11}, (_, i) => {
          const hw = half(top) - 22;
          return <circle key={i} cx={CX - hw + (i / 10) * hw * 2} cy={top - 4 + (i % 2) * 8 + Math.sin(f / 5 + i) * 2} r={20} fill="#ffe9a8" stroke={C.ink} strokeWidth={4} />;
        }) : null}
        <path d={`M ${CX - 170} ${Y0} L ${CX - 248} ${Y0 - H - 70} M ${CX + 248} ${Y0 - H - 70} L ${CX + 170} ${Y0} M ${CX - 170} ${Y0} H ${CX + 170}`} stroke={C.cream} strokeWidth={9} strokeLinecap="round" fill="none" />
        <line x1={50} x2={640} y1={yv(357.1)} y2={yv(357.1)} stroke={C.coral} strokeWidth={6} strokeDasharray="18 12" />
      </svg>
      <div style={{position: 'absolute', left: 655, top: yv(357.1) - 50, width: 380, fontFamily: BODY, fontWeight: 700, fontSize: 34, lineHeight: 1.2, color: C.coral}}>old record<br />Endgame $357.1M</div>
      <div style={{position: 'absolute', left: 620, top: 745, width: 400, textAlign: 'center', fontFamily: HEAD, fontSize: 80, color: C.mint}}>{show}</div>
      {rec ? (
        <div style={{position: 'absolute', left: 630, top: 870, width: 390, textAlign: 'center', transform: `scale(${interpolate(sp(f, (rec[2] as number) - 4, 10), [0, 1], [1.5, 1])}) rotate(-3deg)`}}>
          <div style={{background: C.red, color: '#fff', fontFamily: HEAD, fontSize: 40, lineHeight: 1.08, padding: '10px 12px', borderRadius: 16, border: `5px solid ${C.ink}`}}>{rec[0]}</div>
          <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 32, color: C.muted, marginTop: 8}}>{rec[1]}</div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// 3) Photo finish: two lanes to scale from $0, then a labeled zoom on the last few million.
const Photo: React.FC = () => {
  const f = useCurrentFrame();
  const p = grow(f, Q.beat - 6, 22);
  const X0 = 70, W = 860;
  const lanes: [string, number, string][] = [['Avengers: Endgame', 357.1, C.slate], ['Spider-Man: Brand New Day', 360.1, C.mint]];
  const z = fade(f, Q.gap - 6, 10);
  const flash = f >= Q.photo - 2 ? Math.max(0, 1 - (f - Q.photo + 2) / 12) : 0;
  const zx = (v: number) => 90 + ((v - 350) / 11) * 780; // zoom panel: $350M to $361M
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 180, width: '100%', textAlign: 'center', fontFamily: HEAD, lineHeight: 1.05}}>
        {f >= Q.pct - 4
          ? <div style={{fontSize: 106, color: C.coral, transform: `scale(${interpolate(sp(f, Q.pct - 4, 10), [0, 1], [1.35, 1])})`}}>LESS THAN 1%</div>
          : <div style={{fontSize: 76, color: C.cream, paddingTop: 14}}>The finish line</div>}
      </div>
      <svg width={1080} height={1250} style={{position: 'absolute', left: 0, top: 0}}>
        {lanes.map(([name, v, col], i) => (
          <g key={name}>
            <text x={X0} y={368 + i * 130} fontFamily="Fira Sans" fontWeight={700} fontSize={34} fill={C.cream}>{name}</text>
            <rect x={X0} y={382 + i * 130} width={W} height={58} rx={10} fill="#fff" opacity={0.07} />
            <rect x={X0} y={382 + i * 130} width={(v / 360.1) * W * p} height={58} rx={10} fill={col} />
          </g>
        ))}
        {Array.from({length: 11}, (_, i) => <g key={i}><rect x={X0 + W + (i % 2) * 18} y={334 + i * 22} width={18} height={22} fill="#fff" /><rect x={X0 + W + ((i + 1) % 2) * 18} y={334 + i * 22} width={18} height={22} fill={C.ink} /></g>)}
      </svg>
      <div style={{position: 'absolute', left: 50, top: 630, width: 980, height: 330, background: C.ticket, border: `7px solid ${C.ink}`, borderRadius: 24, opacity: z, transform: `scale(${0.9 + 0.1 * z}) rotate(${f >= Q.photo ? -1.5 : 0}deg)`, boxShadow: '0 20px 40px rgba(0,0,0,.45)'}}>
        <svg width={966} height={316} viewBox="0 0 966 316">
          <text x={34} y={48} fontFamily="Fira Sans" fontWeight={700} fontSize={32} fill="#6b4a1a">zoomed in: the bars start at $350M</text>
          <rect x={34} y={72} width={zx(357.1) - 34} height={84} rx={8} fill={C.slate} />
          <text x={56} y={130} fontFamily="Archivo Black" fontSize={48} fill="#fff">$357.1M</text>
          <rect x={34} y={172} width={zx(360.1) - 34} height={84} rx={8} fill="#1fae7c" />
          <text x={56} y={230} fontFamily="Archivo Black" fontSize={48} fill="#fff">$360.1M</text>
          <line x1={zx(357.1)} x2={zx(357.1)} y1={66} y2={268} stroke={C.red} strokeWidth={5} />
          <line x1={zx(360.1)} x2={zx(360.1)} y1={66} y2={268} stroke={C.red} strokeWidth={5} />
          <text x={(zx(357.1) + zx(360.1)) / 2} y={132} textAnchor="middle" fontFamily="Archivo Black" fontSize={50} fill={C.red}>~$3M</text>
          <text x={34} y={298} fontFamily="Fira Sans" fontWeight={700} fontSize={26} fill="#6b4a1a">gap: about 0.8% (our math)</text>
        </svg>
      </div>
      {f >= Q.seven - 4 ? (
        <div style={{position: 'absolute', left: 60, top: 1030, width: 640, textAlign: 'center', opacity: fade(f, Q.seven - 4)}}>
          <div style={{fontFamily: HEAD, fontSize: 52, color: C.cream}}>2019 → 2026</div>
          <div style={{fontFamily: HEAD, fontSize: 76, color: C.amber, opacity: fade(f, Q.photo - 3, 4)}}>PHOTO FINISH</div>
        </div>
      ) : null}
      {f >= Q.chip - 6 ? <Hero pose={f >= Q.photo ? 'shrug_talk' : 'shock_shock'} x={860} y={1250} h={270} from={Q.chip - 6} /> : null}
      <AbsoluteFill style={{background: '#fff', opacity: flash * 0.75}} />
    </AbsoluteFill>
  );
};

// 4) Doomsday: date + forecasts against the record.
const Next: React.FC = () => {
  const f = useCurrentFrame();
  const s = sp(f, Q.next - 6, 12);
  const X0 = 80, W = 800, x = (v: number) => X0 + (v / 400) * W;
  const g = grow(f, Q.next + 4, 20);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 190, left: 80, width: 250, height: 260, borderRadius: 28, background: C.cream, border: `7px solid ${C.ink}`, overflow: 'hidden', textAlign: 'center', transform: `scale(${s})`}}>
        <div style={{background: C.red, color: '#fff', fontFamily: HEAD, fontSize: 46, padding: '8px 0'}}>FRI DEC</div>
        <div style={{fontFamily: HEAD, fontSize: 138, color: C.ink, lineHeight: 1.2}}>18</div>
      </div>
      <div style={{position: 'absolute', top: 215, left: 375, width: 650, fontFamily: HEAD, fontSize: 88, color: C.cream, lineHeight: 1.08}}>Avengers:<br /><span style={{color: C.amber}}>Doomsday</span></div>
      <svg width={1080} height={1250} style={{position: 'absolute', left: 0, top: 0}}>
        <text x={X0} y={600} fontFamily="Fira Sans" fontWeight={700} fontSize={36} fill={C.cream}>Projections reported by Deadline</text>
        <rect x={X0} y={620} width={(300 / 400) * W * g} height={92} rx={12} fill={C.amber} />
        <text x={X0 + 24} y={686} fontFamily="Archivo Black" fontSize={56} fill={C.ink} opacity={g}>$300M+</text>
        <text x={X0} y={790} fontFamily="Fira Sans" fontWeight={700} fontSize={36} fill={C.cream}>Box Office Pro forecast</text>
        <rect x={X0} y={810} width={(370 / 400) * W * g} height={92} rx={12} fill={C.amber} />
        <rect x={x(370)} y={810} width={(30 / 400) * W * g} height={92} fill={C.amber} opacity={0.45 * fade(f, Q.next + 22)} />
        <text x={X0 + 24} y={876} fontFamily="Archivo Black" fontSize={56} fill={C.ink} opacity={g}>$370M to $400M</text>
        <line x1={x(360.1)} x2={x(360.1)} y1={540} y2={940} stroke={C.coral} strokeWidth={7} strokeDasharray="18 10" />
        <text x={x(360.1) + 40} y={985} textAnchor="end" fontFamily="Archivo Black" fontSize={40} fill={C.coral}>record to beat: $360.1M</text>
      </svg>
      <Hero pose="think_worry" x={540} y={1250} h={230} from={Q.next} />
    </AbsoluteFill>
  );
};

const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{opacity: fade(f, VEND, 6)}}>
      <div style={{position: 'absolute', top: 290, width: '100%', textAlign: 'center', fontFamily: HEAD, fontSize: 78, color: C.cream, lineHeight: 1.12}}>What will <span style={{color: C.amber}}>Doomsday</span><br />open to?</div>
      <div style={{position: 'absolute', top: 500, width: '100%', textAlign: 'center', fontFamily: BODY, fontWeight: 700, fontSize: 42, color: C.muted}}>Record to beat: $360.1M. Guess below.</div>
      <div style={{position: 'absolute', top: 640, width: '100%', textAlign: 'center', fontFamily: HEAD, fontSize: 110, color: C.mint, lineHeight: 1, transform: `translateY(${Math.sin(f / 5) * 10}px)`}}>↑</div>
      <div style={{position: 'absolute', top: 770, width: '100%', textAlign: 'center', fontFamily: HEAD, fontSize: 72, color: C.mint, lineHeight: 1.1}}>Full story on<br />the channel</div>
      <Hero pose="point_smile" x={540} y={1430} h={420} from={VEND} />
    </AbsoluteFill>
  );
};

export const SpiderManRecord: React.FC = () => {
  const f = useCurrentFrame();
  const scene = f < Q.thu - 6 ? <Duel /> : f < Q.beat - 6 ? <Bucket /> : f < Q.next - 6 ? <Photo /> : f < VEND ? <Next /> : <End />;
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
  <Composition id="SpiderManRecord" component={SpiderManRecord} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
);
