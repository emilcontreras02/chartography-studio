import React from 'react';
import {C, FONT, W, H, Stage, Defs, MJ, Stick, Title, Tag, Note, Mark, Burst, cue, useT, usePop, prog, clamp, wob, talkAt, rnd} from './lib';
import {DateCard, Bubble, Museum, Monitor, Gavel, Newspaper, CD, SilverBox, Vault, PriceTag, Console, LivePhone, Contract} from './art';
import {fr, useVis, Halo, Panel, Stripes, Stamp} from './scenes_a';
import mcue from './music_cue.json';

/** jail bars overlay */
const Bars: React.FC<{x: number; y: number; w: number; h: number; o?: number}> = ({x, y, w, h, o = 1}) => (
  <g opacity={o}>
    <rect x={x} y={y} width={w} height={22} fill="#5d6470" stroke={C.ink} strokeWidth={6} />
    <rect x={x} y={y + h - 22} width={w} height={22} fill="#5d6470" stroke={C.ink} strokeWidth={6} />
    {Array.from({length: Math.floor(w / 70)}).map((_, i) => <rect key={i} x={x + 30 + i * 70} y={y} width={18} height={h} fill="#7d8592" stroke={C.ink} strokeWidth={5} />)}
  </g>
);

/* ===================== SEIZED ===================== */
export const Seized: React.FC = () => {
  const t = useT(); const pop = usePop(); const id = 'seized'; const k = (n: string) => cue(id, n); const vis = useVis(id);
  const A = vis('turn', 'weeks'), B = vis('weeks', 'march'), Cc = vis('march', 'gov'), D = vis('gov');
  const hit = clamp(1 - Math.abs(t - k('convicted') - 0.4) * 3);
  return (
    <Stage frames={fr(id)} bg="#1d1410" zoom={[1, 1.05]}>
      <Defs />
      <g opacity={A}>
        <rect width={W} height={H} fill="url(#darkBg)" />
        <Title x={960} y={150} size={96} s={pop(k('turn'))} fill={C.fire2}>THEN THE STORY TOOK A TURN</Title>
        <g opacity={prog(t, k('aug'), 0.3)}><DateCard x={460} y={480} top="BROOKLYN" big="AUG 2017" s={0.85 * pop(k('aug'))} /></g>
        <g opacity={prog(t, k('trial'), 0.3)}><Tag x={460} y={720} text="after a six-week trial" s={pop(k('trial'))} size={56} /></g>
        <g opacity={prog(t, k('convicted'), 0.3)}>
          <Gavel x={1320} y={620} s={1.5 * pop(k('convicted'))} hit={hit} />
          <Title x={1320} y={850} size={74} s={pop(k('convicted'))} fill={C.red} stroke="#fff" sw={12}>CONVICTED</Title>
          <Tag x={1320} y={970} text="securities fraud" s={pop(k('convicted') + 0.3)} size={56} fill={C.fire2} />
        </g>
      </g>
      <g opacity={B}>
        <rect width={W} height={H} fill="#e9c98f" />
        <Title x={960} y={160} size={84} s={pop(k('weeks'))} fill={C.cream}>JUST WEEKS LATER...</Title>
        <Monitor x={960} y={560} s={0.95 * pop(k('online'))}>
          <SilverBox x={-110} y={0} s={0.32} />
          <text x={140} y={-50} fontFamily={FONT.title} fontSize={44} textAnchor="middle" fill={C.ink}>FOR SALE</text>
          <rect x={40} y={0} width={200} height={70} rx={14} fill={C.red} stroke={C.ink} strokeWidth={5} />
          <text x={140} y={46} fontFamily={FONT.title} fontSize={36} textAnchor="middle" fill="#fff">BID</text>
        </Monitor>
        <g opacity={prog(t, k('online'), 0.3)}><Tag x={960} y={950} text="he tried to sell it online" s={pop(k('online'))} size={60} fill={C.fire2} /></g>
      </g>
      <g opacity={Cc}>
        <rect width={W} height={H} fill="#16102a" />
        <DateCard x={420} y={230} top="SENTENCED" big="MAR 2018" s={0.75 * pop(k('march'))} />
        <g opacity={prog(t, k('prison'), 0.3)}>
          <Stick x={420} y={900} s={1.3} t={t} arms={[[20, 10], [20, 10]]} />
          <Bars x={220} y={480} w={420} h={460} o={prog(t, k('prison'), 0.4)} />
          <Title x={420} y={1010} size={60} s={pop(k('prison'))} fill={C.cream}>7 YEARS</Title>
        </g>
        <g opacity={prog(t, k('forfeit'), 0.3)}><PriceTag x={1300} y={300} s={0.9 * pop(k('forfeit'))} text="~$7.4 MILLION" fill={C.red} rot={-3} /><Tag x={1300} y={460} text="forfeiture" s={pop(k('forfeit') + 0.2)} size={56} /></g>
        <g opacity={prog(t, k('taken'), 0.3)}>
          <SilverBox x={1300} y={760} s={0.6 * pop(k('taken'))} />
          <Stamp x={1300} y={760} s={0.8 * pop(k('taken') + 0.4)} text="TAKEN" />
        </g>
      </g>
      <g opacity={D}>
        <rect width={W} height={H} fill="#2b2a5c" />
        <Vault x={620} y={560} s={1.0} spin={prog(t, k('gov'), 2) * 0.4} />
        <Title x={1420} y={380} size={70} s={pop(k('gov'))} fill={C.cream}>THE ONLY COPY NOW</Title>
        <Title x={1420} y={500} size={70} s={pop(k('gov') + 0.1)} fill={C.cream}>BELONGED TO THE</Title>
        <Title x={1420} y={660} size={86} s={pop(k('gov') + 0.25)} fill={C.red} stroke="#fff" sw={12}>U.S. GOVERNMENT</Title>
      </g>
    </Stage>
  );
};

/* ===================== PLEASR ===================== */
export const Pleasr: React.FC = () => {
  const t = useT(); const pop = usePop(); const id = 'pleasr'; const k = (n: string) => cue(id, n); const vis = useVis(id);
  const A = vis('date', 'prosecutor'), B = vis('prosecutor', 'months'), Cc = vis('months', 'doubled'), D = vis('doubled');
  return (
    <Stage frames={fr(id)} bg="#1d1410" zoom={[1, 1.05]}>
      <Defs />
      <g opacity={A}>
        <rect width={W} height={H} fill="url(#darkBg)" />
        <DateCard x={500} y={300} top="THE GOVERNMENT SELLS" big="JUL 27, 2021" s={0.9 * pop(k('date'))} />
        <SilverBox x={500} y={760} s={0.7 * pop(k('date') + 0.3)} glow={0.4} />
        <g opacity={prog(t, k('conf'), 0.3)}>
          <Panel x={1350} y={480} w={680} h={460} s={pop(k('conf'))} fill="#f6ecd2" rot={3}>
            <text y={-150} fontFamily={FONT.title} fontSize={48} textAnchor="middle" fill={C.ink}>BUYER: <tspan fill="#111">█████</tspan></text>
            <text y={-50} fontFamily={FONT.title} fontSize={48} textAnchor="middle" fill={C.ink}>PRICE: <tspan fill="#111">█████</tspan></text>
            <g transform="translate(0,110) rotate(-8)"><rect x={-280} y={-60} width={560} height={120} rx={12} fill="none" stroke={C.red} strokeWidth={10} /><text y={8} fontFamily={FONT.title} fontSize={58} textAnchor="middle" dominantBaseline="middle" fill={C.red}>CONFIDENTIAL</text></g>
          </Panel>
        </g>
      </g>
      <g opacity={B}>
        <rect width={W} height={H} fill="#e9c98f" />
        <Stick x={330} y={960} s={1.5} t={t} arms={[[20, 10], [110, -20]]} />
        <Tag x={330} y={380} text="the prosecutor" s={pop(k('prosecutor'))} size={56} />
        <g opacity={prog(t, k('quote'), 0.3)}>
          <Panel x={1160} y={520} w={1180} h={520} s={pop(k('quote'))} fill={C.cream}>
            <text y={-170} fontFamily={FONT.title} fontSize={120} textAnchor="middle" fill={C.clay}>“</text>
            <text y={-60} fontFamily={FONT.title} fontSize={50} textAnchor="middle" fill={C.ink}>WITH TODAY'S SALE OF THIS</text>
            <text y={10} fontFamily={FONT.title} fontSize={50} textAnchor="middle" fill={C.ink}>ONE-OF-A-KIND ALBUM, HIS</text>
            <text y={80} fontFamily={FONT.title} fontSize={50} textAnchor="middle" fill={C.ink}>PAYMENT OF THE FORFEITURE</text>
            <text y={150} fontFamily={FONT.title} fontSize={50} textAnchor="middle" fill={C.red}>IS NOW COMPLETE.”</text>
            <text y={220} fontFamily={FONT.hand} fontWeight={700} fontSize={40} textAnchor="middle" fill={C.clayD}>U.S. Attorney's Office, July 27, 2021</text>
          </Panel>
        </g>
      </g>
      <g opacity={Cc}>
        <rect width={W} height={H} fill="#16102a" />
        {Array.from({length: 14}).map((_, i) => <g key={i} transform={`translate(${rnd(i) * W},${((rnd(i + 4) * H - t * 60 * (0.4 + rnd(i + 2))) % H + H) % H})`} opacity={0.5}><circle r={26} fill="none" stroke="#9ee6ff" strokeWidth={5} /><text y={10} fontFamily={FONT.title} fontSize={28} textAnchor="middle" fill="#9ee6ff">₿</text></g>)}
        <Title x={960} y={170} size={80} s={pop(k('months'))} fill={C.cream}>MONTHS LATER...</Title>
        <g opacity={prog(t, k('crypto'), 0.3)}>
          <Title x={960} y={360} size={120} s={pop(k('crypto'))} fill="#9ee6ff">PLEASRDAO</Title>
          <Tag x={960} y={500} text="a crypto collective" s={pop(k('crypto') + 0.2)} size={62} />
        </g>
        <g opacity={prog(t, k('paid'), 0.3)}>
          <PriceTag x={960} y={760} s={1.0 * pop(k('paid'))} text="$4,000,000" fill="#2e6d3a" rot={-3} />
          <text x={960} y={940} fontFamily={FONT.hand} fontWeight={700} fontSize={52} textAnchor="middle" fill={C.cream}>(reportedly)</text>
        </g>
      </g>
      <g opacity={D}>
        <rect width={W} height={H} fill="#6f9a4a" />
        <PriceTag x={520} y={380} s={0.8} text="$2M" fill="#4b7234" rot={-6} />
        <path d="M 760 420 L 1080 420" stroke={C.ink} strokeWidth={16} /><path d="M 1040 380 L 1090 420 L 1040 460" stroke={C.ink} strokeWidth={16} fill="none" strokeLinejoin="round" />
        <PriceTag x={1400} y={420} s={0.9 * pop(k('doubled'))} text="$4M" fill="#2e6d3a" rot={4} />
        <Title x={960} y={170} size={100} s={pop(k('doubled'))} fill={C.fire2}>DOUBLED</Title>
        <g opacity={prog(t, k('nobody'), 0.3)}>
          <Halo x={960} y={780} r={150} fill="#ffd27a" />
          <MJ x={960} y={950} s={0.6} t={t} pose="shrug" talk={talkAt(id, t)} />
          <Tag x={960} y={1010} text="...and almost nobody had heard it" s={pop(k('nobody'))} size={54} />
        </g>
      </g>
    </Stage>
  );
};

/* ===================== LEAK ===================== */
export const Leak: React.FC = () => {
  const t = useT(); const pop = usePop(); const id = 'leak'; const k = (n: string) => cue(id, n); const vis = useVis(id);
  const A = vis('june', 'wait'), B = vis('wait');
  const hit = clamp(1 - Math.abs(t - k('surrender') - 0.4) * 3);
  return (
    <Stage frames={fr(id)} bg="#1d1410" zoom={[1, 1.05]}>
      <Defs />
      <g opacity={A}>
        <rect width={W} height={H} fill="#16102a" />
        <Title x={960} y={150} size={86} s={pop(k('june'))} fill={C.fire2}>JUNE 2024</Title>
        <g opacity={prog(t, k('strange'), 0.3)}><Tag x={960} y={270} text="something strange happened" s={pop(k('strange'))} size={56} /></g>
        <g opacity={prog(t, k('live'), 0.3)}>
          <LivePhone x={620} y={680} s={0.85 * pop(k('live'))} t={t} viewers="~5,000" />
          <DateCard x={1340} y={520} top="LIVESTREAM ON X" big="JUNE 9" s={0.75 * pop(k('live') + 0.2)} rot={3} />
        </g>
        <g opacity={prog(t, k('audience'), 0.3)}><Title x={1340} y={800} size={80} s={pop(k('audience'))} fill={C.cream}>~5,000 LISTENERS</Title></g>
      </g>
      <g opacity={B}>
        <rect width={W} height={H} fill="#e9c98f" />
        <Halo x={340} y={620} r={230} fill="#f0a35c" />
        <MJ x={340} y={900} s={0.95} t={t} pose={t < k('sued') ? 'shock' : 'think'} talk={talkAt(id, t)} />
        <g opacity={prog(t, k('wait'), 0.3) * (1 - prog(t, k('sued') - 0.2, 0.3))}><Bubble x={900} y={300} w={720} text="Didn't he hand it over?!" s={pop(k('wait'))} size={50} tail="l" /></g>
        <g opacity={prog(t, k('sued'), 0.3)}>
          <Newspaper x={950} y={560} s={0.7 * pop(k('sued'))} rot={-4} head="LAWSUIT" />
          <Tag x={950} y={240} text="PleasrDAO sued over copies" s={pop(k('sued'))} size={52} fill={C.fire2} />
        </g>
        <g opacity={prog(t, k('tro'), 0.3)}><Stamp x={1440} y={340} s={0.42 * pop(k('tro'))} text="RESTRAINING ORDER" rot={6} /></g>
        <g opacity={prog(t, k('aug'), 0.3)}>
          <Gavel x={1540} y={680} s={1.1 * pop(k('aug'))} hit={hit} />
          <Title x={1540} y={870} size={58} s={pop(k('surrender'))} fill={C.red} stroke="#fff" sw={10}>SURRENDER YOUR COPIES</Title>
          <Tag x={1480} y={985} text="New York federal judge, August 2024" s={pop(k('aug'))} size={44} />
        </g>
      </g>
    </Stage>
  );
};

/* ===================== TRUTH ===================== */
export const Truth: React.FC = () => {
  const t = useT(); const pop = usePop(); const id = 'truth'; const k = (n: string) => cue(id, n); const vis = useVis(id);
  const A = vis('q', 'great'), B = vis('great', 'what'), Cc = vis('what');
  return (
    <Stage frames={fr(id)} bg="#1d1410" zoom={[1, 1.05]}>
      <Defs />
      <g opacity={A}>
        <rect width={W} height={H} fill="url(#nightSky)" />
        <Title x={960} y={150} size={96} s={pop(k('q'))} fill={C.fire2}>SO, IS IT TRUE?</Title>
        <g opacity={prog(t, k('legend'), 0.3)}><Tag x={960} y={290} text="the legend of the heist clause" s={pop(k('legend'))} size={58} /></g>
        <g opacity={prog(t, k('steal'), 0.3)}>
          <SilverBox x={1300} y={720} s={0.6} glow={0.5} />
          {[0, 1].map((i) => {
            const x = 300 + i * 260 + prog(t, k('steal'), 2.5) * 500;
            return <Stick key={i} x={x} y={900} s={1.2} t={t} walk={1.3} color="#0a0a12" head="#0a0a12" />;
          })}
          {[0, 1].map((i) => <rect key={i} x={262 + i * 260 + prog(t, k('steal'), 2.5) * 500} y={608} width={76} height={20} rx={8} fill={C.cream} />)}
        </g>
        <g opacity={prog(t, k('heist'), 0.3)}><Title x={1300} y={420} size={72} s={pop(k('heist'))} fill={C.cream}>ONE HEIST?</Title></g>
      </g>
      <g opacity={B}>
        <rect width={W} height={H} fill="#e9c98f" />
        <Contract x={560} y={560} s={0.95} rot={-3} big="?" small="BILL MURRAY CLAUSE" />
        <g opacity={prog(t, k('rumor'), 0.3)}><Stamp x={560} y={560} s={0.75 * pop(k('rumor'))} text="RUMOR" /></g>
        <g opacity={prog(t, k('great'), 0.3)}><Tag x={1350} y={300} text="a great story..." s={pop(k('great'))} size={64} /></g>
        <g opacity={prog(t, k('rumor'), 0.3)}><Title x={1350} y={500} size={84} s={pop(k('rumor'))} fill={C.red} stroke="#fff" sw={12}>UNFOUNDED</Title></g>
        <g opacity={prog(t, k('never'), 0.3)}><Tag x={1350} y={680} text="never part of the real agreement" s={pop(k('never'))} size={52} fill={C.fire2} /><Mark x={1350} y={860} s={1.3 * pop(k('never') + 0.2)} /></g>
      </g>
      <g opacity={Cc}>
        <rect width={W} height={H} fill="#2b2a5c" />
        <Title x={960} y={150} size={90} s={pop(k('what'))} fill={C.fire2}>WHAT IS TRUE</Title>
        {[['ONLY 1 PHYSICAL COPY', 'copy', true], ['NO COMMERCIAL RELEASE UNTIL 2103', 'y2103', true], ['CAN BE PLAYED AT LISTENING PARTIES', 'parties', true]].map(([tx, c], i) => (
          <g key={i} opacity={prog(t, k(c as string), 0.3)} transform={`translate(0,${i * 210})`}>
            <Panel x={1060} y={380} w={1300} h={160} s={pop(k(c as string))} fill={C.cream}><text x={-20} y={14} fontFamily={FONT.title} fontSize={Math.min(56, 2200 / (tx as string).length)} textAnchor="middle" dominantBaseline="middle" fill={C.ink}>{tx}</text></Panel>
            <Mark x={300} y={380} s={0.9 * pop(k(c as string) + 0.2)} ok />
          </g>
        ))}
      </g>
    </Stage>
  );
};

/* ===================== LISTEN ===================== */
const NOTES = (mcue as any).notes as [number, number, number][];
const L_START = (mcue as any).listen_scene_start as number;
const BEAT = ((mcue as any).beat as number) || 0.5;
export const Listen: React.FC = () => {
  const t = useT(); const pop = usePop(); const id = 'listen'; const k = (n: string) => cue(id, n); const vis = useVis(id);
  const gt = L_START + t;
  const L0 = (mcue as any).listen_music_start as number;
  const playing = gt > L0 - 0.2;
  let amp = 0;
  NOTES.forEach(([at, d]) => { if (gt >= at && gt < at + d) amp = Math.max(amp, 1 - (gt - at) / (d + 0.3)); });
  const pulse = playing ? Math.pow(1 - ((gt - L0) / BEAT) % 1, 3) : 0;
  const A = vis('june', 'cant'), B = vis('cant');
  const P = prog(t, k('beat') + 0.5, 0.6);
  return (
    <Stage frames={fr(id)} bg="#120c2c" zoom={[1, 1.04]} dip={14}>
      <Defs />
      <g opacity={A}>
        <rect width={W} height={H} fill="url(#duskSky)" />
        <path d="M 0 900 L 300 760 L 600 860 L 900 720 L 1300 880 L 1700 760 L 1920 840 L 1920 1080 L 0 1080 Z" fill="#3b5a3a" stroke={C.ink} strokeWidth={6} />
        <Museum x={520} y={900} s={0.9 * pop(k('museum'))} label="MONA" />
        <Title x={1340} y={160} size={72} s={pop(k('june'))} fill={C.cream}>JUNE 2024: FINALLY PLAYED</Title>
        <g opacity={prog(t, k('museum'), 0.3)}><Tag x={1340} y={290} text="MONA: Museum of Old and New Art" s={pop(k('museum'))} size={50} /></g>
        <g opacity={prog(t, k('hobart'), 0.3)}><Tag x={1340} y={410} text="Hobart, Tasmania" s={pop(k('hobart'))} size={56} fill={C.fire2} rot={2} /></g>
        <g opacity={prog(t, k('ten'), 0.3)}><Title x={1340} y={560} size={64} s={pop(k('ten'))} fill={C.cream}>10 DAYS · TWICE A DAY</Title></g>
        <g opacity={prog(t, k('ps'), 0.3)}><Console x={1100} y={800} s={0.5 * pop(k('ps'))} t={t} on={1} /><Tag x={1100} y={980} text="a personalised PlayStation 1" s={pop(k('ps') + 0.2)} size={40} /></g>
        <g opacity={prog(t, k('waiver'), 0.3)}><Panel x={1620} y={820} w={360} h={240} s={pop(k('waiver'))} rot={4} fill="#f6ecd2"><text y={-50} fontFamily={FONT.title} fontSize={44} textAnchor="middle" fill={C.ink}>WAIVER</text><text y={10} fontFamily={FONT.hand} fontWeight={700} fontSize={38} textAnchor="middle" fill={C.ink}>I won't record it</text><path d="M -100 70 q 30 -30 60 0 t 60 0 t 60 0" stroke={C.ink} strokeWidth={5} fill="none" /></Panel></g>
      </g>
      <g opacity={B * (1 - P)}>
        <Stripes t={t} />
        <Halo x={400} y={640} r={280} />
        <MJ x={400} y={940} s={1.0} t={t} pose={t > k('own') ? 'present' : 'shrug'} talk={talkAt(id, t)} />
        <g opacity={1 - prog(t, k('own') - 0.3, 0.3)}>
          <SilverBox x={1250} y={560} s={0.8} />
          <path d="M 1000 300 L 1500 820 M 1500 300 L 1000 820" stroke={C.red} strokeWidth={30} strokeLinecap="round" opacity={prog(t, k('cant'), 0.3)} />
          <g opacity={prog(t, k('nobody'), 0.3)}><Title x={1250} y={940} size={80} s={pop(k('nobody'))} fill={C.cream}>NOBODY CAN</Title></g>
        </g>
        <g opacity={prog(t, k('own') - 0.3, 0.3)}>
          <Title x={1250} y={250} size={80} s={pop(k('own'))} fill={C.cream}>OUR OWN ORIGINAL BEAT</Title>
          <g opacity={prog(t, k('spirit'), 0.3)}><Tag x={1250} y={430} text="made from scratch, 90s New York studio vibe" s={pop(k('spirit'))} size={48} /></g>
          <g opacity={prog(t, k('notalbum'), 0.3)}><Title x={1250} y={640} size={88} s={pop(k('notalbum'))} fill={C.red} stroke="#fff" sw={12}>NOT THE ALBUM</Title></g>
          <g opacity={prog(t, k('beat'), 0.3)}><Tag x={1250} y={820} text="just a beat" s={pop(k('beat'))} size={64} fill={C.fire2} /></g>
        </g>
      </g>
      <g opacity={P}>
        <rect width={W} height={H} fill="#120c2c" />
        <circle cx={960} cy={470} r={340 + pulse * 30} fill="url(#softglow)" opacity={0.3 + 0.3 * pulse} />
        {/* boombox-style speaker stacks */}
        {[400, 1520].map((x, j) => (
          <g key={j} transform={`translate(${x},500)`}>
            <rect x={-170} y={-300} width={340} height={600} rx={24} fill="#2b2b33" stroke={C.ink} strokeWidth={9} />
            <circle cy={-130} r={90 + pulse * 10} fill="#55556a" stroke={C.ink} strokeWidth={7} /><circle cy={-130} r={30} fill={C.ink} />
            <circle cy={140} r={120 + pulse * 14} fill="#55556a" stroke={C.ink} strokeWidth={7} /><circle cy={140} r={40} fill={C.ink} />
          </g>
        ))}
        {Array.from({length: 16}).map((_, i) => {
          const h = 30 + Math.abs(Math.sin(gt * 4 + i * 0.6)) * 260 * (0.3 + 0.7 * pulse) * (0.5 + rnd(i) * 0.5);
          return <rect key={i} x={660 + i * 38} y={500 - h / 2} width={26} height={h} rx={12} fill={i % 2 ? C.fire2 : '#9ee6ff'} stroke={C.ink} strokeWidth={4} />;
        })}
        <Halo x={960} y={860} r={130} fill="#ffd27a" />
        <MJ x={960} y={1010} s={0.55} t={t} pose={pulse > 0.5 ? 'wave' : 'idle'} talk={amp * 0.6} />
        <Title x={960} y={130} size={84} fill="#ffd34a" stroke="#2a0d3a">OUR ORIGINAL BEAT</Title>
        <text x={960} y={215} fontFamily={FONT.hand} fontWeight={700} fontSize={50} textAnchor="middle" fill={C.cream} stroke="#2a0d3a" strokeWidth={8} paintOrder="stroke">made from scratch · not the album · no samples</text>
      </g>
    </Stage>
  );
};

/* ===================== OUTRO ===================== */
export const Outro: React.FC = () => {
  const t = useT(); const pop = usePop(); const id = 'outro'; const k = (n: string) => cue(id, n); const vis = useVis(id);
  const A = vis('six', 'netflix'), A2 = vis('netflix', 'what'), B = vis('what', 'sub'), S = vis('sub', 'next'), N = vis('next', 'mj'), E = vis('mj');
  return (
    <Stage frames={fr(id)} zoom={[1, 1.03]} bg="#1d1410" dip={14}>
      <Defs />
      <g opacity={A}>
        <rect width={W} height={H} fill="url(#darkBg)" />
        {[['SIX SECRET YEARS', 'six', C.cream], ['ONE SILVER BOX', 'box', C.cream], ['TWO MILLION DOLLARS', 'money', C.fire2], ['A PRISON SENTENCE', 'prison', C.cream], ['...AND A CRYPTO COLLECTIVE', 'crypto', '#9ee6ff']].map(([tx, c, col], i) => (
          <g key={i} opacity={prog(t, k(c), 0.3)}><Title x={960} y={170 + i * 170} size={84} s={pop(k(c))} fill={col}>{tx}</Title></g>
        ))}
      </g>
      <g opacity={A2}>
        <rect width={W} height={H} fill="#16102a" />
        <Monitor x={640} y={520} s={1.1 * pop(k('netflix'))} dark>
          <text y={-40} fontFamily={FONT.title} fontSize={46} textAnchor="middle" fill="#fff">THE DISCIPLE:</text>
          <text y={30} fontFamily={FONT.title} fontSize={46} textAnchor="middle" fill="#fff">A WU-TANG FABLE</text>
          <circle cx={0} cy={110} r={34} fill={C.red} /><path d="M -10 92 L 18 110 L -10 128 Z" fill="#fff" />
        </Monitor>
        <Title x={1420} y={380} size={84} s={pop(k('netflix'))} fill={C.fire2}>2026:</Title>
        <Tag x={1420} y={540} text="a Netflix documentary" s={pop(k('disciple'))} size={62} />
      </g>
      <g opacity={B}>
        <Stripes t={t} />
        <MJ x={330} y={1020} s={1.0} t={t} pose="point" talk={talkAt(id, t)} />
        <g transform={`translate(1150,500) scale(${pop(k('what'))})`}>
          <rect x={-600} y={-320} width={1200} height={640} rx={36} fill={C.cream} stroke={C.ink} strokeWidth={9} />
          <text x={0} y={-220} fontFamily={FONT.title} fontSize={58} textAnchor="middle" fill={C.ink}>WHO SHOULD OWN MUSIC?</text>
          <g transform={`translate(-270,10) scale(${pop(k('painting'))})`}><rect x={-240} y={-90} width={480} height={180} rx={30} fill="#7a5a9a" stroke={C.ink} strokeWidth={8} /><text y={-15} fontFamily={FONT.title} fontSize={62} textAnchor="middle" dominantBaseline="middle" fill="#fff">PAINTING</text><text y={45} fontFamily={FONT.hand} fontWeight={700} fontSize={40} textAnchor="middle" dominantBaseline="middle" fill="#fff">one album, one owner</text></g>
          <g transform={`translate(270,10) scale(${pop(k('everyone'))})`}><rect x={-240} y={-90} width={480} height={180} rx={30} fill="#2f7b86" stroke={C.ink} strokeWidth={8} /><text y={-15} fontFamily={FONT.title} fontSize={62} textAnchor="middle" dominantBaseline="middle" fill="#fff">PLAYLIST</text><text y={45} fontFamily={FONT.hand} fontWeight={700} fontSize={40} textAnchor="middle" dominantBaseline="middle" fill="#fff">music for everyone</text></g>
          <g opacity={prog(t, k('comments'), 0.3)}><text x={0} y={220} fontFamily={FONT.hand} fontWeight={700} fontSize={70} textAnchor="middle" fill={C.ink}>tell me in the comments!</text></g>
        </g>
      </g>
      <g opacity={S}>
        <Stripes t={t} />
        <circle cx={560} cy={560} r={330} fill="#f0a35c" stroke={C.ink} strokeWidth={8} />
        <MJ x={560} y={900} s={1.2} t={t} pose="point" talk={talkAt(id, t)} />
        <g transform={`translate(1300,520) scale(${pop(k('sub')) * (t > k('sub') + 0.5 && t < k('sub') + 0.7 ? 0.93 : 1)})`}>
          <rect x={-300} y={-80} width={600} height={160} rx={30} fill={t > k('sub') + 0.6 ? '#9a9a9a' : C.red} stroke={C.ink} strokeWidth={9} />
          <text y={8} fontFamily={FONT.title} fontSize={72} textAnchor="middle" dominantBaseline="middle" fill="#fff">{t > k('sub') + 0.6 ? 'SUBSCRIBED' : 'SUBSCRIBE'}</text>
        </g>
      </g>
      <g opacity={N}>
        <rect width={W} height={H} fill="#2b2a5c" />
        {Array.from({length: 10}).map((_, i) => <circle key={i} cx={200 + i * 170} cy={120 + (i % 2) * 40} r={16} fill={['#ff4fd0', '#ffd34a', '#9ee6ff'][i % 3]} opacity={0.5 + 0.5 * Math.sin(t * 5 + i)} />)}
        <Title x={960} y={110} size={72} fill={C.cream} s={pop(k('next'))}>NEXT ON MJ SOUND CHRONICLES</Title>
        <g opacity={prog(t, k('song'), 0.3)} transform="translate(560,620)">
          <g transform={`scale(${pop(k('song'))})`}>
            <rect x={-240} y={-60} width={480} height={260} rx={20} fill="#ff9be0" stroke={C.ink} strokeWidth={8} />
            <rect x={-240} y={-60} width={480} height={60} fill="#fff" opacity={0.5} />
            {[-150, -50, 50, 150].map((x, i) => <g key={i}><rect x={x - 12} y={-170} width={24} height={110} rx={8} fill={['#9ee6ff', '#ffd34a', '#b6f0a0', '#ffffff'][i]} stroke={C.ink} strokeWidth={5} /><path d={`M ${x} -175 q -18 -30 0 -55 q 18 25 0 55`} fill={C.fire} stroke={C.ink} strokeWidth={4} opacity={0.8 + 0.2 * Math.sin(t * 9 + i)} /></g>)}
          </g>
        </g>
        <g opacity={prog(t, k('birthday'), 0.3)}><Title x={1340} y={430} size={72} s={pop(k('birthday'))} fill={C.fire2}>THE BIRTHDAY SONG</Title></g>
        <g opacity={prog(t, k('fight'), 0.3)}><Title x={1340} y={600} size={88} s={pop(k('fight'))} fill={C.red} stroke="#fff" sw={12}>WHO OWNED IT?</Title></g>
      </g>
      <g opacity={E}>
        <Stripes t={t} />
        <circle cx={560} cy={560} r={330} fill="#f0a35c" stroke={C.ink} strokeWidth={8} />
        <MJ x={560} y={900} s={1.2} t={t} pose="wave" talk={talkAt(id, t)} />
        <Title x={1300} y={440} size={120} fill={C.cream} s={pop(k('mj'))}>MJ SOUND</Title>
        <Title x={1300} y={580} size={96} fill={C.fire2} s={pop(k('mj') + 0.2)}>CHRONICLES</Title>
        <Title x={1300} y={760} size={48} fill={C.cream} s={pop(k('end'))}>SEE YOU IN THE NEXT CHRONICLE</Title>
      </g>
    </Stage>
  );
};
