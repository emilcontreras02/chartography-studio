import React from 'react';
import {AbsoluteFill, Audio, Composition, Img, interpolate, spring, staticFile, useCurrentFrame, Easing} from 'remotion';
import T from './timing.json';
import '@fontsource/archivo-black/latin-400.css';
import '@fontsource/fira-sans/latin-400.css';
import '@fontsource/fira-sans/latin-700.css';

// CUT Short (Sun Jan 3, 2027) from the Jan 2 long-form "The 10 Biggest US Lottery Jackpots, Ranked by Real Cash".
// Stretch: 'Number two. Powerball, Christmas Eve...' -> '...before the final tax bill.' 0 voice credits.
// New vertical layouts: hook card ($2.04B? the check: $997.6M), #2 ticket with billboard-vs-cash bars, #1 drumroll ticket,
// #1 billboard vs cash bars, the check with the 24% withholding stamp, silent loop-question + end card.
// Numbers: Researcher's VERIFIED 2026-12-27 lines (row 82/83 Notes). Winners never named or shown (private people).
// Generic tickets only: no lottery logos, no real people, no photos.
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
      Sources: Wikipedia "Lottery jackpot records" (Dec 14, 2026), Powerball.com<br />all-time list via IndyStar (Dec 27, 2026). $758M = our math. Not advice.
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


const Ticket: React.FC<{rank: string; game: string; when: string; where: string; from: number; lit: boolean}> = ({rank, game, when, where, from, lit}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', top: 290, left: 110, width: 860, height: 330, background: C.cream, borderRadius: 30, border: `8px solid ${C.ink}`, transform: `${pop(f, from)} rotate(-2deg)`, boxShadow: lit ? `0 0 70px ${C.amber}88` : '0 20px 30px rgba(0,0,0,.4)'}}>
      <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 210, background: C.amber, borderRadius: '22px 0 0 22px', borderRight: `6px dashed ${C.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: HEAD, fontSize: 120, color: C.ink}}>{rank}</div>
      <div style={{position: 'absolute', left: 250, top: 34, fontFamily: HEAD, fontSize: 64, color: C.ink}}>{game}</div>
      <div style={{position: 'absolute', left: 252, top: 124, fontFamily: BODY, fontWeight: 700, fontSize: 44, color: C.ink}}>{when}</div>
      <div style={{position: 'absolute', left: 252, top: 186, fontFamily: BODY, fontWeight: 700, fontSize: 40, color: '#4a5568'}}>{where}</div>
      <div style={{position: 'absolute', left: 250, top: 254, display: 'flex', gap: 14}}>
        {[0, 1, 2, 3, 4, 5].map((i) => <div key={i} style={{width: 46, height: 46, borderRadius: 23, border: `5px solid ${C.ink}`, background: i === 5 ? C.coral : '#fff'}} />)}
      </div>
    </div>
  );
};
// Two horizontal bars: the billboard number vs the cash that existed.
const Bars: React.FC<{top: number; bill: number; billTxt: string; billOn: number; cash: number; cashTxt: string; cashOn: number; max: number}> = ({top, bill, billTxt, billOn, cash, cashTxt, cashOn, max}) => {
  const f = useCurrentFrame();
  const W = 760 / max;
  const row = (label: string, v: number, txt: string, on: number, col: string) => (
    <div style={{marginBottom: 34, opacity: fade(f, on - 4)}}>
      <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 36, color: C.muted, marginBottom: 8}}>{label}</div>
      <div style={{display: 'flex', alignItems: 'center'}}>
        <div style={{width: Math.max(8, v * W * grow(f, on - 4, 16)), height: 92, background: col, borderRadius: 14, border: `6px solid ${C.ink}`}} />
      </div>
      <div style={{marginTop: 8, fontFamily: HEAD, fontSize: 76, color: col === C.slate ? C.cream : col, transform: f >= on - 4 ? pop(f, on - 4) : 'none', transformOrigin: '0% 50%'}}>{txt}</div>
    </div>
  );
  return (
    <div style={{position: 'absolute', top, left: 120, width: 860}}>
      {row('ON THE BILLBOARD', bill, billTxt, billOn, C.slate)}
      {row('THE CASH BEHIND IT', cash, cashTxt, cashOn, C.mint)}
    </div>
  );
};

// 1) Hook card at frame 0: the record and the check, payoff number on screen from 0.0 s.
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 190, width: '100%', textAlign: 'center', fontFamily: BODY, fontWeight: 700, fontSize: 44, color: C.muted}}>The biggest US jackpot ever</div>
      <div style={{position: 'absolute', top: 265, width: '100%', textAlign: 'center'}}><RedBox size={96}>$2.04 BILLION?</RedBox></div>
      <div style={{position: 'absolute', top: 470, width: '100%', textAlign: 'center', fontFamily: HEAD, fontSize: 70, color: C.cream}}>The check:</div>
      <div style={{position: 'absolute', top: 560, width: '100%', textAlign: 'center', fontFamily: HEAD, fontSize: 150, color: C.mint, lineHeight: 1, transform: `scale(${1 + Math.sin(f / 4) * 0.02})`}}>$997.6M</div>
      <div style={{position: 'absolute', top: 735, width: '100%', textAlign: 'center', fontFamily: BODY, fontWeight: 700, fontSize: 34, color: C.muted}}>cash value · Powerball, Nov 2022</div>
      <Hero pose="shock_shock" x={540} y={1230 + Math.sin(f * 1.6) * 6} h={400} />
    </AbsoluteFill>
  );
};

// 2) #2: Christmas Eve 2025, Arkansas. Billboard $1.817B vs cash $834.9M.
const Second: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 175, width: '100%', textAlign: 'center', fontFamily: HEAD, fontSize: 56, color: C.cream}}>All-time <span style={{color: C.amber}}>#2</span></div>
      <Ticket rank="#2" game="POWERBALL" when="Christmas Eve, 2025" where={f >= Q.ark - 4 ? 'Arkansas · 1 ticket' : ' '} from={Q.xmas - 20} lit={false} />
      <Bars top={700} bill={1.817} billTxt="$1.817 BILLION" billOn={Q.b1817} cash={0.8349} cashTxt="$834.9M" cashOn={Q.cash2} max={2.04} />
    </AbsoluteFill>
  );
};

// 3) #1 drumroll: November 2022, the ticket from California, $2.04B.
const First: React.FC = () => {
  const f = useCurrentFrame();
  const shown = f >= Q.nov - 6;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 175, width: '100%', textAlign: 'center', fontFamily: HEAD, fontSize: 56, color: C.cream}}>And <span style={{color: C.amber}}>number one</span>...</div>
      {shown ? <Ticket rank="#1" game="POWERBALL" when="November 2022" where={f >= Q.cal - 4 ? 'California · 1 ticket' : ' '} from={Q.nov - 6} lit /> : (
        <div style={{position: 'absolute', top: 330, width: '100%', textAlign: 'center', fontFamily: HEAD, fontSize: 260, color: C.amber, opacity: 0.4 + 0.6 * Math.abs(Math.sin(f / 6))}}>?</div>
      )}
      {f >= Q.b204 - 4 ? (
        <div style={{position: 'absolute', top: 720, width: '100%', textAlign: 'center', transform: pop(f, Q.b204 - 4)}}>
          <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 38, color: C.muted, marginBottom: 10}}>ON THE BILLBOARD</div>
          <RedBox size={130}>$2.04 BILLION</RedBox>
        </div>
      ) : null}
      <Hero pose={f >= Q.b204 ? 'cheer_happy' : 'think_worry'} x={540} y={1240} h={250} from={Q.one} />
    </AbsoluteFill>
  );
};

// 4) #1 billboard vs cash: less than half.
const FirstCash: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 175, width: '100%', textAlign: 'center', fontFamily: HEAD, fontSize: 56, color: C.cream}}>#1 · the <span style={{color: C.mint}}>real</span> pile of cash</div>
      <Bars top={330} bill={2.04} billTxt="$2.04 BILLION" billOn={Q.cash1 - 12} cash={0.9976} cashTxt="$997.6M" cashOn={Q.m9976} max={2.04} />
      {f >= Q.m9976 + 10 ? <div style={{position: 'absolute', top: 960, width: '100%', textAlign: 'center', transform: pop(f, Q.m9976 + 10)}}><Tag col={C.amber} size={52}>LESS THAN HALF</Tag></div> : null}
      <Hero pose="shock_shock" x={900} y={1240} h={210} from={Q.m9976} flip />
    </AbsoluteFill>
  );
};

// 5) The check: $997.6M, minus the IRS's 24% withholding, leaves about $758M (our math).
const Check: React.FC = () => {
  const f = useCurrentFrame();
  const stamp = f >= Q.pct - 4;
  const left = f >= Q.m758 - 4;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 175, width: '100%', textAlign: 'center', fontFamily: HEAD, fontSize: 56, color: C.cream}}>Then the <span style={{color: C.coral}}>IRS</span> steps in</div>
      <div style={{position: 'absolute', top: 290, left: 80, width: 920, height: 420, background: '#eef3e6', borderRadius: 24, border: `8px solid ${C.ink}`, transform: `${pop(f, Q.irs - 6)} rotate(1.5deg)`}}>
        <div style={{position: 'absolute', top: 26, left: 36, fontFamily: BODY, fontWeight: 700, fontSize: 34, color: '#4a5568', letterSpacing: 3}}>PAY TO THE ORDER OF: THE WINNER</div>
        <div style={{position: 'absolute', top: 90, left: 36, right: 36, height: 4, background: '#9aa5b1'}} />
        <div style={{position: 'absolute', top: 120, left: 36, fontFamily: BODY, fontWeight: 700, fontSize: 32, color: '#4a5568'}}>CASH VALUE</div>
        <div style={{position: 'absolute', top: 170, left: 36, fontFamily: HEAD, fontSize: 100, color: C.ink, textDecoration: left ? 'line-through' : 'none', textDecorationColor: C.red, textDecorationThickness: 10, opacity: left ? 0.55 : 1}}>$997.6M</div>
        {stamp ? (
          <div style={{position: 'absolute', top: 150, right: 24, width: 230, height: 160, border: `8px solid ${C.red}`, borderRadius: 18, color: C.red, fontFamily: HEAD, textAlign: 'center', transform: `${pop(f, Q.pct - 4)} rotate(-12deg)`, background: 'rgba(255,255,255,.6)'}}>
            <div style={{fontSize: 74, lineHeight: 1.1, marginTop: 10}}>-24%</div>
            <div style={{fontSize: 26}}>WITHHELD</div>
          </div>
        ) : null}
        <div style={{position: 'absolute', bottom: 30, left: 36, fontFamily: BODY, fontWeight: 700, fontSize: 30, color: '#4a5568'}}>Federal withholding on a win this size: 24%</div>
      </div>
      {left ? (
        <div style={{position: 'absolute', top: 780, width: '100%', textAlign: 'center', transform: pop(f, Q.m758 - 4)}}>
          <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 40, color: C.muted}}>That leaves about</div>
          <div style={{fontFamily: HEAD, fontSize: 160, color: C.mint, lineHeight: 1.05}}>$758M</div>
          <div style={{marginTop: 6}}><Tag col={C.amber} size={34}>BEFORE THE FINAL TAX BILL · OUR MATH</Tag></div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// Last scene (silent, 2.4 s): loop question + end card, Chip pointing up.
const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{opacity: fade(f, VEND, 4)}}>
      <div style={{position: 'absolute', top: 200, left: 80, width: 920, textAlign: 'center', fontFamily: HEAD, fontSize: 70, color: C.cream, lineHeight: 1.12, transform: pop(f, VEND)}}>Lump sum or <span style={{color: C.amber}}>30 payments</span>?</div>
      <div style={{position: 'absolute', top: 390, width: '100%', textAlign: 'center', fontFamily: HEAD, fontSize: 54, color: C.mint}}>Which would you take?</div>
      <div style={{position: 'absolute', top: 520, width: '100%', textAlign: 'center', fontFamily: HEAD, fontSize: 90, color: C.mint, lineHeight: 1, transform: `translateY(${Math.sin(f / 5) * 10}px)`}}>↑</div>
      <div style={{position: 'absolute', top: 630, width: '100%', textAlign: 'center', fontFamily: HEAD, fontSize: 66, color: C.cream, lineHeight: 1.1}}>Full story on the channel</div>
      <div style={{position: 'absolute', top: 1440, width: '100%', textAlign: 'center', fontFamily: BODY, fontWeight: 700, fontSize: 28, color: C.muted}}>Not advice. The odds are terrible.</div>
      <Hero pose="point_smile" x={540} y={1400} h={520} from={VEND} />
    </AbsoluteFill>
  );
};

export const JackpotCheck: React.FC = () => {
  const f = useCurrentFrame();
  const scene = f < Q.xmas ? <Hook /> : f < Q.one - 4 ? <Second /> : f < Q.cash1 - 6 ? <First /> : f < Q.irs - 6 ? <FirstCash /> : f < VEND ? <Check /> : <End />;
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
  <Composition id="JackpotCheck" component={JackpotCheck} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
);
