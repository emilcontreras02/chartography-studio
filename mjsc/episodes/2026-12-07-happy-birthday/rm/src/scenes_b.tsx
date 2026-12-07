import React from 'react';
import {C, FONT, W, H, Stage, Defs, MJ, Stick, Title, Tag, Note, Mark, Burst, cue, useT, usePop, prog, clamp, wob, talkAt, rnd, sceneById, SCENES} from './lib';
import {DateCard, Bubble, Monitor, Gavel, PriceTag, PatentDoc, Camera, HandMic, Globe, Cake, Piano, Marquee, Clapper, Invoice, CopyMark} from './art';
import {fr, useVis, Halo, Panel, Stripes, Stamp, Singer, Party, Confetti} from './scenes_a';
import mcue from './music_cue.json';

/* ===================== MONEY ===================== */
export const Money: React.FC = () => {
  const t = useT(); const pop = usePop(); const id = 'money'; const k = (n: string) => cue(id, n); const vis = useVis(id);
  const A = vis('meter', 'restaurants'), B = vis('restaurants', 'law'), Cc = vis('law');
  return (
    <Stage frames={fr(id)} bg="#1d1410" zoom={[1, 1.05]}>
      <Defs />
      <g opacity={A}>
        <rect width={W} height={H} fill="url(#darkBg)" />
        <Title x={960} y={110} size={80} s={pop(k('meter'))} fill={C.fire2}>THE METER KEPT RUNNING</Title>
        <g opacity={prog(t, k('movie'), 0.3)}><Clapper x={330} y={380} s={0.9 * pop(k('movie'))} rot={-6} label="MOVIE" snap={prog(t, k('movie') + 0.3, 0.15)} /><Stamp x={330} y={600} s={0.5 * pop(k('movie') + 0.3)} text="PAY" /></g>
        <g opacity={prog(t, k('tv'), 0.3)}><Monitor x={800} y={400} s={0.5 * pop(k('tv'))} dark><text y={0} fontFamily={FONT.title} fontSize={90} textAnchor="middle" dominantBaseline="middle" fill="#fff">TV</text></Monitor><Stamp x={800} y={600} s={0.5 * pop(k('tv') + 0.3)} text="PAY" /></g>
        <g opacity={prog(t, k('two'), 0.3)}>
          <PriceTag x={1420} y={380} s={0.85 * pop(k('two'))} text="UP TO $2M" />
          <Title x={1420} y={540} size={70} s={pop(k('two') + 0.3)} fill={C.cream}>A YEAR (REPORTED)</Title>
        </g>
        <g opacity={prog(t, k('james'), 0.3)}>
          <Invoice x={560} y={860} s={0.55 * pop(k('james'))} rot={-5} head="HOOP DREAMS" amount="$5,000" note="one song" />
          <Tag x={1200} y={860} text="filmmaker Steve James paid" s={pop(k('james') + 0.3)} size={52} />
        </g>
      </g>
      <g opacity={B}>
        <rect width={W} height={H} fill="#e9c98f" />
        <rect y={940} width={W} height={140} fill="#9c6b3c" />
        <rect x={400} y={760} width={480} height={30} rx={8} fill={C.cream} stroke={C.ink} strokeWidth={6} />
        <Cake x={640} y={765} s={0.42} t={t} />
        {[[360, 0], [920, 1]].map(([x, f], i) => <Stick key={i} x={x} y={1000} s={0.95} t={t} head={['#ffd9b0', '#8d5a3b'][i]} flip={!!f} arms={[[140 + wob(t, 1.4, 12, i), 30], [140 + wob(t, 1.4, 12, i + 1), 30]]} />)}
        <Bubble x={640} y={260} w={700} text="OUR OWN SONG!" s={pop(k('own'))} size={64} />
        <Title x={1430} y={340} size={88} s={pop(k('restaurants'))} fill={C.cream}>RESTAURANTS</Title>
        <g opacity={prog(t, k('own'), 0.3)}><Tag x={1430} y={480} text="wrote their own birthday songs" s={pop(k('own'))} size={50} /></g>
        <g opacity={prog(t, k('royal'), 0.3)}><Title x={1430} y={680} size={76} s={pop(k('royal'))} fill={C.red} stroke="#fff" sw={12}>COMMERCIAL USE</Title><Title x={1430} y={800} size={76} s={pop(k('royal') + 0.2)} fill={C.red} stroke="#fff" sw={12}>= ROYALTIES</Title></g>
      </g>
      <g opacity={Cc}>
        <rect width={W} height={H} fill="#16102a" />
        <CopyMark x={480} y={540} s={1.2 * pop(k('law'))} rot={wob(t, 0.3, 8)} />
        <DateCard x={1300} y={480} top="IT COULD HAVE LASTED UNTIL" big="2030" s={1.1 * pop(k('y2030'))} rot={3} />
        <g opacity={prog(t, k('law'), 0.3)}><Tag x={1300} y={160} text="under the copyright laws of the time" s={pop(k('law'))} size={50} /></g>
      </g>
    </Stage>
  );
};

/* ===================== LAWSUIT ===================== */
export const Lawsuit: React.FC = () => {
  const t = useT(); const pop = usePop(); const id = 'lawsuit'; const k = (n: string) => cue(id, n); const vis = useVis(id);
  const A = vis('y2013', 'others'), B = vis('others');
  return (
    <Stage frames={fr(id)} bg="#16102a" zoom={[1, 1.05]}>
      <Defs />
      <g opacity={A}>
        <rect width={W} height={H} fill="#e9c98f" />
        <DateCard x={330} y={170} top="FILMMAKER" big="2013" s={0.62 * pop(k('y2013'))} />
        <Stick x={380} y={1000} s={1.25} t={t} head="#c98d5e" arms={[[30, 20], [100, 40]]} />
        <Camera x={650} y={1010} s={1.1} flip />
        <g opacity={prog(t, k('nelson'), 0.3)}><Tag x={480} y={430} text="Jennifer Nelson" s={pop(k('nelson'))} size={66} /></g>
        <g opacity={prog(t, k('doc'), 0.3)}><Tag x={480} y={540} text="a documentary about the song" s={pop(k('doc'))} size={44} fill="#c8f0ff" rot={2} /></g>
        <g opacity={prog(t, k('cost'), 0.3)}><Invoice x={1260} y={500} s={1.0 * pop(k('cost'))} rot={4} head="WARNER" amount="$1,500" note="license fee" /></g>
        <g opacity={prog(t, k('sued'), 0.3)}><Stamp x={1360} y={860} s={0.85 * pop(k('sued'))} text="SHE SUED" rot={-8} /></g>
      </g>
      <g opacity={B}>
        <Stripes t={t} fill="#2f7b86" stripe="#3e93a0" />
        <Title x={960} y={120} size={84} s={pop(k('others'))} fill={C.cream}>OTHERS JOINED IN</Title>
        <Halo x={520} y={660} r={260} fill="#ffd27a" />
        <Singer x={520} y={960} s={1.1} t={t} head="#c98d5e" />
        <g opacity={prog(t, k('marya'), 0.3)}><Tag x={520} y={290} text="musician Rupa Marya" s={pop(k('marya'))} size={60} /></g>
        <g opacity={prog(t, k('f455'), 0.3)}><PriceTag x={1320} y={480} s={0.9 * pop(k('f455'))} text="$455" fill={C.red} /></g>
        <g opacity={prog(t, k('album'), 0.3)}><Tag x={1320} y={700} text="to put the song on a live album" s={pop(k('album'))} size={52} /></g>
      </g>
    </Stage>
  );
};

/* ===================== RULING ===================== */
export const Ruling: React.FC = () => {
  const t = useT(); const pop = usePop(); const id = 'ruling'; const k = (n: string) => cue(id, n); const vis = useVis(id);
  const A = vis('date', 'reg'), B = vis('reg', 'conclusion'), Cc = vis('conclusion');
  const hit = clamp(1 - Math.abs(t - k('novalid') - 0.2) * 3);
  return (
    <Stage frames={fr(id)} bg="#1d1410" zoom={[1, 1.05]}>
      <Defs />
      <g opacity={A}>
        <rect width={W} height={H} fill="url(#darkBg)" />
        <DateCard x={480} y={300} top="THE RULING" big="SEP 22, 2015" s={0.95 * pop(k('date'))} />
        <g opacity={prog(t, k('king'), 0.3)}>
          <Stick x={1320} y={980} s={1.2} t={t} head="#f2c49a" color="#1a1a22" arms={[[18, 10], [70, 60]]} />
          <Tag x={1320} y={320} text="Judge George H. King" s={pop(k('king'))} size={64} />
        </g>
        <g opacity={prog(t, k('pages'), 0.3)}>
          {[0, 1, 2, 3].map((i) => <rect key={i} x={300 + i * 14} y={560 + i * 10} width={340} height={420} rx={6} fill="#fffdf6" stroke={C.ink} strokeWidth={6} />)}
          <Title x={520} y={790} size={110} s={pop(k('pages'))} fill={C.red} stroke="#fff" sw={12}>43</Title>
          <Title x={520} y={900} size={52} s={pop(k('pages') + 0.2)} fill={C.ink} stroke="#fff" sw={8}>PAGES</Title>
        </g>
      </g>
      <g opacity={B}>
        <rect width={W} height={H} fill="#e9c98f" />
        <PatentDoc x={420} y={560} s={0.85} rot={-3} title="© 1935" year="E51990" stamp={0} />
        <g opacity={prog(t, k('piano'), 0.3)}>
          <Piano x={1000} y={560} s={0.45 * pop(k('piano'))} />
          <Mark x={1000} y={680} s={0.7 * pop(k('piano') + 0.3)} ok />
          <Tag x={1000} y={790} text="piano arrangement" s={pop(k('piano') + 0.3)} size={44} />
        </g>
        <g opacity={prog(t, k('face'), 0.3)}>
          <Panel x={1530} y={460} w={460} h={240} s={pop(k('face'))} rot={3}>
            <text y={-30} fontFamily={FONT.title} fontSize={64} textAnchor="middle" dominantBaseline="middle" fill={C.ink}>LYRICS?</text>
            <text y={50} fontFamily={FONT.hand} fontWeight={700} fontSize={48} textAnchor="middle" dominantBaseline="middle" fill={C.red}>not covered</text>
          </Panel>
          <Mark x={1530} y={680} s={0.8 * pop(k('face') + 0.3)} />
        </g>
        <g opacity={prog(t, k('evidence'), 0.3)}><Tag x={1180} y={940} text="no credible evidence the Hill sisters handed over the lyrics" s={pop(k('evidence'))} size={42} w={1280} rot={-1} fill={C.fire2} /></g>
      </g>
      <g opacity={Cc}>
        <rect width={W} height={H} fill="#16102a" />
        <Gavel x={560} y={700} s={1.6 * pop(k('conclusion'))} hit={hit} />
        <Title x={1300} y={300} size={84} s={pop(k('conclusion'))} fill={C.cream}>HIS CONCLUSION:</Title>
        <g opacity={prog(t, k('novalid'), 0.2)}><Stamp x={1300} y={560} s={0.52 * pop(k('novalid'))} text="NO VALID COPYRIGHT" rot={-6} /></g>
      </g>
    </Stage>
  );
};

/* ===================== SETTLE ===================== */
export const Settle: React.FC = () => {
  const t = useT(); const pop = usePop(); const id = 'settle'; const k = (n: string) => cue(id, n); const vis = useVis(id);
  const A = vis('settled', 'lawyer'), B = vis('lawyer');
  return (
    <Stage frames={fr(id)} bg="#16102a" zoom={[1, 1.05]}>
      <Defs />
      <g opacity={A}>
        <rect width={W} height={H} fill="url(#darkBg)" />
        <Title x={960} y={130} size={100} s={pop(k('settled'))} fill={C.fire2}>WARNER SETTLED</Title>
        <DateCard x={480} y={420} top="SETTLEMENT APPROVED" big="JUNE 2016" s={0.95 * pop(k('june'))} />
        <g opacity={prog(t, k('drop'), 0.3)}><CopyMark x={480} y={820} s={0.8 * pop(k('drop'))} /><Mark x={480} y={820} s={1.6 * pop(k('drop') + 0.3)} /></g>
        <g opacity={prog(t, k('refund'), 0.3)}>
          <PriceTag x={1380} y={500} s={0.95 * pop(k('fourteen'))} text="$14 MILLION" />
          <Title x={1380} y={700} size={78} s={pop(k('refund'))} fill={C.cream}>REFUNDED</Title>
          <Tag x={1380} y={820} text="in license fees" s={pop(k('refund') + 0.3)} size={52} />
        </g>
      </g>
      <g opacity={B}>
        <rect width={W} height={H} fill="#2b2a5c" />
        <Confetti t={t} o={prog(t, k('pd'), 0.4)} />
        <Halo x={420} y={640} r={270} fill="#ffd27a" />
        <MJ x={420} y={940} s={0.95} t={t} pose={t > k('pd') ? 'wave' : 'present'} talk={talkAt(id, t)} />
        <Bubble x={1300} y={260} w={980} text="A HUGE VICTORY!" s={pop(k('victory'))} size={70} tail="l" />
        <g opacity={prog(t, k('lawyer'), 0.3)}><Tag x={1300} y={410} text="the plaintiffs' lawyer" s={pop(k('lawyer'))} size={48} /></g>
        <g opacity={prog(t, k('pd'), 0.3)}>
          <Cake x={1300} y={1000} s={0.5} t={t} />
          <Title x={1300} y={590} size={110} s={pop(k('pd'))} fill={C.fire2}>PUBLIC DOMAIN</Title>
        </g>
      </g>
    </Stage>
  );
};

/* ===================== TRUTH ===================== */
export const Truth: React.FC = () => {
  const t = useT(); const pop = usePop(); const id = 'truth'; const k = (n: string) => cue(id, n); const vis = useVis(id);
  const A = vis('q', 'melody'), B = vis('melody', 'what'), Cc = vis('what');
  return (
    <Stage frames={fr(id)} bg="#141020" zoom={[1, 1.05]}>
      <Defs />
      <g opacity={A}>
        <Stripes t={t} fill="#7a5a9a" stripe="#8b6bab" />
        <Halo x={330} y={640} r={250} />
        <MJ x={330} y={940} s={0.9} t={t} pose={t > k('no') ? 'shrug' : 'think'} talk={talkAt(id, t)} />
        <Title x={1150} y={120} size={110} s={pop(k('q'))} fill={C.fire2}>IS IT TRUE?</Title>
        <Bubble x={1150} y={270} w={940} text="DID YOU HAVE TO PAY?" s={pop(k('q') + 0.6)} size={56} />
        <g opacity={prog(t, k('party'), 0.3)}>
          <Panel x={900} y={650} w={560} h={420} s={pop(k('party'))} fill="#fff3d6">
            <Cake x={0} y={150} s={0.42} t={t} />
            <text y={-170} fontFamily={FONT.hand} fontWeight={700} fontSize={50} textAnchor="middle" fill={C.ink}>your own party</text>
          </Panel>
          <g opacity={prog(t, k('no'), 0.2)}><Mark x={1080} y={500} s={1.1 * pop(k('no'))} ok /><Title x={900} y={920} size={64} s={pop(k('no'))} fill={C.cream}>NO FEE</Title></g>
        </g>
        <g opacity={prog(t, k('fees'), 0.3)}>
          <Panel x={1530} y={650} w={500} h={420} s={pop(k('fees'))} fill="#d8eef2">
            <text y={-160} fontFamily={FONT.title} fontSize={40} textAnchor="middle" fill={C.ink}>COMMERCIAL USE</text>
            <Clapper x={-110} y={-10} s={0.55} rot={-6} snap={1} label="FILM" />
            <Monitor x={120} y={0} s={0.28} dark><text fontFamily={FONT.title} fontSize={90} textAnchor="middle" dominantBaseline="middle" fill="#fff">TV</text></Monitor>
            <text y={170} fontFamily={FONT.hand} fontWeight={700} fontSize={46} textAnchor="middle" fill={C.ink}>shows for profit</text>
          </Panel>
          <Title x={1530} y={920} size={64} s={pop(k('fees') + 0.3)} fill={C.red} stroke="#fff" sw={10}>FEES</Title>
        </g>
      </g>
      <g opacity={B}>
        <rect width={W} height={H} fill="url(#nightSky)" />
        {[0, 1, 2, 3, 4].map((i) => <Note key={i} x={250 + i * 140} y={420 + wob(t, 0.6, 30, i)} s={1.1} fill={[C.fire2, '#9ee6ff', '#ff9be0', '#b6f0a0', C.fire2][i]} />)}
        <Title x={520} y={200} size={84} s={pop(k('melody'))} fill={C.cream}>THE MELODY?</Title>
        <DateCard x={1340} y={380} top="PUBLIC DOMAIN SINCE" big="1949" s={0.95 * pop(k('y1949'))} rot={3} />
        <g opacity={prog(t, k('y1949'), 0.3)}><Tag x={1340} y={620} text="even Warner agreed" s={pop(k('y1949') + 0.3)} size={56} /></g>
        <g opacity={prog(t, k('words'), 0.3)}><Title x={960} y={860} size={76} s={pop(k('words'))} fill={C.fire2}>ITS CLAIM: THE WORDS</Title></g>
      </g>
      <g opacity={Cc}>
        <rect width={W} height={H} fill="#e9c98f" />
        <Title x={960} y={120} size={90} s={pop(k('what'))} fill={C.cream}>WHAT IS TRUE?</Title>
        <g opacity={prog(t, k('kinder'), 0.3)}>
          {[0, 1, 2].map((i) => <Stick key={i} x={240 + i * 120} y={820} s={0.6} t={t} head={['#ffd9b0', '#c98d5e', '#f2c49a'][i]} arms={[[150 + wob(t, 1.5, 12, i), 30], [150 + wob(t, 1.5, 12, i + 2), 30]]} />)}
          <Tag x={360} y={930} text="a kindergarten song" s={pop(k('kinder'))} size={52} />
        </g>
        <g opacity={prog(t, k('valuable'), 0.3)}>
          <path d="M 620 620 L 820 620" stroke={C.ink} strokeWidth={16} strokeLinecap="round" /><path d="M 790 585 L 840 620 L 790 655" fill="none" stroke={C.ink} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
          <PriceTag x={1220} y={520} s={0.8 * pop(k('valuable'))} text="$$$$$" />
          <Tag x={1220} y={690} text="one of the most valuable songs in the world" s={pop(k('valuable') + 0.3)} size={42} w={920} />
        </g>
        <g opacity={prog(t, k('everyone'), 0.3)}><Title x={1220} y={900} size={84} s={pop(k('everyone'))} fill={C.red} stroke="#fff" sw={12}>NOW: EVERYONE'S</Title></g>
      </g>
    </Stage>
  );
};

/* ===================== LISTEN ===================== */
const L_START = (() => { let a = 0; for (const s of SCENES) { if (s.id === 'listen') break; a += s.dur; } return a; })();
const NOTES = (mcue as any).notes as [number, number, number][];
const BEAT = (mcue as any).beat as number;
export const Listen: React.FC = () => {
  const t = useT(); const pop = usePop(); const id = 'listen'; const k = (n: string) => cue(id, n);
  const gt = L_START + t;
  const L0 = (mcue as any).listen_music_start as number;
  let amp = 0, cur = -1, idx = 0;
  NOTES.forEach(([at, d, m], i) => { if (gt >= at) idx = i + 1; if (gt >= at && gt < at + d) { amp = Math.max(amp, 1 - (gt - at) / (d + 0.3)); cur = m; } });
  const P = prog(t, L0 - L_START - 0.6, 0.6);
  const lit = (idx / NOTES.length) * 8;
  return (
    <Stage frames={fr(id)} bg="#120c2c" zoom={[1, 1.04]} dip={14}>
      <Defs />
      <g opacity={1 - P}>
        <Stripes t={t} />
        <Halo x={420} y={640} r={280} />
        <MJ x={420} y={940} s={1.0} t={t} pose="present" talk={talkAt(id, t)} />
        <Title x={1280} y={200} size={84} s={pop(k('here'))} fill={C.cream}>FREE FOR EVERYONE</Title>
        <g opacity={prog(t, k('synth'), 0.3)}><Tag x={1280} y={360} text="our own synth recreation" s={pop(k('synth'))} size={60} /></g>
        <g opacity={prog(t, k('hill'), 0.3)}><Tag x={1280} y={490} text="of the Hill sisters' melody" s={pop(k('hill'))} size={52} fill="#c8f0ff" rot={2} /></g>
        <g opacity={prog(t, k('y1893'), 0.3)}><DateCard x={1280} y={720} top="THE TUNE FROM" big="1893" s={0.7 * pop(k('y1893'))} /></g>
        <g opacity={prog(t, k('norec'), 0.3)}><Title x={1280} y={950} size={64} s={pop(k('norec'))} fill={C.red} stroke="#fff" sw={10}>NO RECORDING</Title></g>
      </g>
      <g opacity={P}>
        <rect width={W} height={H} fill="#120c2c" />
        {Array.from({length: 10}).map((_, i) => <circle key={i} cx={200 + i * 170} cy={260 + (i % 2) * 40} r={14} fill={['#ff4fd0', '#ffd34a', '#9ee6ff'][i % 3]} opacity={0.4 + 0.5 * Math.sin(gt * 4 + i)} />)}
        <Cake x={620} y={980} s={0.95} t={gt} candles={8} lit={lit} glow={0.4 + 0.4 * amp} />
        <Piano x={1420} y={980} s={0.9} hit={cur >= 0 ? ((cur - 60) % 13 + 13) % 13 : -1} />
        {cur >= 0 && <Note x={1420 + ((cur - 66) * 22)} y={480 - (cur - 60) * 12} s={1.2 + amp * 0.4} fill={C.fire2} o={amp} />}
        <Halo x={1040} y={880} r={110} fill="#ffd27a" />
        <MJ x={1040} y={1010} s={0.45} t={t} pose={amp > 0.5 ? 'wave' : 'idle'} talk={amp * 0.6} />
        <Title x={960} y={110} size={84} fill="#ffd34a" stroke="#2a0d3a">OUR RECREATION</Title>
        <text x={960} y={195} fontFamily={FONT.hand} fontWeight={700} fontSize={50} textAnchor="middle" fill={C.cream} stroke="#2a0d3a" strokeWidth={8} paintOrder="stroke">melody by Mildred Hill, 1893 · public domain · synthesized, no recording</text>
      </g>
    </Stage>
  );
};

/* ===================== OUTRO ===================== */
export const Outro: React.FC = () => {
  const t = useT(); const pop = usePop(); const id = 'outro'; const k = (n: string) => cue(id, n); const vis = useVis(id);
  const A = vis('sisters', 'what'), B = vis('what', 'sub'), S = vis('sub', 'next'), N = vis('next', 'mj'), E = vis('mj');
  return (
    <Stage frames={fr(id)} zoom={[1, 1.03]} bg="#1d1410" dip={14}>
      <Defs />
      <g opacity={A}>
        <rect width={W} height={H} fill="url(#darkBg)" />
        {[['TWO SISTERS', 'sisters', C.cream], ['ONE KINDERGARTEN', 'kinder', C.cream], ['A 1935 COPYRIGHT', 'y1935', C.cream], ['$2 MILLION A YEAR', 'money', C.fire2], ['...AND ONE FILMMAKER WHO SAID NO', 'said', '#9ee6ff']].map(([tx, c, col], i) => (
          <g key={i} opacity={prog(t, k(c), 0.3)}><Title x={960} y={170 + i * 170} size={i === 4 ? 70 : 84} s={pop(k(c))} fill={col}>{tx}</Title></g>
        ))}
      </g>
      <g opacity={B}>
        <Stripes t={t} />
        <MJ x={330} y={1020} s={1.0} t={t} pose="point" talk={talkAt(id, t)} />
        <g transform={`translate(1150,500) scale(${pop(k('what'))})`}>
          <rect x={-600} y={-320} width={1200} height={640} rx={36} fill={C.cream} stroke={C.ink} strokeWidth={9} />
          <text x={0} y={-220} fontFamily={FONT.title} fontSize={54} textAnchor="middle" fill={C.ink}>A SONG THIS FAMOUS SHOULD BE...</text>
          <g transform={`translate(-270,10) scale(${pop(k('paid'))})`}><rect x={-240} y={-90} width={480} height={180} rx={30} fill="#6f9a4a" stroke={C.ink} strokeWidth={8} /><text y={-15} fontFamily={FONT.title} fontSize={72} textAnchor="middle" dominantBaseline="middle" fill="#fff">PAY</text><text y={45} fontFamily={FONT.hand} fontWeight={700} fontSize={40} textAnchor="middle" dominantBaseline="middle" fill="#fff">owners paid forever</text></g>
          <g transform={`translate(270,10) scale(${pop(k('everyone'))})`}><rect x={-240} y={-90} width={480} height={180} rx={30} fill="#2f7b86" stroke={C.ink} strokeWidth={8} /><text y={-15} fontFamily={FONT.title} fontSize={72} textAnchor="middle" dominantBaseline="middle" fill="#fff">FREE</text><text y={45} fontFamily={FONT.hand} fontWeight={700} fontSize={40} textAnchor="middle" dominantBaseline="middle" fill="#fff">it belongs to everyone</text></g>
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
        <rect width={W} height={H} fill="url(#nightSky)" />
        {Array.from({length: 50}).map((_, i) => <circle key={i} cx={rnd(i) * W} cy={rnd(i + 50) * H} r={2 + rnd(i + 9) * 3} fill="#fff" opacity={0.4 + 0.4 * Math.sin(t * 2 + i)} />)}
        <Title x={960} y={110} size={72} fill={C.cream} s={pop(k('next'))}>NEXT ON MJ SOUND CHRONICLES</Title>
        <g opacity={prog(t, k('golden'), 0.3)} transform={`translate(${560 + (t - k('golden')) * 25},${600 - (t - k('golden')) * 12}) rotate(${t * 20})`}>
          <g transform={`scale(${pop(k('golden'))})`}>
            <circle r={230} fill="url(#glow)" opacity={0.6} />
            <circle r={180} fill={C.gold} stroke={C.ink} strokeWidth={9} />
            {[150, 120, 90].map((r) => <circle key={r} r={r} fill="none" stroke="#b8862a" strokeWidth={4} />)}
            <circle r={40} fill="#fff3d6" stroke={C.ink} strokeWidth={6} />
          </g>
        </g>
        <g opacity={prog(t, k('space'), 0.3)}><Title x={1360} y={460} size={80} s={pop(k('space'))} fill={C.fire2}>A GOLDEN RECORD</Title><Title x={1360} y={590} size={80} s={pop(k('space') + 0.2)} fill={C.fire2}>IN SPACE</Title></g>
        <g opacity={prog(t, k('finds'), 0.3)}><Tag x={1360} y={760} text="music for whoever... or whatever finds it" s={pop(k('finds'))} size={50} /></g>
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
