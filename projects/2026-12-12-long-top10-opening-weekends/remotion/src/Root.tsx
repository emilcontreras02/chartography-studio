// Chartography: The 10 biggest opening weekends ever (Dec 12, 2026). Documentary v5 Top 10, cinema/ticket-stub look.
// Content: ../top10.json (copied to data.json); voice timing: timing.json (+ x cues from ../cues.py).
import React from 'react';
import {AbsoluteFill, Audio, Composition, Img, interpolate, spring, staticFile, useCurrentFrame} from 'remotion';
import '@fontsource/archivo-black/latin-400.css';
import '@fontsource/fira-sans/latin-400.css';
import '@fontsource/fira-sans/latin-700.css';
import D from './data.json';
import T from './timing.json';

const C = {ink: '#0b1220', bg: '#0e1b2e', panel: '#16283f', cream: '#f6f1e7', muted: '#afb8c6', slate: '#5c7392', mint: '#3fd6a0', amber: '#f2b544', coral: '#ff8a65', red: '#e63946', paper: '#f3e6c8'};
const HEAD = "'Archivo Black', sans-serif";
const BODY = "'Fira Sans', sans-serif";
const FPS = 30;
const fr = (s: number) => Math.round(s * FPS);
const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
type Item = {rank: number; name: string; year: number; value: number; label: string; note: string; seg: number};
const data = D as unknown as {title: string[]; valueLabel: string; items: Item[]; source: string; cta: {question: string; next: string}};
const ITEMS = [...data.items].sort((a, b) => b.rank - a.rank); // 10 -> 1
const SEG = T.seg.map(fr);
const END = fr(T.dur + 2.0);
const X = (T as unknown as {x: Record<string, number>}).x;
const cx = (k: string) => fr(X[k]);
const sp = (f: number, from: number, stiff = 140) => spring({frame: f - from, fps: FPS, config: {damping: 14, stiffness: stiff}});
const fade = (f: number, from: number, len = 10) => interpolate(f, [from - 3, from + len], [0, 1], clamp);
const SRC_MOJO = data.source;
const SRC_JAWS = 'Source: Box Office Mojo via Wikipedia (record history; 2026 US box office no. 1 films) · nominal $, not adjusted for inflation';
const SRC_DUNE = 'Sources: The Main Street Mouse (Dec 3, 2026) and Fiction Horizon (Dec 9, 2026), citing Deadline, NRG and Box Office Pro · forecasts only';
const SRC_DEC = 'Source: Forbes via Yahoo Entertainment, Dec 1, 2026 · US + Canada box office';
// chapter segments
const CH: Record<number, [string, string]> = {2: ['CHAPTER ONE', 'The $200 Million Club'], 10: ['CHAPTER TWO', 'The Top Four'], 16: ['CHAPTER THREE', 'Dunesday']};

// ---------- shared pieces ----------
const Background: React.FC = () => {
  const f = useCurrentFrame();
  const bulbs = Array.from({length: 40}, (_, i) => (
    <circle key={i} cx={24 + i * 48} cy={14} r={6} fill={C.amber} opacity={(i + Math.floor(f / 8)) % 3 === 0 ? 0.55 : 0.15} />
  ));
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 0%, #2a3f63 0%, ${C.bg} 55%, #08111f 100%)`}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 28, background: 'rgba(0,0,0,.25)'}} />
      <svg width={1920} height={30} style={{position: 'absolute', top: 0}}>{bulbs}</svg>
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
  <div style={{position: 'absolute', top: 44, left: 60, fontFamily: HEAD, fontSize: 26, letterSpacing: 4, color: C.cream, opacity: 0.85}}>
    CHART<span style={{color: C.amber}}>OGRAPHY</span>
  </div>
);
const Source: React.FC<{text: string}> = ({text}) => (
  <div style={{position: 'absolute', bottom: 16, left: 60, right: 60, textAlign: 'center', fontFamily: BODY, fontSize: 20, color: C.muted, opacity: 0.9}}>{text}</div>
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
    <div style={{position: 'absolute', top: 940, left: 300, right: 300, textAlign: 'center', fontFamily: HEAD, fontSize: 46, color: '#fff', WebkitTextStroke: `8px ${C.bg}`, paintOrder: 'stroke fill'}}>
      {ch.map((w, i) => {
        const on = t >= (w[1] as number) && (i === ch.length - 1 || t < (ch[i + 1][1] as number));
        return <span key={i} style={{display: 'inline-block', margin: '0 5px', padding: '0 8px', borderRadius: 10, background: on ? C.amber : 'transparent', color: on ? C.bg : '#fff', WebkitTextStroke: on ? '0px' : `8px ${C.bg}`}}>{w[0] as string}</span>;
      })}
    </div>
  );
};

const money = (v: number) => '$' + Math.round(v).toLocaleString('en-US');

// ---------- scenes ----------
const ColdOpen: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = cx('rec360');
  const v = interpolate(f, [t0 - 6, t0 + 40], [0, 360091572], {...clamp, easing: (x) => 1 - Math.pow(1 - x, 3)});
  return (
    <AbsoluteFill style={{alignItems: 'center', paddingTop: 120}}>
      <div style={{opacity: fade(f, 0), fontFamily: BODY, fontWeight: 700, fontSize: 40, letterSpacing: 6, color: C.amber}}>SUNDAY, AUGUST 2, 2026</div>
      <div style={{opacity: fade(f, 12), fontFamily: BODY, fontSize: 34, color: C.muted, marginTop: 8}}>weekend box office · US + Canada</div>
      <div style={{marginTop: 36, background: '#05080f', border: `6px solid ${C.amber}`, borderRadius: 22, padding: '26px 60px', boxShadow: `0 0 60px rgba(242,181,68,.25)`, transform: `scale(${sp(f, 20)})`}}>
        <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 40, color: C.cream, textAlign: 'center'}}>Spider-Man: Brand New Day</div>
        <div style={{fontFamily: HEAD, fontSize: 130, color: C.mint, textAlign: 'center', fontVariantNumeric: 'tabular-nums', lineHeight: 1.1}}>{money(v)}</div>
        <div style={{opacity: fade(f, cx('three')), fontFamily: HEAD, fontSize: 44, color: C.amber, textAlign: 'center'}}>IN 3 DAYS</div>
      </div>
      <div style={{display: 'flex', gap: 30, marginTop: 34}}>
        <div style={{transform: `scale(${sp(f, cx('lt3') - 4)})`, background: C.red, color: '#fff', fontFamily: HEAD, fontSize: 40, padding: '12px 30px', borderRadius: 16}}>#1 ALL-TIME · BY LESS THAN $3M</div>
        <div style={{transform: `scale(${sp(f, cx('gone') - 4)}) rotate(-3deg)`, background: C.cream, color: C.bg, fontFamily: HEAD, fontSize: 40, padding: '12px 30px', borderRadius: 16}}>NEXT WEEKEND?</div>
      </div>
    </AbsoluteFill>
  );
};

const Intro: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = SEG[1];
  const pills: [string, string, string][] = [['measure', 'First 3 days in theaters', C.cream], ['mojo', 'US + Canada · Box Office Mojo', C.mint], ['infl', 'Not adjusted for inflation', C.amber]];
  return (
    <AbsoluteFill style={{alignItems: 'center', paddingTop: 150, textAlign: 'center'}}>
      <div style={{transform: `scale(${sp(f, t0)})`, fontFamily: HEAD, fontSize: 92, color: C.cream, lineHeight: 1.05, maxWidth: 1600}}>THE 10 BIGGEST<br /><span style={{color: C.amber}}>OPENING WEEKENDS</span> EVER</div>
      <div style={{display: 'flex', gap: 26, marginTop: 50}}>
        {pills.map(([k, s, col]) => (
          <div key={k} style={{opacity: fade(f, cx(k)), transform: `translateY(${(1 - sp(f, cx(k))) * 30}px)`, border: `4px solid ${col}`, color: col, borderRadius: 18, padding: '12px 26px', fontFamily: BODY, fontWeight: 700, fontSize: 36, background: C.panel}}>{s}</div>
        ))}
      </div>
      <div style={{opacity: fade(f, cx('club200')), marginTop: 50, fontFamily: HEAD, fontSize: 64, color: C.mint}}>Every one: $200M+ before its first Monday</div>
    </AbsoluteFill>
  );
};

const Chapter: React.FC<{seg: number}> = ({seg}) => {
  const f = useCurrentFrame();
  const t0 = SEG[seg];
  const [a, b] = CH[seg];
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', background: 'rgba(5,8,15,.82)'}}>
      <div style={{width: interpolate(f, [t0, t0 + 18], [0, 900], clamp), height: 6, background: C.amber}} />
      <div style={{opacity: fade(f, t0 + 4), fontFamily: BODY, fontWeight: 700, fontSize: 40, letterSpacing: 14, color: C.amber, marginTop: 30}}>{a}</div>
      <div style={{opacity: fade(f, t0 + 10), transform: `scale(${1.08 - 0.08 * sp(f, t0 + 10)})`, fontFamily: HEAD, fontSize: 120, color: C.cream, marginTop: 10}}>{b}</div>
      <div style={{width: interpolate(f, [t0, t0 + 18], [0, 900], clamp), height: 6, background: C.amber, marginTop: 30}} />
    </AbsoluteFill>
  );
};

const Ladder: React.FC<{cur: number}> = ({cur}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', right: 40, top: 100, width: 360}}>
      <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 22, letterSpacing: 4, color: C.amber, marginBottom: 10}}>NOW SHOWING</div>
      {ITEMS.map((it, i) => {
        const shown = f >= SEG[it.seg];
        const active = i === cur;
        return (
          <div key={it.rank} style={{display: 'flex', alignItems: 'center', height: 58, marginBottom: 7, borderRadius: 12, padding: '0 14px',
            background: active ? C.amber : shown ? C.panel : 'rgba(255,255,255,0.04)', border: `2px solid ${active ? C.amber : 'rgba(242,181,68,.25)'}`}}>
            <div style={{fontFamily: HEAD, fontSize: 26, width: 66, color: active ? C.bg : C.amber}}>#{it.rank}</div>
            <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 23, color: active ? C.bg : C.cream, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', flex: 1}}>{shown ? it.name : '? ? ?'}</div>
          </div>
        );
      })}
    </div>
  );
};

// number line $195M..$365M: shows how tight the bottom is and where the jump is
const LO = 195e6, HI = 365e6, NLW = 1080;
const nx = (v: number) => ((v - LO) / (HI - LO)) * NLW;
const NumberLine: React.FC<{cur: number}> = ({cur}) => {
  const f = useCurrentFrame();
  const ticks = [200e6, 250e6, 300e6, 350e6];
  return (
    <div style={{position: 'absolute', left: 330, top: 690, width: NLW, height: 200}}>
      <div style={{position: 'absolute', left: 0, top: 100, width: NLW, height: 6, borderRadius: 3, background: C.slate}} />
      {ticks.map((t) => (
        <div key={t} style={{position: 'absolute', left: nx(t) - 40, top: 118, width: 80, textAlign: 'center', fontFamily: BODY, fontSize: 22, color: C.muted}}>
          <div style={{position: 'absolute', left: 39, top: -18, width: 2, height: 12, background: C.muted}} />${t / 1e6}M
        </div>
      ))}
      {ITEMS.map((it, i) => {
        if (i > cur) return null;
        const vt = cx('v' + it.rank);
        const s = i === cur ? sp(f, vt - 4, 120) : 1;
        if (s <= 0.01) return null;
        const active = i === cur;
        const up = [0, 34, 68][i % 3];
        return (
          <div key={it.rank} style={{position: 'absolute', left: nx(it.value) - 30, top: 100 - 22 - up, width: 60, textAlign: 'center', opacity: s}}>
            <div style={{fontFamily: HEAD, fontSize: 22, color: active ? C.amber : C.cream}}>#{it.rank}</div>
            <div style={{position: 'absolute', left: 29, top: 28, width: 2, height: up, background: 'rgba(246,241,231,.35)'}} />
            <div style={{position: 'absolute', left: 30 - (active ? 11 : 7), top: 22 + up - (active ? 4 : 0), width: active ? 22 : 14, height: active ? 22 : 14, borderRadius: '50%', background: active ? C.amber : C.mint, border: `3px solid ${C.bg}`}} />
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 0, top: 160, fontFamily: BODY, fontSize: 22, color: C.muted}}>{data.valueLabel}</div>
    </div>
  );
};

const Stub: React.FC<{it: Item; t0: number}> = ({it, t0}) => {
  const f = useCurrentFrame();
  const a = sp(f, t0);
  const long = it.name.length > 20;
  return (
    <div style={{position: 'absolute', left: 90, top: 110, width: 1300, display: 'flex', transform: `translateX(${(1 - a) * -120}px) rotate(${(1 - a) * -4}deg)`, opacity: a,
      filter: 'drop-shadow(0 16px 20px rgba(0,0,0,.45))'}}>
      <div style={{flex: 1, background: C.paper, borderRadius: '22px 0 0 22px', padding: '22px 40px', minHeight: 240}}>
        <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 24, letterSpacing: 6, color: '#8a6d3b'}}>ADMIT ONE · OPENING WEEKEND · {it.year}</div>
        <div style={{fontFamily: HEAD, fontSize: long ? 62 : 82, color: C.ink, lineHeight: 1.05, marginTop: 10}}>{it.name}</div>
        {it.note && <div style={{opacity: fade(f, t0 + 30), fontFamily: BODY, fontWeight: 700, fontSize: 32, color: '#6b4b1c', marginTop: 12}}>{it.note}</div>}
      </div>
      <div style={{width: 240, background: C.amber, borderRadius: '0 22px 22px 0', borderLeft: `6px dashed ${C.bg}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <div style={{fontFamily: HEAD, fontSize: 120, color: C.bg}}>#{it.rank}</div>
      </div>
    </div>
  );
};

const ItemScene: React.FC<{i: number}> = ({i}) => {
  const f = useCurrentFrame();
  const it = ITEMS[i];
  const vt = cx('v' + it.rank);
  const s = sp(f, vt - 4, 120);
  const isOne = it.rank === 1;
  return (
    <>
      <Stub it={it} t0={SEG[it.seg]} />
      {isOne && f < vt - 4 && (
        <div style={{position: 'absolute', left: 120, top: 470, display: 'flex', gap: 24}}>
          <div style={{opacity: fade(f, cx('prev')), background: C.panel, border: `4px solid ${C.mint}`, borderRadius: 16, padding: '14px 26px', fontFamily: HEAD, fontSize: 40, color: C.mint}}>Thursday previews: $72M <span style={{fontFamily: BODY, fontSize: 30, color: C.cream}}>record</span></div>
          <div style={{opacity: fade(f, cx('oday')), background: C.panel, border: `4px solid ${C.amber}`, borderRadius: 16, padding: '14px 26px', fontFamily: HEAD, fontSize: 40, color: C.amber}}>Opening day: $169.8M <span style={{fontFamily: BODY, fontSize: 30, color: C.cream}}>record</span></div>
        </div>
      )}
      <div style={{position: 'absolute', left: 120, top: 455, opacity: s, transform: `scale(${0.8 + 0.2 * s})`, transformOrigin: 'left center', display: 'flex', alignItems: 'baseline', gap: 26}}>
        <div style={{fontFamily: HEAD, fontSize: 140, color: C.mint, lineHeight: 1}}>{it.label}</div>
        <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 32, color: C.muted}}>in 3 days</div>
      </div>
      {it.rank === 2 && <div style={{position: 'absolute', left: 900, top: 520, opacity: fade(f, cx('jump')), transform: `rotate(-4deg) scale(${sp(f, cx('jump'))})`, background: C.red, color: '#fff', fontFamily: HEAD, fontSize: 40, padding: '10px 24px', borderRadius: 14}}>+$97M JUMP</div>}
      <NumberLine cur={i} />
    </>
  );
};

const Bar: React.FC<{label: string; v: number; max: number; w: number; col: string; s: number; val: string}> = ({label, v, max, w, col, s, val}) => (
  <div style={{marginBottom: 26}}>
    <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 36, color: C.cream, marginBottom: 8}}>{label}</div>
    <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
      <div style={{width: Math.max(10, (v / max) * w * s), height: 76, borderRadius: 12, background: col}} />
      <div style={{fontFamily: HEAD, fontSize: 60, color: col, opacity: s}}>{val}</div>
    </div>
  </div>
);

const Twist: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = cx('lt1');
  // zoomed bars ($350M..$361M) so a 0.8% gap is visible; axis noted on screen
  const z = (v: number) => (v - 350e6) / 11e6;
  return (
    <AbsoluteFill style={{padding: '120px 120px'}}>
      <div style={{transform: `scale(${sp(f, t0 - 4)})`, transformOrigin: 'left', fontFamily: HEAD, fontSize: 120, color: C.coral}}>LESS THAN 1%</div>
      <div style={{opacity: fade(f, t0 + 6), fontFamily: BODY, fontSize: 28, color: C.muted, marginBottom: 30}}>zoomed in: bars start at $350M</div>
      <Bar label="#2 Avengers: Endgame (2019)" v={z(357115007)} max={1} w={1100} col={C.slate} s={sp(f, t0 + 4, 90)} val="$357.1M" />
      <Bar label="#1 Spider-Man: Brand New Day (2026)" v={z(360091572)} max={1} w={1100} col={C.mint} s={sp(f, t0 + 14, 90)} val="$360.1M" />
      <div style={{opacity: fade(f, t0 + 30), fontFamily: HEAD, fontSize: 52, color: C.amber, marginTop: 10}}>Gap: about $3M (0.8%) · our math</div>
    </AbsoluteFill>
  );
};

const Jaws: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{padding: '130px 120px'}}>
      <div style={{opacity: fade(f, SEG[17]), fontFamily: HEAD, fontSize: 84, color: C.cream}}>1975 <span style={{color: C.muted, fontSize: 56}}>vs</span> 2026</div>
      <div style={{marginTop: 40}}>
        <Bar label="Jaws (1975): the opening weekend record" v={7.061513} max={72} w={1150} col={C.coral} s={sp(f, cx('jaws7') - 4, 90)} val="$7.06M" />
        <Bar label="Brand New Day (2026): Thursday previews alone" v={72} max={72} w={1150} col={C.mint} s={sp(f, cx('tenx') - 4, 90)} val="$72M" />
      </div>
      <div style={{opacity: fade(f, cx('tenx') + 10), transform: `rotate(-2deg)`, fontFamily: HEAD, fontSize: 64, color: C.amber, marginTop: 10}}>About 10x · not adjusted for inflation</div>
    </AbsoluteFill>
  );
};

const Dunesday: React.FC = () => {
  const f = useCurrentFrame();
  const W = 1150, MX = 420e6;
  const px = (v: number) => (v / MX) * W;
  const rows: [string, number, number, string, string, string][] = [
    ['NRG first had Brand New Day at', 180e6, 0, '$180M', C.slate, 'nrg180'],
    ['...it opened to', 360091572, 0, '$360.1M', C.mint, 'opened360'],
    ['NRG first tracking for Doomsday', 270e6, 0, '$270M+', C.amber, 'nrg270'],
    ['Multiple sources (Deadline)', 300e6, 0, '$300M+', C.amber, 'dl300'],
    ['Box Office Pro forecast', 370e6, 400e6, '$370M to $400M', C.coral, 'bop'],
  ];
  const order = ['nrg270', 'nrg180', 'opened360', 'dl300', 'bop'];
  const shown = (k: string) => f >= cx(k) - 4;
  const rec = px(360091572);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 120, top: 100, display: 'flex', alignItems: 'center', gap: 30}}>
        <div style={{transform: `scale(${sp(f, cx('dec18') - 4)})`, width: 150, borderRadius: 18, overflow: 'hidden', textAlign: 'center', background: C.cream}}>
          <div style={{background: C.red, color: '#fff', fontFamily: HEAD, fontSize: 30, padding: '6px 0'}}>FRI DEC</div>
          <div style={{fontFamily: HEAD, fontSize: 78, color: C.bg, lineHeight: 1.2}}>18</div>
        </div>
        <div>
          <div style={{opacity: fade(f, cx('dec18')), fontFamily: HEAD, fontSize: 56, color: C.cream}}>Avengers: Doomsday + Dune: Part Three</div>
          <div style={{opacity: fade(f, cx('dunes')), fontFamily: HEAD, fontSize: 64, color: C.amber}}>"DUNESDAY"</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 120, top: 310, width: W + 300}}>
        {rows.filter((r) => order.includes(r[5])).map((r) => {
          const s = shown(r[5]) ? sp(f, cx(r[5]) - 4, 100) : 0;
          return (
            <div key={r[5]} style={{opacity: s > 0 ? 1 : 0.0, marginBottom: 10, height: 88}}>
              <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 28, color: C.cream}}>{r[0]}</div>
              <div style={{position: 'relative', height: 48, marginTop: 4}}>
                <div style={{position: 'absolute', left: 0, top: 0, width: px(r[2] || r[1]) * s, height: 48}}>
                  <div style={{position: 'absolute', left: 0, top: 0, width: px(r[1]) * s, height: 48, borderRadius: 10, background: r[4]}} />
                  {r[2] > 0 && <div style={{position: 'absolute', left: px(r[1]) * s, top: 0, width: (px(r[2]) - px(r[1])) * s, height: 48, borderRadius: '0 10px 10px 0', background: r[4], opacity: 0.45}} />}
                </div>
                <div style={{position: 'absolute', left: W + 40, top: -2, whiteSpace: 'nowrap', fontFamily: HEAD, fontSize: 40, color: r[4]}}>{r[3]}</div>
              </div>
            </div>
          );
        })}
        <div style={{position: 'absolute', left: rec, top: 0, width: 4, height: 490, background: C.cream, opacity: fade(f, cx('nrg270'))}} />
        <div style={{position: 'absolute', left: rec - 120, top: -40, width: 240, textAlign: 'center', fontFamily: BODY, fontWeight: 700, fontSize: 24, color: C.cream, opacity: fade(f, cx('nrg270'))}}>record $360.1M</div>
      </div>
      <div style={{position: 'absolute', right: 70, top: 300, opacity: fade(f, cx('fc')), transform: `rotate(4deg) scale(${sp(f, cx('fc'))})`, border: `5px solid ${C.red}`, color: C.red, fontFamily: HEAD, fontSize: 44, padding: '8px 20px', borderRadius: 12}}>FORECASTS</div>
    </AbsoluteFill>
  );
};

const Decembers: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{padding: '110px 120px'}}>
      <div style={{display: 'flex', gap: 40, alignItems: 'stretch'}}>
        <div style={{transform: `scale(${sp(f, cx('ytd') - 4)})`, background: C.panel, border: `4px solid ${C.mint}`, borderRadius: 22, padding: '22px 34px'}}>
          <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 28, color: C.muted}}>2026 domestic box office, as of Dec 1</div>
          <div style={{fontFamily: HEAD, fontSize: 110, color: C.mint, lineHeight: 1.1}}>$9.1B</div>
          <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 30, color: C.cream}}>best year since the pandemic</div>
        </div>
        <div style={{opacity: fade(f, cx('amc')), background: C.panel, border: `4px solid ${C.amber}`, borderRadius: 22, padding: '22px 34px', maxWidth: 640}}>
          <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 28, color: C.muted}}>AMC's CEO expects</div>
          <div style={{fontFamily: HEAD, fontSize: 52, color: C.amber, lineHeight: 1.15, marginTop: 6}}>the highest grossing December in many years</div>
        </div>
      </div>
      <div style={{marginTop: 50}}>
        <Bar label="December 2019" v={1.1} max={1.1} w={1000} col={C.slate} s={sp(f, cx('d19') - 4, 90)} val="$1.1B" />
        <Bar label="December 2025" v={0.965} max={1.1} w={1000} col={C.coral} s={sp(f, cx('d25') - 4, 90)} val="$965M" />
      </div>
    </AbsoluteFill>
  );
};

const Recap: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = cx('rc');
  return (
    <AbsoluteFill style={{padding: '90px 120px'}}>
      <div style={{fontFamily: HEAD, fontSize: 64, color: C.amber, marginBottom: 18}}>RECAP · 3-day domestic openings</div>
      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', columnGap: 50, rowGap: 12}}>
        {ITEMS.map((it, i) => (
          <div key={it.rank} style={{opacity: sp(f, t0 + 20 + i * 55), display: 'flex', alignItems: 'center', gap: 16, background: C.panel, borderRadius: 14, padding: '8px 18px'}}>
            <div style={{fontFamily: HEAD, fontSize: 32, color: C.amber, width: 66}}>#{it.rank}</div>
            <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 28, color: C.cream, flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{it.name}</div>
            <div style={{fontFamily: HEAD, fontSize: 30, color: C.mint}}>{it.label.replace('about ', '~')}</div>
          </div>
        ))}
      </div>
      <div style={{display: 'flex', gap: 30, marginTop: 26}}>
        <div style={{transform: `scale(${sp(f, cx('tog') - 4)})`, background: C.mint, color: C.bg, fontFamily: HEAD, fontSize: 44, padding: '12px 28px', borderRadius: 16}}>Together: about $2.53B <span style={{fontFamily: BODY, fontSize: 26}}>(our math)</span></div>
        <div style={{transform: `scale(${sp(f, cx('four') - 4)})`, background: C.cream, color: C.bg, fontFamily: HEAD, fontSize: 44, padding: '12px 28px', borderRadius: 16}}>#1 is about 4 months old</div>
      </div>
    </AbsoluteFill>
  );
};

const CTA: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = cx('q');
  return (
    <AbsoluteFill style={{alignItems: 'center', paddingTop: 130, textAlign: 'center'}}>
      <div style={{transform: `scale(${sp(f, t0 - 4)})`, fontFamily: HEAD, fontSize: 80, color: C.cream, maxWidth: 1400, lineHeight: 1.1}}>{data.cta.question}</div>
      <div style={{opacity: sp(f, t0 + 30), marginTop: 30, background: C.amber, color: C.bg, fontFamily: HEAD, fontSize: 46, padding: '16px 40px', borderRadius: 22}}>Tell us in the comments</div>
      <div style={{opacity: sp(f, cx('follow') - 4), marginTop: 30, fontFamily: HEAD, fontSize: 60, color: C.amber, transform: 'rotate(-2deg)'}}>"Follow the money."</div>
      <div style={{transform: `scale(${sp(f, cx('subscribe') - 4)})`, marginTop: 24, background: C.red, color: '#fff', fontFamily: HEAD, fontSize: 54, padding: '14px 42px', borderRadius: 22}}>SUBSCRIBE</div>
      <div style={{opacity: sp(f, cx('next') - 4), marginTop: 24, fontFamily: BODY, fontWeight: 700, fontSize: 36, color: C.mint, maxWidth: 1100}}>{data.cta.next}</div>
    </AbsoluteFill>
  );
};

export const Top10: React.FC = () => {
  const f = useCurrentFrame();
  const segIdx = SEG.reduce((acc, s, i) => (f >= s ? i : acc), 0);
  let cur = -1;
  ITEMS.forEach((it, i) => { if (f >= SEG[it.seg]) cur = i; });
  const inChapter = CH[segIdx] !== undefined;
  const inTwist = (segIdx === 14 && f >= cx('lt1') - 4) || segIdx === 15;
  const inItems = cur >= 0 && segIdx >= 3 && segIdx <= 14 && !inChapter && !inTwist;
  const heroLine = T.who[segIdx] === 'hero' && f < fr(T.segEnd[segIdx]) + 6;
  let scene: React.ReactNode = null; let src = SRC_MOJO;
  if (segIdx === 0) scene = <ColdOpen />;
  else if (segIdx === 1) scene = <Intro />;
  else if (inChapter) scene = null;
  else if (inTwist) scene = <Twist />;
  else if (inItems) scene = <><ItemScene key={cur} i={cur} /><Ladder cur={cur} /></>;
  else if (segIdx === 17) { scene = <Jaws />; src = SRC_JAWS; }
  else if (segIdx === 18) { scene = <Dunesday />; src = SRC_DUNE; }
  else if (segIdx === 19) { scene = <Decembers />; src = SRC_DEC; }
  else if (segIdx === 20) scene = <Recap />;
  else if (segIdx >= 21) scene = <CTA />;
  if (inChapter) src = '';
  // slow documentary push-in per segment
  const push = 1 + 0.025 * interpolate(f, [SEG[segIdx], SEG[segIdx] + fr(8)], [0, 1], clamp);
  const pose = segIdx === 0 ? 'shock_shock' : segIdx === 9 ? 'point_talk' : segIdx === 15 ? 'shock_shock' : segIdx === 18 ? 'think_worry' : segIdx >= 21 ? (segIdx === 22 ? 'wave_happy' : 'point_talk') : 'stand_smile';
  return (
    <AbsoluteFill>
      <Background />
      <AbsoluteFill style={{transform: `scale(${push})`}}>{scene}</AbsoluteFill>
      {inChapter && <Chapter seg={segIdx} />}
      {!inChapter && (heroLine
        ? <Hero key={`h${segIdx}`} pose={pose} x={segIdx === 9 ? 1250 : 1700} y={segIdx === 9 ? 680 : 1020} h={segIdx === 9 ? 310 : 520} from={SEG[segIdx]} flip={segIdx !== 9} />
        : <Hero pose={pose} x={segIdx === 18 ? 1760 : 170} y={1070} h={segIdx === 0 ? 380 : 290} flip={pose.startsWith('point')} />)}
      <Brand />
      <Captions />
      {src && <Source text={src} />}
      <Audio src={staticFile('vo.mp3')} />
    </AbsoluteFill>
  );
};

export const Thumb: React.FC = () => (
  <AbsoluteFill>
    <AbsoluteFill style={{background: 'radial-gradient(circle at 70% 45%, #7a4a1c, #13263f 58%, #08111f 100%)'}} />
    <div style={{position: 'absolute', left: 54, top: 50, width: 640}}>
      <div style={{fontFamily: HEAD, fontSize: 88, color: C.cream, lineHeight: 1}}>#1 BY $3M</div>
      <div style={{display: 'inline-block', marginTop: 24, background: C.red, color: '#fff', fontFamily: HEAD, fontSize: 168, lineHeight: 1, padding: '8px 28px', borderRadius: 22, transform: 'rotate(-3deg)'}}>$360M</div>
      <div style={{fontFamily: HEAD, fontSize: 70, color: C.amber, marginTop: 30, lineHeight: 1}}>NOT FOR LONG?</div>
    </div>
    {/* cracked ticket stub */}
    <div style={{position: 'absolute', left: 735, top: 120, width: 420, height: 230, transform: 'rotate(8deg)', display: 'flex', filter: 'drop-shadow(0 18px 18px rgba(0,0,0,.5))'}}>
      <div style={{flex: 1, background: C.paper, borderRadius: '18px 0 0 18px', padding: '18px 22px'}}>
        <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 20, letterSpacing: 4, color: '#8a6d3b'}}>ADMIT ONE</div>
        <div style={{fontFamily: HEAD, fontSize: 40, color: C.ink, lineHeight: 1.1, marginTop: 6}}>OPENING<br />WEEKEND</div>
        <div style={{fontFamily: HEAD, fontSize: 34, color: C.red, marginTop: 6}}>RECORD</div>
      </div>
      <div style={{width: 110, background: C.amber, borderRadius: '0 18px 18px 0', borderLeft: `5px dashed ${C.bg}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: HEAD, fontSize: 56, color: C.bg}}>#1</div>
      <svg width={420} height={230} style={{position: 'absolute', left: 0, top: 0}}>
        <path d="M 292 0 L 280 60 L 300 100 L 278 150 L 300 190 L 288 230" stroke={C.ink} strokeWidth={9} fill="none" strokeLinejoin="round" />
      </svg>
    </div>
    <div style={{position: 'absolute', left: 760, top: 420, transform: 'rotate(-6deg)', border: `6px solid ${C.cream}`, borderRadius: '50%', padding: '14px 26px', fontFamily: HEAD, fontSize: 52, color: C.cream}}>DEC 18</div>
    <Img src={staticFile('sprites/hero_shock_shock.png')} style={{position: 'absolute', right: 12, bottom: -8, height: 290, width: 174}} />
  </AbsoluteFill>
);

export const Root: React.FC = () => (
  <>
    <Composition id="Top10" component={Top10} durationInFrames={END} fps={FPS} width={1920} height={1080} />
    <Composition id="Thumb" component={Thumb} durationInFrames={1} fps={FPS} width={1280} height={720} />
  </>
);
