import React from 'react';
import {C, FONT, W, H, Stage, Defs, MJ, Stick, Title, Tag, Note, Mark, cue, useT, usePop, prog, clamp, wob, talkAt, rnd, sceneById, House} from './lib';
import {DateCard, Bubble, Globe, Drum, Fiddle, Horn, Mic, Cassette, HandMic, EightTrack, SingBox, PatentDoc, JapanFlag, PHFlag, Bar, SingScreen} from './art';

export const fr = (id: string) => sceneById(id).frames;
export const useVis = (id: string) => {
  const t = useT();
  return (a: string, b?: string) => prog(t, cue(id, a) - 0.25, 0.35) * (b ? 1 - prog(t, cue(id, b) - 0.3, 0.3) : 1);
};
export const Halo: React.FC<{x: number; y: number; r?: number; fill?: string}> = ({x, y, r = 300, fill = '#f0a35c'}) => <circle cx={x} cy={y} r={r} fill={fill} stroke={C.ink} strokeWidth={8} />;
export const Panel: React.FC<{x: number; y: number; w: number; h: number; fill?: string; rot?: number; s?: number; children?: React.ReactNode}> = ({x, y, w, h, fill = C.cream, rot = 0, s = 1, children}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-w / 2 + 10} y={-h / 2 + 12} width={w} height={h} rx={22} fill="rgba(0,0,0,.3)" />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={22} fill={fill} stroke={C.ink} strokeWidth={7} />
    {children}
  </g>
);
export const Stripes: React.FC<{t: number; fill?: string; stripe?: string}> = ({t, fill = C.terra, stripe = '#d2683c'}) => (
  <g>
    <rect width={W} height={H} fill={fill} />
    {Array.from({length: 18}).map((_, i) => <rect key={i} x={-200 + i * 140 + (t * 30) % 140} y={0} width={60} height={H} fill={stripe} opacity={0.35} transform="skewX(-20)" />)}
  </g>
);
/** stick singer holding a mic, notes floating */
export const Singer: React.FC<{x: number; y: number; s?: number; t: number; head?: string; flip?: boolean; notes?: boolean}> = ({x, y, s = 1, t, head, flip, notes = true}) => (
  <g>
    <Stick x={x} y={y} s={s} t={t} head={head} flip={flip} arms={[[20, 10], [60, 100]]} />
    <HandMic x={x + (flip ? -1 : 1) * 40 * s} y={y - 150 * s} s={0.45 * s} rot={flip ? 20 : -20} />
    {notes && [0, 1].map((i) => <Note key={i} x={x + (flip ? -1 : 1) * (90 + i * 50) * s} y={y - (260 + ((t * 0.7 + i * 0.5) % 1) * 120) * s} s={0.7 * s} o={1 - ((t * 0.7 + i * 0.5) % 1)} fill={i ? '#9ee6ff' : C.fire2} />)}
  </g>
);
/** little calendar day card */
const DayCard: React.FC<{x: number; y: number; n: number; s?: number; check?: boolean}> = ({x, y, n, s = 1, check}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-85} y={-110} width={170} height={220} rx={16} fill={C.paper} stroke={C.ink} strokeWidth={6} />
    <rect x={-85} y={-110} width={170} height={56} rx={16} fill={C.red} stroke={C.ink} strokeWidth={6} />
    <text x={0} y={-80} fontFamily={FONT.title} fontSize={28} textAnchor="middle" dominantBaseline="middle" fill="#fff">DAY</text>
    <text x={0} y={30} fontFamily={FONT.title} fontSize={80} textAnchor="middle" dominantBaseline="middle" fill={C.ink}>{n}</text>
    {check && <Mark x={0} y={20} s={0.7} ok />}
  </g>
);
/** coffin shape */
const Coffin: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M -50 -150 L 50 -150 L 80 -60 L 50 150 L -50 150 L -80 -60 Z" fill="#6b4a2b" stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
    <path d="M 0 -90 L 0 10 M -36 -50 L 36 -50" stroke={C.cream} strokeWidth={12} strokeLinecap="round" />
  </g>
);

/* ===================== HOOK ===================== */
export const Hook: React.FC = () => {
  const t = useT(); const pop = usePop(); const id = 'hook'; const k = (n: string) => cue(id, n); const vis = useVis(id);
  const A = vis('date', 'today'), B = vis('today', 'meanwhile'), Cc = vis('meanwhile', 'did'), D = vis('did');
  const coin = clamp((t - k('yen')) / 0.8);
  return (
    <Stage frames={fr(id)} bg="#1d1410" zoom={[1, 1.06]}>
      <Defs />
      <g opacity={A}>
        <Bar t={t} />
        <DateCard x={380} y={420} top="KOBE, JAPAN" big="1971" s={pop(k('date')) * 0.8} />
        <g opacity={prog(t, k('drummer'), 0.3)}><Tag x={380} y={640} text="a drummer" s={pop(k('drummer'))} size={60} rot={3} /></g>
        <g opacity={1 - prog(t, k('yen') - 0.6, 0.4)}>
          <g opacity={prog(t, k('stereo'), 0.3)}><EightTrack x={1000} y={420} s={1.1 * pop(k('stereo'))} label="car stereo" /></g>
          <g opacity={prog(t, k('coinbox'), 0.3)}><Panel x={1330} y={430} w={200} h={220} s={pop(k('coinbox'))} fill="#cfc6b0"><rect x={-12} y={-70} width={24} height={70} rx={8} fill="#111" /><text y={60} fontFamily={FONT.title} fontSize={34} textAnchor="middle" fill={C.ink}>COIN</text></Panel></g>
          <g opacity={prog(t, k('amp'), 0.3)}><Panel x={1660} y={440} w={240} h={260} s={pop(k('amp'))} fill="#3a3a44"><circle r={80} fill="#55556a" stroke={C.ink} strokeWidth={6} /><circle r={20} fill={C.ink} /></Panel></g>
          {[['car stereo', 1000, 'stereo'], ['coin box', 1330, 'coinbox'], ['small amp', 1660, 'amp']].map(([tx, x, c]) => (
            <g key={c as string} opacity={prog(t, k(c as string), 0.3)}><Tag x={x as number} y={680} text={tx as string} s={pop(k(c as string) + 0.15)} size={52} rot={-2} /></g>
          ))}
        </g>
        <g opacity={prog(t, k('yen') - 0.5, 0.4)}>
          <SingBox x={1330} y={560} s={0.72 * pop(k('yen') - 0.5)} t={t} coin={coin} play={prog(t, k('sing'), 0.4)} label="SING-ALONG" />
          <g opacity={prog(t, k('sing'), 0.3)}><Tag x={1330} y={1000} text="sing along to a backing track" s={pop(k('sing'))} size={52} fill={C.fire2} /></g>
        </g>
      </g>
      <g opacity={B}>
        <rect width={W} height={H} fill="#16102a" />
        <Globe x={560} y={600} r={300} t={t} waves={1} spin={t * 0.1} />
        {[0, 1, 2, 3].map((i) => <Note key={i} x={300 + i * 180} y={250 - ((t * 0.6 + i * 0.25) % 1) * 120} s={1} o={0.9} fill={i % 2 ? '#9ee6ff' : C.fire2} />)}
        <Title x={1330} y={230} size={150} s={pop(k('today'))} fill={C.fire2}>KARAOKE</Title>
        <g opacity={prog(t, k('world'), 0.3)}><Tag x={1330} y={390} text="it conquered the world" s={pop(k('world'))} size={58} /></g>
        <g opacity={prog(t, k('never'), 0.3)}>
          <PatentDoc x={1150} y={760} s={0.5 * pop(k('never'))} rot={-6} title="PATENT" stamp={0} />
          <Mark x={1150} y={740} s={1.2 * pop(k('never') + 0.2)} />
          <Title x={1560} y={640} size={64} s={pop(k('never'))} fill={C.red} stroke="#fff" sw={10}>NEVER</Title>
          <Title x={1560} y={720} size={64} s={pop(k('never') + 0.1)} fill={C.red} stroke="#fff" sw={10}>PATENTED</Title>
        </g>
        <g opacity={prog(t, k('profited'), 0.3)}><Tag x={1560} y={880} text="never directly profited" s={pop(k('profited'))} size={50} fill={C.fire2} /></g>
      </g>
      <g opacity={Cc}>
        <rect width={W} height={H} fill="#e9c98f" />
        <PHFlag x={300} y={1000} s={1.1} t={t} />
        <Title x={1100} y={150} size={92} s={pop(k('meanwhile'))} fill={C.cream}>MEANWHILE...</Title>
        <g opacity={prog(t, k('teacher'), 0.3)}><Stick x={820} y={980} s={1.5} t={t} arms={[[60, -10], [20, 10]]} /><Tag x={820} y={430} text="a music teacher" s={pop(k('teacher'))} size={58} /></g>
        <g opacity={prog(t, k('ownmachine'), 0.3)}><SingBox x={1180} y={780} s={0.45 * pop(k('ownmachine'))} t={t} label="SING-ALONG" color="#2f5fa8" mic={false} /></g>
        <g opacity={prog(t, k('patent'), 0.3)}>
          <PatentDoc x={1620} y={600} s={0.75 * pop(k('patent'))} rot={5} title="PATENT" stamp={pop(k('patent') + 0.5)} />
          <Title x={1620} y={1000} size={70} s={pop(k('patent') + 0.2)} fill={C.red} stroke="#fff" sw={10}>HE GOT IT</Title>
        </g>
      </g>
      <g opacity={D}>
        <rect width={W} height={H} fill="#16102a" />
        <Halo x={-200 + 640 * prog(t, k('did') - 0.2, 1.3)} y={640} r={260} />
        <MJ x={-200 + 640 * prog(t, k('did') - 0.2, 1.3)} y={940} s={0.85} t={t} walk={t < k('did') + 1.1 && t > k('did') - 0.2 ? 1 : 0} pose={t > k('hear') ? 'point' : 'idle'} talk={talkAt(id, t)} />
        <Title x={1260} y={230} size={96} s={pop(k('did'))} fill={C.fire2}>DID A FILIPINO</Title>
        <Title x={1260} y={350} size={96} s={pop(k('did') + 0.15)} fill={C.red} stroke="#fff" sw={12}>INVENT KARAOKE?</Title>
        <g opacity={prog(t, k('answer'), 0.3)}><Tag x={1260} y={500} text="the answer for your next party argument" s={pop(k('answer'))} size={46} /></g>
        <g opacity={prog(t, k('hear'), 0.3)}>
          <SingScreen x={1260} y={760} s={0.6 * pop(k('hear'))} t={t} />
          <Title x={1260} y={1010} size={50} s={pop(k('hear') + 0.2)} fill={C.cream}>+ OUR OWN BACKING TRACK</Title>
        </g>
      </g>
    </Stage>
  );
};

/* ===================== INTRO ===================== */
export const Intro: React.FC = () => {
  const t = useT(); const pop = usePop(); const id = 'intro';
  return (
    <Stage frames={fr(id)} bg={C.terra} zoom={[1, 1.03]}>
      <Defs />
      <Stripes t={t} />
      <circle cx={560} cy={560} r={330} fill="#f0a35c" stroke={C.ink} strokeWidth={8} />
      <MJ x={560} y={900} s={1.25} t={t} pose="wave" talk={talkAt(id, t)} />
      <g transform={`translate(1310,420) scale(${pop(cue(id, 'name') - 1.6)})`}>
        <Title x={0} y={-90} size={150} fill={C.cream}>MJ SOUND</Title>
        <Title x={0} y={70} size={118} fill={C.fire2}>CHRONICLES</Title>
      </g>
      {Array.from({length: 22}).map((_, i) => {
        const h = 20 + Math.abs(Math.sin(t * 5 + i * 0.7)) * 90 * (0.4 + rnd(i) * 0.6);
        return <rect key={i} x={950 + i * 34} y={700 - h / 2} width={20} height={h} rx={10} fill={C.cream} stroke={C.ink} strokeWidth={4} opacity={prog(t, 0.6, 0.6)} />;
      })}
      <g opacity={prog(t, cue(id, 'tag'), 0.5)}>
        <text x={1310} y={850} fontFamily={FONT.hand} fontWeight={700} fontSize={78} textAnchor="middle" fill={C.cream} stroke={C.ink} strokeWidth={10} paintOrder="stroke">the stories behind the sounds</text>
      </g>
    </Stage>
  );
};

/* ===================== WORD ===================== */
export const Word: React.FC = () => {
  const t = useT(); const pop = usePop(); const id = 'word'; const k = (n: string) => cue(id, n); const vis = useVis(id);
  const A = vis('first', 'band'), B = vis('band');
  return (
    <Stage frames={fr(id)} bg="#1d1410" zoom={[1, 1.04]}>
      <Defs />
      <g opacity={A}>
        <rect width={W} height={H} fill="#e9c98f" />
        <Title x={960} y={130} size={80} s={pop(k('first'))} fill={C.ink} stroke={C.cream} sw={6}>FIRST, THE WORD</Title>
        <g opacity={prog(t, k('japanese'), 0.3)}><Tag x={960} y={260} text="it's Japanese" s={pop(k('japanese'))} size={56} /></g>
        <g opacity={prog(t, k('kara'), 0.3)}>
          <Panel x={620} y={520} w={560} h={230} s={pop(k('kara'))} fill={C.fire2}><Title x={0} y={10} size={140} fill={C.ink} stroke={C.fire2} sw={2}>KARA</Title></Panel>
          <g opacity={prog(t, k('empty'), 0.3)}><Tag x={620} y={730} text="= empty" s={pop(k('empty'))} size={70} rot={-3} /></g>
        </g>
        <g opacity={prog(t, k('oke'), 0.3)}>
          <Panel x={1300} y={520} w={560} h={230} s={pop(k('oke'))} fill="#9ee6ff"><Title x={0} y={10} size={140} fill={C.ink} stroke="#9ee6ff" sw={2}>OKE</Title></Panel>
          <g opacity={prog(t, k('orch'), 0.3)}><Tag x={1300} y={730} text="= orchestra" s={pop(k('orch'))} size={70} rot={3} /></g>
        </g>
        <g opacity={prog(t, k('emptyorch'), 0.3)}><Title x={960} y={940} size={110} s={pop(k('emptyorch'))} fill={C.red} stroke="#fff" sw={12}>"EMPTY ORCHESTRA"</Title></g>
      </g>
      <g opacity={B}>
        <Bar t={t} />
        <circle cx={960} cy={560} r={300} fill="url(#softglow)" opacity={0.6} />
        <Stick x={300} y={1000} s={1.1} t={t} arms={[[40, 60], [40, 60]]} /><Drum x={300} y={900} s={0.6} hit={Math.max(0, Math.sin(t * 8))} />
        <Stick x={560} y={1000} s={1.1} t={t} arms={[[60, 90], [40, 60]]} /><Fiddle x={600} y={780} s={0.6} rot={-30} />
        <Stick x={1600} y={1000} s={1.1} t={t} arms={[[60, 40], [60, 40]]} flip /><Horn x={1560} y={800} s={0.6} rot={10} />
        <Mic x={960} y={1000} s={0.9} label="♪" />
        <Title x={960} y={120} size={70} s={pop(k('band'))} fill={C.cream}>THE BAND IS THERE...</Title>
        <g opacity={prog(t, k('missing'), 0.3) * (1 - prog(t, k('you') - 0.2, 0.3))}><Tag x={960} y={260} text="...the singer is missing" s={pop(k('missing'))} size={60} fill={C.fire2} /></g>
        <g opacity={prog(t, k('you') - 0.1, 0.3)}>
          <Halo x={1180} y={660} r={170} fill="#ffd27a" />
          <MJ x={1180} y={940} s={0.7} t={t} pose="point" talk={talkAt(id, t)} />
          <Title x={960} y={270} size={90} s={pop(k('you'))} fill={C.red} stroke="#fff" sw={12}>THE SINGER IS YOU</Title>
        </g>
      </g>
    </Stage>
  );
};

/* ===================== NEGISHI ===================== */
export const Negishi: React.FC = () => {
  const t = useT(); const pop = usePop(); const id = 'negishi'; const k = (n: string) => cue(id, n); const vis = useVis(id);
  const A = vis('tokyo', 'colleague'), B = vis('colleague', 'sparko'), Cc = vis('sparko', 'never'), D = vis('never');
  const days = Math.min(3, Math.max(0, Math.floor((t - k('three')) / 0.3) + 1));
  return (
    <Stage frames={fr(id)} bg="#1d1410" zoom={[1, 1.04]}>
      <Defs />
      <g opacity={A}>
        <rect width={W} height={H} fill="url(#daySky)" />
        <rect x={0} y={880} width={W} height={200} fill="#b9a68a" stroke={C.ink} strokeWidth={6} />
        {[0, 1, 2, 3, 4].map((i) => <House key={i} x={980 + i * 200} y={890} w={170} h={220 + (i % 3) * 90} fill={['#e2c086', '#ddb784', '#f3e2bd'][i % 3]} />)}
        <JapanFlag x={160} y={900} s={0.9} t={t} />
        <DateCard x={600} y={260} top="TOKYO, JAPAN" big="1967" s={pop(k('tokyo')) * 0.8} />
        <g opacity={prog(t, k('name'), 0.3)}><Stick x={560} y={900} s={1.4} t={t} arms={[[20, 10], [30, 120]]} /><Tag x={560} y={500} text="Shigeichi Negishi" s={pop(k('name'))} size={60} /></g>
        <g opacity={prog(t, k('company'), 0.3)}><Tag x={1400} y={250} text="small electronics company" s={pop(k('company'))} size={54} rot={3} /></g>
        <g opacity={prog(t, k('eight'), 0.3)}>
          {[0, 1, 2].map((i) => <EightTrack key={i} x={1200 + i * 230} y={460} s={0.85 * pop(k('eight') + i * 0.12)} rot={(i - 1) * 6} label="8-track" />)}
        </g>
      </g>
      <g opacity={B}>
        <rect width={W} height={H} fill="#f3e2bd" />
        <rect x={0} y={900} width={W} height={180} fill="#ddb784" stroke={C.ink} strokeWidth={6} />
        <Singer x={420} y={960} s={1.3} t={t} />
        <g opacity={prog(t, k('criticized'), 0.3) * (1 - prog(t, k('asked') - 0.2, 0.3))}>
          <Stick x={900} y={960} s={1.3} t={t} arms={[[30, 140], [20, 10]]} flip />
          <Bubble x={1150} y={420} w={640} text="HIS SINGING? HMM..." s={pop(k('criticized'))} size={56} tail="l" />
          <Tag x={1150} y={600} text="a colleague criticized his singing" s={pop(k('criticized') + 0.2)} size={46} fill={C.fire2} />
        </g>
        <g opacity={prog(t, k('asked'), 0.3)}>
          <Stick x={1000} y={960} s={1.3} t={t} hat="helmet" flip arms={[[30, 60], [30, 60]]} />
          <Tag x={1000} y={400} text="his engineer" s={pop(k('asked'))} size={52} />
          <g opacity={prog(t, k('three'), 0.3)}>{[0, 1, 2].map((i) => <DayCard key={i} x={1340 + i * 190} y={300} n={i + 1} s={0.75} check={i < days} />)}</g>
          <g opacity={prog(t, k('cake'), 0.3)}><Bubble x={1460} y={620} w={740} text="PIECE OF CAKE, BOSS!" s={pop(k('cake'))} size={56} tail="l" fill={C.fire2} /></g>
        </g>
      </g>
      <g opacity={Cc}>
        <Stripes t={t} fill="#2b2a5c" stripe="#3a3a7a" />
        <SingBox x={520} y={560} s={0.85 * pop(k('sparko'))} t={t} label="SPARKO BOX" play={prog(t, k('coin'), 0.5)} coin={clamp((t - k('coin')) / 0.8)} />
        <g opacity={prog(t, k('coin'), 0.3)}><Tag x={520} y={1000} text="coin-operated" s={pop(k('coin'))} size={56} fill={C.fire2} /></g>
        <g opacity={prog(t, k('distributor'), 0.3)}>
          <Tag x={1350} y={170} text="one story says..." s={pop(k('distributor'))} size={50} />
          <Panel x={1350} y={430} w={760} h={250} s={pop(k('distributor') + 0.2)}>
            <Title x={0} y={-50} size={70} fill={C.ink} stroke={C.cream} sw={2}>"KARAOKE"?</Title>
            <text x={0} y={50} fontFamily={FONT.hand} fontWeight={700} fontSize={54} textAnchor="middle" dominantBaseline="middle" fill={C.ink}>a distributor said no</text>
          </Panel>
        </g>
        <g opacity={prog(t, k('coffin'), 0.3)}>
          <Coffin x={1100} y={820} s={0.8 * pop(k('coffin'))} />
          <Title x={1500} y={780} size={76} s={pop(k('coffin'))} fill={C.cream}>KANOKE</Title>
          <Title x={1500} y={880} size={60} s={pop(k('coffin') + 0.15)} fill={C.fire2}>= COFFIN</Title>
        </g>
      </g>
      <g opacity={D}>
        <rect width={W} height={H} fill="url(#darkBg)" />
        <PatentDoc x={600} y={560} s={0.9 * pop(k('never'))} rot={-5} title="PATENT" stamp={0} />
        <Mark x={600} y={540} s={2.2 * pop(k('never') + 0.25)} />
        <Title x={1340} y={330} size={90} s={pop(k('never'))} fill={C.red} stroke="#fff" sw={12}>NEVER PATENTED</Title>
        <g opacity={prog(t, k('closed'), 0.3)}><DateCard x={1340} y={680} top="BUSINESS CLOSED" big="1975" s={pop(k('closed')) * 0.85} rot={3} /></g>
      </g>
    </Stage>
  );
};

/* ===================== INOUE ===================== */
export const Inoue: React.FC = () => {
  const t = useT(); const pop = usePop(); const id = 'inoue'; const k = (n: string) => cue(id, n); const vis = useVis(id);
  const A = vis('meet', 'bars'), B = vis('bars', 'then'), Cc = vis('then');
  return (
    <Stage frames={fr(id)} bg="#1d1410" zoom={[1, 1.04]}>
      <Defs />
      <g opacity={A}>
        <Stripes t={t} />
        <Title x={960} y={120} size={86} s={pop(k('meet'))} fill={C.cream}>THE "FATHER OF KARAOKE"</Title>
        <Halo x={520} y={640} r={300} />
        <Stick x={520} y={980} s={1.6} t={t} arms={[[50, 70 + 30 * Math.sin(t * 10)], [50, 70 - 30 * Math.sin(t * 10)]]} />
        <Drum x={520} y={900} s={0.9} hit={Math.max(0, Math.sin(t * 10))} />
        <g opacity={prog(t, k('name'), 0.3)}><Tag x={520} y={300} text="Daisuke Inoue" s={pop(k('name'))} size={70} /></g>
        <g opacity={prog(t, k('born'), 0.3)}><DateCard x={1380} y={340} top="BORN" big="1940" s={pop(k('born')) * 0.7} rot={3} /></g>
        <g opacity={prog(t, k('drums'), 0.3) * (1 - prog(t, k('hit') - 0.3, 0.3))}><Tag x={1380} y={580} text="drums, from high school" s={pop(k('drums'))} size={54} /></g>
        <g opacity={prog(t, k('hit') - 0.1, 0.3)}><Bubble x={1340} y={600} w={900} text="ALL YOU HAVE TO DO IS HIT THEM" s={pop(k('hit'))} size={46} tail="l" fill={C.fire2} /></g>
        <g opacity={prog(t, k('read'), 0.3)}><Tag x={1380} y={820} text="never learned to read music" s={pop(k('read'))} size={54} rot={-2} /></g>
      </g>
      <g opacity={B}>
        <Bar t={t} />
        <Tag x={960} y={330} text="bars + clubs in Kobe, early 1970s" s={pop(k('bars'))} size={58} />
        <Stick x={560} y={840} s={1.3} t={t} arms={[[50, 70 + 30 * Math.sin(t * 10)], [50, 70 - 30 * Math.sin(t * 10)]]} />
        <Drum x={560} y={760} s={0.7} hit={Math.max(0, Math.sin(t * 10))} />
        <g opacity={prog(t, k('businessmen'), 0.3)}>
          {[0, 1].map((i) => <g key={i}><Singer x={1200 + i * 330} y={840} s={1.2} t={t + i} flip head="#f3e2bd" /><path d={`M ${1170 + i * 330} ${840 - 190 * 1.2} l 30 50 l 30 -50 Z`} fill={C.red} stroke={C.ink} strokeWidth={4} /></g>)}
          <Tag x={1360} y={480} text="businessmen who wanted to sing" s={pop(k('businessmen'))} size={50} fill={C.fire2} />
        </g>
      </g>
      <g opacity={Cc}>
        <rect width={W} height={H} fill="#e9c98f" />
        <DateCard x={400} y={230} top="KOBE" big="1971" s={pop(k('then')) * 0.7} />
        <g opacity={prog(t, k('steel'), 0.3)}>
          <Stick x={1450} y={980} s={1.4} t={t} flip arms={[[30, 10], [100, 20]]} head="#f3e2bd" />
          <Tag x={1450} y={560} text="steel company president" s={pop(k('steel'))} size={50} />
        </g>
        <g opacity={prog(t, k('trip'), 0.3) * (1 - prog(t, k('tape') - 0.3, 0.3))}><Bubble x={1280} y={300} w={920} text="PLAY ON OUR COMPANY TRIP!" s={pop(k('trip'))} size={44} tail="r" /></g>
        <Stick x={600} y={980} s={1.4} t={t} arms={t > k('couldnt') && t < k('tape') ? [[70, 95], [70, 95]] : [[20, 10], [20, 10]]} />
        <g opacity={prog(t, k('couldnt'), 0.3) * (1 - prog(t, k('tape') - 0.3, 0.3))}><Title x={600} y={480} size={76} s={pop(k('couldnt'))} fill={C.red} stroke="#fff" sw={10}>CAN'T GO!</Title></g>
        <g opacity={prog(t, k('tape') - 0.1, 0.3)}>
          <Cassette x={960} y={480} s={1.0 * pop(k('tape'))} rot={-6} label="backing music" spin={t * 0.8} />
          <path d="M 760 600 Q 960 720 1250 640" stroke={C.ink} strokeWidth={8} fill="none" strokeDasharray="20 14" />
        </g>
        <g opacity={prog(t, k('charm'), 0.3)}><Mark x={960} y={760} s={1.3 * pop(k('charm'))} ok /><Title x={960} y={900} size={76} s={pop(k('charm'))} fill={C.cream}>WORKED LIKE A CHARM</Title></g>
      </g>
    </Stage>
  );
};

/* ===================== JUKE ===================== */
export const Juke: React.FC = () => {
  const t = useT(); const pop = usePop(); const id = 'juke'; const k = (n: string) => cue(id, n); const vis = useVis(id);
  const A = vis('idea', 'friend'), B = vis('friend', 'eleven'), Cc = vis('eleven', 'hit'), D = vis('hit');
  const built = prog(t, k('name') - 0.3, 0.6);
  const parts: [string, number][] = [['stereo', 300], ['coinbox', 700], ['amp', 1100], ['mic', 1500]];
  const n11 = Math.min(11, Math.max(0, Math.floor((t - k('eleven')) / 0.12) + 1));
  return (
    <Stage frames={fr(id)} bg="#1d1410" zoom={[1, 1.04]}>
      <Defs />
      <g opacity={A}>
        <Stripes t={t} fill="#2b2a5c" stripe="#3a3a7a" />
        <Halo x={560} y={620} r={280} fill="#ffd27a" />
        <Stick x={560} y={960} s={1.5} t={t} arms={[[20, 10], [150, 30]]} />
        <g transform={`translate(560,${300 + wob(t, 0.8, 8)}) scale(${pop(k('idea'))})`}>
          <circle r={70} fill={C.fire2} stroke={C.ink} strokeWidth={7} /><rect x={-30} y={60} width={60} height={40} fill="#9aa1a8" stroke={C.ink} strokeWidth={6} />
          {Array.from({length: 8}).map((_, i) => <path key={i} d="M 0 -95 L 0 -125" stroke={C.fire2} strokeWidth={9} strokeLinecap="round" transform={`rotate(${i * 45})`} />)}
        </g>
        <g opacity={prog(t, k('machine'), 0.3)}><Title x={1300} y={380} size={70} s={pop(k('machine'))} fill={C.cream}>A MACHINE THAT PLAYS</Title><Title x={1300} y={470} size={70} s={pop(k('machine') + 0.1)} fill={C.cream}>THE BACKING TRACK</Title></g>
        <g opacity={prog(t, k('star'), 0.3)}><Title x={1300} y={680} size={96} s={pop(k('star'))} fill={C.fire2}>ANYONE = THE STAR</Title></g>
      </g>
      <g opacity={B}>
        <Bar t={t} />
        <g opacity={1 - built}>
          <g opacity={prog(t, k('stereo'), 0.3)}><EightTrack x={300} y={520} s={1.1 * pop(k('stereo'))} label="8-track" /><Tag x={300} y={720} text="8-track car stereo" s={pop(k('stereo'))} size={44} /></g>
          <g opacity={prog(t, k('coinbox'), 0.3)}><Panel x={700} y={520} w={180} h={200} s={pop(k('coinbox'))} fill="#cfc6b0"><rect x={-12} y={-60} width={24} height={60} rx={8} fill="#111" /></Panel><Tag x={700} y={720} text="coin box" s={pop(k('coinbox'))} size={44} /></g>
          <g opacity={prog(t, k('amp'), 0.3)}><Panel x={1100} y={520} w={220} h={240} s={pop(k('amp'))} fill="#3a3a44"><circle r={70} fill="#55556a" stroke={C.ink} strokeWidth={6} /></Panel><Tag x={1100} y={720} text="amplifier" s={pop(k('amp'))} size={44} /></g>
          <g opacity={prog(t, k('mic'), 0.3)}><HandMic x={1500} y={600} s={1.1 * pop(k('mic'))} rot={10} /><Tag x={1500} y={720} text="+ microphone" s={pop(k('mic'))} size={44} fill={C.fire2} /></g>
        </g>
        <g opacity={built}>
          <SingBox x={820} y={540} s={0.9 * pop(k('name') - 0.3)} t={t} label="8 JUKE" play={built} />
          <Title x={1500} y={400} size={110} s={pop(k('name'))} fill={C.fire2}>"8 JUKE"</Title>
          <Tag x={1500} y={560} text="built by a friend" s={pop(k('name') + 0.2)} size={52} />
        </g>
        <g opacity={prog(t, k('friend'), 0.3) * (1 - built)}><Title x={960} y={170} size={76} s={pop(k('friend'))} fill={C.cream}>A FRIEND BUILT IT</Title></g>
      </g>
      <g opacity={Cc}>
        <rect width={W} height={H} fill="#e9c98f" />
        <Title x={960} y={110} size={80} s={pop(k('eleven'))} fill={C.ink} stroke={C.cream} sw={6}>11 MACHINES</Title>
        {Array.from({length: 11}).map((_, i) => (
          <g key={i} opacity={i < n11 ? 1 : 0}><SingBox x={260 + (i % 6) * 280 + (Math.floor(i / 6) ? 140 : 0)} y={400 + Math.floor(i / 6) * 300} s={0.32} t={t + i} label="8 JUKE" mic={false} play={prog(t, k('yen'), 0.5)} /></g>
        ))}
        <g opacity={prog(t, k('rented'), 0.3)}><Tag x={700} y={960} text="rented to bars around Kobe" s={pop(k('rented'))} size={54} /></g>
        <g opacity={prog(t, k('yen'), 0.3)}><Panel x={1520} y={960} w={460} h={130} s={pop(k('yen'))} fill={C.fire2}><Title x={0} y={4} size={60} fill={C.ink} stroke={C.fire2} sw={2}>¥100 / SONG</Title></Panel></g>
      </g>
      <g opacity={D}>
        <Bar t={t} />
        {[0, 1, 2, 3, 4].map((i) => <Singer key={i} x={260 + i * 350} y={980 - (i % 2) * 40} s={1.05} t={t + i * 0.4} flip={i > 2} head={i % 2 ? '#f3e2bd' : C.cream} />)}
        <Title x={960} y={300} size={110} s={pop(k('hit'))} fill={C.fire2}>A HIT!</Title>
        <g opacity={prog(t, k('trend'), 0.3)}><Title x={960} y={450} size={86} s={pop(k('trend'))} fill={C.cream}>A TREND WAS BORN</Title></g>
      </g>
    </Stage>
  );
};
