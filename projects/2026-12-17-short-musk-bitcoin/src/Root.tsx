import React from 'react';
import {AbsoluteFill, Audio, Composition, Img, interpolate, spring, staticFile, useCurrentFrame, Easing} from 'remotion';
import T from './timing.json';
import '@fontsource/archivo-black/latin-400.css';
import '@fontsource/fira-sans/latin-400.css';
import '@fontsource/fira-sans/latin-700.css';

// CUT Short (Thu Dec 17, 2026) from the Dec 15 long-form "The 10 Companies Betting the Most on Bitcoin".
// New vertical layouts (two-vault hook, price ladder with cost markers, same-coin punchline). 0 voice credits.
// Numbers: Researcher's VERIFIED 2026-12-09 lines (BitcoinTreasuries.net, TokenPost, FinanceFeeds) + labeled 'our math'.
// Company names as text only: no logos, no real people.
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
        {/* faint ticker grid */}
        {Array.from({length: 12}, (_, i) => <line key={i} x1={0} x2={1080} y1={200 + i * 110} y2={200 + i * 110} stroke="#fff" opacity={0.035} />)}
        {/* drifting coin glints */}
        {Array.from({length: 9}, (_, i) => (
          <circle key={i} cx={(i * 137 + f * 0.6 * (i % 2 ? 1 : -1) + 2000) % 1080} cy={1560 + (i % 3) * 110} r={22 + (i % 3) * 8} fill={C.gold} opacity={0.07} />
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
  return (
    <div style={{position: 'absolute', top: 1425, left: 60, right: 60, textAlign: 'center', fontFamily: BODY, fontSize: 25, color: C.muted, lineHeight: 1.3}}>
      Holdings: BitcoinTreasuries.net (Dec 9, 2026). Average cost: TokenPost (Dec 3, 2026).<br />
      {f >= Q.p48 - 6 && f < VEND ? '% at $48,060 a bitcoin (Dec 9) = our math. ' : ''}Not investment advice.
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

const Coin: React.FC<{x: number; y: number; r: number; crack?: boolean}> = ({x, y, r, crack}) => (
  <g>
    <circle cx={x} cy={y} r={r} fill={C.gold} stroke={C.ink} strokeWidth={r * 0.09} />
    <circle cx={x} cy={y} r={r * 0.78} fill="none" stroke="#c9961f" strokeWidth={r * 0.06} />
    <text x={x} y={y + r * 0.36} textAnchor="middle" fontFamily="Archivo Black" fontSize={r * 1.05} fill="#b7801a">B</text>
    {crack ? <path d={`M ${x - r * 0.2} ${y - r} l ${r * 0.25} ${r * 0.5} l -${r * 0.3} ${r * 0.35} l ${r * 0.35} ${r * 0.4} l -${r * 0.15} ${r * 0.75}`} stroke={C.ink} strokeWidth={r * 0.08} fill="none" /> : null}
  </g>
);

// 1) Hook: two vaults, the payoff on screen at frame 0.
const Vault: React.FC<{x: number; name: string; btc: string; rank: string; on: number}> = ({x, name, btc, rank, on}) => {
  const f = useCurrentFrame();
  const s = on <= 0 ? 1 : sp(f, on, 12);
  return (
    <div style={{position: 'absolute', left: x, top: 470, width: 400, height: 330, transform: `scale(${s})`, background: C.panel, border: `7px solid ${C.ink}`, borderRadius: 30, boxShadow: '0 22px 40px rgba(0,0,0,.45)', textAlign: 'center'}}>
      <div style={{position: 'absolute', top: -34, left: 130, width: 140, background: C.amber, color: C.ink, borderRadius: 14, border: `5px solid ${C.ink}`, fontFamily: HEAD, fontSize: 36}}>{rank}</div>
      <div style={{marginTop: 46, fontFamily: HEAD, fontSize: 58, color: C.cream}}>{name}</div>
      <svg width={386} height={120}><Coin x={150} y={60} r={48} /><Coin x={236} y={60} r={48} /></svg>
      <div style={{fontFamily: HEAD, fontSize: 54, color: C.mint}}>{btc}</div>
      <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 28, color: C.muted}}>bitcoin</div>
    </div>
  );
};
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const up = f >= Q.above - 4;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 185, width: '100%', textAlign: 'center', fontFamily: HEAD, fontSize: 70, lineHeight: 1.08, color: C.cream}}>
        Musk's <span style={{color: C.mint}}>30,000 bitcoin</span><br />
        <span style={{display: 'inline-block', background: C.red, color: '#fff', padding: '4px 26px', borderRadius: 18, border: `6px solid ${C.ink}`, marginTop: 10}}>{up ? 'STILL UP' : 'STILL UP?'}</span>
      </div>
      <Vault x={70} name="SpaceX" btc="18,712" rank="#7" on={0} />
      <Vault x={610} name="Tesla" btc="11,509" rank="#11" on={0} />
      <div style={{position: 'absolute', top: 838, width: '100%', textAlign: 'center', fontFamily: BODY, fontWeight: 700, fontSize: 38, color: C.cream}}>
        together: <span style={{color: C.mint, fontFamily: HEAD}}>30,221 BTC</span> <span style={{color: C.muted, fontSize: 28}}>(our math)</span>
      </div>
      {up ? (
        <div style={{position: 'absolute', top: 920, left: 90, width: 560, textAlign: 'center', transform: `${pop(f, Q.above - 4)} rotate(-4deg)`}}>
          <div style={{display: 'inline-block', color: C.mint, border: `8px solid ${C.mint}`, borderRadius: 20, fontFamily: HEAD, fontSize: 56, padding: '6px 26px', background: 'rgba(14,27,46,.8)'}}>ABOVE WHAT THEY PAID</div>
        </div>
      ) : null}
      <div style={{position: 'absolute', top: 1110, left: 70, fontFamily: BODY, fontWeight: 700, fontSize: 32, color: C.coral}}>#1 holder Strategy: about -$23B</div>
      <Hero pose={up ? 'cheer_happy' : 'shock_shock'} x={880} y={1250} h={270} />
    </AbsoluteFill>
  );
};

// 2) Price ladder: one vertical $ axis, cost markers vs the Dec 9 price. Scale $0 to $100K.
const Y0 = 1180, YH = 870;
const yv = (v: number) => Y0 - (v / 100000) * YH;
const AX = 540;
const Marker: React.FC<{v: number; side: 'l' | 'r'; name: string; sub: string; col: string; on: number; dy?: number}> = ({v, side, name, sub, col, on, dy = 0}) => {
  const f = useCurrentFrame();
  if (f < on - 4) return null;
  const o = fade(f, on - 4, 8);
  const y = yv(v);
  const L = side === 'l';
  return (
    <>
      <svg width={1080} height={1250} style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
        <line x1={L ? AX - 70 : AX} x2={L ? AX : AX + 70} y1={y} y2={y} stroke={col} strokeWidth={8} />
        <circle cx={AX} cy={y} r={14} fill={col} stroke={C.ink} strokeWidth={4} />
      </svg>
      <div style={{position: 'absolute', top: y - 50 + dy, [L ? 'right' : 'left']: L ? 1080 - AX + 85 : AX + 85, width: 420, textAlign: L ? 'right' : 'left', opacity: o, transform: `translateX(${(1 - o) * (L ? -30 : 30)}px)`} as React.CSSProperties}>
        <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 34, color: C.cream}}>{name}</div>
        <div style={{fontFamily: HEAD, fontSize: 46, color: col, lineHeight: 1.1}}>{sub}</div>
      </div>
    </>
  );
};
const Pct: React.FC<{side: 'l' | 'r'; top: number; txt: string; col: string; on: number}> = ({side, top, txt, col, on}) => {
  const f = useCurrentFrame();
  if (f < on - 4) return null;
  return (
    <div style={{position: 'absolute', top, [side === 'l' ? 'left' : 'right']: 60, transform: `${pop(f, on - 4)} rotate(${side === 'l' ? -4 : 4}deg)`, background: col, color: C.ink, fontFamily: HEAD, fontSize: 54, padding: '4px 22px', borderRadius: 18, border: `6px solid ${C.ink}`} as React.CSSProperties}>{txt}</div>
  );
};
const Ladder: React.FC = () => {
  const f = useCurrentFrame();
  const p = grow(f, Q.p48 - 8, 22);
  const priceY = yv(48060);
  const meta = f >= Q.meta - 4;
  const head = meta ? <>Same coin. <span style={{color: C.coral}}>Very different price.</span></> : <>What they <span style={{color: C.amber}}>paid</span> per bitcoin</>;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 175, width: '100%', textAlign: 'center', fontFamily: HEAD, fontSize: 58, color: C.cream}}>{head}</div>
      <svg width={1080} height={1250} style={{position: 'absolute', left: 0, top: 0}}>
        <line x1={AX} x2={AX} y1={yv(100000)} y2={Y0} stroke={C.slate} strokeWidth={10} strokeLinecap="round" />
        {[0, 25000, 50000, 75000, 100000].map((v) => (
          <g key={v}>
            <line x1={AX - 16} x2={AX + 16} y1={yv(v)} y2={yv(v)} stroke={C.slate} strokeWidth={5} />
            <text x={AX + 24} y={yv(v) + 10} fontFamily="Fira Sans" fontWeight={700} fontSize={26} fill={C.muted}>{v === 0 ? '$0' : `$${v / 1000}K`}</text>
          </g>
        ))}
        {/* Dec 9 price line */}
        <line x1={540 - 480 * p} x2={540 + 480 * p} y1={priceY} y2={priceY} stroke={C.mint} strokeWidth={8} strokeDasharray="22 12" />
        {/* gain / loss spans */}
        {f >= Q.sxup - 4 ? <rect x={AX - 46} y={priceY} width={18} height={yv(35325) - priceY} fill={C.mint} opacity={0.85 * fade(f, Q.sxup - 4)} /> : null}
        {f >= Q.tup - 4 ? <rect x={AX + 28} y={priceY} width={18} height={yv(33539) - priceY} fill={C.mint} opacity={0.85 * fade(f, Q.tup - 4)} /> : null}
        {f >= Q.mdown - 4 ? <rect x={AX - 46} y={yv(88551)} width={18} height={priceY - yv(88551)} fill={C.coral} opacity={0.85 * fade(f, Q.mdown - 4)} /> : null}
      </svg>
      {p > 0.5 ? (
        <div style={{position: 'absolute', top: priceY - 58, left: 50, opacity: fade(f, Q.p48 + 4), fontFamily: HEAD, fontSize: 40, color: C.mint, textAlign: 'left'}}>
          BTC Dec 9: ~$48K
        </div>
      ) : null}
      <Marker v={35325} side="l" name="SpaceX paid" sub="~$35,325" col={C.amber} on={Q.sxc} dy={-34} />
      <Marker v={33539} side="r" name="Tesla paid" sub="~$33,539" col={C.amber} on={Q.tc} dy={34} />
      {f >= Q.t11 - 4 && f < Q.p48 - 8 ? (
        <div style={{position: 'absolute', top: 400, right: 30, width: 370, opacity: fade(f, Q.t11 - 4), fontFamily: BODY, fontWeight: 700, fontSize: 34, color: C.cream, textAlign: 'left', lineHeight: 1.2}}>
          Tesla: <span style={{color: C.amber}}>#11</span>, just outside the top 10<br /><span style={{fontFamily: HEAD, color: C.mint, fontSize: 44}}>{f >= Q.tbtc - 4 ? '11,509 BTC' : ''}</span>
        </div>
      ) : null}
      <Marker v={88551} side="l" name="Metaplanet paid" sub="~$88,551" col={C.coral} on={Q.meta + 10} dy={0} />
      <Pct side="l" top={yv(20000)} txt="SpaceX +36%" col={C.mint} on={Q.sxup} />
      <Pct side="r" top={yv(20000)} txt="Tesla +43%" col={C.mint} on={Q.tup} />
      <Pct side="r" top={yv(76000)} txt="Metaplanet -46%" col={C.coral} on={Q.mdown} />
    </AbsoluteFill>
  );
};

// 3) Punchline: same coin, same price; the only difference is the date.
const Same: React.FC = () => {
  const f = useCurrentFrame();
  const d = f >= Q.diff - 4;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 190, width: '100%', textAlign: 'center', fontFamily: HEAD, fontSize: 78, color: C.cream, lineHeight: 1.1}}>
        Same coin.<br /><span style={{opacity: fade(f, Q.same + 18)}}>Same price today.</span>
      </div>
      <svg width={1080} height={700} style={{position: 'absolute', left: 0, top: 420}}>
        <Coin x={300} y={200} r={130} />
        <Coin x={780} y={200} r={130} />
        <text x={300} y={420} textAnchor="middle" fontFamily="Archivo Black" fontSize={46} fill={C.mint}>bought early</text>
        <text x={780} y={420} textAnchor="middle" fontFamily="Archivo Black" fontSize={46} fill={C.coral}>bought late</text>
        <text x={300} y={475} textAnchor="middle" fontFamily="Fira Sans" fontWeight={700} fontSize={32} fill={C.muted}>SpaceX, Tesla: up</text>
        <text x={780} y={475} textAnchor="middle" fontFamily="Fira Sans" fontWeight={700} fontSize={32} fill={C.muted}>Metaplanet: down</text>
      </svg>
      {d ? (
        <div style={{position: 'absolute', top: 1000, left: 60, width: 960, textAlign: 'center', transform: pop(f, Q.diff - 4)}}>
          <div style={{display: 'inline-block', background: C.amber, color: C.ink, fontFamily: HEAD, fontSize: 62, padding: '8px 30px', borderRadius: 18, border: `6px solid ${C.ink}`}}>WHEN THEY BOUGHT</div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{opacity: fade(f, VEND, 6)}}>
      <div style={{position: 'absolute', top: 290, width: '100%', textAlign: 'center', fontFamily: HEAD, fontSize: 84, color: C.cream, lineHeight: 1.12}}>Lucky timing,<br />or <span style={{color: C.amber}}>smart?</span></div>
      <div style={{position: 'absolute', top: 500, width: '100%', textAlign: 'center', fontFamily: BODY, fontWeight: 700, fontSize: 42, color: C.muted}}>Tell us in the comments.</div>
      <div style={{position: 'absolute', top: 640, width: '100%', textAlign: 'center', fontFamily: HEAD, fontSize: 110, color: C.mint, lineHeight: 1, transform: `translateY(${Math.sin(f / 5) * 10}px)`}}>↑</div>
      <div style={{position: 'absolute', top: 770, width: '100%', textAlign: 'center', fontFamily: HEAD, fontSize: 72, color: C.mint, lineHeight: 1.1}}>Full story on<br />the channel</div>
      <Hero pose="point_smile" x={540} y={1400} h={400} from={VEND} />
    </AbsoluteFill>
  );
};

export const MuskBitcoin: React.FC = () => {
  const f = useCurrentFrame();
  const scene = f < Q.sx - 8 ? <Hook /> : f < Q.same - 6 ? <Ladder /> : f < VEND ? <Same /> : <End />;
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
  <Composition id="MuskBitcoin" component={MuskBitcoin} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
);
