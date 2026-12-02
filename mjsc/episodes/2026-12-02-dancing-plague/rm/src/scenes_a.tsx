import React from 'react';
import {C, FONT, W, H, Stage, Defs, MJ, Stick, Title, Tag, Note, Burst, Mark, Flame, cue, useT, usePop, prog, clamp, wob, talkAt, rnd, sceneById} from './lib';
import {DateCard, Bubble, Street, Timber, Dancer, RedShoe, Pipe, Drum, Fiddle, Horn, Wagon, Chapel, Rye, Book} from './art';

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
/** a crowd of dancers, n visible, centred row(s) */
export const Crowd: React.FC<{t: number; n: number; y?: number; s?: number; x0?: number; x1?: number; rows?: number; o?: number}> = ({t, n, y = 980, s = 0.75, x0 = 120, x1 = 1800, rows = 2, o = 1}) => {
  const per = Math.ceil(n / rows);
  const out: React.ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const r = Math.floor(i / per), c = i % per;
    const x = x0 + ((c + (r % 2) * 0.5) / Math.max(1, per - 0.5)) * (x1 - x0);
    out.push(<Dancer key={i} x={x} y={y - r * 120} s={s * (1 - r * 0.15)} t={t} ph={rnd(i) * 6} speed={1.1 + rnd(i + 3) * 0.6} dress={rnd(i + 7) > 0.5 ? ['#3b6fb6', '#6f9a4a', '#c4572e', '#9c6b3c'][i % 4] : undefined} scarf={rnd(i + 7) > 0.5} />);
  }
  return <g opacity={o}>{out.reverse()}</g>;
};
const Sun: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 70}) => (
  <g transform={`translate(${x},${y})`}>
    {Array.from({length: 12}).map((_, i) => <path key={i} d={`M 0 ${-r - 14} L 0 ${-r - 44}`} stroke={C.gold} strokeWidth={10} strokeLinecap="round" transform={`rotate(${i * 30})`} />)}
    <circle r={r} fill={C.fire2} stroke={C.ink} strokeWidth={7} />
  </g>
);

/* ===================== HOOK ===================== */
export const Hook: React.FC = () => {
  const t = useT(); const pop = usePop(); const id = 'hook'; const k = (n: string) => cue(id, n); const vis = useVis(id);
  const A = vis('date', 'days'), B = vis('days', 'plan'), Cc = vis('plan', 'stick'), D = vis('stick');
  const nDance = Math.round(1 + 13 * clamp((t - k('month')) / 2.5));
  const count = Math.max(1, Math.round(400 * clamp((t - k('month')) / (k('four') - k('month') + 0.8))));
  return (
    <Stage frames={fr(id)} bg="#1d1410" zoom={[1, 1.06]}>
      <Defs />
      <g opacity={A}>
        <Street t={t} />
        <DateCard x={360} y={190} top="STRASBOURG" big="14 JULY 1518" s={pop(k('date')) * 0.85} />
        <g opacity={prog(t, k('woman'), 0.3)}><Dancer x={960} y={960} s={1.5} t={t} speed={t > k('dance') ? 1.4 : 0.15} dress="#3b6fb6" scarf /></g>
        <g opacity={prog(t, k('nomusic'), 0.3)}><Tag x={1450} y={520} text="no music" s={pop(k('nomusic'))} size={64} rot={4} /></g>
        <g opacity={prog(t, k('noreason'), 0.3)}><Tag x={470} y={520} text="no reason anyone could see" s={pop(k('noreason'))} size={52} rot={-3} /></g>
      </g>
      <g opacity={B}>
        <Street t={t} sky="url(#duskSky)" />
        <Crowd t={t} n={nDance} />
        <g opacity={1 - prog(t, k('month') - 0.3, 0.3)}><Title x={960} y={200} size={120} s={pop(k('days'))} fill={C.fire2}>FOR DAYS...</Title></g>
        <g opacity={prog(t, k('month') - 0.2, 0.3)}>
          <rect x={560} y={90} width={800} height={260} rx={30} fill={C.red} stroke={C.ink} strokeWidth={8} />
          <text x={960} y={130} fontFamily={FONT.title} fontSize={40} textAnchor="middle" dominantBaseline="middle" fill="#fff">WITHIN A MONTH</text>
          <Title x={960} y={240} size={150}>{'~' + count}</Title>
        </g>
        <g opacity={prog(t, k('chron'), 0.3)}><Tag x={1560} y={420} text="by one chronicle's count" s={pop(k('chron'))} size={46} rot={4} /></g>
      </g>
      <g opacity={Cc}>
        <rect width={W} height={H} fill={C.terra} />
        {Array.from({length: 18}).map((_, i) => <rect key={i} x={-200 + i * 140 + (t * 30) % 140} y={0} width={60} height={H} fill="#d2683c" opacity={0.35} transform="skewX(-20)" />)}
        <Title x={960} y={170} size={110} s={pop(k('plan'))} fill={C.cream}>THE CITY'S PLAN?</Title>
        <g opacity={prog(t, k('band'), 0.2)}>
          <Burst x={960} y={520} s={1.25 * pop(k('band'))} text="HIRE A BAND" />
          <Drum x={330} y={820} s={1.1 * pop(k('band') + 0.2)} hit={Math.max(0, Math.sin(t * 9))} />
          <Pipe x={960} y={900} s={1.2 * pop(k('band') + 0.3)} rot={-8} />
          <Fiddle x={1600} y={800} s={1.1 * pop(k('band') + 0.4)} rot={20} />
        </g>
      </g>
      <g opacity={D}>
        <rect width={W} height={H} fill="#16102a" />
        <Halo x={-200 + 640 * prog(t, k('stick') - 0.2, 1.3)} y={640} r={260} />
        <MJ x={-200 + 640 * prog(t, k('stick') - 0.2, 1.3)} y={940} s={0.85} t={t} walk={t < k('stick') + 1.1 && t > k('stick') - 0.2 ? 1 : 0} pose={t > k('hear') ? 'point' : 'idle'} talk={talkAt(id, t)} />
        <g opacity={prog(t, k('death'), 0.3)}><Title x={1260} y={260} size={92} s={pop(k('death'))} fill={C.fire2}>DID THEY REALLY</Title><Title x={1260} y={380} size={92} s={pop(k('death') + 0.15)} fill={C.red} stroke="#fff" sw={12}>DANCE TO DEATH?</Title></g>
        <g opacity={prog(t, k('hear'), 0.3)}>
          <Drum x={1060} y={760} s={0.8 * pop(k('hear'))} hit={Math.max(0, Math.sin(t * 9))} />
          <Pipe x={1460} y={720} s={0.9 * pop(k('hear') + 0.15)} rot={-20} />
          <Title x={1240} y={960} size={54} s={pop(k('hear') + 0.2)} fill={C.cream}>+ OUR RECREATION OF THE MUSIC</Title>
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
      <rect width={W} height={H} fill={C.terra} />
      {Array.from({length: 18}).map((_, i) => <rect key={i} x={-200 + i * 140 + (t * 30) % 140} y={0} width={60} height={H} fill="#d2683c" opacity={0.35} transform="skewX(-20)" />)}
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

/* ===================== TROFFEA ===================== */
export const Troffea: React.FC = () => {
  const t = useT(); const pop = usePop(); const id = 'troffea'; const k = (n: string) => cue(id, n); const vis = useVis(id);
  const A = vis('where', 'woman'), B = vis('woman', 'husband'), Cc = vis('husband', 'week'), D = vis('week');
  const collapsed = t > k('collapses') + 0.4 && t < k('next');
  const days = Math.min(6, Math.floor((t - k('week')) / 0.35) + 1);
  return (
    <Stage frames={fr(id)} bg="#1d1410" zoom={[1, 1.05]}>
      <Defs />
      <g opacity={A}>
        <rect width={W} height={H} fill="#e9c98f" />
        <path d="M 760 120 Q 900 260 840 420 Q 780 600 900 760 Q 1000 900 960 1080" stroke="#3e93a0" strokeWidth={40} fill="none" opacity={0.7} />
        <text x={1010} y={900} fontFamily={FONT.hand} fontWeight={700} fontSize={50} fill={C.seaD} transform="rotate(-70 1010 900)">Rhine</text>
        <circle cx={870} cy={560} r={26} fill={C.red} stroke={C.ink} strokeWidth={6} />
        <DateCard x={480} y={300} top="STRASBOURG" big="SUMMER 1518" s={pop(k('where')) * 0.85} />
        <g opacity={prog(t, k('france'), 0.3)}><Tag x={1420} y={420} text="today: France" s={pop(k('france'))} size={64} rot={3} /></g>
        <g opacity={prog(t, k('empire'), 0.3)}><Tag x={1420} y={640} text="then: Holy Roman Empire" s={pop(k('empire'))} size={56} rot={-2} fill={C.fire2} /></g>
      </g>
      <g opacity={B}>
        <Street t={t} />
        <Dancer x={960} y={960} s={1.6} t={t} speed={t > k('twists') ? 1.5 : 0.2} dress="#3b6fb6" scarf />
        <Tag x={960} y={230} text="Frau Troffea" s={pop(k('woman'))} size={72} />
        <g opacity={prog(t, k('happy'), 0.3) * (1 - prog(t, k('twists') - 0.2, 0.3))}><Bubble x={1450} y={460} w={560} text="NOT A HAPPY DANCE" s={pop(k('happy'))} size={46} tail="l" /></g>
        {[['twists', 'twists'], ['twirls', 'twirls'], ['shakes', 'shakes']].map(([tx, c], i) => (
          <g key={c} opacity={prog(t, k(c), 0.2)}><Tag x={380 + (i % 2) * 1160} y={440 + i * 150} text={tx} s={pop(k(c))} size={60} rot={(i - 1) * 5} fill={i === 2 ? C.fire2 : C.paper} /></g>
        ))}
        <g opacity={prog(t, k('stop1'), 0.3)}><Title x={960} y={110} size={86} s={pop(k('stop1'))} fill={C.red} stroke="#fff" sw={10}>SHE CAN'T STOP</Title></g>
      </g>
      <g opacity={Cc}>
        <Street t={t} sky={t > k('next') ? 'url(#daySky)' : 'url(#duskSky)'} />
        <Stick x={520} y={980} s={1.3} t={t} arms={[[110, 30], [110, 30]]} />
        <Bubble x={560} y={380} w={440} text="PLEASE STOP!" s={pop(k('husband'))} size={52} tail="l" />
        {collapsed
          ? <g transform="translate(1180,960) rotate(80)"><Dancer x={0} y={0} s={1.4} t={0.2} speed={0} dress="#3b6fb6" scarf /></g>
          : <Dancer x={1200} y={980} s={1.4} t={t} speed={1.4} dress="#3b6fb6" scarf />}
        <g opacity={prog(t, k('collapses'), 0.3) * (1 - prog(t, k('next') - 0.2, 0.3))}><Title x={1300} y={300} size={90} s={pop(k('collapses'))} fill={C.cream}>COLLAPSED...</Title></g>
        <g opacity={prog(t, k('next') - 0.1, 0.3)}>
          <Sun x={1650} y={170} r={60} />
          <Title x={1150} y={190} size={84} s={pop(k('next'))} fill={C.cream}>THE NEXT DAY</Title>
          <g opacity={prog(t, k('feet'), 0.3)}><Tag x={1200} y={340} text="on swollen, bloody feet" s={pop(k('feet'))} size={54} fill={C.fire2} /></g>
          <g opacity={prog(t, k('again'), 0.3)}><Title x={1200} y={1010} size={70} s={pop(k('again'))} fill={C.red} stroke="#fff" sw={10}>AGAIN</Title></g>
        </g>
      </g>
      <g opacity={D}>
        <rect width={W} height={H} fill="url(#darkBg)" />
        <Title x={960} y={200} size={130} s={pop(k('week'))} fill={C.fire2}>NEARLY A WEEK</Title>
        {Array.from({length: 7}).map((_, i) => (
          <g key={i} transform={`translate(${330 + i * 210},560)`}>
            <rect x={-85} y={-110} width={170} height={220} rx={16} fill={C.paper} stroke={C.ink} strokeWidth={6} />
            <rect x={-85} y={-110} width={170} height={56} rx={16} fill={C.red} stroke={C.ink} strokeWidth={6} />
            <text x={0} y={-80} fontFamily={FONT.title} fontSize={28} textAnchor="middle" dominantBaseline="middle" fill="#fff">DAY</text>
            <text x={0} y={30} fontFamily={FONT.title} fontSize={80} textAnchor="middle" dominantBaseline="middle" fill={C.ink}>{i + 1}</text>
            {i < days && i < 6 && <Mark x={0} y={20} s={0.75} />}
          </g>
        ))}
        <Dancer x={960} y={1020} s={0.9} t={t} speed={1.2} dress="#3b6fb6" scarf />
      </g>
    </Stage>
  );
};

/* ===================== SPREAD ===================== */
export const Spread: React.FC = () => {
  const t = useT(); const pop = usePop(); const id = 'spread'; const k = (n: string) => cue(id, n); const vis = useVis(id);
  const A = vis('something', 'careful'), B = vis('careful', 'either'), Cc = vis('either');
  const n = t < k('others') ? 1 : t < k('thirty') ? 1 + Math.round(5 * clamp((t - k('others')) / 2)) : t < k('four') ? 6 + Math.round(6 * clamp((t - k('thirty')) / 2)) : 12 + Math.round(10 * clamp((t - k('four')) / 2));
  const num = Math.round(30 + 370 * clamp((t - k('month')) / (k('four') - k('month') + 0.8)));
  return (
    <Stage frames={fr(id)} bg="#1d1410" zoom={[1, 1.05]}>
      <Defs />
      <g opacity={A}>
        <Street t={t} sky="url(#duskSky)" />
        <Crowd t={t} n={n} />
        <g opacity={1 - prog(t, k('firstweek') - 0.3, 0.3)}><Title x={960} y={180} size={96} s={pop(k('something'))} fill={C.cream}>SOMETHING STRANGER...</Title></g>
        <g opacity={prog(t, k('others'), 0.3) * (1 - prog(t, k('firstweek') - 0.3, 0.3))}><Tag x={960} y={330} text="others start dancing too" s={pop(k('others'))} size={60} /></g>
        <g opacity={prog(t, k('firstweek') - 0.2, 0.3)}>
          <rect x={560} y={70} width={800} height={280} rx={30} fill={C.red} stroke={C.ink} strokeWidth={8} />
          <text x={960} y={115} fontFamily={FONT.title} fontSize={40} textAnchor="middle" dominantBaseline="middle" fill="#fff">{t < k('month') ? 'END OF WEEK ONE' : 'WITHIN A MONTH'}</text>
          <Title x={960} y={230} size={150}>{(t < k('month') ? '30+' : '~' + num)}</Title>
        </g>
        <g opacity={prog(t, k('chronicle'), 0.3)}><Tag x={1600} y={430} text="a family chronicle" s={pop(k('chronicle'))} size={50} rot={4} /></g>
      </g>
      <g opacity={B}>
        <rect width={W} height={H} fill="#e9c98f" />
        <Title x={960} y={170} size={96} s={pop(k('careful'))} fill={C.ink} stroke={C.cream} sw={4}>MODERN HISTORIANS SAY</Title>
        <g opacity={prog(t, k('fifty'), 0.3)}>
          <rect x={360} y={470} width={1200} height={70} rx={35} fill={C.cream} stroke={C.ink} strokeWidth={7} />
          <rect x={360} y={470} width={1200 * prog(t, k('fifty'), 1.4)} height={70} rx={35} fill={C.terra} stroke={C.ink} strokeWidth={7} />
          <Title x={360} y={640} size={110} s={pop(k('fifty'))} fill={C.cream}>50</Title>
          <Title x={1560} y={640} size={110} s={pop(k('fifty') + 0.6)} fill={C.cream}>400</Title>
          <Title x={960} y={360} size={70} s={pop(k('fifty') + 0.3)} fill={C.fire2}>SOMEWHERE BETWEEN</Title>
        </g>
        <Crowd t={t} n={8} y={1040} s={0.5} x0={500} x1={1420} rows={1} />
      </g>
      <g opacity={Cc}>
        <Street t={t} />
        <Crowd t={t} n={6} y={980} s={0.85} x0={600} x1={1320} rows={1} />
        {[0, 1, 2, 3].map((i) => <Stick key={i} x={[140, 360, 1560, 1780][i]} y={1000} s={0.95} t={t} arms={[[20, 140], [20, 10]]} flip={i > 1} />)}
        {[0, 1, 2, 3].map((i) => <Title key={i} x={[140, 360, 1560, 1780][i]} y={640 + wob(t, 0.8, 10, i)} size={90} fill={C.fire2} s={pop(k('nobody') + i * 0.1)}>?</Title>)}
        <g opacity={prog(t, k('watching'), 0.3)}><Title x={960} y={170} size={84} s={pop(k('watching'))} fill={C.cream}>A WHOLE CITY WATCHING</Title></g>
        <g opacity={prog(t, k('nobody'), 0.3)}><Title x={960} y={300} size={90} s={pop(k('nobody'))} fill={C.red} stroke="#fff" sw={12}>NOBODY KNOWS WHY</Title></g>
      </g>
    </Stage>
  );
};

/* ===================== CONTEXT ===================== */
const Icon: React.FC<{kind: string; t: number}> = ({kind, t}) => {
  if (kind === 'famine') return <g><ellipse cx={0} cy={20} rx={90} ry={30} fill="#d9c9a0" stroke={C.ink} strokeWidth={6} /><path d="M -70 10 Q 0 50 70 10" stroke={C.ink} strokeWidth={5} fill="none" /><Rye x={-20} y={40} s={0.35} rot={-50} /></g>;
  if (kind === 'floods') return <g>{[0, 1, 2].map((i) => <path key={i} d={`M -90 ${-30 + i * 34} q 22 -16 45 0 t 45 0 t 45 0 t 45 0`} stroke="#3e93a0" strokeWidth={12} fill="none" strokeLinecap="round" transform={`translate(${wob(t, 0.6, 8, i)},0)`} />)}</g>;
  if (kind === 'disease') return <g><circle r={60} fill="#8fae5a" stroke={C.ink} strokeWidth={6} />{Array.from({length: 8}).map((_, i) => <circle key={i} cx={Math.cos(i * 0.8) * 76} cy={Math.sin(i * 0.8) * 76} r={14} fill="#8fae5a" stroke={C.ink} strokeWidth={5} />)}</g>;
  return <g transform="translate(0,-10)"><circle r={60} fill={C.fire2} stroke={C.ink} strokeWidth={6} /><Flame x={0} y={80} s={0.4} t={t} /></g>;
};
export const Context: React.FC = () => {
  const t = useT(); const pop = usePop(); const id = 'context'; const k = (n: string) => cue(id, n); const vis = useVis(id);
  const A = vis('felt', 'vitus'), B = vis('vitus');
  return (
    <Stage frames={fr(id)} bg="#1d1410" zoom={[1, 1.04]}>
      <Defs />
      <g opacity={A}>
        <rect width={W} height={H} fill="url(#darkBg)" />
        <Title x={960} y={150} size={96} s={pop(k('felt'))} fill={C.fire2}>WHAT 1518 FELT LIKE</Title>
        {([[['3 YEARS OF', 'FAMINE'], 'famine'], [['FLOODS'], 'floods'], [['DISEASE'], 'disease'], [['A BRUTALLY', 'HOT SUMMER'], 'hot']] as [string[], string][]).map(([tx, c], i) => (
          <g key={c} opacity={prog(t, k(c), 0.2)}>
            <Panel x={270 + i * 460} y={520} w={410} h={420} rot={(i % 2 ? 2 : -2)} s={pop(k(c))}>
              <g transform="translate(0,-60)"><Icon kind={c} t={t} /></g>
              {tx.map((ln, j) => <Title key={j} x={0} y={tx.length > 1 ? 105 + j * 56 : 130} size={46} fill={C.ink} stroke={C.cream} sw={2}>{ln}</Title>)}
            </Panel>
          </g>
        ))}
        <g opacity={prog(t, k('hungry'), 0.3)}><Tag x={960} y={900} text="hungry, sick and scared" s={pop(k('hungry'))} size={64} /></g>
      </g>
      <g opacity={B}>
        <rect width={W} height={H} fill="#2b2a5c" />
        <circle cx={600} cy={540} r={420} fill="url(#softglow)" opacity={0.6} />
        <circle cx={600} cy={300} r={80} fill="none" stroke={C.gold} strokeWidth={14} />
        <Stick x={600} y={900} s={2.0} t={t} arms={[[60, -10], [60, -10]]} />
        <Tag x={600} y={980} text="Saint Vitus" s={pop(k('vitus'))} size={66} />
        <g opacity={prog(t, k('curse'), 0.3)}>
          <Bubble x={1340} y={360} w={760} text="A DANCING CURSE?!" s={pop(k('curse'))} size={60} tail="l" fill={C.fire2} />
          <Crowd t={t} n={5} y={900} s={0.7} x0={1050} x1={1700} rows={1} />
        </g>
      </g>
    </Stage>
  );
};
