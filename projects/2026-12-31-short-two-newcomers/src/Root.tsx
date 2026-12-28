import React from 'react';
import {AbsoluteFill, Audio, Composition, Img, interpolate, spring, staticFile, useCurrentFrame, Easing} from 'remotion';
import T from './timing.json';
import '@fontsource/archivo-black/latin-400.css';
import '@fontsource/fira-sans/latin-400.css';
import '@fontsource/fira-sans/latin-700.css';

// CUT Short (Thu Dec 31, 2026) from the Dec 29 long-form "The 10 Most Valuable Companies on Earth Right Now".
// Stretch: 'Number six. SpaceX...' -> '...about one billion dollars from the next spot up.' 0 voice credits.
// New vertical layouts: hook rank card, May -> June 12 -> Nov timeline, Dec 22 top-10 ladder with two NEW tags,
// photo finish #8 vs #9, a silent last scene with the 'Update Dec 24' card (Researcher recheck 2026-12-27) + end card.
// Numbers: Researcher's VERIFIED 2026-12-23 lines (Dec 22 close) and VERIFIED 2026-12-27 lines (Dec 24 close), row 80/81 Notes.
// Companies appear as name cards only. No logos, no real people, no photos.
const C = {bg: '#0e1b2e', panel: '#16284a', cream: '#f6f1e7', muted: '#afb8c6', slate: '#5c7392', mint: '#3fd6a0', amber: '#f2b544', coral: '#ff8a65', red: '#ff5d5d', ink: '#0b1220'};
const HEAD = "'Archivo Black', sans-serif";
const BODY = "'Fira Sans', sans-serif";
const FPS = 30;
const fr = (s: number) => Math.round(s * FPS);
const Q = Object.fromEntries(Object.entries(T.cues).map(([k, v]) => [k, fr(v as number)])) as Record<string, number>;
const VEND = fr(T.dur);
const UPD_END = VEND;
const TOTAL = VEND + fr(2.4);
const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const sp = (f: number, from: number, d = 12) => spring({frame: f - from, fps: FPS, config: {damping: d, stiffness: 150}});
const fade = (f: number, from: number, len = 8) => interpolate(f, [from, from + len], [0, 1], clamp);
const grow = (f: number, from: number, len: number) => interpolate(f, [from, from + len], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
const pop = (f: number, from: number) => `scale(${interpolate(sp(f, from, 10), [0, 1], [1.45, 1])})`;

const Background: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 28%, #1f3d66, ${C.bg} 58%, #07101c 100%)`}}>
      <svg width={1080} height={1920}>
        {/* faint rising market grid */}
        {Array.from({length: 12}, (_, i) => (
          <line key={i} x1={i * 100} x2={i * 100} y1={0} y2={1920} stroke="#ffffff" opacity={0.03} strokeWidth={2} />
        ))}
        {Array.from({length: 26}, (_, i) => (
          <circle key={'s' + i} cx={(i * 131) % 1080} cy={(1920 - ((i * 173 + f * (0.8 + (i % 3) * 0.3)) % 1920))} r={2 + (i % 3)} fill={C.mint} opacity={0.12} />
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
  if (f >= UPD_END) return null;
  return (
    <div style={{position: 'absolute', top: 1425, left: 60, right: 60, textAlign: 'center', fontFamily: BODY, fontSize: 25, color: C.muted, lineHeight: 1.3}}>
      Sources: CompaniesMarketCap (Dec 22, 2026 close; update Dec 24),<br />Wikipedia (SpaceX IPO), Quartz (Anthropic IPO). Gaps = our math. Not investment advice.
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
  <span style={{display: 'inline-block', background: C.red, color: '#fff', padding: '2px 26px', borderRadius: 18, border: `6px solid ${C.ink}`, fontFamily: HEAD, fontSize: size, whiteSpace: 'nowrap'}}>{children}</span>
);
const Tag: React.FC<{children: React.ReactNode; col?: string; size?: number}> = ({children, col = C.amber, size = 30}) => (
  <span style={{display: 'inline-block', background: col, color: C.ink, padding: '2px 14px', borderRadius: 10, border: `4px solid ${C.ink}`, fontFamily: HEAD, fontSize: size, whiteSpace: 'nowrap'}}>{children}</span>
);

// 1) Hook card at frame 0: NEW IN THE TOP 10 + the payoff number on screen from 0.0 s.
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const lit = f >= Q.t2008 - 3;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 175, width: '100%', textAlign: 'center'}}><RedBox size={74}>NEW IN THE TOP 10</RedBox></div>
      <div style={{position: 'absolute', top: 290, width: '100%', textAlign: 'center', fontFamily: HEAD, fontSize: 68, color: C.cream}}>SpaceX <span style={{color: C.amber}}>+</span> Anthropic</div>
      <div style={{position: 'absolute', top: 382, width: '100%', textAlign: 'center', fontFamily: BODY, fontWeight: 700, fontSize: 38, color: C.muted}}>7 months ago, neither was on the stock market</div>
      <div style={{position: 'absolute', top: 480, left: 140, width: 800, height: 460, background: C.panel, border: `8px solid ${lit ? C.mint : C.slate}`, borderRadius: 34, boxShadow: lit ? `0 0 60px ${C.mint}55` : 'none'}}>
        <div style={{position: 'absolute', top: 30, left: 44, fontFamily: HEAD, fontSize: 110, color: C.amber, lineHeight: 1}}>#6</div>
        <div style={{position: 'absolute', top: 44, left: 230, fontFamily: HEAD, fontSize: 84, color: C.cream, lineHeight: 1}}>SPACEX</div>
        <div style={{position: 'absolute', top: 140, left: 232}}><Tag col={C.mint}>NEW</Tag></div>
        <div style={{position: 'absolute', top: 215, width: '100%', textAlign: 'center', fontFamily: HEAD, fontSize: 150, color: C.mint, lineHeight: 1, transform: lit ? pop(f, Q.t2008 - 3) : 'none'}}>$2.008T</div>
        <div style={{position: 'absolute', top: 385, width: '100%', textAlign: 'center', fontFamily: BODY, fontWeight: 700, fontSize: 34, color: C.muted}}>market value · as of Dec 22 close</div>
      </div>
      <Hero pose={lit ? 'shock_shock' : 'think_worry'} x={540} y={1240 + (lit && f < Q.t2008 + 30 ? Math.sin(f * 1.6) * 8 : 0)} h={260} />
    </AbsoluteFill>
  );
};

// 2) Timeline: May (no stock price) -> June 12 IPO -> Musk past $1T -> Nov: Anthropic follows.
const Timeline: React.FC = () => {
  const f = useCurrentFrame();
  const g = grow(f, Q.may - 4, Math.max(1, Q.nov + 10 - Q.may));
  const Y0 = 300, Y1 = 1120;
  const node = (y: number, on: number, col: string) => (
    <circle cx={160} cy={y} r={f >= on ? 26 : 16} fill={f >= on ? col : '#22385a'} stroke={C.ink} strokeWidth={6} />
  );
  const yMay = 340, yJun = 600, yNov = 980;
  return (
    <AbsoluteFill>
      <svg width={1080} height={1260} style={{position: 'absolute', left: 0, top: 0}}>
        <line x1={160} x2={160} y1={Y0} y2={Y1} stroke="#22385a" strokeWidth={12} strokeLinecap="round" />
        <line x1={160} x2={160} y1={Y0} y2={Y0 + (Y1 - Y0) * g} stroke={C.mint} strokeWidth={12} strokeLinecap="round" />
        {node(yMay, Q.may - 4, C.slate)}
        {node(yJun, Q.june - 4, C.mint)}
        {node(yNov, Q.anth - 4, C.mint)}
      </svg>
      {/* MAY */}
      <div style={{position: 'absolute', top: yMay - 40, left: 220, opacity: fade(f, Q.may - 4)}}>
        <div style={{fontFamily: HEAD, fontSize: 58, color: C.cream}}>MAY 2026</div>
        <div style={{marginTop: 10, display: 'flex', alignItems: 'center', gap: 18, background: '#0b1526', border: `5px solid ${C.slate}`, borderRadius: 16, padding: '10px 22px', width: 680, whiteSpace: 'nowrap', opacity: fade(f, Q.noprice - 6)}}>
          <span style={{fontFamily: HEAD, fontSize: 44, color: C.cream}}>SPACEX</span>
          <span style={{fontFamily: HEAD, fontSize: 44, color: C.coral}}>$ ––</span>
          <span style={{fontFamily: BODY, fontWeight: 700, fontSize: 28, color: C.muted}}>no stock price</span>
        </div>
      </div>
      {/* JUNE 12 */}
      {f >= Q.public - 4 ? (
        <div style={{position: 'absolute', top: yJun - 44, left: 220, transform: pop(f, Q.june - 4), transformOrigin: '0% 50%'}}>
          <div style={{fontFamily: HEAD, fontSize: 64, color: C.mint}}>JUNE 12</div>
          <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 40, color: C.cream}}>SpaceX goes public</div>
        </div>
      ) : null}
      {f >= Q.musk - 4 ? (
        <div style={{position: 'absolute', top: yJun + 90, left: 220, width: 620, background: C.cream, color: C.ink, borderRadius: 20, border: `6px solid ${C.ink}`, padding: '14px 22px', transform: `${pop(f, Q.musk - 4)} rotate(-2deg)`, transformOrigin: '0% 50%'}}>
          <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 34}}>Elon Musk becomes the</div>
          <div style={{fontFamily: HEAD, fontSize: 40, lineHeight: 1.1}}>first person ever worth</div>
          <div style={{marginTop: 8, opacity: fade(f, Q.t1 - 4)}}><RedBox size={64}>$1 TRILLION+</RedBox></div>
        </div>
      ) : null}
      {/* NOVEMBER */}
      {f >= Q.anth - 4 ? (
        <div style={{position: 'absolute', top: yNov - 44, left: 220, transform: pop(f, Q.anth - 4), transformOrigin: '0% 50%'}}>
          <div style={{fontFamily: HEAD, fontSize: 64, color: C.mint}}>NOV 19</div>
          <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 40, color: C.cream}}>Anthropic follows</div>
        </div>
      ) : null}
      <Hero pose={f >= Q.musk ? 'point_talk' : 'think_talk'} x={930} y={1240} h={230} flip from={Q.may} />
    </AbsoluteFill>
  );
};

// 3) The Dec 22 top 10, two NEW tags light up.
const ROWS: [string, number, boolean][] = [['Apple', 4.968, false], ['Alphabet', 3.494, false], ['Microsoft', 3.39, false], ['Nvidia', 3.247, false], ['Amazon', 2.932, false], ['SpaceX', 2.008, true], ['Meta', 1.873, false], ['Broadcom', 1.838, false], ['Anthropic', 1.837, true], ['TSMC', 1.778, false]];
const Ladder: React.FC = () => {
  const f = useCurrentFrame();
  const W = 500 / 4.968;
  const hi = f >= Q.private - 4;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 170, width: '100%', textAlign: 'center', fontFamily: HEAD, fontSize: 64, color: C.cream, transform: pop(f, Q.private - 10)}}>
        Private this <span style={{color: C.amber}}>spring</span>
      </div>
      <div style={{position: 'absolute', top: 252, width: '100%', textAlign: 'center', fontFamily: BODY, fontWeight: 700, fontSize: 36, color: C.muted}}>World's top 10 by market value · Dec 22 close</div>
      <div style={{position: 'absolute', top: 330, left: 50}}>
        {ROWS.map(([n, v, isNew], i) => {
          const on = Q.private - 10 + i * 2;
          const col = isNew ? (hi ? C.mint : C.slate) : C.slate;
          return (
            <div key={n} style={{display: 'flex', alignItems: 'center', height: 78, opacity: isNew || !hi ? 1 : 0.45}}>
              <div style={{width: 92, fontFamily: HEAD, fontSize: 38, color: C.amber}}>#{i + 1}</div>
              <div style={{width: 200, fontFamily: BODY, fontWeight: 700, fontSize: 36, color: C.cream}}>{n}</div>
              <div style={{width: Math.max(6, v * W * grow(f, on, 14)), height: 50, background: col, borderRadius: 8, border: `4px solid ${C.ink}`}} />
              <div style={{marginLeft: 14, fontFamily: HEAD, fontSize: 32, color: isNew && hi ? C.mint : C.cream}}>${v.toFixed(3)}T</div>
              {isNew && hi ? <div style={{marginLeft: 14, transform: pop(f, Q.private - 4)}}><Tag col={C.mint} size={26}>NEW</Tag></div> : null}
            </div>
          );
        })}
      </div>
      {f >= Q.top10 - 4 ? <div style={{position: 'absolute', top: 1130, left: 50, transform: pop(f, Q.top10 - 4), transformOrigin: '0% 50%'}}><RedBox size={58}>2 NEWCOMERS</RedBox></div> : null}
      <Hero pose="shock_shock" x={960} y={1240} h={200} from={Q.top10} />
    </AbsoluteFill>
  );
};

// 4) Photo finish: #8 Broadcom vs #9 Anthropic, about $1 billion apart (Dec 22).
const Finish: React.FC = () => {
  const f = useCurrentFrame();
  const g = grow(f, Q.oneof - 6, 22);
  const H = 560;
  const Bar = ({x, name, rank, v, col}: {x: number; name: string; rank: string; v: string; col: string}) => (
    <div style={{position: 'absolute', left: x, top: 330, width: 360, height: 800}}>
      <div style={{position: 'absolute', bottom: 120, left: 60, width: 240, height: H * g, background: col, borderRadius: '18px 18px 0 0', border: `6px solid ${C.ink}`}} />
      <div style={{position: 'absolute', bottom: 130 + H * g, width: '100%', textAlign: 'center', fontFamily: HEAD, fontSize: 52, color: C.cream}}>{v}</div>
      <div style={{position: 'absolute', bottom: 50, width: '100%', textAlign: 'center', fontFamily: HEAD, fontSize: 44, color: C.cream}}><span style={{color: C.amber}}>{rank}</span> {name}</div>
    </div>
  );
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 170, width: '100%', textAlign: 'center', fontFamily: HEAD, fontSize: 70, color: C.cream}}>A photo <span style={{color: C.amber}}>finish</span></div>
      <Bar x={110} name="Broadcom" rank="#8" v="$1.838T" col={C.slate} />
      <Bar x={610} name="Anthropic" rank="#9" v="$1.837T" col={C.mint} />
      {f >= Q.b1 - 4 ? (
        <div style={{position: 'absolute', top: 560, width: '100%', textAlign: 'center', transform: pop(f, Q.b1 - 4)}}>
          <RedBox size={80}>$1 BILLION</RedBox>
          <div style={{marginTop: 8, fontFamily: BODY, fontWeight: 700, fontSize: 34, color: C.cream}}>apart (our math)</div>
        </div>
      ) : null}
      <div style={{position: 'absolute', top: 1180, width: '100%', textAlign: 'center', opacity: fade(f, Q.b1)}}><Tag col={C.amber} size={30}>AS OF DEC 22 CLOSE</Tag></div>
    </AbsoluteFill>
  );
};

// Last scene (silent, 2.4 s): the Dec 24 update card (Researcher recheck) + loop question + end card.
const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{opacity: fade(f, VEND, 4)}}>
      <div style={{position: 'absolute', top: 170, left: 90, width: 900, background: C.panel, border: `6px solid ${C.amber}`, borderRadius: 26, padding: '22px 20px', textAlign: 'center', transform: pop(f, VEND)}}>
        <Tag col={C.amber} size={40}>UPDATE · DEC 24 CLOSE</Tag>
        <div style={{marginTop: 14, fontFamily: HEAD, fontSize: 60, color: C.cream, lineHeight: 1.1}}>Anthropic is now <span style={{color: C.mint}}>#7</span></div>
        <div style={{marginTop: 6, fontFamily: HEAD, fontSize: 46, color: C.mint}}>$2.099T</div>
        <div style={{marginTop: 6, fontFamily: BODY, fontWeight: 700, fontSize: 34, color: C.cream}}>about $8B behind #6 SpaceX ($2.107T)</div>
      </div>
      <div style={{position: 'absolute', top: 600, width: '100%', textAlign: 'center', fontFamily: HEAD, fontSize: 60, color: C.cream, lineHeight: 1.12}}>Who joins the <span style={{color: C.amber}}>top 10</span> next?</div>
      <div style={{position: 'absolute', top: 720, width: '100%', textAlign: 'center', fontFamily: HEAD, fontSize: 90, color: C.mint, lineHeight: 1, transform: `translateY(${Math.sin(f / 5) * 10}px)`}}>↑</div>
      <div style={{position: 'absolute', top: 830, width: '100%', textAlign: 'center', fontFamily: HEAD, fontSize: 66, color: C.mint, lineHeight: 1.1}}>Full story on the channel</div>
      <div style={{position: 'absolute', top: 1440, width: '100%', textAlign: 'center', fontFamily: BODY, fontWeight: 700, fontSize: 28, color: C.muted}}>Gap = our math. Not investment advice.</div>
      <Hero pose="point_smile" x={540} y={1400} h={420} from={VEND} />
    </AbsoluteFill>
  );
};

export const TwoNewcomers: React.FC = () => {
  const f = useCurrentFrame();
  const scene = f < Q.may - 6 ? <Hook /> : f < Q.private - 12 ? <Timeline /> : f < Q.oneof - 6 ? <Ladder /> : f < VEND ? <Finish /> : <End />;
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
  <Composition id="TwoNewcomers" component={TwoNewcomers} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
);
