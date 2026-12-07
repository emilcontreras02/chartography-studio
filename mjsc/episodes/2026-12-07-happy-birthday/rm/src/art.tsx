import React from 'react';
import {C, FONT, W, H, wob, rnd, clamp, Note} from './lib';

/** Ancient Egyptian trumpet, mouthpiece left, bell right. Length ~640 at s=1. blow 0..1 sends sound rays out of the bell. */
export const Trumpet: React.FC<{x: number; y: number; s?: number; rot?: number; metal?: 'silver' | 'bronze'; blow?: number; glow?: number; crack?: number; core?: number; o?: number; t?: number}> = ({x, y, s = 1, rot = 0, metal = 'silver', blow = 0, glow = 0, crack = 0, core = -1, o = 1, t = 0}) => {
  const body = metal === 'silver' ? '#dfe3e6' : '#c98b4a';
  const shade = metal === 'silver' ? '#9fa8ae' : '#8a5426';
  const hi = metal === 'silver' ? '#ffffff' : '#f1c08a';
  const gold = C.gold;
  const tube = 'M -310 -13 L 140 -17 Q 240 -30 320 -105 L 320 105 Q 240 30 140 17 L -310 13 Z';
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
      {glow > 0 && <ellipse cx={40} cy={0} rx={520} ry={260} fill="url(#glow)" opacity={glow} />}
      {core >= 0 && (
        <g transform={`translate(${core * -520},${core * 150})`}>
          <path d="M -300 -9 L 140 -12 Q 230 -22 300 -80 L 300 80 Q 230 22 140 12 L -300 9 Z" fill="#a8743e" stroke={C.ink} strokeWidth={6} />
          {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${-260 + i * 90} -6 l 50 0 M ${-240 + i * 90} 5 l 40 0`} stroke="#7a4f25" strokeWidth={3} />)}
          <path d="M 300 -80 Q 330 0 300 80" fill="#c99a63" stroke={C.ink} strokeWidth={6} />
        </g>
      )}
      <path d={tube} transform="translate(10,14)" fill="rgba(0,0,0,.3)" />
      <path d={tube} fill={body} stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
      <path d="M -300 -6 L 140 -9 Q 230 -20 300 -88" stroke={hi} strokeWidth={6} fill="none" opacity={0.8} />
      <path d="M -300 8 L 140 11 Q 230 24 300 90" stroke={shade} strokeWidth={8} fill="none" opacity={0.7} />
      {/* bell rim */}
      <ellipse cx={320} cy={0} rx={22} ry={108} fill={shade} stroke={C.ink} strokeWidth={8} />
      <ellipse cx={322} cy={0} rx={12} ry={88} fill="#3a2a20" opacity={0.6} />
      {/* rings and mouthpiece */}
      <rect x={-330} y={-24} width={34} height={48} rx={8} fill={gold} stroke={C.ink} strokeWidth={6} />
      <rect x={110} y={-24} width={30} height={48} rx={6} fill={gold} stroke={C.ink} strokeWidth={6} />
      {/* engraved panel with cartouche */}
      <g transform="translate(232,0)">
        <path d="M -40 -34 Q 0 -52 46 -66 L 46 66 Q 0 52 -40 34 Z" fill={gold} opacity={0.55} stroke={C.ink} strokeWidth={4} />
        <rect x={-6} y={-30} width={30} height={60} rx={14} fill="none" stroke={C.ink} strokeWidth={4} />
        <circle cx={9} cy={-16} r={5} fill={C.ink} /><path d="M 2 0 l 14 0 M 2 12 l 14 0" stroke={C.ink} strokeWidth={4} />
      </g>
      {crack > 0 && <path d="M 40 -16 l 14 10 l -10 8 l 16 12 M 60 -16 l -6 14" stroke={C.ink} strokeWidth={5} fill="none" opacity={crack} />}
      {blow > 0 && [0, 1, 2, 3].map((i) => {
        const l = ((t * 1.4 + i / 4) % 1);
        return <path key={i} d={`M ${360 + l * 260} ${-90 - l * 90} Q ${400 + l * 300} 0 ${360 + l * 260} ${90 + l * 90}`} stroke={C.fire2} strokeWidth={14 - l * 8} fill="none" strokeLinecap="round" opacity={blow * Math.sin(l * Math.PI)} />;
      })}
    </g>
  );
};

/** 1930s cathedral radio. on 0..1 lights the dial, waves 0..1 animated rings */
export const Radio: React.FC<{x: number; y: number; s?: number; on?: number; t?: number; waves?: number}> = ({x, y, s = 1, on = 0, t = 0, waves = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {waves > 0 && [0, 1, 2].map((i) => { const l = (t * 0.7 + i / 3) % 1; return <path key={i} d={`M ${-120 - l * 140} ${-260 - l * 80} Q 0 ${-360 - l * 160} ${120 + l * 140} ${-260 - l * 80}`} stroke={C.fire2} strokeWidth={10} fill="none" opacity={waves * (1 - l)} strokeLinecap="round" />; })}
    <path d="M -130 0 L -130 -170 Q -130 -300 0 -300 Q 130 -300 130 -170 L 130 0 Z" fill="#7a4a24" stroke={C.ink} strokeWidth={8} />
    <path d="M -96 -60 L -96 -170 Q -96 -262 0 -262 Q 96 -262 96 -170 L 96 -60 Z" fill="#d9b884" stroke={C.ink} strokeWidth={6} />
    {[-60, -30, 0, 30, 60].map((dx) => <path key={dx} d={`M ${dx} -240 L ${dx} -66`} stroke="#7a4a24" strokeWidth={8} />)}
    <rect x={-60} y={-46} width={120} height={30} rx={8} fill={on ? '#ffd27a' : '#5a3a1c'} stroke={C.ink} strokeWidth={5} opacity={0.6 + 0.4 * on} />
    <circle cx={-92} cy={-28} r={12} fill={C.gold} stroke={C.ink} strokeWidth={4} /><circle cx={92} cy={-28} r={12} fill={C.gold} stroke={C.ink} strokeWidth={4} />
  </g>
);

/** old broadcast microphone on a stand */
export const Mic: React.FC<{x: number; y: number; s?: number; label?: string}> = ({x, y, s = 1, label = 'BBC'}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={80} ry={16} fill="#3a3a3a" stroke={C.ink} strokeWidth={6} />
    <path d="M 0 0 L 0 -300" stroke="#555" strokeWidth={14} /><path d="M 0 0 L 0 -300" stroke={C.ink} strokeWidth={4} opacity={0.4} />
    <rect x={-70} y={-470} width={140} height={170} rx={60} fill="#cfd3d6" stroke={C.ink} strokeWidth={8} />
    {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M -50 ${-450 + i * 26} L 50 ${-450 + i * 26}`} stroke="#7e868c" strokeWidth={6} />)}
    <rect x={-56} y={-300} width={112} height={44} rx={8} fill={C.ink} />
    <text x={0} y={-276} fontFamily={FONT.title} fontSize={30} fill="#fff" textAnchor="middle" dominantBaseline="middle">{label}</text>
  </g>
);

/** desert with pyramids or cliffs */
export const Desert: React.FC<{sky?: string; pyr?: boolean; cliffs?: boolean; sun?: number}> = ({sky = 'url(#duskSky)', pyr = true, cliffs = false, sun = 1}) => (
  <g>
    <rect width={W} height={H} fill={sky} />
    <circle cx={1480} cy={420} r={130} fill="#ffd27a" opacity={0.9 * sun} />
    {cliffs && <path d="M 0 700 L 120 520 L 260 560 L 380 430 L 560 470 L 700 380 L 900 450 L 1100 400 L 1300 470 L 1500 420 L 1700 500 L 1920 460 L 1920 800 L 0 800 Z" fill="#b5763e" stroke={C.ink} strokeWidth={7} strokeLinejoin="round" />}
    {pyr && <g>
      <path d="M 980 760 L 1250 420 L 1520 760 Z" fill="#d9a35a" stroke={C.ink} strokeWidth={7} strokeLinejoin="round" /><path d="M 1250 420 L 1320 760 L 1520 760 Z" fill="#b07a3a" />
      <path d="M 1450 760 L 1630 540 L 1810 760 Z" fill="#d9a35a" stroke={C.ink} strokeWidth={7} strokeLinejoin="round" /><path d="M 1630 540 L 1680 760 L 1810 760 Z" fill="#b07a3a" />
    </g>}
    <path d="M 0 740 Q 300 680 640 740 T 1300 730 T 1920 720 L 1920 1080 L 0 1080 Z" fill={C.sand2} stroke={C.ink} strokeWidth={7} />
    <path d="M 0 860 Q 400 800 900 870 T 1920 850 L 1920 1080 L 0 1080 Z" fill={C.sand} />
  </g>
);

export const Candle: React.FC<{x: number; y: number; s?: number; t: number; o?: number}> = ({x, y, s = 1, t, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={-150} rx={260} ry={260} fill="url(#glow)" opacity={0.7 + 0.1 * Math.sin(t * 9)} />
    <rect x={-26} y={-110} width={52} height={110} rx={6} fill={C.cream} stroke={C.ink} strokeWidth={6} />
    <path d={`M 0 -112 Q ${-18 + wob(t, 3, 3)} -140 ${wob(t, 2.3, 4)} -175 Q ${18 + wob(t, 2.7, 3)} -140 0 -112 Z`} fill={C.fire2} stroke={C.fire} strokeWidth={4} />
    <ellipse cx={0} cy={2} rx={60} ry={12} fill={C.gold} stroke={C.ink} strokeWidth={5} />
  </g>
);

/** paper card with a big date */
export const DateCard: React.FC<{x: number; y: number; top: string; big: string; s?: number; rot?: number; fill?: string}> = ({x, y, top, big, s = 1, rot = -4, fill = C.paper}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-260} y={-130} width={520} height={260} rx={18} fill="rgba(0,0,0,.3)" transform="translate(10,12)" />
    <rect x={-260} y={-130} width={520} height={260} rx={18} fill={fill} stroke={C.ink} strokeWidth={8} />
    <rect x={-260} y={-130} width={520} height={70} rx={18} fill={C.red} stroke={C.ink} strokeWidth={8} />
    <text x={0} y={-94} fontFamily={FONT.title} fontSize={Math.min(40, 680 / top.length)} fill="#fff" textAnchor="middle" dominantBaseline="middle">{top}</text>
    <text x={0} y={34} fontFamily={FONT.title} fontSize={Math.min(110, 680 / big.length)} fill={C.ink} textAnchor="middle" dominantBaseline="middle">{big}</text>
  </g>
);

export const Envelope: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-80} y={-52} width={160} height={104} rx={6} fill={C.cream} stroke={C.ink} strokeWidth={6} />
    <path d="M -80 -52 L 0 10 L 80 -52" fill="none" stroke={C.ink} strokeWidth={6} strokeLinejoin="round" />
    <rect x={40} y={-40} width={26} height={30} fill={C.red} stroke={C.ink} strokeWidth={3} />
  </g>
);

/** Egyptian Museum style facade */
export const Museum: React.FC<{x: number; y: number; s?: number; night?: boolean; label?: string}> = ({x, y, s = 1, night, label = 'EGYPTIAN MUSEUM'}) => {
  const wall = night ? '#6a4a5a' : '#e7a98a', dark = night ? '#3a2834' : '#b9735a';
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-520} y={-300} width={1040} height={300} fill={wall} stroke={C.ink} strokeWidth={8} />
      <rect x={-180} y={-420} width={360} height={420} fill={wall} stroke={C.ink} strokeWidth={8} />
      <path d="M -110 0 L -110 -250 Q 0 -360 110 -250 L 110 0 Z" fill={dark} stroke={C.ink} strokeWidth={7} />
      {[-440, -360, -280, 280, 360, 440].map((cx) => <rect key={cx} x={cx - 22} y={-240} width={44} height={90} rx={20} fill={night ? '#ffb347' : dark} stroke={C.ink} strokeWidth={5} opacity={night ? 0.8 : 1} />)}
      <rect x={-540} y={-318} width={1080} height={26} fill={dark} stroke={C.ink} strokeWidth={6} />
      <rect x={-196} y={-438} width={392} height={26} fill={dark} stroke={C.ink} strokeWidth={6} />
      <text x={0} y={-392} fontFamily={FONT.title} fontSize={30} textAnchor="middle" fill={C.ink}>{label}</text>
    </g>
  );
};

/** Globe with continents blobs. waves 0..1 = broadcast rings */
export const Globe: React.FC<{x: number; y: number; r?: number; t: number; waves?: number; spin?: number}> = ({x, y, r = 260, t, waves = 0, spin = 0}) => {
  const off = (t * 40 * spin) % (r * 2);
  return (
    <g transform={`translate(${x},${y})`}>
      {waves > 0 && [0, 1, 2, 3].map((i) => { const l = (t * 0.45 + i / 4) % 1; return <circle key={i} r={r + l * 420} fill="none" stroke={C.fire2} strokeWidth={10 - l * 7} opacity={waves * (1 - l) * 0.8} />; })}
      <clipPath id={`gc${r}`}><circle r={r} /></clipPath>
      <circle r={r} fill={C.sea} stroke={C.ink} strokeWidth={9} />
      <g clipPath={`url(#gc${r})`}>
        {[-1, 0, 1].map((k) => (
          <g key={k} transform={`translate(${k * r * 2 - off},0)`}>
            <path d={`M ${-r * 0.7} ${-r * 0.5} q ${r * 0.3} ${-r * 0.3} ${r * 0.6} ${-r * 0.1} q ${r * 0.1} ${r * 0.4} ${-r * 0.2} ${r * 0.6} q ${-r * 0.3} ${r * 0.1} ${-r * 0.4} ${-r * 0.5} Z`} fill={C.green} stroke={C.ink} strokeWidth={5} />
            <path d={`M ${r * 0.05} ${-r * 0.55} q ${r * 0.4} ${-r * 0.1} ${r * 0.6} ${r * 0.2} q ${-r * 0.05} ${r * 0.9} ${-r * 0.35} ${r * 0.95} q ${-r * 0.3} ${-r * 0.4} ${-r * 0.25} ${-r * 1.15} Z`} fill={C.green} stroke={C.ink} strokeWidth={5} />
          </g>
        ))}
      </g>
      <ellipse cx={-r * 0.35} cy={-r * 0.4} rx={r * 0.25} ry={r * 0.12} fill="#fff" opacity={0.25} transform={`rotate(-30 ${-r * 0.35} ${-r * 0.4})`} />
    </g>
  );
};

/** speech bubble */
export const Bubble: React.FC<{x: number; y: number; w: number; text: string; s?: number; size?: number; tail?: 'l' | 'r'; fill?: string}> = ({x, y, w, text, s = 1, size = 50, tail = 'l', fill = C.cream}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-w / 2} y={-size * 0.95} width={w} height={size * 1.9} rx={size * 0.9} fill={fill} stroke={C.ink} strokeWidth={7} />
    <path d={tail === 'l' ? `M ${-w / 2 + 70} ${size * 0.8} L ${-w / 2 + 30} ${size * 1.9} L ${-w / 2 + 130} ${size * 0.85}` : `M ${w / 2 - 70} ${size * 0.8} L ${w / 2 - 30} ${size * 1.9} L ${w / 2 - 130} ${size * 0.85}`} fill={fill} stroke={C.ink} strokeWidth={7} strokeLinejoin="round" />
    <rect x={-w / 2 + 60} y={size * 0.7} width={100} height={20} fill={fill} transform={tail === 'r' ? `translate(${w - 220},0)` : ''} />
    <text x={0} y={4} fontFamily={FONT.title} fontSize={size} textAnchor="middle" dominantBaseline="middle" fill={C.ink}>{text}</text>
  </g>
);

/** marching soldier silhouettes (no weapons fired, just a column) */
export const Column: React.FC<{y: number; t: number; n?: number; o?: number; color?: string}> = ({y, t, n = 12, o = 1, color = '#1a0c0c'}) => (
  <g opacity={o}>
    {Array.from({length: n}).map((_, i) => {
      const x = ((i * 170 + t * 90) % (W + 340)) - 170;
      const sw = Math.sin(t * Math.PI * 2 * 1.4 + i) * 18;
      return (
        <g key={i} transform={`translate(${x},${y})`}>
          <path d={`M 0 -110 L ${-16 + sw} 0 M 0 -110 L ${16 - sw} 0 M 0 -190 L 0 -110 M 0 -175 L ${-30 - sw * 0.5} -120 M 0 -175 L ${30 + sw * 0.5} -120 M 22 -200 L 22 -150`} stroke={color} strokeWidth={14} strokeLinecap="round" />
          <circle cx={0} cy={-222} r={30} fill={color} />
          <path d="M -40 -232 Q 0 -280 40 -232 Z" fill={color} />
        </g>
      );
    })}
  </g>
);

export const Plane: React.FC<{x: number; y: number; s?: number; color?: string}> = ({x, y, s = 1, color = '#1a0c0c'}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M -90 0 L 80 -8 Q 100 0 80 8 L -90 4 Z M -10 -4 L -40 -70 L -16 -70 L 30 -4 Z M -10 4 L -40 70 L -16 70 L 30 4 Z M -80 0 L -100 -30 L -86 -30 L -66 0 Z" fill={color} />
  </g>
);

/** Tutankhamun-style gold mask (generic, simple shapes) */
export const Mask: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M -150 120 L -170 -60 Q -150 -200 0 -210 Q 150 -200 170 -60 L 150 120 Q 120 180 0 190 Q -120 180 -150 120 Z" fill={C.gold} stroke={C.ink} strokeWidth={8} />
    {[-1, 1].map((d) => [0, 1, 2, 3].map((i) => <path key={d + '' + i} d={`M ${d * (100 + i * 14)} ${-150 + i * 60} L ${d * (130 + i * 12)} ${-120 + i * 60}`} stroke={C.blue} strokeWidth={22} />))}
    <path d="M -90 -150 Q 0 -190 90 -150 L 90 120 Q 0 150 -90 120 Z" fill="#f5c04a" stroke={C.ink} strokeWidth={6} />
    <path d="M -64 -60 q 24 -14 48 0 M 16 -60 q 24 -14 48 0" stroke={C.ink} strokeWidth={10} fill="none" strokeLinecap="round" />
    <ellipse cx={-40} cy={-36} rx={20} ry={10} fill="#fff" stroke={C.ink} strokeWidth={5} /><circle cx={-40} cy={-36} r={7} fill={C.ink} />
    <ellipse cx={40} cy={-36} rx={20} ry={10} fill="#fff" stroke={C.ink} strokeWidth={5} /><circle cx={40} cy={-36} r={7} fill={C.ink} />
    <path d="M 0 -20 L -12 30 L 12 30 Z" fill="#e0a83a" stroke={C.ink} strokeWidth={4} />
    <path d="M -26 66 Q 0 78 26 66" stroke={C.ink} strokeWidth={7} fill="none" strokeLinecap="round" />
    <path d="M -14 120 L -10 210 L 10 210 L 14 120 Z" fill={C.blue} stroke={C.ink} strokeWidth={5} />
    <path d="M -24 -170 q 24 -40 48 0" fill={C.gold} stroke={C.ink} strokeWidth={6} />
  </g>
);

export const Chest: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-110} y={-120} width={220} height={120} fill="#c9922f" stroke={C.ink} strokeWidth={7} />
    <path d="M -120 -120 Q 0 -190 120 -120 Z" fill={C.gold} stroke={C.ink} strokeWidth={7} />
    <rect x={-80} y={-96} width={160} height={70} fill={C.blue} stroke={C.ink} strokeWidth={5} opacity={0.8} />
    <circle cx={0} cy={-60} r={14} fill={C.gold} stroke={C.ink} strokeWidth={4} />
  </g>
);

export const Wheel: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <circle r={110} fill="none" stroke={C.ink} strokeWidth={26} /><circle r={110} fill="none" stroke={C.gold} strokeWidth={14} />
    {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M 0 0 L ${Math.cos(i * Math.PI / 3) * 104} ${Math.sin(i * Math.PI / 3) * 104}`} stroke={C.ink} strokeWidth={10} />)}
    <circle r={22} fill={C.gold} stroke={C.ink} strokeWidth={6} />
  </g>
);

/** stone wall painting frieze: soldiers in profile, one with a trumpet */
export const Frieze: React.FC<{x: number; y: number; t: number; o?: number}> = ({x, y, t, o = 1}) => (
  <g transform={`translate(${x},${y})`} opacity={o}>
    <rect x={-760} y={-260} width={1520} height={460} fill="#e9cf9c" stroke={C.ink} strokeWidth={9} />
    <rect x={-760} y={-260} width={1520} height={40} fill={C.blue} stroke={C.ink} strokeWidth={6} />
    <rect x={-760} y={160} width={1520} height={40} fill={C.terra} stroke={C.ink} strokeWidth={6} />
    {[0, 1, 2, 3, 4, 5].map((i) => {
      const cx = -600 + i * 230, tr = i === 0;
      return (
        <g key={i} transform={`translate(${cx},150)`}>
          <path d="M 0 -150 L -24 0 M 0 -150 L 30 0" stroke="#8a4a2a" strokeWidth={16} strokeLinecap="round" />
          <path d="M -26 -260 L 26 -260 L 18 -150 L -18 -150 Z" fill="#f4f0e4" stroke={C.ink} strokeWidth={5} />
          <circle cx={0} cy={-296} r={30} fill="#8a4a2a" stroke={C.ink} strokeWidth={5} />
          <path d="M -30 -300 Q -10 -340 30 -310 L 30 -280 Z" fill={C.ink} />
          {tr ? <g><path d="M 20 -300 L 120 -330" stroke={C.gold} strokeWidth={12} strokeLinecap="round" /><path d="M 110 -350 L 150 -340 L 120 -310 Z" fill={C.gold} stroke={C.ink} strokeWidth={4} /><path d="M 10 -240 L 60 -300" stroke="#8a4a2a" strokeWidth={14} strokeLinecap="round" /></g>
            : <g><path d="M 10 -240 L 60 -200" stroke="#8a4a2a" strokeWidth={14} strokeLinecap="round" /><path d="M 56 -320 L 56 -100" stroke={C.ink} strokeWidth={8} /><ellipse cx={-40} cy={-210} rx={30} ry={50} fill={C.terra} stroke={C.ink} strokeWidth={5} /></g>}
        </g>
      );
    })}
    {[0, 1, 2].map((i) => { const l = (t * 1.2 + i / 3) % 1; return <path key={i} d={`M ${-430 + l * 120} ${-210 - l * 30} q 20 30 0 60`} stroke={C.red} strokeWidth={8} fill="none" opacity={Math.sin(l * Math.PI)} />; })}
  </g>
);

export const Car: React.FC<{x: number; y: number; s?: number; shake?: number}> = ({x, y, s = 1, shake = 0}) => (
  <g transform={`translate(${x + shake},${y}) scale(${s})`}>
    <path d="M -190 -40 L -170 -110 Q -150 -150 -60 -150 L 40 -150 Q 90 -150 120 -100 L 190 -90 Q 220 -80 220 -40 L 220 -10 L -200 -10 Z" fill="#2e4a6a" stroke={C.ink} strokeWidth={7} strokeLinejoin="round" />
    <path d="M -140 -100 L -126 -136 L -40 -136 L -40 -100 Z M -20 -100 L -20 -136 L 50 -136 Q 80 -130 96 -100 Z" fill="#cde9ea" stroke={C.ink} strokeWidth={5} />
    <circle cx={-120} cy={-10} r={44} fill={C.ink} /><circle cx={-120} cy={-10} r={18} fill="#999" />
    <circle cx={140} cy={-10} r={44} fill={C.ink} /><circle cx={140} cy={-10} r={18} fill="#999" />
    <circle cx={214} cy={-64} r={12} fill="#ffe08a" stroke={C.ink} strokeWidth={4} />
  </g>
);

export const Horse: React.FC<{x: number; y: number; s?: number; t: number}> = ({x, y, s = 1, t}) => {
  const g = Math.sin(t * 14) * 22;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d={`M -100 -150 L ${-110 + g} 0 M -70 -150 L ${-60 - g} 0 M 70 -150 L ${80 + g} 0 M 100 -150 L ${90 - g} 0`} stroke="#5a3a24" strokeWidth={18} strokeLinecap="round" />
      <ellipse cx={0} cy={-180} rx={130} ry={60} fill="#7a4e2e" stroke={C.ink} strokeWidth={7} />
      <path d="M 100 -210 L 170 -300 L 230 -280 L 200 -250 L 150 -180 Z" fill="#7a4e2e" stroke={C.ink} strokeWidth={7} strokeLinejoin="round" />
      <path d="M 150 -300 L 110 -230 L 130 -230" stroke={C.ink} strokeWidth={10} fill="none" />
      <circle cx={200} cy={-280} r={6} fill={C.ink} />
      <path d="M -130 -200 Q -190 -190 -200 -120" stroke={C.ink} strokeWidth={12} fill="none" strokeLinecap="round" />
      {/* carriage behind */}
      <path d="M -150 -170 L -330 -170" stroke={C.ink} strokeWidth={8} />
      <rect x={-560} y={-320} width={240} height={200} rx={20} fill="#3a2418" stroke={C.ink} strokeWidth={7} />
      <circle cx={-470} cy={-100} r={60} fill="none" stroke={C.ink} strokeWidth={12} /><circle cx={-380} cy={-100} r={44} fill="none" stroke={C.ink} strokeWidth={10} />
    </g>
  );
};

export const Bag: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M -130 0 Q -170 -120 -90 -190 L 90 -190 Q 170 -120 130 0 Z" fill="#7a8a5a" stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
    <path d="M -60 -190 Q 0 -280 60 -190" fill="none" stroke={C.ink} strokeWidth={12} />
    <path d="M -100 -100 L 100 -110" stroke="#5a6a3a" strokeWidth={6} />
  </g>
);

export const Train: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-700} y={-300} width={1400} height={280} rx={40} fill="#d8dde0" stroke={C.ink} strokeWidth={8} />
    <rect x={-700} y={-120} width={1400} height={40} fill={C.red} />
    {[-560, -340, -120, 100, 320, 540].map((wx) => <rect key={wx} x={wx} y={-260} width={150} height={110} rx={14} fill="#34495e" stroke={C.ink} strokeWidth={6} />)}
    <text x={0} y={-50} fontFamily={FONT.title} fontSize={40} textAnchor="middle" fill={C.ink}>METRO</text>
  </g>
);

/** grid of 100 squares, red = a year with a war somewhere */
export const YearGrid: React.FC<{x: number; y: number; reveal: number}> = ({x, y, reveal}) => (
  <g transform={`translate(${x},${y})`}>
    {Array.from({length: 100}).map((_, i) => {
      const on = clamp(reveal * 100 - i) > 0;
      const war = rnd(i * 3 + 1) > 0.08;
      return <rect key={i} x={(i % 10) * 64} y={Math.floor(i / 10) * 64} width={54} height={54} rx={8} fill={on ? (war ? C.red : C.cream) : 'rgba(255,255,255,.08)'} stroke={C.ink} strokeWidth={4} />;
    })}
  </g>
);

/* ======== Subways episode props ======== */
/** compact cassette, ~360x230 at s=1. label text; spin turns the reels */
export const Cassette: React.FC<{x: number; y: number; s?: number; rot?: number; label?: string; spin?: number; color?: string; labelColor?: string}> = ({x, y, s = 1, rot = 0, label = '', spin = 0, color = '#2b2b33', labelColor = C.cream}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-174} y={-106} width={360} height={230} rx={18} fill="rgba(0,0,0,.28)" />
    <rect x={-180} y={-115} width={360} height={230} rx={18} fill={color} stroke={C.ink} strokeWidth={8} />
    <rect x={-150} y={-95} width={300} height={130} rx={10} fill={labelColor} stroke={C.ink} strokeWidth={5} />
    <rect x={-150} y={-95} width={300} height={26} fill={C.orange} stroke={C.ink} strokeWidth={5} />
    <text x={0} y={-40} fontFamily={FONT.hand} fontWeight={700} fontSize={Math.min(44, 520 / Math.max(1, label.length))} textAnchor="middle" dominantBaseline="middle" fill={C.ink}>{label}</text>
    <rect x={-90} y={-12} width={180} height={50} rx={24} fill="#1a1a1f" stroke={C.ink} strokeWidth={5} />
    {[-55, 55].map((cx) => (
      <g key={cx} transform={`translate(${cx},13) rotate(${spin * 360 * (cx < 0 ? 1 : 1.2)})`}>
        <circle r={20} fill={C.cream} stroke={C.ink} strokeWidth={4} />
        {[0, 60, 120, 180, 240, 300].map((a) => <rect key={a} x={-3} y={-20} width={6} height={9} fill={C.ink} transform={`rotate(${a})`} />)}
      </g>
    ))}
    <path d="M -110 115 L -90 70 L 90 70 L 110 115" fill="#3a3a44" stroke={C.ink} strokeWidth={5} />
  </g>
);

/** boombox / radio-cassette deck, ~620x340. rec 0..1 lights the record button, play spins reels */
export const Boombox: React.FC<{x: number; y: number; s?: number; t: number; rec?: number; play?: number; waves?: number}> = ({x, y, s = 1, t, rec = 0, play = 0, waves = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {waves > 0 && [0, 1, 2].map((i) => { const l = (t * 0.7 + i / 3) % 1; return <path key={i} d={`M ${-140 - l * 160} ${-270 - l * 70} Q 0 ${-370 - l * 150} ${140 + l * 160} ${-270 - l * 70}`} stroke={C.fire2} strokeWidth={10} fill="none" opacity={waves * (1 - l)} strokeLinecap="round" />; })}
    <path d="M -200 -170 L -200 -240 L 200 -240 L 200 -170" fill="none" stroke={C.ink} strokeWidth={14} strokeLinejoin="round" />
    <rect x={-310} y={-180} width={620} height={340} rx={30} fill="#c9c3b6" stroke={C.ink} strokeWidth={9} />
    {[-200, 200].map((cx) => (
      <g key={cx}>
        <circle cx={cx} cy={10} r={92} fill="#3a3a44" stroke={C.ink} strokeWidth={7} />
        <circle cx={cx} cy={10} r={52 + play * Math.abs(Math.sin(t * 9)) * 6} fill="#55556a" stroke={C.ink} strokeWidth={5} />
        <circle cx={cx} cy={10} r={14} fill={C.ink} />
      </g>
    ))}
    <rect x={-90} y={-60} width={180} height={120} rx={10} fill="#2b2b33" stroke={C.ink} strokeWidth={6} />
    {[-40, 40].map((cx) => <circle key={cx} cx={cx} cy={0} r={18} fill={C.cream} stroke={C.ink} strokeWidth={4} transform={`rotate(${play * t * 300} ${cx} 0)`} />)}
    <rect x={-60} y={-150} width={120} height={50} rx={8} fill="#ffd27a" stroke={C.ink} strokeWidth={5} opacity={0.7 + 0.3 * play} />
    <text x={0} y={-124} fontFamily={FONT.title} fontSize={26} textAnchor="middle" dominantBaseline="middle" fill={C.ink}>FM 87.6</text>
    {[0, 1, 2, 3].map((i) => <rect key={i} x={-88 + i * 46} y={80} width={38} height={44} rx={6} fill={i === 0 ? (rec > 0.5 ? C.red : '#8a2a22') : '#7d776c'} stroke={C.ink} strokeWidth={4} transform={i === 0 && rec > 0.5 ? 'translate(0,6)' : ''} />)}
    {rec > 0.5 && <circle cx={-69} cy={-150} r={14} fill={C.red} opacity={0.6 + 0.4 * Math.sin(t * 8)} stroke={C.ink} strokeWidth={3} />}
  </g>
);

/** computer monitor with a forum post; children render inside the screen (screen: -260..260 x -170..150) */
export const Monitor: React.FC<{x: number; y: number; s?: number; children?: React.ReactNode; dark?: boolean}> = ({x, y, s = 1, children, dark}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-60} y={200} width={120} height={70} fill="#b8b2a4" stroke={C.ink} strokeWidth={7} />
    <rect x={-170} y={262} width={340} height={30} rx={10} fill="#b8b2a4" stroke={C.ink} strokeWidth={7} />
    <rect x={-310} y={-220} width={620} height={430} rx={30} fill="#d8d2c4" stroke={C.ink} strokeWidth={9} />
    <rect x={-270} y={-180} width={540} height={340} rx={12} fill={dark ? '#141821' : '#f6f4ee'} stroke={C.ink} strokeWidth={6} />
    {children}
  </g>
);

/** folded newspaper page, ~440x560, headline lines; hl highlights one listing row */
export const Newspaper: React.FC<{x: number; y: number; s?: number; rot?: number; head?: string; hl?: number; seed?: number}> = ({x, y, s = 1, rot = 0, head = 'NORDDEUTSCHE', hl = 0, seed = 1}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-214} y={-270} width={440} height={560} fill="rgba(0,0,0,.25)" />
    <rect x={-220} y={-280} width={440} height={560} fill="#efe6cf" stroke={C.ink} strokeWidth={7} />
    <text x={0} y={-235} fontFamily={FONT.title} fontSize={Math.min(44, 760 / head.length)} textAnchor="middle" dominantBaseline="middle" fill={C.ink}>{head}</text>
    <path d="M -195 -205 L 195 -205 M -195 -198 L 195 -198" stroke={C.ink} strokeWidth={3} />
    <rect x={-195} y={-180} width={180} height={130} fill="#cfc4a8" stroke={C.ink} strokeWidth={4} />
    {Array.from({length: 22}).map((_, i) => {
      const col = i < 11 ? 0 : 1, r = i % 11;
      const yy = col === 0 ? -30 + r * 26 : -180 + r * 40;
      if (col === 0 && yy > 260) return null;
      const w = 150 + rnd(i * 3 + seed) * 30;
      return <rect key={i} x={col === 0 ? -195 : 15} y={yy} width={col === 0 ? w : w + 30} height={10} rx={4} fill="#8c8070" />;
    })}
    {hl > 0 && <rect x={6} y={60 - 14} width={200} height={38} rx={8} fill="none" stroke={C.red} strokeWidth={7} opacity={hl} />}
  </g>
);

/** 80s FM synth keyboard (generic, no logo), ~900x220 */
export const Synth: React.FC<{x: number; y: number; s?: number; t: number; hit?: number[]}> = ({x, y, s = 1, t, hit = []}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-454} y={-104} width={920} height={230} rx={14} fill="rgba(0,0,0,.3)" />
    <rect x={-460} y={-110} width={920} height={230} rx={14} fill="#5a4a3a" stroke={C.ink} strokeWidth={8} />
    <rect x={-440} y={-95} width={880} height={70} rx={8} fill="#3a3028" stroke={C.ink} strokeWidth={4} />
    <rect x={-150} y={-85} width={300} height={50} rx={6} fill="#7fd9a8" stroke={C.ink} strokeWidth={4} opacity={0.8 + 0.2 * Math.sin(t * 3)} />
    <text x={0} y={-58} fontFamily="monospace" fontWeight={700} fontSize={26} textAnchor="middle" dominantBaseline="middle" fill="#123">E.PIANO 1</text>
    {Array.from({length: 16}).map((_, i) => <rect key={i} x={170 + (i % 8) * 32} y={-85 + Math.floor(i / 8) * 26} width={24} height={18} rx={3} fill={i % 3 ? '#9cc' : '#e9a'} stroke={C.ink} strokeWidth={2} />)}
    {Array.from({length: 8}).map((_, i) => <rect key={i} x={-430 + i * 32} y={-82} width={22} height={44} rx={4} fill="#c9c3b6" stroke={C.ink} strokeWidth={2} />)}
    {Array.from({length: 29}).map((_, i) => <rect key={i} x={-440 + i * 30.3} y={-15} width={29} height={125} fill={hit.includes(i) ? C.fire2 : '#fbf8f0'} stroke={C.ink} strokeWidth={3} />)}
    {Array.from({length: 29}).map((_, i) => [1, 2, 4, 5, 6].includes(i % 7) && i < 28 ? <rect key={i} x={-440 + i * 30.3 - 9} y={-15} width={18} height={75} fill="#1d1a18" /> : null)}
  </g>
);

/** magnifying glass */
export const Magnifier: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = -30}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-16} y={90} width={32} height={150} rx={14} fill="#7a4a24" stroke={C.ink} strokeWidth={7} />
    <circle r={100} fill="rgba(200,240,255,.35)" stroke={C.ink} strokeWidth={18} />
    <circle r={100} fill="none" stroke="#c9c3b6" strokeWidth={8} />
    <path d="M -50 -40 Q -30 -70 0 -76" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.8} />
  </g>
);

/** big question-mark speech card with a play-button waveform (the mystery clip) */
export const Clip: React.FC<{x: number; y: number; s?: number; t: number; playing?: number; label?: string}> = ({x, y, s = 1, t, playing = 1, label = 'unknown song.mp3'}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-300} y={-90} width={600} height={180} rx={30} fill={C.cream} stroke={C.ink} strokeWidth={8} />
    <circle cx={-220} cy={0} r={52} fill={C.red} stroke={C.ink} strokeWidth={6} />
    <path d="M -238 -26 L -238 26 L -192 0 Z" fill="#fff" />
    {Array.from({length: 26}).map((_, i) => { const h = 14 + Math.abs(Math.sin(i * 1.7 + t * 6 * playing)) * 60 * (0.4 + rnd(i) * 0.6); return <rect key={i} x={-150 + i * 16} y={-h / 2 - 10} width={10} height={h} rx={5} fill={C.ink} />; })}
    <text x={60} y={62} fontFamily={FONT.hand} fontWeight={700} fontSize={40} textAnchor="middle" fill={C.ink}>{label}</text>
  </g>
);

/** TV camera on a tripod */
export const Camera: React.FC<{x: number; y: number; s?: number; flip?: boolean}> = ({x, y, s = 1, flip}) => (
  <g transform={`translate(${x},${y}) scale(${(flip ? -1 : 1) * s},${s})`}>
    <path d="M 0 -150 L -70 0 M 0 -150 L 70 0 M 0 -150 L 0 0" stroke={C.ink} strokeWidth={10} strokeLinecap="round" />
    <rect x={-90} y={-250} width={170} height={100} rx={14} fill="#3a3a44" stroke={C.ink} strokeWidth={7} />
    <rect x={80} y={-230} width={70} height={60} rx={8} fill="#55556a" stroke={C.ink} strokeWidth={6} />
    <circle cx={-40} cy={-200} r={10} fill={C.red} />
  </g>
);

/* ===================== 1518 Strasbourg props ===================== */
/** half-timbered house, base at (x,y) */
export const Timber: React.FC<{x: number; y: number; w?: number; h?: number; s?: number; fill?: string; roof?: string; night?: boolean}> = ({x, y, w = 260, h = 340, s = 1, fill = '#f3e2bd', roof = '#b04a2e', night}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-w / 2} y={-h} width={w} height={h} fill={night ? '#5a4a52' : fill} stroke={C.ink} strokeWidth={7} />
    <path d={`M ${-w / 2 - 20} ${-h} L 0 ${-h - w * 0.75} L ${w / 2 + 20} ${-h} Z`} fill={night ? '#4a2a2a' : roof} stroke={C.ink} strokeWidth={7} strokeLinejoin="round" />
    <path d={`M ${-w / 2} ${-h * 0.5} L ${w / 2} ${-h * 0.5} M ${-w / 2} ${-h} L ${-w / 4} ${-h * 0.5} M ${w / 2} ${-h} L ${w / 4} ${-h * 0.5} M 0 ${-h} L 0 ${-h * 0.5} M ${-w / 2} ${-h * 0.5} L ${-w / 4} 0 M ${w / 2} ${-h * 0.5} L ${w / 4} 0`} stroke="#5a3a22" strokeWidth={10} />
    <rect x={-w / 2 + 22} y={-h * 0.85} width={40} height={50} fill={night ? '#ffb347' : '#9fd0d6'} stroke={C.ink} strokeWidth={5} />
    <rect x={w / 2 - 62} y={-h * 0.85} width={40} height={50} fill={night ? '#ffb347' : '#9fd0d6'} stroke={C.ink} strokeWidth={5} />
    <path d={`M -26 0 L -26 -90 Q 0 -116 26 -90 L 26 0 Z`} fill="#6b4a2b" stroke={C.ink} strokeWidth={5} />
  </g>
);

/** Strasbourg street backdrop: sky, cathedral spire, row of timber houses, cobbles */
export const Street: React.FC<{t: number; sky?: string; night?: boolean; o?: number}> = ({t, sky = 'url(#daySky)', night, o = 1}) => (
  <g opacity={o}>
    <rect width={W} height={H} fill={sky} />
    <g transform="translate(1500,560)">
      <rect x={-90} y={-300} width={180} height={300} fill={night ? '#4a3a4a' : '#d9a07a'} stroke={C.ink} strokeWidth={6} />
      <path d="M -60 -300 L 0 -520 L 60 -300 Z" fill={night ? '#4a3a4a' : '#d9a07a'} stroke={C.ink} strokeWidth={6} strokeLinejoin="round" />
      <path d="M -40 -330 L 0 -470 L 40 -330 M -30 -200 Q 0 -260 30 -200 L 30 -120 L -30 -120 Z" fill="none" stroke={C.ink} strokeWidth={4} />
      <circle cx={0} cy={-60} r={34} fill="none" stroke={C.ink} strokeWidth={5} />
    </g>
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <Timber key={i} x={110 + i * 245} y={820} w={220} h={280 + (i % 3) * 50} s={1} fill={['#f3e2bd', '#e9cfa0', '#f6d6c2'][i % 3]} roof={['#b04a2e', '#8c3a24', '#c4572e'][i % 3]} night={night} />)}
    <rect y={800} width={W} height={280} fill={night ? '#3a3036' : '#b9a68a'} />
    {Array.from({length: 40}).map((_, i) => <ellipse key={i} cx={(i * 97) % W} cy={850 + (i % 5) * 46} rx={34} ry={12} fill="none" stroke={C.stoneD} strokeWidth={4} opacity={0.6} />)}
  </g>
);

/** dancing stick person: feet at (x,y); ph = phase; dress adds a skirt; tired 0..1 slows/slumps */
export const Dancer: React.FC<{x: number; y: number; s?: number; t: number; ph?: number; dress?: string; scarf?: boolean; o?: number; speed?: number; color?: string}> = ({x, y, s = 1, t, ph = 0, dress, scarf, o = 1, speed = 1.3, color = C.ink}) => {
  const a = t * speed * Math.PI * 2 + ph;
  const bob = Math.abs(Math.sin(a)) * 26;
  const tilt = Math.sin(a * 0.5) * 12;
  const la = 120 + Math.sin(a) * 45, ra = 130 + Math.cos(a * 1.1) * 45;
  const legL = Math.sin(a) * 28, legR = -Math.sin(a) * 28;
  const hipY = -110, neckY = -195, headY = -238;
  const arm = (side: number, deg: number) => { const r1 = (deg * Math.PI) / 180, r2 = ((deg + 30) * Math.PI) / 180; const ex = side * Math.sin(r1) * 54, ey = neckY + 12 + Math.cos(r1) * 54; return `M 0 ${neckY + 12} L ${ex} ${ey} L ${ex + side * Math.sin(r2) * 50} ${ey + Math.cos(r2) * 50}`; };
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <ellipse cx={0} cy={0} rx={48} ry={9} fill="rgba(0,0,0,.18)" />
      <g transform={`translate(0,${-bob}) rotate(${tilt} 0 ${hipY})`}>
        <path d={`M 0 ${hipY} L ${-22 + legL} ${-3 + bob - Math.max(0, Math.sin(a)) * 30} M 0 ${hipY} L ${22 + legR} ${-3 + bob - Math.max(0, -Math.sin(a)) * 30}`} stroke={color} strokeWidth={8} strokeLinecap="round" fill="none" />
        {dress && <path d={`M -10 ${neckY + 30} L -52 ${hipY + 50} Q 0 ${hipY + 64 + Math.sin(a * 2) * 6} 52 ${hipY + 50} L 10 ${neckY + 30} Z`} fill={dress} stroke={C.ink} strokeWidth={5} strokeLinejoin="round" />}
        <path d={`M 0 ${neckY} L 0 ${hipY}`} stroke={color} strokeWidth={8} strokeLinecap="round" />
        <path d={arm(-1, la) + ' ' + arm(1, ra)} stroke={color} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <circle cx={0} cy={headY} r={44} fill={C.cream} stroke={C.ink} strokeWidth={6} />
        <circle cx={-12} cy={headY - 4} r={6} fill={C.ink} /><circle cx={14} cy={headY - 4} r={6} fill={C.ink} />
        <ellipse cx={2} cy={headY + 20} rx={9} ry={7 + Math.abs(Math.sin(a)) * 4} fill={C.ink} />
        {scarf && <path d={`M -46 ${headY - 4} Q 0 ${headY - 70} 46 ${headY - 4} L 50 ${headY + 30} L 36 ${headY + 4} Q 0 ${headY - 40} -36 ${headY + 4} Z`} fill="#f1ece0" stroke={C.ink} strokeWidth={5} />}
      </g>
    </g>
  );
};

/** red shoe (side view, toe right) */
export const RedShoe: React.FC<{x: number; y: number; s?: number; rot?: number; cross?: number; glow?: number}> = ({x, y, s = 1, rot = 0, cross = 0, glow = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    {glow > 0 && <ellipse cx={0} cy={-30} rx={240} ry={170} fill="url(#softglow)" opacity={glow} />}
    <path d="M -130 0 L -130 -70 Q -120 -110 -80 -100 Q -40 -60 20 -66 Q 100 -70 140 -20 Q 150 0 120 6 L -120 6 Z" fill={C.red} stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
    <path d="M -132 6 L 124 6 L 120 22 L -128 22 Z" fill="#5a2a1a" stroke={C.ink} strokeWidth={6} />
    <path d="M -80 -100 Q -60 -80 -20 -74" stroke="#ff8a7a" strokeWidth={8} fill="none" strokeLinecap="round" />
    <g opacity={cross}><path d="M 40 -56 L 40 -14 M 22 -40 L 58 -40" stroke={C.gold} strokeWidth={9} strokeLinecap="round" /></g>
  </g>
);

/** pipe (fife) held diagonally */
export const Pipe: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = -20}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-150} y={-14} width={300} height={28} rx={12} fill="#c99a63" stroke={C.ink} strokeWidth={6} />
    {[-60, -20, 20, 60, 100].map((cx) => <circle key={cx} cx={cx} cy={0} r={6} fill={C.ink} />)}
    <path d="M 150 -20 L 180 -26 L 180 26 L 150 20 Z" fill="#9c6b3c" stroke={C.ink} strokeWidth={5} />
  </g>
);
/** frame drum / tabor with a beater */
export const Drum: React.FC<{x: number; y: number; s?: number; t?: number; hit?: number}> = ({x, y, s = 1, t = 0, hit = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s * (1 + hit * 0.04)})`}>
    <rect x={-110} y={-80} width={220} height={140} fill="#b04a2e" stroke={C.ink} strokeWidth={7} />
    <path d="M -110 -60 L -55 50 L 0 -60 L 55 50 L 110 -60" stroke={C.cream} strokeWidth={6} fill="none" />
    <ellipse cx={0} cy={-80} rx={110} ry={30} fill={C.cream} stroke={C.ink} strokeWidth={7} />
    <ellipse cx={0} cy={60} rx={110} ry={30} fill="#8c3a24" stroke={C.ink} strokeWidth={7} />
    <g transform={`rotate(${-30 + hit * 25} 120 -160)`}><path d="M 120 -160 L 30 -90" stroke="#6b4a2b" strokeWidth={10} strokeLinecap="round" /><circle cx={30} cy={-90} r={14} fill={C.cream} stroke={C.ink} strokeWidth={5} /></g>
  </g>
);
/** fiddle */
export const Fiddle: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = -25}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-10} y={-200} width={20} height={130} fill="#3a2418" stroke={C.ink} strokeWidth={4} />
    <path d="M 0 -80 C -60 -80 -70 -30 -40 0 C -80 30 -70 100 0 100 C 70 100 80 30 40 0 C 70 -30 60 -80 0 -80 Z" fill="#b5652e" stroke={C.ink} strokeWidth={7} />
    <path d="M -16 -10 q -8 14 0 28 M 16 -10 q 8 14 0 28" stroke={C.ink} strokeWidth={4} fill="none" />
    <path d="M -3 -200 L -3 80 M 3 -200 L 3 80" stroke="#eee" strokeWidth={2} />
  </g>
);
/** horn (curved) */
export const Horn: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -140 0 Q -40 -10 40 -40 L 120 -90 L 140 40 L 50 10 Q -40 20 -140 14 Z" fill={C.gold} stroke={C.ink} strokeWidth={7} strokeLinejoin="round" />
    <ellipse cx={130} cy={-25} rx={22} ry={66} fill="#c9891f" stroke={C.ink} strokeWidth={6} />
  </g>
);

/** wooden wagon, base at (x,y) */
export const Wagon: React.FC<{x: number; y: number; s?: number; t: number; roll?: number}> = ({x, y, s = 1, t, roll = 0}) => {
  const r = t * 200 * roll;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M -220 -170 L 220 -170 L 200 -70 L -200 -70 Z" fill="#9c6b3c" stroke={C.ink} strokeWidth={7} strokeLinejoin="round" />
      {[-140, -60, 20, 100, 170].map((cx) => <path key={cx} d={`M ${cx} -165 L ${cx - 6} -75`} stroke="#6b4a2b" strokeWidth={6} />)}
      <path d="M 210 -110 L 330 -90" stroke={C.ink} strokeWidth={10} strokeLinecap="round" />
      {[-130, 130].map((cx) => (
        <g key={cx} transform={`translate(${cx},-60) rotate(${r})`}>
          <circle r={58} fill="none" stroke={C.ink} strokeWidth={12} /><circle r={52} fill="none" stroke="#7a4a24" strokeWidth={6} />
          {[0, 45, 90, 135].map((d) => <path key={d} d="M -54 0 L 54 0" stroke="#7a4a24" strokeWidth={7} transform={`rotate(${d})`} />)}
          <circle r={12} fill={C.ink} />
        </g>
      ))}
    </g>
  );
};

/** little hilltop chapel */
export const Chapel: React.FC<{x: number; y: number; s?: number; glow?: number}> = ({x, y, s = 1, glow = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {glow > 0 && <ellipse cx={0} cy={-160} rx={360} ry={300} fill="url(#softglow)" opacity={glow} />}
    <rect x={-150} y={-180} width={300} height={180} fill="#efe2c4" stroke={C.ink} strokeWidth={7} />
    <path d="M -175 -180 L 0 -300 L 175 -180 Z" fill="#8c3a24" stroke={C.ink} strokeWidth={7} strokeLinejoin="round" />
    <rect x={60} y={-380} width={70} height={200} fill="#efe2c4" stroke={C.ink} strokeWidth={6} />
    <path d="M 50 -380 L 95 -450 L 140 -380 Z" fill="#8c3a24" stroke={C.ink} strokeWidth={6} />
    <path d="M 95 -450 L 95 -500 M 78 -482 L 112 -482" stroke={C.ink} strokeWidth={7} strokeLinecap="round" />
    <path d="M -36 0 L -36 -90 Q 0 -130 36 -90 L 36 0 Z" fill="#6b4a2b" stroke={C.ink} strokeWidth={6} />
    <circle cx={-90} cy={-110} r={24} fill="#ffcf4a" stroke={C.ink} strokeWidth={5} />
  </g>
);

/** rye stalk with dark ergot spurs */
export const Rye: React.FC<{x: number; y: number; s?: number; rot?: number; ergot?: number}> = ({x, y, s = 1, rot = 0, ergot = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <path d="M 0 0 Q 6 -150 0 -300" stroke="#b98a3a" strokeWidth={8} fill="none" />
    {Array.from({length: 9}).map((_, i) => (
      <g key={i}>
        <ellipse cx={-14} cy={-300 - i * 18} rx={10} ry={18} fill="#e2b84a" stroke={C.ink} strokeWidth={3} transform={`rotate(-25 -14 ${-300 - i * 18})`} />
        <ellipse cx={14} cy={-308 - i * 18} rx={10} ry={18} fill="#e2b84a" stroke={C.ink} strokeWidth={3} transform={`rotate(25 14 ${-308 - i * 18})`} />
      </g>
    ))}
    <g opacity={ergot}>
      <path d="M -16 -360 q -18 -10 -26 -44" stroke="#2a1630" strokeWidth={12} strokeLinecap="round" fill="none" />
      <path d="M 16 -400 q 18 -10 24 -44" stroke="#2a1630" strokeWidth={12} strokeLinecap="round" fill="none" />
    </g>
  </g>
);

/** closed book with a title */
export const Book: React.FC<{x: number; y: number; s?: number; rot?: number; title?: string; sub?: string}> = ({x, y, s = 1, rot = 0, title = '', sub = ''}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-150} y={-200} width={300} height={400} rx={10} fill="rgba(0,0,0,.3)" transform="translate(12,14)" />
    <rect x={-150} y={-200} width={300} height={400} rx={10} fill="#6b3a24" stroke={C.ink} strokeWidth={8} />
    <rect x={-150} y={-200} width={30} height={400} fill="#4a2414" stroke={C.ink} strokeWidth={6} />
    <rect x={-100} y={-150} width={220} height={300} rx={6} fill="none" stroke={C.gold} strokeWidth={5} />
    <text x={10} y={-40} fontFamily={FONT.title} fontSize={40} textAnchor="middle" fill={C.gold}>{title}</text>
    <text x={10} y={40} fontFamily={FONT.title} fontSize={52} textAnchor="middle" fill={C.cream}>{sub}</text>
  </g>
);

/* ======== Karaoke episode props ======== */
/** handheld microphone on a curly cord, ~ 90x300 at s=1, grip at origin */
export const HandMic: React.FC<{x: number; y: number; s?: number; rot?: number; color?: string}> = ({x, y, s = 1, rot = 0, color = '#3a3a44'}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -22 -60 L -16 120 Q 0 132 16 120 L 22 -60 Z" fill={color} stroke={C.ink} strokeWidth={7} strokeLinejoin="round" />
    <rect x={-30} y={-78} width={60} height={22} rx={6} fill="#9aa1a8" stroke={C.ink} strokeWidth={6} />
    <circle cx={0} cy={-128} r={56} fill="#cfd3d6" stroke={C.ink} strokeWidth={8} />
    {[-30, -10, 10, 30].map((v) => <path key={v} d={`M ${v} -165 L ${v} -92`} stroke="#7e868c" strokeWidth={5} clipPath="none" opacity={0.8} />)}
    <circle cx={0} cy={-128} r={56} fill="none" stroke={C.ink} strokeWidth={8} />
  </g>
);

/** 8-track cartridge, ~200x150 */
export const EightTrack: React.FC<{x: number; y: number; s?: number; rot?: number; label?: string}> = ({x, y, s = 1, rot = 0, label = ''}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-100} y={-75} width={200} height={150} rx={12} fill="#2b2b33" stroke={C.ink} strokeWidth={7} />
    <rect x={-80} y={-60} width={160} height={70} rx={6} fill={C.cream} stroke={C.ink} strokeWidth={4} />
    <rect x={-80} y={-60} width={160} height={18} fill={C.orange} stroke={C.ink} strokeWidth={4} />
    <text x={0} y={-12} fontFamily={FONT.hand} fontWeight={700} fontSize={30} textAnchor="middle" dominantBaseline="middle" fill={C.ink}>{label}</text>
    <circle cx={0} cy={42} r={18} fill="#55556a" stroke={C.ink} strokeWidth={4} />
  </g>
);

/** the coin-operated sing-along box (generic, unbranded): speaker, 8-track slot, coin slot, mic on a cord. ~520x620 */
export const SingBox: React.FC<{x: number; y: number; s?: number; t: number; play?: number; coin?: number; label?: string; color?: string; mic?: boolean}> = ({x, y, s = 1, t, play = 0, coin = 0, label = '', color = '#b0452b', mic = true}) => {
  const p = play * Math.abs(Math.sin(t * 8));
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {play > 0 && [0, 1, 2].map((i) => { const l = (t * 0.7 + i / 3) % 1; return <path key={i} d={`M ${-150 - l * 140} ${-360 - l * 60} Q 0 ${-450 - l * 130} ${150 + l * 140} ${-360 - l * 60}`} stroke={C.fire2} strokeWidth={10} fill="none" opacity={play * (1 - l)} strokeLinecap="round" />; })}
      <rect x={-250} y={-310} width={520} height={620} rx={26} fill="rgba(0,0,0,.3)" transform="translate(12,14)" />
      <rect x={-260} y={-320} width={520} height={620} rx={26} fill={color} stroke={C.ink} strokeWidth={9} />
      <rect x={-220} y={-290} width={440} height={60} rx={12} fill={C.cream} stroke={C.ink} strokeWidth={6} />
      <text x={0} y={-258} fontFamily={FONT.title} fontSize={Math.min(40, 600 / Math.max(1, label.length))} textAnchor="middle" dominantBaseline="middle" fill={C.ink}>{label}</text>
      <circle cx={0} cy={-80} r={120} fill="#3a3a44" stroke={C.ink} strokeWidth={8} />
      <circle cx={0} cy={-80} r={78 + p * 10} fill="#55556a" stroke={C.ink} strokeWidth={6} />
      <circle cx={0} cy={-80} r={22} fill={C.ink} />
      <rect x={-190} y={80} width={240} height={70} rx={10} fill="#2b2b33" stroke={C.ink} strokeWidth={6} />
      <rect x={-170} y={104} width={200} height={14} rx={6} fill="#111" />
      <text x={-70} y={170} fontFamily={FONT.hand} fontWeight={700} fontSize={30} textAnchor="middle" fill={C.cream}>8-track</text>
      <rect x={110} y={80} width={110} height={130} rx={10} fill="#cfc6b0" stroke={C.ink} strokeWidth={6} />
      <rect x={156} y={96} width={18} height={50} rx={6} fill="#111" />
      <text x={165} y={190} fontFamily={FONT.title} fontSize={26} textAnchor="middle" fill={C.ink}>¥100</text>
      {coin > 0 && coin < 1 && <g transform={`translate(165,${40 + coin * 70})`} opacity={1 - Math.max(0, coin - 0.8) * 5}><ellipse rx={30} ry={30} fill="#d9d4c7" stroke={C.ink} strokeWidth={5} /><text y={4} fontFamily={FONT.title} fontSize={20} textAnchor="middle" dominantBaseline="middle" fill={C.ink}>100</text></g>}
      {[-200, -160, -120, -80, -40].map((cx, i) => <circle key={cx} cx={cx} cy={250} r={12} fill={i < Math.round(p * 5) ? C.fire2 : '#7a2a1a'} stroke={C.ink} strokeWidth={4} />)}
      {mic && <g><path d={`M 260 160 C 360 200 300 300 380 330`} stroke={C.ink} strokeWidth={8} fill="none" /><HandMic x={400} y={300} s={0.75} rot={20} /></g>}
    </g>
  );
};

/** official-looking patent document with seal and ribbon (generic). ~480x620 */
export const PatentDoc: React.FC<{x: number; y: number; s?: number; rot?: number; title?: string; year?: string; stamp?: number}> = ({x, y, s = 1, rot = 0, title = 'PATENT', year = '', stamp = 1}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-230} y={-300} width={480} height={620} rx={8} fill="rgba(0,0,0,.28)" transform="translate(12,14)" />
    <rect x={-240} y={-310} width={480} height={620} rx={8} fill="#f6ecd2" stroke={C.ink} strokeWidth={8} />
    <rect x={-215} y={-285} width={430} height={570} rx={4} fill="none" stroke="#b08a4a" strokeWidth={5} />
    <text x={0} y={-220} fontFamily={FONT.title} fontSize={Math.min(64, 800 / Math.max(1, title.length))} textAnchor="middle" dominantBaseline="middle" fill={C.ink}>{title}</text>
    <path d="M -160 -170 L 160 -170" stroke={C.ink} strokeWidth={4} />
    {Array.from({length: 7}).map((_, i) => <rect key={i} x={-170} y={-130 + i * 42} width={300 + rnd(i + 4) * 40} height={12} rx={5} fill="#a8997c" />)}
    <text x={-60} y={230} fontFamily={FONT.title} fontSize={56} textAnchor="middle" dominantBaseline="middle" fill={C.ink}>{year}</text>
    <g transform={`translate(130,210) scale(${stamp}) rotate(-12)`} opacity={stamp > 0 ? 1 : 0}>
      <path d="M -30 30 L -50 120 L -20 100 L 0 130 L 10 40 Z" fill={C.red} stroke={C.ink} strokeWidth={5} />
      <path d="M 30 30 L 50 120 L 20 100 L 0 130 L -10 40 Z" fill="#a8241d" stroke={C.ink} strokeWidth={5} />
      <circle r={62} fill={C.gold} stroke={C.ink} strokeWidth={7} />
      <circle r={44} fill="none" stroke={C.ink} strokeWidth={4} strokeDasharray="8 6" />
      <path d="M -22 0 L -6 18 L 26 -18" stroke={C.ink} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  </g>
);

/** judge's gavel with sound block; hit 0..1 raises it */
export const Gavel: React.FC<{x: number; y: number; s?: number; hit?: number}> = ({x, y, s = 1, hit = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={20} rx={130} ry={30} fill="#6b4a2b" stroke={C.ink} strokeWidth={7} />
    <rect x={-130} y={-4} width={260} height={24} fill="#7d5634" stroke={C.ink} strokeWidth={6} />
    <g transform={`translate(-40,-40) rotate(${-10 - hit * 40} 120 0)`}>
      <rect x={-20} y={-10} width={260} height={24} rx={10} fill="#8a5d34" stroke={C.ink} strokeWidth={6} />
      <rect x={-70} y={-55} width={100} height={110} rx={18} fill="#7d5634" stroke={C.ink} strokeWidth={7} />
      <rect x={-78} y={-30} width={116} height={14} fill="#c99a63" stroke={C.ink} strokeWidth={4} />
      <rect x={-78} y={18} width={116} height={14} fill="#c99a63" stroke={C.ink} strokeWidth={4} />
    </g>
  </g>
);

/** trophy cup */
export const Trophy: React.FC<{x: number; y: number; s?: number; label?: string}> = ({x, y, s = 1, label = ''}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M -110 -300 Q -190 -300 -180 -220 Q -170 -150 -90 -140" fill="none" stroke={C.ink} strokeWidth={22} />
    <path d="M 110 -300 Q 190 -300 180 -220 Q 170 -150 90 -140" fill="none" stroke={C.ink} strokeWidth={22} />
    <path d="M -110 -300 Q -190 -300 -180 -220 Q -170 -150 -90 -140" fill="none" stroke={C.gold} strokeWidth={10} />
    <path d="M 110 -300 Q 190 -300 180 -220 Q 170 -150 90 -140" fill="none" stroke={C.gold} strokeWidth={10} />
    <path d="M -120 -320 L 120 -320 Q 120 -120 20 -80 L 20 -30 L -20 -30 L -20 -80 Q -120 -120 -120 -320 Z" fill={C.gold} stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
    <rect x={-80} y={-30} width={160} height={40} fill="#8a5d34" stroke={C.ink} strokeWidth={7} />
    <rect x={-110} y={10} width={220} height={60} fill="#6b4a2b" stroke={C.ink} strokeWidth={7} />
    <text x={0} y={42} fontFamily={FONT.title} fontSize={28} textAnchor="middle" dominantBaseline="middle" fill={C.cream}>{label}</text>
    <path d="M -60 -290 Q -70 -200 -40 -140" stroke="#fff6c8" strokeWidth={12} fill="none" opacity={0.6} strokeLinecap="round" />
  </g>
);

/** simple Japan flag on a pole */
export const JapanFlag: React.FC<{x: number; y: number; s?: number; t: number}> = ({x, y, s = 1, t}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M 0 0 L 0 -420" stroke={C.ink} strokeWidth={12} strokeLinecap="round" />
    <g transform={`translate(0,-420) skewY(${wob(t, 0.8, 3)})`}>
      <rect x={0} y={0} width={300} height={200} fill="#fff" stroke={C.ink} strokeWidth={6} />
      <circle cx={150} cy={100} r={60} fill="#bc002d" />
    </g>
  </g>
);

/** Philippine flag on a pole */
export const PHFlag: React.FC<{x: number; y: number; s?: number; t: number}> = ({x, y, s = 1, t}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M 0 0 L 0 -420" stroke={C.ink} strokeWidth={12} strokeLinecap="round" />
    <g transform={`translate(0,-420) skewY(${wob(t, 0.8, 3)})`}>
      <rect x={0} y={0} width={360} height={90} fill="#0038a8" stroke={C.ink} strokeWidth={6} />
      <rect x={0} y={90} width={360} height={90} fill="#ce1126" stroke={C.ink} strokeWidth={6} />
      <path d="M 0 0 L 156 90 L 0 180 Z" fill="#fff" stroke={C.ink} strokeWidth={6} strokeLinejoin="round" />
      <circle cx={52} cy={90} r={20} fill="#fcd116" />
    </g>
  </g>
);

/** bar / club interior backdrop (night, neon, counter) */
export const Bar: React.FC<{t: number; o?: number}> = ({t, o = 1}) => (
  <g opacity={o}>
    <rect width={W} height={H} fill="#24183a" />
    {Array.from({length: 7}).map((_, i) => <rect key={i} x={i * 290 - 40} y={0} width={180} height={H} fill="#2e2048" />)}
    <rect x={120} y={120} width={520} height={140} rx={70} fill="none" stroke="#ff4fd0" strokeWidth={10} opacity={0.7 + 0.3 * Math.sin(t * 3)} />
    <text x={380} y={194} fontFamily={FONT.hand} fontWeight={700} fontSize={80} textAnchor="middle" dominantBaseline="middle" fill="#ffb3ee">bar</text>
    {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={900 + i * 160} cy={140} r={14} fill={['#ffd34a', '#9ee6ff', '#ff4fd0'][i % 3]} opacity={0.5 + 0.5 * Math.sin(t * 4 + i)} />)}
    <rect x={0} y={860} width={W} height={220} fill="#5a3a24" stroke={C.ink} strokeWidth={8} />
    <rect x={0} y={840} width={W} height={34} fill="#8a5d34" stroke={C.ink} strokeWidth={7} />
  </g>
);

/** TV screen with a bouncing ball over note symbols (no lyrics) */
export const SingScreen: React.FC<{x: number; y: number; s?: number; t: number; on?: number}> = ({x, y, s = 1, t, on = 1}) => {
  const i = Math.floor(t * 2) % 6; const ph = (t * 2) % 1;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-300} y={-200} width={600} height={400} rx={28} fill="#3a3a44" stroke={C.ink} strokeWidth={9} />
      <rect x={-260} y={-165} width={520} height={300} rx={12} fill={on ? '#1b2a6a' : '#141821'} stroke={C.ink} strokeWidth={6} />
      {on > 0 && <g>
        {Array.from({length: 6}).map((_, k) => <g key={k}><Note x={-200 + k * 80} y={60} s={0.55} fill={k <= i ? C.fire2 : '#9ee6ff'} /></g>)}
        <circle cx={-205 + i * 80 + ph * 80} cy={-10 - Math.sin(ph * Math.PI) * 60} r={16} fill="#ff4fd0" stroke={C.ink} strokeWidth={4} />
      </g>}
      <rect x={-80} y={200} width={160} height={30} fill="#3a3a44" stroke={C.ink} strokeWidth={6} />
    </g>
  );
};

/* ===================== Wu-Tang episode props (generic, no logos) ===================== */
/** compact disc, r ~120 at s=1 */
export const CD: React.FC<{x: number; y: number; s?: number; rot?: number; spin?: number}> = ({x, y, s = 1, rot = 0, spin = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${rot + spin * 360}) scale(${s})`}>
    <circle r={120} fill="#d9dde6" stroke={C.ink} strokeWidth={7} />
    <path d="M -100 -40 A 108 108 0 0 1 -30 -104 L -18 -60 A 64 64 0 0 0 -58 -22 Z" fill="#9ee6ff" opacity={0.7} />
    <path d="M 100 40 A 108 108 0 0 1 30 104 L 18 60 A 64 64 0 0 0 58 22 Z" fill="#ff9be0" opacity={0.6} />
    <circle r={40} fill="#eef1f6" stroke={C.ink} strokeWidth={5} />
    <circle r={16} fill="#2a1d14" />
  </g>
);
/** ornate silver box (the one-copy album), ~560x380 at s=1. open 0..1 lifts lid, cds 0..1 shows the discs */
export const SilverBox: React.FC<{x: number; y: number; s?: number; open?: number; cds?: number; t?: number; glow?: number}> = ({x, y, s = 1, open = 0, cds = 0, t = 0, glow = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {glow > 0 && <circle cx={0} cy={-60} r={420} fill="url(#softglow)" opacity={glow} />}
    <rect x={-270} y={-110} width={560} height={300} rx={20} fill="rgba(0,0,0,.3)" transform="translate(12,14)" />
    <g opacity={cds}>
      <CD x={-90} y={-130 - 60 * open} s={0.85} spin={t * 0.05} />
      <CD x={110} y={-120 - 70 * open} s={0.85} rot={40} spin={-t * 0.05} />
    </g>
    <rect x={-280} y={-110} width={560} height={300} rx={20} fill="#c9ced8" stroke={C.ink} strokeWidth={9} />
    {Array.from({length: 9}).map((_, i) => <path key={i} d={`M ${-250 + i * 62} -80 q 31 40 0 80 q -31 40 0 80 q 31 40 0 60`} stroke="#8b93a3" strokeWidth={6} fill="none" />)}
    <rect x={-280} y={-110} width={560} height={300} rx={20} fill="url(#clayShade)" opacity={0.6} />
    <circle cx={0} cy={40} r={70} fill="#b0123a" stroke={C.ink} strokeWidth={7} />
    <circle cx={0} cy={40} r={46} fill="none" stroke="#e8a0b0" strokeWidth={5} />
    {[[-200, 140], [200, 140], [-200, -60], [200, -60]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={16} fill={['#3b6fb6', '#d8342b', '#6f9a4a', '#f2b33d'][i]} stroke={C.ink} strokeWidth={4} />)}
    <g transform={`translate(0,-110) rotate(${-open * 28} -280 0)`}>
      <rect x={-290} y={-46} width={580} height={56} rx={16} fill="#dde1ea" stroke={C.ink} strokeWidth={9} />
      <path d="M -260 -18 L 260 -18" stroke="#8b93a3" strokeWidth={6} />
    </g>
  </g>
);
/** bank vault door, r ~260 */
export const Vault: React.FC<{x: number; y: number; s?: number; spin?: number}> = ({x, y, s = 1, spin = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-300} y={-300} width={600} height={600} rx={30} fill="#5d6470" stroke={C.ink} strokeWidth={9} />
    <circle r={250} fill="#9aa3ab" stroke={C.ink} strokeWidth={9} />
    <circle r={200} fill="#b9c0c7" stroke={C.ink} strokeWidth={6} />
    {Array.from({length: 12}).map((_, i) => { const a = i * Math.PI / 6; return <circle key={i} cx={Math.cos(a) * 225} cy={Math.sin(a) * 225} r={11} fill="#5d6470" stroke={C.ink} strokeWidth={3} />; })}
    <g transform={`rotate(${spin * 360})`}>
      {[0, 60, 120].map((a) => <rect key={a} x={-150} y={-14} width={300} height={28} rx={14} fill="#e6e9ee" stroke={C.ink} strokeWidth={6} transform={`rotate(${a})`} />)}
      <circle r={50} fill="#5d6470" stroke={C.ink} strokeWidth={7} />
    </g>
  </g>
);
/** price tag / big money label */
export const PriceTag: React.FC<{x: number; y: number; s?: number; rot?: number; text: string; fill?: string}> = ({x, y, s = 1, rot = -8, text, fill = '#6f9a4a'}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -300 -100 L 220 -100 L 320 0 L 220 100 L -300 100 Z" fill="rgba(0,0,0,.3)" transform="translate(10,12)" />
    <path d="M -300 -100 L 220 -100 L 320 0 L 220 100 L -300 100 Z" fill={fill} stroke={C.ink} strokeWidth={9} strokeLinejoin="round" />
    <circle cx={230} cy={0} r={22} fill={C.cream} stroke={C.ink} strokeWidth={6} />
    <text x={-40} y={6} fontFamily={FONT.title} fontSize={Math.min(110, 980 / text.length)} textAnchor="middle" dominantBaseline="middle" fill="#fff" stroke={C.ink} strokeWidth={10} paintOrder="stroke">{text}</text>
  </g>
);
/** pill capsule */
export const Pill: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = -30}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-90} y={-38} width={180} height={76} rx={38} fill="#fff" stroke={C.ink} strokeWidth={7} />
    <path d="M 0 -38 L 52 -38 A 38 38 0 0 1 52 38 L 0 38 Z" fill={C.red} stroke={C.ink} strokeWidth={7} />
    <rect x={-60} y={-24} width={50} height={12} rx={6} fill="#fff" opacity={0.6} />
  </g>
);
/** generic grey 90s game console with disc lid (no logo), ~520x300 */
export const Console: React.FC<{x: number; y: number; s?: number; t?: number; on?: number}> = ({x, y, s = 1, t = 0, on = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-250} y={-130} width={520} height={280} rx={24} fill="rgba(0,0,0,.3)" transform="translate(10,12)" />
    <rect x={-260} y={-140} width={520} height={280} rx={24} fill="#c3c1bb" stroke={C.ink} strokeWidth={9} />
    <circle cx={-60} cy={-10} r={110} fill="#b3b1ab" stroke={C.ink} strokeWidth={6} />
    <circle cx={-60} cy={-10} r={30} fill="#9a988f" stroke={C.ink} strokeWidth={5} />
    <rect x={110} y={-90} width={110} height={36} rx={10} fill="#a8a69f" stroke={C.ink} strokeWidth={5} />
    <rect x={110} y={-30} width={110} height={36} rx={10} fill="#a8a69f" stroke={C.ink} strokeWidth={5} />
    <circle cx={200} cy={80} r={14} fill={on ? '#5aff7a' : '#555'} stroke={C.ink} strokeWidth={4} opacity={on ? 0.6 + 0.4 * Math.sin(t * 6) : 1} />
    <rect x={-230} y={100} width={160} height={20} rx={8} fill="#a8a69f" stroke={C.ink} strokeWidth={4} />
  </g>
);
/** phone with LIVE badge and viewer count */
export const LivePhone: React.FC<{x: number; y: number; s?: number; t: number; viewers?: string}> = ({x, y, s = 1, t, viewers = '5,000'}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-150} y={-280} width={300} height={560} rx={40} fill="#1b1b22" stroke={C.ink} strokeWidth={9} />
    <rect x={-128} y={-250} width={256} height={480} rx={18} fill="#2b3a6a" />
    {Array.from({length: 14}).map((_, i) => { const h = 20 + Math.abs(Math.sin(t * 6 + i * 0.8)) * 120; return <rect key={i} x={-110 + i * 16} y={10 - h / 2} width={10} height={h} rx={5} fill="#9ee6ff" />; })}
    <rect x={-110} y={-230} width={96} height={44} rx={10} fill={C.red} opacity={0.7 + 0.3 * Math.sin(t * 8)} />
    <text x={-62} y={-206} fontFamily={FONT.title} fontSize={30} textAnchor="middle" dominantBaseline="middle" fill="#fff">LIVE</text>
    <text x={0} y={170} fontFamily={FONT.title} fontSize={34} textAnchor="middle" dominantBaseline="middle" fill="#fff">👁 {viewers}</text>
  </g>
);
/** contract scroll with a big date */
export const Contract: React.FC<{x: number; y: number; s?: number; rot?: number; big?: string; small?: string}> = ({x, y, s = 1, rot = 0, big = '2103', small = 'NO COMMERCIAL RELEASE UNTIL'}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-230} y={-300} width={460} height={600} rx={8} fill="rgba(0,0,0,.28)" transform="translate(12,14)" />
    <rect x={-230} y={-300} width={460} height={600} rx={8} fill="#f6ecd2" stroke={C.ink} strokeWidth={8} />
    <text x={0} y={-240} fontFamily={FONT.title} fontSize={52} textAnchor="middle" dominantBaseline="middle" fill={C.ink}>CONTRACT</text>
    {Array.from({length: 4}).map((_, i) => <rect key={i} x={-180} y={-180 + i * 36} width={320 + rnd(i + 9) * 40} height={12} rx={5} fill="#a8997c" />)}
    <text x={0} y={20} fontFamily={FONT.title} fontSize={Math.min(30, 640 / small.length)} textAnchor="middle" dominantBaseline="middle" fill={C.red}>{small}</text>
    <text x={0} y={120} fontFamily={FONT.title} fontSize={130} textAnchor="middle" dominantBaseline="middle" fill={C.ink}>{big}</text>
    <path d="M 40 240 q 30 -40 60 0 t 60 0" stroke={C.ink} strokeWidth={5} fill="none" />
  </g>
);

/* ======== Happy Birthday episode props ======== */
/** birthday cake, base center at (x,y), ~520 wide at s=1. lit 0..1 per candle via `lit` count (fractional ok) */
export const Cake: React.FC<{x: number; y: number; s?: number; t: number; candles?: number; lit?: number; glow?: number}> = ({x, y, s = 1, t, candles = 5, lit = 99, glow = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {glow > 0 && <circle cx={0} cy={-300} r={360} fill="url(#softglow)" opacity={glow} />}
    <ellipse cx={0} cy={6} rx={300} ry={34} fill="#d9d2c4" stroke={C.ink} strokeWidth={7} />
    <rect x={-240} y={-150} width={480} height={150} rx={18} fill="#ff9be0" stroke={C.ink} strokeWidth={8} />
    <path d="M -240 -120 q 40 40 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0" fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" />
    <rect x={-190} y={-270} width={380} height={130} rx={16} fill="#fff3d6" stroke={C.ink} strokeWidth={8} />
    <path d="M -190 -250 q 32 34 63 0 t 63 0 t 63 0 t 63 0 t 63 0 t 63 0" fill="none" stroke="#ff9be0" strokeWidth={11} strokeLinecap="round" />
    {[[-120, -80, '#9ee6ff'], [0, -60, '#ffd34a'], [130, -90, '#b6f0a0'], [-60, -200, C.red], [80, -210, '#9ee6ff']].map(([cx, cy, f], i) => <circle key={i} cx={cx as number} cy={cy as number} r={11} fill={f as string} stroke={C.ink} strokeWidth={4} />)}
    {Array.from({length: candles}).map((_, i) => {
      const cx = -150 + (300 / Math.max(1, candles - 1)) * i;
      const on = clamp(lit - i);
      return (
        <g key={i}>
          <rect x={cx - 12} y={-380} width={24} height={110} rx={8} fill={['#9ee6ff', '#ffd34a', '#b6f0a0', '#ffffff', '#ff9be0'][i % 5]} stroke={C.ink} strokeWidth={5} />
          <path d={`M ${cx} -380 L ${cx} -394`} stroke={C.ink} strokeWidth={4} />
          <g opacity={on} transform={`translate(${cx},-396) scale(${0.6 + 0.4 * on})`}>
            <circle r={36} fill="url(#glow)" />
            <path d={`M 0 4 q -18 -30 0 -${52 + Math.sin(t * 9 + i) * 6} q 18 28 0 ${52 + Math.sin(t * 9 + i) * 6}`} fill={C.fire} stroke={C.ink} strokeWidth={4} />
            <path d="M 0 -4 q -7 -14 0 -24 q 7 12 0 24" fill={C.fire2} />
          </g>
        </g>
      );
    })}
  </g>
);

/** upright piano, base center (x,y), ~520 wide; keys lit by index set */
export const Piano: React.FC<{x: number; y: number; s?: number; hit?: number; rot?: number}> = ({x, y, s = 1, hit = -1, rot = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-260} y={-420} width={520} height={420} rx={14} fill="#5a3220" stroke={C.ink} strokeWidth={8} />
    <rect x={-230} y={-390} width={460} height={140} rx={8} fill="#6e3f29" stroke={C.ink} strokeWidth={5} />
    <rect x={-120} y={-370} width={240} height={90} rx={4} fill="#f6ecd2" stroke={C.ink} strokeWidth={4} />
    {[0, 1, 2].map((i) => <path key={i} d={`M ${-100 + i * 80} -330 l 0 -24 m 0 24 a 9 7 0 1 1 -1 0`} stroke={C.ink} strokeWidth={4} fill={C.ink} />)}
    <rect x={-280} y={-250} width={560} height={110} rx={6} fill="#fffaf0" stroke={C.ink} strokeWidth={7} />
    {Array.from({length: 13}).map((_, i) => <rect key={i} x={-280 + i * 43} y={-250} width={43} height={110} fill={hit === i ? C.fire2 : 'none'} stroke={C.ink} strokeWidth={3} />)}
    {[0, 1, 3, 4, 5, 7, 8, 10, 11].map((i) => <rect key={'b' + i} x={-280 + (i + 1) * 43 - 13} y={-250} width={26} height={66} rx={3} fill={C.ink} />)}
    <rect x={-240} y={-140} width={40} height={140} fill="#4a2818" stroke={C.ink} strokeWidth={6} />
    <rect x={200} y={-140} width={40} height={140} fill="#4a2818" stroke={C.ink} strokeWidth={6} />
  </g>
);

/** Broadway marquee with chasing bulbs; center (x,y), ~900x330 */
export const Marquee: React.FC<{x: number; y: number; s?: number; t: number; line1: string; line2?: string}> = ({x, y, s = 1, t, line1, line2 = ''}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-460} y={-170} width={920} height={340} rx={20} fill="#7a1f2a" stroke={C.ink} strokeWidth={9} />
    <rect x={-410} y={-120} width={820} height={240} rx={10} fill={C.cream} stroke={C.ink} strokeWidth={6} />
    {Array.from({length: 40}).map((_, i) => {
      const per = 2 * (920 + 340); const d = (i / 40) * per;
      const [bx, by] = d < 920 ? [-460 + d, -170] : d < 1260 ? [460, -170 + d - 920] : d < 2180 ? [460 - (d - 1260), 170] : [-460, 170 - (d - 2180)];
      const on = Math.floor(t * 8 + i) % 3 === 0;
      return <circle key={i} cx={bx} cy={by} r={12} fill={on ? '#fff6a8' : '#c9a24a'} stroke={C.ink} strokeWidth={3} />;
    })}
    <text x={0} y={line2 ? -30 : 6} fontFamily={FONT.title} fontSize={Math.min(84, 1050 / line1.length)} textAnchor="middle" dominantBaseline="middle" fill="#7a1f2a">{line1}</text>
    {line2 && <text x={0} y={60} fontFamily={FONT.hand} fontWeight={700} fontSize={58} textAnchor="middle" dominantBaseline="middle" fill={C.ink}>{line2}</text>}
  </g>
);

/** film clapperboard, ~300 wide */
export const Clapper: React.FC<{x: number; y: number; s?: number; rot?: number; snap?: number; label?: string}> = ({x, y, s = 1, rot = 0, snap = 0, label = 'TAKE 1'}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-150} y={-60} width={300} height={200} rx={8} fill="#2b2b33" stroke={C.ink} strokeWidth={7} />
    <text x={0} y={50} fontFamily={FONT.hand} fontWeight={700} fontSize={56} textAnchor="middle" dominantBaseline="middle" fill="#fff">{label}</text>
    <g transform={`rotate(${-25 * (1 - snap)} -150 -60)`}>
      <rect x={-150} y={-110} width={300} height={50} fill="#fff" stroke={C.ink} strokeWidth={7} />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${-130 + i * 60} -110 l 30 0 l -20 50 l -30 0 Z`} fill="#2b2b33" />)}
    </g>
  </g>
);

/** invoice / bill paper, ~360x460 */
export const Invoice: React.FC<{x: number; y: number; s?: number; rot?: number; head?: string; amount: string; note?: string}> = ({x, y, s = 1, rot = 0, head = 'LICENSE FEE', amount, note = ''}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-180} y={-230} width={360} height={460} rx={8} fill="rgba(0,0,0,.28)" transform="translate(10,12)" />
    <path d="M -180 -230 L 180 -230 L 180 210 l -30 20 l -30 -20 l -30 20 l -30 -20 l -30 20 l -30 -20 l -30 20 l -30 -20 l -30 20 l -30 -20 l -30 20 l -30 -20 Z" fill="#fffdf6" stroke={C.ink} strokeWidth={7} strokeLinejoin="round" />
    <text x={0} y={-170} fontFamily={FONT.title} fontSize={40} textAnchor="middle" dominantBaseline="middle" fill={C.ink}>{head}</text>
    <path d="M -140 -130 L 140 -130" stroke={C.ink} strokeWidth={4} />
    {[0, 1, 2].map((i) => <rect key={i} x={-140} y={-100 + i * 36} width={180 + rnd(i + 2) * 80} height={12} rx={5} fill="#b9ad94" />)}
    <path d="M -140 30 L 140 30" stroke={C.ink} strokeWidth={4} />
    <text x={0} y={100} fontFamily={FONT.title} fontSize={Math.min(96, 560 / amount.length)} textAnchor="middle" dominantBaseline="middle" fill={C.red}>{amount}</text>
    {note && <text x={0} y={175} fontFamily={FONT.hand} fontWeight={700} fontSize={40} textAnchor="middle" dominantBaseline="middle" fill={C.ink}>{note}</text>}
  </g>
);

/** big copyright symbol coin */
export const CopyMark: React.FC<{x: number; y: number; s?: number; rot?: number; fill?: string}> = ({x, y, s = 1, rot = 0, fill = C.gold}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <circle r={150} fill="rgba(0,0,0,.3)" transform="translate(10,12)" />
    <circle r={150} fill={fill} stroke={C.ink} strokeWidth={10} />
    <circle r={118} fill="none" stroke={C.ink} strokeWidth={8} />
    <path d="M 52 -48 A 70 70 0 1 0 52 48" fill="none" stroke={C.ink} strokeWidth={26} strokeLinecap="round" />
  </g>
);
