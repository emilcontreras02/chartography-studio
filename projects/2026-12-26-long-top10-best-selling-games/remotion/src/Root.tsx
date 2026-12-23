// Chartography: The 10 best-selling video games of all time (Dec 26, 2026). Documentary v5 Top 10, game-shop shelf look.
// Content: ../top10.json (copied to data.json); voice timing: timing.json (+ x cues from ../cues.py).
// No game art, logos, box art or characters: every game is TITLE TEXT on a generic, unbranded box.
import React from 'react';
import {AbsoluteFill, Audio, Composition, Img, interpolate, spring, staticFile, useCurrentFrame} from 'remotion';
import '@fontsource/archivo-black/latin-400.css';
import '@fontsource/fira-sans/latin-400.css';
import '@fontsource/fira-sans/latin-700.css';
import D from './data.json';
import T from './timing.json';

const C = {ink: '#0b0f16', bg: '#0e1b2e', panel: '#16283f', cream: '#f6f1e7', muted: '#afb8c6', slate: '#5c7392', mint: '#3fd6a0', amber: '#f2b544', coral: '#ff8a65', red: '#d7263d', blue: '#8fb6ff', steel: '#cfd6df'};
const HEAD = "'Archivo Black', sans-serif";
const BODY = "'Fira Sans', sans-serif";
const FPS = 30;
const fr = (s: number) => Math.round(s * FPS);
const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
type Item = {rank: number; name: string; short: string; year: number; pub: string; m: number; label: string; col: string; seg: number};
const data = D as unknown as {items: Item[]; cta: {question: string; next: string}};
const ITEMS = [...data.items].sort((a, b) => b.rank - a.rank); // 10 -> 1
const SEG = T.seg.map(fr);
const END = fr(T.dur + 2.0);
const X = (T as unknown as {x: Record<string, number>}).x;
const cx = (k: string) => fr(X[k]);
const sp = (f: number, from: number, stiff = 140) => spring({frame: f - from, fps: FPS, config: {damping: 14, stiffness: stiff}});
const fade = (f: number, from: number, len = 10) => interpolate(f, [from - 3, from + len], [0, 1], clamp);
const ease = (x: number) => 1 - Math.pow(1 - x, 3);
const SRC = 'Source: Wikipedia, "List of best-selling video games" (publisher and press figures), as of Dec 23, 2026';
const SRC_G = 'Sources: Alinea Analytics estimate via Vice (Dec 16, 2026) and Yahoo Finance (Dec 10, 2026) · Take-Two (Nov 20, 2026) · gaps = our math';
const SRC_D = 'Source: Wikipedia, "List of best-selling video games", as of Dec 23, 2026 (sources split on #1)';
const CH: Record<number, [string, string]> = {3: ['PART ONE', 'A Tie at the Bottom'], 8: ['PART TWO', "Nintendo's Living Room"], 12: ['PART THREE', "Rockstar's Wall"], 15: ['PART FOUR', 'The Argument at the Top'], 19: ['AND NOW', 'The Newcomer']};

// ---------- generic, unbranded game box (title text only) ----------
const Box: React.FC<{w: number; title: string; col: string; sub?: string; tilt?: number; glow?: boolean}> = ({w, title, col, sub, tilt = 0, glow}) => {
  const h = w * 1.25;
  const lw = Math.max(4, ...title.split(/\s+/).map((x) => x.length));
  const fs = Math.min(w * 0.15, (w * 0.74) / (lw * 0.78), (w * 1.9) / Math.max(6, title.length));
  return (
    <div style={{width: w, height: h, position: 'relative', transform: `rotate(${tilt}deg)`, filter: glow ? `drop-shadow(0 0 ${w / 8}px ${col})` : 'drop-shadow(0 12px 14px rgba(0,0,0,.45))'}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: w * 0.05, background: `linear-gradient(160deg, ${col} 0%, ${C.panel} 78%)`, border: `${Math.max(3, w * 0.025)}px solid ${C.ink}`}} />
      <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: w * 0.1, background: C.ink, opacity: 0.55, borderRadius: `${w * 0.05}px 0 0 ${w * 0.05}px`}} />
      <div style={{position: 'absolute', left: w * 0.16, right: w * 0.08, top: h * 0.12, fontFamily: HEAD, fontSize: fs, lineHeight: 1.05, color: '#fff', textShadow: '0 3px 0 rgba(0,0,0,.4)'}}>{title.toUpperCase()}</div>
      {sub && <div style={{position: 'absolute', left: w * 0.16, bottom: h * 0.08, fontFamily: BODY, fontWeight: 700, fontSize: w * 0.085, color: C.cream, opacity: 0.85}}>{sub}</div>}
      <svg width={w * 0.3} height={w * 0.3} viewBox="0 0 30 30" style={{position: 'absolute', right: w * 0.08, bottom: h * 0.08, opacity: 0.55}}>
        <rect x={2} y={8} width={26} height={14} rx={7} fill="none" stroke="#fff" strokeWidth={2.5} />
        <circle cx={10} cy={15} r={2.2} fill="#fff" /><circle cx={21} cy={13} r={1.6} fill="#fff" /><circle cx={23} cy={17} r={1.6} fill="#fff" />
      </svg>
    </div>
  );
};

// ---------- shared pieces ----------
const Background: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 40% 25%, #1f3556 0%, ${C.bg} 55%, #060d18 100%)`}}>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        {/* faint pixel squares drifting up */}
        {Array.from({length: 46}, (_, i) => {
          const s = 6 + (i % 4) * 4;
          const x = (i * 263) % 1920;
          const y = 1080 - ((f * (0.6 + (i % 3) * 0.3) + i * 97) % 1160);
          return <rect key={i} x={x} y={y} width={s} height={s} fill={[C.mint, C.amber, C.blue, C.cream][i % 4]} opacity={0.06} />;
        })}
        {/* shelf lines */}
        {[300, 620].map((y) => <rect key={y} x={0} y={y} width={1920} height={2} fill={C.cream} opacity={0.03} />)}
      </svg>
    </AbsoluteFill>
  );
};

const Hero: React.FC<{pose: string; x: number; y: number; h: number; from?: number; flip?: boolean}> = ({pose, x, y, h, from = 0, flip}) => {
  const f = useCurrentFrame();
  const s = sp(f, from, 170);
  const w = h * 0.6;
  return (
    <Img src={staticFile(`sprites/hero_${pose}.png`)} style={{
      position: 'absolute', left: x - w / 2, top: y - h + Math.sin(f / 7) * 4 + (1 - s) * 60, width: w, height: h,
      transform: `scale(${flip ? -s : s}, ${s})`, transformOrigin: '50% 100%', filter: 'drop-shadow(0 14px 14px rgba(0,0,0,.35))',
    }} />
  );
};

const Brand: React.FC = () => (
  <div style={{position: 'absolute', top: 52, left: 60, fontFamily: HEAD, fontSize: 26, letterSpacing: 4, color: C.cream, opacity: 0.85}}>
    CHART<span style={{color: C.amber}}>OGRAPHY</span>
  </div>
);
const Source: React.FC<{text: string}> = ({text}) => (
  <div style={{position: 'absolute', bottom: 14, left: 60, right: 60, textAlign: 'center', fontFamily: BODY, fontSize: 20, color: C.muted, opacity: 0.9}}>{text}</div>
);

const CHUNKS: (typeof T.caps)[] = [];
{
  let cur: typeof T.caps = [];
  for (const w of T.caps) {
    cur.push(w);
    if (cur.length === 4 || /[.?!,:]$/.test(w[0] as string)) { CHUNKS.push(cur); cur = []; }
  }
  if (cur.length) CHUNKS.push(cur);
}
const Captions: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const ch = CHUNKS.find((c) => t >= (c[0][1] as number) && t < (c[c.length - 1][2] as number));
  if (!ch) return null;
  return (
    <div style={{position: 'absolute', top: 962, left: 320, right: 320, textAlign: 'center', fontFamily: HEAD, fontSize: 40, color: '#fff', WebkitTextStroke: `8px ${C.bg}`, paintOrder: 'stroke fill'}}>
      {ch.map((w, i) => {
        const on = t >= (w[1] as number) && (i === ch.length - 1 || t < (ch[i + 1][1] as number));
        return <span key={i} style={{display: 'inline-block', margin: '0 5px', padding: '0 8px', borderRadius: 10, background: on ? C.mint : 'transparent', color: on ? C.bg : '#fff', WebkitTextStroke: on ? '0px' : `8px ${C.bg}`}}>{w[0] as string}</span>;
      })}
    </div>
  );
};

const Pill: React.FC<{show: number; col: string; children: React.ReactNode; size?: number; style?: React.CSSProperties}> = ({show, col, children, size = 32, style}) => (
  <div style={{opacity: Math.min(1, show), transform: `translateY(${(1 - Math.min(1, show)) * 24}px)`, border: `4px solid ${col}`, color: col, borderRadius: 18, padding: '8px 22px', fontFamily: BODY, fontWeight: 700, fontSize: size, background: C.panel, whiteSpace: 'nowrap', ...style}}>{children}</div>
);
const Stamp: React.FC<{show: number; children: React.ReactNode; col?: string; size?: number; style?: React.CSSProperties}> = ({show, children, col = C.red, size = 40, style}) => (
  <div style={{position: 'absolute', transform: `rotate(-6deg) scale(${1.6 - 0.6 * Math.min(1, show)})`, opacity: Math.min(1, show), border: `6px solid ${col}`, color: col, fontFamily: HEAD, fontSize: size, padding: '6px 22px', borderRadius: 10, background: 'rgba(14,27,46,.85)', whiteSpace: 'nowrap', ...style}}>{children}</div>
);
const fmtM = (v: number, dec = 0) => `${v.toFixed(dec)}M`;

// ---------- persistent rank ladder (right) ----------
const Ladder: React.FC<{cur: number}> = ({cur}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', right: 34, top: 96, width: 430, background: 'rgba(16,26,42,.94)', border: `5px solid ${C.slate}`, borderRadius: 18, padding: '14px 16px'}}>
      <div style={{fontFamily: HEAD, fontSize: 24, textAlign: 'center', letterSpacing: 2, color: C.cream}}>ALL-TIME BEST SELLERS</div>
      <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 17, textAlign: 'center', color: C.muted, marginBottom: 8}}>lifetime copies sold · Wikipedia, Dec 23</div>
      {ITEMS.map((it, i) => {
        const shown = f >= cx('v' + it.rank) - 4;
        const active = i === cur;
        return (
          <div key={it.rank} style={{display: 'flex', alignItems: 'center', height: 56, padding: '0 10px', borderRadius: 8, background: active ? C.mint : 'transparent', color: active ? C.bg : C.cream}}>
            <div style={{fontFamily: HEAD, fontSize: 22, width: 52}}>#{it.rank}</div>
            <div style={{fontWeight: 700, fontFamily: BODY, fontSize: 22, flex: 1, whiteSpace: 'nowrap'}}>{shown ? it.short : '? ? ? ? ?'}</div>
            <div style={{fontFamily: HEAD, fontSize: 22, color: active ? C.bg : C.amber}}>{shown ? it.label : ''}</div>
          </div>
        );
      })}
    </div>
  );
};

// ---------- sales bars: every game shown so far; the scale grows when a giant arrives ----------
const Bars: React.FC<{y?: number}> = ({y = 640}) => {
  const f = useCurrentFrame();
  const shown = ITEMS.filter((it) => f >= cx('v' + it.rank) - 4);
  // max of the scale eases toward the biggest game shown so far
  let mx = 100;
  for (const it of shown) {
    const t = cx('v' + it.rank);
    const p = interpolate(f, [t, t + 24], [0, 1], {...clamp, easing: ease});
    mx = Math.max(mx, 100 + (Math.max(it.m, 100) - 100) * p);
  }
  const W = 980;
  return (
    <div style={{position: 'absolute', left: 380, top: y, width: W + 120}}>
      <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 22, color: C.muted, marginBottom: 6}}>COPIES SOLD (millions) · scale 0 to {Math.round(mx)}M</div>
      <div style={{display: 'flex', gap: 10, alignItems: 'flex-end', height: 210, borderBottom: `3px solid ${C.slate}`}}>
        {ITEMS.map((it) => {
          const t = cx('v' + it.rank);
          if (f < t - 4) return <div key={it.rank} style={{width: 88}} />;
          const s = sp(f, t - 4, 110);
          const h = Math.max(4, (it.m / mx) * 190 * Math.min(1, s));
          return (
            <div key={it.rank} style={{width: 88, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
              <div style={{fontFamily: HEAD, fontSize: 18, color: it.col, marginBottom: 4, whiteSpace: 'nowrap'}}>{it.label}</div>
              <div style={{width: 60, height: h, background: it.col, borderRadius: '6px 6px 0 0'}} />
            </div>
          );
        })}
      </div>
      <div style={{display: 'flex', gap: 10, marginTop: 6}}>
        {ITEMS.map((it) => <div key={it.rank} style={{width: 88, textAlign: 'center', fontFamily: HEAD, fontSize: 18, color: f >= cx('v' + it.rank) - 4 ? C.cream : C.slate}}>#{it.rank}</div>)}
      </div>
    </div>
  );
};

// ---------- scenes ----------
const Race: React.FC<{t5: number; t6: number; top: number; title?: string}> = ({t5, t6, top, title}) => {
  const f = useCurrentFrame();
  const W = 1020;
  const p6 = interpolate(f, [t6 - 10, t6 + 20], [0, 1], {...clamp, easing: ease});
  const p5 = interpolate(f, [t5 - 10, t5 + 40], [0, 1], {...clamp, easing: ease});
  const row = (label: string, days: number, p: number, col: string, show: number) => (
    <div style={{opacity: show, marginBottom: 30}}>
      <div style={{display: 'flex', alignItems: 'baseline', gap: 18}}>
        <div style={{fontFamily: HEAD, fontSize: 44, color: C.cream, width: 220}}>{label}</div>
        <div style={{fontFamily: HEAD, fontSize: 64, color: col, fontVariantNumeric: 'tabular-nums'}}>{Math.round(days * p)} days</div>
      </div>
      <div style={{width: W, height: 40, background: 'rgba(255,255,255,.07)', borderRadius: 12, marginTop: 8}}>
        <div style={{width: Math.max(14, (days / 869) * W * p), height: 40, background: col, borderRadius: 12}} />
      </div>
    </div>
  );
  return (
    <div style={{position: 'absolute', left: 380, top}}>
      {title && <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 34, letterSpacing: 4, color: C.amber, marginBottom: 26}}>{title}</div>}
      {row('GTA VI', 21, p6, C.mint, fade(f, t6 - 12))}
      {row('GTA V', 869, p5, C.coral, fade(f, t5 - 12))}
    </div>
  );
};

const ColdOpen: React.FC = () => {
  const f = useCurrentFrame();
  const v = interpolate(f, [cx('est60') - 6, cx('est60') + 30], [0, 60], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 380, top: 104, opacity: fade(f, 2), fontFamily: BODY, fontWeight: 700, fontSize: 36, letterSpacing: 6, color: C.amber}}>NOVEMBER 19, 2026 · LAUNCH DAY</div>
      <div style={{position: 'absolute', left: 380, top: 170, display: 'flex', alignItems: 'center', gap: 50}}>
        <div style={{transform: `scale(${sp(f, 4)})`}}><Box w={220} title="Grand Theft Auto VI" col={C.mint} sub="2026" glow /></div>
        <div style={{opacity: fade(f, cx('est60') - 6)}}>
          <div style={{fontFamily: HEAD, fontSize: 150, color: C.mint, lineHeight: 1, fontVariantNumeric: 'tabular-nums'}}>{v.toFixed(0)}M</div>
          <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 32, color: C.cream}}>copies in about 21 days <span style={{color: C.muted}}>(estimate)</span></div>
        </div>
      </div>
      <Race t5={cx('d869')} t6={cx('est60') + 10} top={520} />
      <Stamp show={sp(f, SEG[1] + 10)} col={C.amber} style={{left: 960, top: 450}} size={44}>ABOUT 41x FASTER</Stamp>
      <div style={{position: 'absolute', left: 380, top: 900, fontFamily: BODY, fontSize: 22, color: C.muted, opacity: fade(f, cx('d869'))}}>days to reach 60 million copies · GTA VI = Alinea estimate · 869 / 21 = our math</div>
    </AbsoluteFill>
  );
};

const Intro: React.FC = () => {
  const f = useCurrentFrame();
  const titles = ['?', '?', '?', '?', '?', '?', '?', '?', '?', '?'];
  return (
    <AbsoluteFill style={{paddingLeft: 380, paddingTop: 110, paddingRight: 120}}>
      <div style={{transform: `scale(${sp(f, cx('club') - 4)})`, transformOrigin: 'left top', fontFamily: HEAD, fontSize: 80, color: C.cream, lineHeight: 1.05}}>THE 10 BEST-SELLING<br /><span style={{color: C.mint}}>VIDEO GAMES</span> OF ALL TIME</div>
      <div style={{display: 'flex', gap: 22, marginTop: 34}}>
        <Pill show={sp(f, cx('wiki') - 4)} col={C.cream}>Wikipedia list · publisher + press figures</Pill>
        <Pill show={sp(f, cx('one') - 4)} col={C.mint}>One measure: copies sold</Pill>
      </div>
      <div style={{display: 'flex', gap: 18, marginTop: 56, alignItems: 'flex-end'}}>
        {titles.map((t, i) => (
          <div key={i} style={{transform: `scale(${sp(f, cx('wiki') + i * 3, 180)}) translateY(${Math.sin((f + i * 9) / 12) * 4}px)`}}>
            <Box w={i === 9 ? 130 : 96} title={i === 9 ? '#1 ?' : t} col={[C.blue, '#b9a2ff', C.mint, C.amber, '#ff6b6b'][i % 5]} />
          </div>
        ))}
      </div>
      <Stamp show={sp(f, cx('how') - 4)} col={C.amber} style={{left: 1080, top: 560}} size={38}>#1 DEPENDS ON HOW YOU COUNT</Stamp>
    </AbsoluteFill>
  );
};

const Chapter: React.FC<{seg: number}> = ({seg}) => {
  const f = useCurrentFrame();
  const t0 = SEG[seg];
  const [a, b] = CH[seg];
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', background: 'rgba(5,8,15,.9)'}}>
      <div style={{display: 'flex', gap: 14}}>
        {[C.blue, C.mint, C.amber].map((c, i) => <div key={i} style={{transform: `translateY(${Math.sin((f - t0) / 8 + i) * 10}px) rotate(${(i - 1) * 8}deg)`}}><Box w={90} title="" col={c} /></div>)}
      </div>
      <div style={{opacity: fade(f, t0 + 4), fontFamily: BODY, fontWeight: 700, fontSize: 40, letterSpacing: 14, color: C.mint, marginTop: 26}}>{a}</div>
      <div style={{opacity: fade(f, t0 + 10), transform: `scale(${1.08 - 0.08 * sp(f, t0 + 10)})`, fontFamily: HEAD, fontSize: 104, color: C.cream, marginTop: 10}}>{b}</div>
    </AbsoluteFill>
  );
};

const Card: React.FC<{it: Item}> = ({it}) => {
  const f = useCurrentFrame();
  const t0 = SEG[it.seg];
  const a = sp(f, t0);
  const vt = cx('v' + it.rank);
  const dec = it.label.includes('.') ? (it.label.split('.')[1].length - 1) : 0;
  const v = interpolate(f, [vt - 8, vt + 22], [0, it.m], {...clamp, easing: ease});
  return (
    <div style={{position: 'absolute', left: 380, top: 110, width: 1020, height: 480, opacity: a, transform: `translateY(${(1 - a) * 40}px)`, display: 'flex', gap: 46, alignItems: 'center'}}>
      <div style={{transform: `rotate(${-4 + Math.sin(f / 30) * 1.5}deg)`}}><Box w={250} title={it.name} col={it.col} sub={String(it.year)} glow={it.rank <= 3} /></div>
      <div style={{flex: 1}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
          <div style={{background: C.mint, color: C.bg, fontFamily: HEAD, fontSize: 46, padding: '2px 18px', borderRadius: 12}}>#{it.rank}</div>
          <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 28, color: C.muted}}>{it.pub} · {it.year}</div>
        </div>
        <div style={{fontFamily: HEAD, fontSize: it.name.length > 20 ? 48 : 60, color: C.cream, marginTop: 14, lineHeight: 1.05}}>{it.name}</div>
        <div style={{opacity: fade(f, vt - 8), fontFamily: HEAD, fontSize: 150, color: it.col, lineHeight: 1, marginTop: 14, fontVariantNumeric: 'tabular-nums'}}>{fmtM(v, dec)}</div>
        <div style={{opacity: fade(f, vt + 18), fontFamily: BODY, fontWeight: 700, fontSize: 28, color: C.cream}}>copies sold{it.rank === 1 ? ' (as of 2022)' : it.rank === 2 ? ' (as of 2026)' : ''}</div>
      </div>
    </div>
  );
};

const Extras: React.FC<{rank: number}> = ({rank}) => {
  const f = useCurrentFrame();
  const row = (children: React.ReactNode, top = 560) => <div style={{position: 'absolute', left: 380, top, display: 'flex', gap: 18, alignItems: 'center'}}>{children}</div>;
  if (rank === 9) return <Stamp show={sp(f, cx('epics') - 4)} col={C.amber} style={{left: 1010, top: 470}} size={36}>TIED: 65M EACH</Stamp>;
  if (rank === 8) return row(<Pill show={sp(f, cx('same') - 4)} col={C.mint} size={28}>Released 2011, the same year as Skyrim</Pill>);
  if (rank === 7) return row(<Pill show={sp(f, cx('v7') + 10)} col={C.amber} size={28}>Battle royale · Krafton · 2017</Pill>);
  if (rank === 6) return row(<>
    <Pill show={sp(f, cx('wiiu') - 4)} col={C.cream} size={28}>Wii U original: 8.46M</Pill>
    <Pill show={sp(f, cx('sw72') - 4)} col={'#ff6b6b'} size={28}>Deluxe on Switch: about 72M</Pill>
  </>);
  if (rank === 5) return row(<>
    <Pill show={sp(f, cx('catch') - 4)} col={C.amber} size={28}>The catch: bundled with the Wii outside Japan</Pill>
    <Pill show={sp(f, cx('bund') - 4)} col={C.coral} size={28}>bundles count as sales</Pill>
  </>);
  if (rank === 4) return <Stamp show={sp(f, cx('rem') - 4)} col={C.coral} style={{left: 1010, top: 470}} size={38}>ROCKSTAR</Stamp>;
  if (rank === 3) return row(<>
    <Pill show={sp(f, cx('y13') - 4)} col={C.cream} size={28}>Released 2013</Pill>
    <Pill show={sp(f, cx('top4') - 4)} col={C.coral} size={28}>Rockstar holds #3 and #4</Pill>
  </>);
  if (rank === 1) return <Stamp show={sp(f, cx('all') - 4)} col={C.amber} style={{left: 960, top: 470}} size={36}>ONLY IF YOU ADD UP EVERY VERSION</Stamp>;
  return null;
};

const ItemScene: React.FC<{i: number}> = ({i}) => {
  const it = ITEMS[i];
  return (
    <>
      <Card it={it} />
      <Extras rank={it.rank} />
      <Bars y={[6, 5, 3, 8, 7].includes(it.rank) ? 640 : 620} />
    </>
  );
};

const Debate: React.FC = () => {
  const f = useCurrentFrame();
  if (f < cx('miss') - 4) {
    const both = f >= cx('both') - 4;
    const Side = ({x, title, game, m, who, col, show, win}: {x: number; title: string; game: string; m: string; who: string; col: string; show: number; win: number}) => (
      <div style={{position: 'absolute', left: x, top: 150, width: 500, opacity: show, transform: `translateY(${(1 - show) * 30}px)`, background: C.panel, border: `5px solid ${col}`, borderRadius: 22, padding: 26}}>
        <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 26, letterSpacing: 3, color: col}}>{title}</div>
        <div style={{display: 'flex', gap: 24, alignItems: 'center', marginTop: 18}}>
          <Box w={130} title={game} col={col} />
          <div>
            <div style={{fontFamily: HEAD, fontSize: 40, color: C.cream}}>{game}</div>
            <div style={{fontFamily: HEAD, fontSize: 70, color: col, lineHeight: 1}}>{m}</div>
            <div style={{fontFamily: HEAD, fontSize: 36, color: '#fff', background: C.red, borderRadius: 10, padding: '2px 14px', marginTop: 8, display: 'inline-block', transform: `scale(${win})`}}>#1</div>
          </div>
        </div>
        <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 24, color: C.muted, marginTop: 18}}>{who}</div>
      </div>
    );
    return (
      <AbsoluteFill>
        <div style={{position: 'absolute', left: 380, top: 96, fontFamily: HEAD, fontSize: 40, color: C.cream, opacity: fade(f, cx('dis') - 4)}}>WHO IS REALLY #1?</div>
        <Side x={380} title="COUNT EVERY VERSION" game="Tetris" m="520M" who="Britannica, Forbes, IGN, Kotaku" col={C.amber} show={sp(f, cx('brit') - 4)} win={sp(f, cx('brit') + 40)} />
        <Side x={920} title="COUNT EACH GAME" game="Minecraft" m="425M" who="BBC, Guinness" col={C.mint} show={sp(f, cx('each') - 4)} win={sp(f, cx('big') - 4)} />
        <div style={{position: 'absolute', left: 380, top: 640, display: 'flex', gap: 18}}>
          <Pill show={sp(f, cx('side') - 4)} col={C.cream} size={32}>Wikipedia doesn't pick a side</Pill>
          <Pill show={sp(f, cx('both') - 4)} col={C.red} size={32}>both listed at #1</Pill>
        </div>
        {both && <div style={{position: 'absolute', left: 860, top: 330, fontFamily: HEAD, fontSize: 70, color: C.cream, transform: `scale(${sp(f, cx('both'))})`}}>=</div>}
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 380, top: 110, fontFamily: HEAD, fontSize: 56, color: C.cream}}>Missing on purpose</div>
      <div style={{position: 'absolute', left: 420, top: 220, transform: `scale(${sp(f, cx('miss'))})`}}>
        {/* generic old phone with a pixel snake */}
        <svg width={230} height={420} viewBox="0 0 230 420">
          <rect x={10} y={10} width={210} height={400} rx={40} fill={C.slate} stroke={C.ink} strokeWidth={8} />
          <rect x={35} y={60} width={160} height={140} rx={8} fill="#9fc27a" stroke={C.ink} strokeWidth={5} />
          {[[60, 120], [75, 120], [90, 120], [105, 120], [105, 135], [105, 150], [120, 150], [135, 150]].map(([x, y], i) => (
            <rect key={i} x={x} y={y} width={13} height={13} fill={C.ink} opacity={i < ((f / 4) % 9) ? 1 : 0.15} />
          ))}
          <rect x={160} y={90} width={11} height={11} fill={C.ink} />
          {Array.from({length: 9}, (_, i) => <rect key={'k' + i} x={45 + (i % 3) * 52} y={240 + Math.floor(i / 3) * 52} width={40} height={36} rx={10} fill={C.cream} stroke={C.ink} strokeWidth={4} />)}
        </svg>
      </div>
      <div style={{position: 'absolute', left: 760, top: 240, opacity: fade(f, cx('snake') - 6)}}>
        <div style={{fontFamily: HEAD, fontSize: 64, color: C.cream}}>Snake</div>
        <div style={{fontFamily: HEAD, fontSize: 130, color: C.mint, lineHeight: 1}}>~400M</div>
        <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 32, color: C.cream}}>devices · from 1998</div>
      </div>
      <Stamp show={sp(f, cx('free') - 4)} col={C.red} style={{left: 760, top: 560}} size={40}>CAME FREE · NOT ON THE LIST</Stamp>
    </AbsoluteFill>
  );
};

const Newcomer: React.FC = () => {
  const f = useCurrentFrame();
  if (f < cx('alin') - 4) {
    return (
      <AbsoluteFill>
        <Race t5={cx('g5') + 20} t6={cx('g6')} top={190} title="DAYS TO SELL 60 MILLION COPIES" />
        <Stamp show={sp(f, cx('g6') + 24)} col={C.amber} style={{left: 900, top: 560}} size={44}>ABOUT 41x FASTER</Stamp>
      </AbsoluteFill>
    );
  }
  const off = f >= cx('off') - 4;
  const gapOn = f >= cx('gap') - 4;
  const v = interpolate(f, [cx('e614') - 6, cx('e614') + 24], [0, 61.4], {...clamp, easing: ease});
  const W = 900;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 380, top: 106, display: 'flex', gap: 40, alignItems: 'center'}}>
        <Box w={180} title="Grand Theft Auto VI" col={C.mint} sub="2026" glow />
        <div>
          <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 28, letterSpacing: 3, color: C.amber, opacity: fade(f, cx('alin') - 4)}}>ALINEA ESTIMATE · COPIES BOUGHT · BY DEC 14</div>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 30}}>
            <div style={{fontFamily: HEAD, fontSize: 120, color: C.mint, lineHeight: 1.05, opacity: fade(f, cx('e614') - 6), fontVariantNumeric: 'tabular-nums'}}>{v.toFixed(1)}M</div>
            <div style={{fontFamily: HEAD, fontSize: 64, color: C.amber, opacity: fade(f, cx('b54') - 4)}}>~$5.4B</div>
          </div>
          <div style={{display: 'flex', gap: 16, marginTop: 8, opacity: fade(f, cx('off') - 4)}}>
            <Pill show={sp(f, cx('off') - 4)} col={C.cream} size={26}>Official (Take-Two): 32.5M before launch</Pill>
            <Pill show={sp(f, cx('n29') - 4)} col={C.coral} size={26}>Wikipedia rank: #29</Pill>
          </div>
        </div>
      </div>
      {/* gap to #10 */}
      <div style={{position: 'absolute', left: 380, top: 470, opacity: off ? fade(f, cx('gap') - 10) : 0}}>
        <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 26, color: C.muted, marginBottom: 10}}>THE GAP TO THE TOP 10 (estimate vs #10 at 65M)</div>
        {[['GTA VI (est.)', 61.4, C.mint], ['#10 The Witcher 3', 65, C.blue]].map(([l, m, c]) => (
          <div key={l as string} style={{display: 'flex', alignItems: 'center', height: 66}}>
            <div style={{width: 300, fontFamily: BODY, fontWeight: 700, fontSize: 30, color: C.cream}}>{l as string}</div>
            <div style={{width: ((m as number) / 65) * W * (gapOn ? 1 : 0.2), height: 44, background: c as string, borderRadius: 10}} />
            <div style={{fontFamily: HEAD, fontSize: 32, color: c as string, marginLeft: 14}}>{(m as number).toFixed(1)}M</div>
          </div>
        ))}
      </div>
      <Stamp show={sp(f, cx('gap') + 16)} col={C.red} style={{left: 1050, top: 640}} size={38}>ABOUT 3.6M SHORT</Stamp>
      <div style={{position: 'absolute', left: 380, top: 720, display: 'flex', gap: 18}}>
        <Pill show={sp(f, cx('ps5') - 4)} col={C.blue} size={28}>PS5 + Xbox Series only</Pill>
        <Pill show={sp(f, cx('pc') - 4)} col={C.muted} size={28}>no PC date announced</Pill>
      </div>
      <div style={{position: 'absolute', left: 380, top: 820, display: 'flex', gap: 18}}>
        <Pill show={sp(f, cx('yrs') - 4)} col={C.coral} size={32}>GTA V: 869 days (more than 2 years)</Pill>
        <Pill show={sp(f, cx('wk3') - 4)} col={C.mint} size={32}>GTA VI: about 3 weeks</Pill>
      </div>
    </AbsoluteFill>
  );
};

const Recap: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = cx('rc');
  const W = 820;
  const two = f >= cx('two') - 4;
  return (
    <AbsoluteFill style={{padding: '96px 120px 0 380px'}}>
      <div style={{fontFamily: HEAD, fontSize: 46, color: C.mint, marginBottom: 8}}>RECAP · lifetime copies sold</div>
      {[...ITEMS].reverse().map((it, i) => {
        const hl = two && (it.pub === 'Nintendo' || it.pub === 'Rockstar');
        return (
          <div key={it.rank} style={{display: 'flex', alignItems: 'center', height: 54, opacity: sp(f, t0 + 6 + i * 5)}}>
            <div style={{width: 60, fontFamily: HEAD, fontSize: 26, color: C.amber}}>#{it.rank}</div>
            <div style={{width: 260, fontFamily: BODY, fontWeight: 700, fontSize: 26, color: C.cream}}>{it.short}</div>
            <div style={{width: Math.max(8, (it.m / 520) * W), height: 34, borderRadius: 8, background: it.col, opacity: two && !hl ? 0.35 : 1, outline: hl ? `4px solid ${C.cream}` : 'none'}} />
            <div style={{fontFamily: HEAD, fontSize: 26, color: C.cream, marginLeft: 14}}>{it.label}</div>
          </div>
        );
      })}
      <div style={{display: 'flex', gap: 18, marginTop: 14}}>
        <Pill show={sp(f, cx('two') - 4)} col={C.cream} size={28}>Nintendo 2 · Rockstar 2</Pill>
        <Pill show={sp(f, cx('out') - 4)} col={C.muted} size={28}>Just outside: Super Mario Bros. + Human: Fall Flat, 58M each</Pill>
      </div>
    </AbsoluteFill>
  );
};

const CTA: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = cx('q');
  return (
    <AbsoluteFill style={{alignItems: 'center', paddingTop: 130, textAlign: 'center'}}>
      <div style={{transform: `scale(${sp(f, t0 - 4)})`, fontFamily: HEAD, fontSize: 76, color: C.cream, maxWidth: 1300, lineHeight: 1.1}}>{data.cta.question}</div>
      <div style={{opacity: sp(f, t0 + 30), marginTop: 30, background: C.mint, color: C.bg, fontFamily: HEAD, fontSize: 44, padding: '14px 38px', borderRadius: 22}}>Tell us in the comments</div>
      <div style={{opacity: sp(f, cx('follow') - 4), marginTop: 30, fontFamily: HEAD, fontSize: 60, color: C.amber, transform: 'rotate(-2deg)'}}>"Follow the money."</div>
      <div style={{transform: `scale(${sp(f, cx('subscribe') - 4)})`, marginTop: 24, background: C.red, color: '#fff', fontFamily: HEAD, fontSize: 54, padding: '14px 42px', borderRadius: 22}}>SUBSCRIBE</div>
      <div style={{opacity: sp(f, cx('subscribe') + 20), marginTop: 22, fontFamily: BODY, fontWeight: 700, fontSize: 36, color: C.mint}}>{data.cta.next}</div>
      <div style={{opacity: sp(f, cx('next') - 4), marginTop: 14, fontFamily: BODY, fontWeight: 700, fontSize: 32, color: C.cream}}>Next Tuesday: the most valuable companies on Earth, as 2026 ends</div>
    </AbsoluteFill>
  );
};

export const Top10: React.FC = () => {
  const f = useCurrentFrame();
  const segIdx = SEG.reduce((acc, s, i) => (f >= s ? i : acc), 0);
  let cur = -1;
  ITEMS.forEach((it, i) => { if (f >= SEG[it.seg]) cur = i; });
  const inChapter = CH[segIdx] !== undefined;
  let scene: React.ReactNode = null; let src = SRC;
  if (segIdx <= 1) { scene = <ColdOpen />; src = SRC_G; }
  else if (segIdx === 2) scene = <Intro />;
  else if (inChapter) scene = null;
  else if (segIdx === 18) { scene = <Debate />; src = SRC_D; }
  else if (segIdx === 20) { scene = <Newcomer />; src = SRC_G; }
  else if (segIdx === 21) scene = <Recap />;
  else if (segIdx >= 22) { scene = <CTA />; src = ''; }
  else if (segIdx === 11) scene = <><ItemScene i={5} /><Ladder cur={5} /></>;
  else if (cur >= 0) scene = <><ItemScene key={cur} i={cur} /><Ladder cur={cur} /></>;
  if (inChapter) src = '';
  const push = 1 + 0.025 * interpolate(f, [SEG[segIdx], SEG[segIdx] + fr(8)], [0, 1], clamp);
  const heroLine = T.who[segIdx] === 'hero' && f < fr(T.segEnd[segIdx]) + 6;
  const pose = segIdx <= 2 ? 'shock_shock' : segIdx === 17 ? 'shock_shock' : segIdx === 18 ? 'think_worry' : segIdx === 20 ? 'point_smile' : segIdx === 21 ? 'stand_smile' : segIdx >= 22 ? (segIdx === 23 ? 'wave_happy' : 'point_talk') : 'stand_smile';
  const showHero = !inChapter && segIdx !== 21;
  return (
    <AbsoluteFill>
      <Background />
      <AbsoluteFill style={{transform: `scale(${push})`}}>{scene}</AbsoluteFill>
      {segIdx === 11 && <AbsoluteFill style={{background: 'rgba(5,8,15,.6)'}} />}
      {inChapter && <Chapter seg={segIdx} />}
      {showHero && (heroLine
        ? <Hero key={`h${segIdx}`} pose={segIdx === 1 ? 'shock_shock' : segIdx === 23 ? 'point_talk' : 'wave_talk'} x={segIdx === 11 ? 760 : segIdx === 1 ? 1650 : 1690} y={segIdx === 11 ? 940 : 1020} h={segIdx === 11 ? 400 : 500} from={SEG[segIdx]} flip={segIdx !== 11} />
        : <Hero pose={pose} x={170} y={1070} h={segIdx === 0 ? 380 : 300} flip={pose.startsWith('point')} />)}
      {segIdx === 11 && <div style={{position: 'absolute', left: 980, top: 700, transform: `scale(${sp(f, SEG[11] + 20)})`, background: C.red, color: '#fff', fontFamily: HEAD, fontSize: 44, padding: '12px 34px', borderRadius: 16}}>SUBSCRIBE</div>}
      <Brand />
      <Captions />
      {src && <Source text={src} />}
      <Audio src={staticFile('vo.mp3')} />
    </AbsoluteFill>
  );
};

export const Thumb: React.FC = () => (
  <AbsoluteFill>
    <AbsoluteFill style={{background: 'radial-gradient(circle at 38% 45%, #6b4a1a, #13263f 58%, #08111f 100%)'}} />
    {/* tower of generic boxes */}
    <div style={{position: 'absolute', left: 50, top: 40, display: 'flex', flexDirection: 'column', gap: 10}}>
      <div style={{fontFamily: HEAD, fontSize: 92, color: '#fff', lineHeight: 1}}>#1 IS...?</div>
      <div style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 6}}>
        <div style={{background: C.red, color: '#fff', fontFamily: HEAD, fontSize: 118, padding: '0 22px', borderRadius: 16, lineHeight: 1.15}}>520M</div>
        <div style={{fontFamily: HEAD, fontSize: 50, color: C.cream, lineHeight: 1}}>COPIES</div>
      </div>
    </div>
    <div style={{position: 'absolute', left: 70, top: 380, display: 'flex', gap: 14, alignItems: 'flex-end'}}>
      {[[C.blue, 120], ['#b9a2ff', 140], [C.amber, 165], [C.coral, 190]].map(([c, w], i) => <Box key={i} w={w as number} title="" col={c as string} tilt={(i - 1.5) * 3} />)}
    </div>
    <div style={{position: 'absolute', left: 760, top: 250, display: 'flex', flexDirection: 'column', alignItems: 'center', transform: 'rotate(8deg)'}}>
      <Box w={150} title="" col={C.mint} glow />
      <div style={{fontFamily: HEAD, fontSize: 56, color: C.mint, marginTop: 6}}>61M?</div>
    </div>
    <Img src={staticFile('sprites/hero_shock_shock.png')} style={{position: 'absolute', right: 6, bottom: -8, height: 330, width: 198}} />
  </AbsoluteFill>
);

export const Root: React.FC = () => (
  <>
    <Composition id="Top10" component={Top10} durationInFrames={END} fps={FPS} width={1920} height={1080} />
    <Composition id="Thumb" component={Thumb} durationInFrames={1} fps={FPS} width={1280} height={720} />
  </>
);
