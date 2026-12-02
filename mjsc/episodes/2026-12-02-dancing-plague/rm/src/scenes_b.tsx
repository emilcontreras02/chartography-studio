import React from 'react';
import {C, FONT, W, H, Stage, Defs, MJ, Stick, Title, Tag, Note, Burst, Mark, Flame, cue, useT, usePop, prog, clamp, wob, talkAt, rnd} from './lib';
import {DateCard, Bubble, Street, Timber, Dancer, RedShoe, Pipe, Drum, Fiddle, Horn, Wagon, Chapel, Rye, Book, Mic} from './art';
import {fr, useVis, Halo, Panel, Crowd} from './scenes_a';
import mcue from './music_cue.json';

/** wooden stage platform with musicians */
const Band: React.FC<{t: number; x: number; y: number; s?: number; show?: number[]; hit?: number}> = ({t, x, y, s = 1, show = [1, 1, 1, 1], hit = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-560} y={-20} width={1120} height={70} fill="#9c6b3c" stroke={C.ink} strokeWidth={7} />
    {[-480, -160, 160, 480].map((cx) => <rect key={cx} x={cx - 14} y={50} width={28} height={90} fill="#6b4a2b" stroke={C.ink} strokeWidth={5} />)}
    {show[0] > 0 && <g opacity={show[0]}><Stick x={-420} y={-20} s={0.9} t={t} arms={[[60, 40], [70, -30]]} /><Drum x={-330} y={-130} s={0.55} hit={hit} /></g>}
    {show[1] > 0 && <g opacity={show[1]}><Stick x={-140} y={-20} s={0.9} t={t} arms={[[120, 40], [110, -60]]} /><Fiddle x={-110} y={-230} s={0.55} rot={-60} /></g>}
    {show[2] > 0 && <g opacity={show[2]}><Stick x={140} y={-20} s={0.9} t={t} arms={[[100, -40], [100, -40]]} /><Pipe x={230} y={-230} s={0.5} rot={20} /></g>}
    {show[3] > 0 && <g opacity={show[3]}><Stick x={420} y={-20} s={0.9} t={t} arms={[[100, -40], [100, -40]]} /><Horn x={520} y={-220} s={0.55} rot={-15} /></g>}
  </g>
);
const beatHit = (t: number, bpm = 120) => Math.pow(1 - ((t * bpm) / 60) % 1, 4);

/* ===================== PLAN ===================== */
export const Plan: React.FC = () => {
  const t = useT(); const pop = usePop(); const id = 'plan'; const k = (n: string) => cue(id, n); const vis = useVis(id);
  const A = vis('doctors', 'council'), B = vis('council', 'pay'), Cc = vis('pay', 'think'), D = vis('think');
  return (
    <Stage frames={fr(id)} bg="#1d1410" zoom={[1, 1.04]}>
      <Defs />
      <g opacity={A}>
        <rect width={W} height={H} fill="#e9c98f" />
        {[0, 1, 2].map((i) => <g key={i}><Stick x={260 + i * 200} y={980} s={1.2} t={t} hat="crown" arms={[[30, 40], [i === 1 ? 120 : 30, i === 1 ? -10 : 40]]} /></g>)}
        <Tag x={460} y={420} text="the doctors" s={pop(k('doctors'))} size={60} />
        <g opacity={prog(t, k('natural'), 0.3) * (1 - prog(t, k('cure') - 0.3, 0.3))}>
          <Bubble x={1250} y={300} w={820} text="A NATURAL DISEASE" s={pop(k('natural'))} size={56} tail="l" />
          <g opacity={prog(t, k('blood'), 0.3)}>
            <Panel x={1250} y={640} w={700} h={260} s={pop(k('blood'))} fill={C.fire2}>
              <Flame x={-230} y={90} s={0.7} t={t} />
              <Title x={80} y={0} size={70} fill={C.red} stroke={C.ink} sw={8}>OVERHEATED</Title>
              <Title x={80} y={80} size={60} fill={C.ink} stroke={C.fire2} sw={2}>BLOOD</Title>
            </Panel>
          </g>
        </g>
        <g opacity={prog(t, k('cure') - 0.2, 0.3)}>
          <Title x={1250} y={220} size={90} s={pop(k('cure'))} fill={C.cream}>THE CURE?</Title>
          <g opacity={prog(t, k('more'), 0.2)}><Burst x={1250} y={560} s={1.0 * pop(k('more'))} text="MORE DANCING" /></g>
          <g opacity={prog(t, k('danceit'), 0.3)}><Tag x={1250} y={900} text="dance it out!" s={pop(k('danceit'))} size={72} fill={C.fire2} /></g>
        </g>
      </g>
      <g opacity={B}>
        <rect width={W} height={H} fill="url(#daySky)" />
        <rect y={820} width={W} height={260} fill="#b9a68a" />
        <Title x={960} y={110} size={84} s={pop(k('council'))} fill={C.ink} stroke={C.cream} sw={6}>THE COUNCIL'S ORDERS</Title>
        <Timber x={330} y={820} w={340} h={300} /><g opacity={prog(t, k('carpenters'), 0.3)}><Tag x={330} y={300} text="carpenters' hall" s={pop(k('carpenters'))} size={46} /></g>
        <Timber x={800} y={820} w={340} h={300} fill="#f6d6c2" roof="#8c3a24" /><g opacity={prog(t, k('tanners'), 0.3)}><Tag x={800} y={300} text="tanners' hall" s={pop(k('tanners'))} size={46} rot={3} /></g>
        <g opacity={prog(t, k('floors'), 0.3) * (1 - prog(t, k('stages') - 0.3, 0.3))}><Title x={565} y={950} size={80} s={pop(k('floors'))} fill={C.fire2}>= DANCE FLOORS</Title></g>
        <g opacity={prog(t, k('stages'), 0.3)}>
          <Band t={t} x={1480} y={760} s={0.62} show={[0, 0, 0, 0]} />
          <Title x={1480} y={420} size={80} s={pop(k('stages'))} fill={C.cream}>+ STAGES</Title>
          <g opacity={prog(t, k('horse'), 0.3)}><Tag x={1480} y={560} text="horse market" s={pop(k('horse'))} size={50} rot={-3} /></g>
          <g opacity={prog(t, k('grain'), 0.3)}><Tag x={1480} y={960} text="grain market" s={pop(k('grain'))} size={50} rot={3} /></g>
        </g>
      </g>
      <g opacity={Cc}>
        <Street t={t} />
        <Band t={t} x={960} y={640} s={0.95} hit={beatHit(t)} show={[prog(t, k('drums') - 0.1, 0.3), prog(t, k('fiddles') - 0.1, 0.3), prog(t, k('pipes') - 0.1, 0.3), prog(t, k('horns') - 0.1, 0.3)]} />
        <Title x={960} y={110} size={84} s={pop(k('pay'))} fill={C.fire2}>DOZENS OF MUSICIANS</Title>
        {[['drums', 'drums'], ['fiddles', 'fiddles'], ['pipes', 'pipes'], ['horns', 'horns']].map(([tx, c], i) => (
          <g key={c} opacity={prog(t, k(c), 0.2)}><Tag x={560 + i * 266} y={250} text={tx} s={pop(k(c))} size={46} rot={(i % 2 ? 3 : -3)} /></g>
        ))}
        <g opacity={prog(t, k('healthy'), 0.3)}>
          <Crowd t={t} n={7} y={1040} s={0.55} x0={200} x1={1720} rows={1} />
          <Tag x={1660} y={560} text="+ healthy dancers" s={pop(k('healthy'))} size={48} rot={4} fill={C.fire2} />
        </g>
      </g>
      <g opacity={D}>
        <rect width={W} height={H} fill={C.terra} />
        {Array.from({length: 8}).map((_, i) => <Note key={i} x={900 + rnd(i) * 900} y={260 + rnd(i + 3) * 600 - ((t * 60) % 80)} s={1.1} o={0.7} fill={i % 2 ? C.fire2 : C.cream} double={i % 3 === 0} />)}
        <Halo x={420} y={640} r={280} />
        <MJ x={420} y={940} s={1.0} t={t} pose={t > k('party') ? 'shock' : 'think'} talk={talkAt(id, t)} />
        <Title x={1260} y={360} size={80} s={pop(k('think'))} fill={C.cream}>THE MEDICAL PLAN</Title>
        <g opacity={prog(t, k('party'), 0.3)}><Title x={1260} y={560} size={110} s={pop(k('party'))} fill={C.fire2}>WAS A PARTY</Title></g>
      </g>
    </Stage>
  );
};

/* ===================== BACKFIRE ===================== */
export const Backfire: React.FC = () => {
  const t = useT(); const pop = usePop(); const id = 'backfire'; const k = (n: string) => cue(id, n); const vis = useVis(id);
  const A = vis('backfires', 'reverses'), B = vis('reverses', 'brant'), Cc = vis('brant');
  return (
    <Stage frames={fr(id)} bg="#1d1410" zoom={[1, 1.04]}>
      <Defs />
      <g opacity={A}>
        <Street t={t} sky="url(#fireSky)" />
        <Crowd t={t} n={Math.round(6 + 14 * clamp((t - k('crowds')) / 2))} y={1000} s={0.7} />
        <Burst x={960} y={260} s={1.05 * pop(k('backfires'))} text="BACKFIRE!" />
        <g opacity={prog(t, k('badly'), 0.3) * (1 - prog(t, k('proof') - 0.3, 0.3))}><Tag x={1500} y={520} text="badly." s={pop(k('badly'))} size={66} rot={5} /></g>
        <g opacity={prog(t, k('proof'), 0.3)}><Tag x={960} y={520} text="proof Saint Vitus is angry!" s={pop(k('proof'))} size={60} fill={C.fire2} /></g>
      </g>
      <g opacity={B}>
        <rect width={W} height={H} fill="#e9c98f" />
        <Title x={960} y={110} size={86} s={pop(k('reverses'))} fill={C.ink} stroke={C.cream} sw={6}>NEW ORDERS</Title>
        <g opacity={1 - prog(t, k('banned') - 0.3, 0.3)}>
          <g transform={`translate(960,${620 + 400 * prog(t, k('stagesdown'), 0.8)}) rotate(${12 * prog(t, k('stagesdown'), 0.8)})`}><Band t={t} x={0} y={0} s={0.8} show={[1, 1, 1, 1]} /></g>
          <g opacity={prog(t, k('stagesdown'), 0.3)}><Title x={960} y={300} size={90} s={pop(k('stagesdown'))} fill={C.red} stroke="#fff" sw={10}>STAGES DOWN</Title></g>
        </g>
        <g opacity={prog(t, k('banned') - 0.2, 0.3)}>
          <g transform={`translate(960,560) scale(${pop(k('banned'))})`}>
            <Note x={-40} y={60} s={3} fill={C.fire2} double />
            <circle r={230} fill="none" stroke={C.red} strokeWidth={40} />
            <path d="M -160 -160 L 160 160" stroke={C.red} strokeWidth={40} />
          </g>
          <Title x={960} y={930} size={80} s={pop(k('banned') + 0.2)} fill={C.red} stroke="#fff" sw={10}>MUSIC & DANCING BANNED</Title>
          <g opacity={prog(t, k('september'), 0.3)}><Tag x={1560} y={300} text="until September" s={pop(k('september'))} size={56} rot={5} /></g>
        </g>
      </g>
      <g opacity={Cc}>
        <rect width={W} height={H} fill="#2b2a5c" />
        <Book x={330} y={560} s={pop(k('ship'))} rot={-6} title="SHIP OF FOOLS" sub="1494" />
        <Stick x={330} y={1060} s={0.9} t={t} />
        <Tag x={330} y={250} text="Sebastian Brant" s={pop(k('brant'))} size={56} />
        <g opacity={prog(t, k('exception'), 0.3)}><Title x={1220} y={150} size={80} s={pop(k('exception'))} fill={C.fire2}>ONE EXCEPTION</Title></g>
        <g opacity={prog(t, k('strings'), 0.3)}>
          <Panel x={940} y={560} w={460} h={520} s={pop(k('strings'))}>
            <Fiddle x={0} y={-30} s={0.95} rot={-25} />
            <Mark x={130} y={-150} s={0.7} ok />
            <Title x={0} y={185} size={40} fill={C.ink} stroke={C.cream} sw={2}>STRINGS AT</Title><Title x={0} y={230} size={40} fill={C.ink} stroke={C.cream} sw={2}>WEDDINGS</Title>
          </Panel>
        </g>
        {[['drums', 'drums'], ['tambourines', 'tamb']].map(([tx, c], i) => (
          <g key={c} opacity={prog(t, k(c), 0.3)}>
            <Panel x={1490} y={360 + i * 380} w={500} h={320} s={pop(k(c))} fill="#cfc6b6">
              {i === 0 ? <Drum x={-110} y={30} s={0.6} /> : <g transform="translate(-140,0) scale(0.85)"><circle r={80} fill="#e2c086" stroke={C.ink} strokeWidth={7} />{Array.from({length: 6}).map((_, j) => <circle key={j} cx={Math.cos(j) * 80} cy={Math.sin(j) * 80} r={14} fill={C.gold} stroke={C.ink} strokeWidth={4} />)}</g>}
              <Mark x={-110} y={0} s={0.9} />
              <Title x={i ? 120 : 110} y={0} size={tx.length > 6 ? 30 : 56} fill={C.ink} stroke="#cfc6b6" sw={2}>{tx.toUpperCase()}</Title>
            </Panel>
          </g>
        ))}
      </g>
    </Stage>
  );
};

/* ===================== SHRINE ===================== */
export const Shrine: React.FC = () => {
  const t = useT(); const pop = usePop(); const id = 'shrine'; const k = (n: string) => cue(id, n); const vis = useVis(id);
  const A = vis('holy', 'priests'), B = vis('priests', 'september'), Cc = vis('september');
  const wx = -300 + 1100 * clamp((t - k('wagons') + 0.5) / 6);
  return (
    <Stage frames={fr(id)} bg="#1d1410" zoom={[1, 1.04]}>
      <Defs />
      <g opacity={A}>
        <rect width={W} height={H} fill="url(#duskSky)" />
        <path d="M 900 1080 Q 1300 340 1920 420 L 1920 1080 Z" fill="#6f9a4a" stroke={C.ink} strokeWidth={8} />
        <path d="M 0 900 Q 600 820 1920 940 L 1920 1080 L 0 1080 Z" fill="#8fae5a" stroke={C.ink} strokeWidth={8} />
        <Chapel x={1500} y={520} s={0.8} glow={0.6 + 0.2 * Math.sin(t * 2)} />
        <Title x={700} y={140} size={110} s={pop(k('holy'))} fill={C.cream}>PLAN B: HOLY</Title>
        <g opacity={prog(t, k('wagons'), 0.3)}>
          <Wagon x={wx} y={980} s={0.9} t={t} roll={1} />
          {[0, 1, 2].map((i) => <Dancer key={i} x={wx - 120 + i * 120} y={850} s={0.5} t={t} ph={i * 2} speed={0.9} dress={i === 1 ? '#3b6fb6' : undefined} scarf={i === 1} />)}
        </g>
        <g opacity={prog(t, k('saverne'), 0.3)}><Tag x={1450} y={760} text="shrine of St Vitus, Saverne" s={pop(k('saverne'))} size={48} rot={-3} /></g>
      </g>
      <g opacity={B}>
        <rect width={W} height={H} fill="#3a2a3a" />
        <ellipse cx={960} cy={540} rx={900} ry={520} fill="url(#softglow)" opacity={0.35} />
        <g opacity={1 - prog(t, k('shoes') - 0.3, 0.4)}>
          <rect x={180} y={180} width={220} height={520} rx={20} fill="#9c6b3c" stroke={C.ink} strokeWidth={7} />
          <Stick x={290} y={660} s={1.4} t={0} arms={[[40, -20], [40, -20]]} color="#5a3a22" head="#c99a63" />
          <circle cx={290} cy={300} r={60} fill="none" stroke={C.gold} strokeWidth={10} />
          <Tag x={290} y={790} text="wooden carving" s={pop(k('carving'))} size={46} />
          <Stick x={700} y={980} s={1.2} t={t} hat="helmet" arms={[[110, 20], [40, 30]]} />
          <Tag x={700} y={500} text="priests" s={pop(k('priests'))} size={56} rot={3} />
          <g opacity={prog(t, k('crosses'), 0.3)}>{[0, 1, 2].map((i) => <path key={i} d={`M ${1200 + i * 200} 380 L ${1200 + i * 200} 560 M ${1140 + i * 200} 440 L ${1260 + i * 200} 440`} stroke={C.gold} strokeWidth={22} strokeLinecap="round" transform={`scale(1)`} />)}<Tag x={1400} y={700} text="small crosses" s={pop(k('crosses'))} size={56} /></g>
        </g>
        <g opacity={prog(t, k('shoes') - 0.2, 0.4)}>
          <RedShoe x={720} y={640} s={1.9 * pop(k('shoes'))} rot={-6} cross={prog(t, k('oil'), 0.4)} glow={0.8} />
          <RedShoe x={1260} y={720} s={1.9 * pop(k('shoes') + 0.2)} rot={4} cross={prog(t, k('oil'), 0.4)} />
          <Title x={960} y={170} size={120} s={pop(k('shoes'))} fill={C.red} stroke="#fff" sw={14}>RED SHOES</Title>
          <g opacity={prog(t, k('water'), 0.3)}>
            {Array.from({length: 14}).map((_, i) => { const l = (t * 0.9 + i / 14) % 1; return <ellipse key={i} cx={560 + rnd(i) * 860} cy={300 + l * 380} rx={8} ry={14} fill="#9ee6ff" stroke={C.ink} strokeWidth={3} opacity={1 - l} />; })}
            <Tag x={500} y={940} text="holy water" s={pop(k('water'))} size={56} rot={-3} />
          </g>
          <g opacity={prog(t, k('oil'), 0.3)}><Tag x={1420} y={940} text="crosses of holy oil" s={pop(k('oil'))} size={56} rot={3} fill={C.fire2} /></g>
        </g>
      </g>
      <g opacity={Cc}>
        <rect width={W} height={H} fill="url(#daySky)" />
        <path d="M 0 900 Q 900 780 1920 900 L 1920 1080 L 0 1080 Z" fill="#8fae5a" stroke={C.ink} strokeWidth={8} />
        <DateCard x={960} y={420} top="BY" big="SEPTEMBER" s={pop(k('september')) * 1.1} rot={-3} />
        <g opacity={prog(t, k('over'), 0.3)}><Title x={960} y={720} size={110} s={pop(k('over'))} fill={C.cream}>IT'S OVER</Title></g>
        <Chapel x={1650} y={900} s={0.5} />
      </g>
    </Stage>
  );
};

/* ===================== TRUTH ===================== */
const Scroll: React.FC<{x: number; y: number; s?: number; rot?: number; label?: string}> = ({x, y, s = 1, rot = 0, label = ''}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-110} y={-140} width={220} height={280} fill={C.paper} stroke={C.ink} strokeWidth={6} />
    <rect x={-124} y={-158} width={248} height={36} rx={18} fill="#d9c08a" stroke={C.ink} strokeWidth={6} />
    <rect x={-124} y={122} width={248} height={36} rx={18} fill="#d9c08a" stroke={C.ink} strokeWidth={6} />
    {Array.from({length: 6}).map((_, i) => <path key={i} d={`M -80 ${-90 + i * 34} L ${60 - (i % 3) * 20} ${-90 + i * 34}`} stroke={C.stoneD} strokeWidth={6} strokeLinecap="round" />)}
    {label && <text x={0} y={110} fontFamily={FONT.hand} fontWeight={700} fontSize={34} textAnchor="middle" fill={C.ink}>{label}</text>}
  </g>
);
export const Truth: React.FC = () => {
  const t = useT(); const pop = usePop(); const id = 'truth'; const k = (n: string) => cue(id, n); const vis = useVis(id);
  const A = vis('q', 'solid'), B = vis('solid', 'famous'), Cc = vis('famous', 'real'), D = vis('real');
  return (
    <Stage frames={fr(id)} bg="#1d1410" zoom={[1, 1.03]}>
      <Defs />
      <g opacity={A}>
        <rect width={W} height={H} fill={C.terra} />
        <Halo x={420} y={640} r={280} />
        <MJ x={420} y={940} s={1.0} t={t} pose="think" talk={talkAt(id, t)} />
        <Title x={1220} y={380} size={130} s={pop(k('q'))} fill={C.cream}>IS IT TRUE?</Title>
        <g opacity={prog(t, k('death'), 0.3)}><Title x={1220} y={560} size={80} s={pop(k('death'))} fill={C.fire2}>DANCED TO DEATH?</Title></g>
      </g>
      <g opacity={B}>
        <rect width={W} height={H} fill="#e9c98f" />
        <Title x={960} y={110} size={92} s={pop(k('solid'))} fill={C.ink} stroke={C.cream} sw={6}>WHAT'S SOLID</Title>
        <g opacity={prog(t, k('happened'), 0.3) * (1 - prog(t, k('six') - 0.3, 0.3))}><Title x={960} y={480} size={110} s={pop(k('happened'))} fill={C.green} stroke={C.ink} sw={14}>THE DANCING HAPPENED</Title></g>
        <g opacity={prog(t, k('six') - 0.2, 0.3)}>
          {Array.from({length: 6}).map((_, i) => <Scroll key={i} x={260 + i * 280} y={430} s={0.8 * pop(k('six') + i * 0.08)} rot={(i % 2 ? 4 : -4)} label="chronicle" />)}
          <Title x={960} y={680} size={66} s={pop(k('six') + 0.3)} fill={C.cream}>6 CHRONICLE ACCOUNTS SURVIVE</Title>
          {[["doctors' notes", 'notes'], ['sermons', 'sermons'], ['council records', 'council']].map(([tx, c], i) => (
            <g key={c} opacity={prog(t, k(c), 0.3)}><Tag x={460 + i * 500} y={830} text={tx} s={pop(k(c))} size={50} rot={(i - 1) * 3} /></g>
          ))}
          <g opacity={prog(t, k('record'), 0.3)}><Mark x={1720} y={940} s={0.8 * pop(k('record'))} ok /></g>
        </g>
      </g>
      <g opacity={Cc}>
        <rect width={W} height={H} fill="#1b2033" />
        <Title x={960} y={150} size={80} s={pop(k('famous'))} fill={C.cream}>THE FAMOUS CLAIM</Title>
        <g opacity={prog(t, k('fifteen'), 0.3)}><Title x={960} y={360} size={130} s={pop(k('fifteen'))} fill={C.red} stroke="#fff" sw={14}>15 DEATHS A DAY?</Title></g>
        <g opacity={prog(t, k('later'), 0.3)}><Tag x={960} y={540} text="comes from later accounts" s={pop(k('later'))} size={58} /></g>
        <g opacity={prog(t, k('nosource'), 0.3)}>
          <g transform={`translate(960,780) rotate(-6) scale(${pop(k('nosource'))})`}>
            <rect x={-620} y={-100} width={1240} height={200} rx={20} fill="none" stroke={C.red} strokeWidth={14} />
            <text x={0} y={6} fontFamily={FONT.title} fontSize={64} textAnchor="middle" dominantBaseline="middle" fill={C.red}>NO SOURCE FROM THE TIME</text>
          </g>
        </g>
      </g>
      <g opacity={D}>
        <rect width={W} height={H} fill={C.terra} />
        <Panel x={560} y={520} w={680} h={520} s={pop(k('real'))}>
          <Title x={0} y={-160} size={70} fill={C.ink} stroke={C.cream} sw={2}>THE DANCING</Title>
          <Mark x={0} y={20} s={1.3} ok />
          <Title x={0} y={190} size={90} fill={C.green} stroke={C.ink} sw={12}>REAL</Title>
        </Panel>
        <g opacity={prog(t, k('legend'), 0.3)}>
          <Panel x={1360} y={520} w={680} h={520} s={pop(k('legend'))} fill="#cfc6b6">
            <Title x={0} y={-160} size={66} fill={C.ink} stroke="#cfc6b6" sw={2}>THE DEATH TOLL</Title>
            <Title x={0} y={20} size={200} fill={C.fire2}>?</Title>
            <Title x={0} y={190} size={84} fill={C.red} stroke={C.ink} sw={10}>LEGEND</Title>
          </Panel>
        </g>
      </g>
    </Stage>
  );
};

/* ===================== WHY ===================== */
export const Why: React.FC = () => {
  const t = useT(); const pop = usePop(); const id = 'why'; const k = (n: string) => cue(id, n); const vis = useVis(id);
  const A = vis('why', 'waller'), B = vis('waller', 'alone'), Cc = vis('alone');
  const towns: [string, number, number, string][] = [['AACHEN', 1060, 760, 'aachen'], ['LIÈGE', 820, 840, 'liege'], ['UTRECHT', 760, 300, 'utrecht']];
  return (
    <Stage frames={fr(id)} bg="#1d1410" zoom={[1, 1.04]}>
      <Defs />
      <g opacity={A}>
        <rect width={W} height={H} fill="#e9c98f" />
        <Title x={960} y={110} size={96} s={pop(k('why'))} fill={C.ink} stroke={C.cream} sw={6}>SO WHY DID THEY DANCE?</Title>
        {[0, 1, 2, 3].map((i) => <Rye key={i} x={360 + i * 130} y={1000} s={1.1} rot={(i - 1.5) * 6 + wob(t, 0.4, 3, i)} ergot={prog(t, k('ergot'), 0.6)} />)}
        <g opacity={prog(t, k('ergot'), 0.3)}><Tag x={560} y={300} text="theory 1: ergot" s={pop(k('ergot'))} size={58} /></g>
        <g opacity={prog(t, k('rye'), 0.3)}><Tag x={1350} y={330} text="a mold on rye" s={pop(k('rye'))} size={56} rot={3} /></g>
        <g opacity={prog(t, k('halluc'), 0.3)}><Tag x={1350} y={480} text="can cause hallucinations" s={pop(k('halluc'))} size={50} rot={-2} /></g>
        <g opacity={prog(t, k('blood'), 0.3)}><Tag x={1350} y={640} text="BUT: cuts off blood to hands + feet" s={pop(k('blood'))} size={44} fill={C.fire2} /></g>
        <g opacity={prog(t, k('couldnt'), 0.3)}><Mark x={560} y={640} s={1.6 * pop(k('couldnt'))} /><Title x={1350} y={850} size={64} s={pop(k('couldnt'))} fill={C.red} stroke="#fff" sw={10}>COULDN'T DANCE FOR DAYS</Title></g>
      </g>
      <g opacity={B}>
        <rect width={W} height={H} fill="#2b2a5c" />
        <g transform="translate(480,560)">
          <circle r={300} fill={C.cream} stroke={C.ink} strokeWidth={9} />
          {Array.from({length: 6}).map((_, i) => <path key={i} d={`M ${-200 + i * 70} ${-150 + (i % 2) * 40} q 40 -60 80 0 t 80 10`} stroke="#d9a0a0" strokeWidth={14} fill="none" strokeLinecap="round" />)}
          {[0, 1, 2].map((i) => <path key={i} d={`M ${-120 + i * 120} 60 l 30 -70 l -20 0 l 30 -70`} stroke={C.fire2} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.5 + 0.5 * Math.sin(t * 8 + i)} />)}
          <Title x={0} y={200} size={64} fill={C.ink} stroke={C.cream} sw={2}>THE MIND</Title>
        </g>
        <Tag x={480} y={170} text="historians like John Waller" s={pop(k('waller'))} size={52} />
        <g opacity={prog(t, k('stress'), 0.3)}><Panel x={1300} y={250} w={760} h={130} s={pop(k('stress'))} fill={C.fire2}><Title x={0} y={0} size={60} fill={C.ink} stroke={C.fire2} sw={2}>EXTREME STRESS</Title></Panel></g>
        <g opacity={prog(t, k('belief'), 0.3)}><Panel x={1300} y={420} w={760} h={130} s={pop(k('belief'))}><Title x={0} y={0} size={54} fill={C.ink} stroke={C.cream} sw={2}>+ BELIEF IN A CURSE</Title></Panel></g>
        <g opacity={prog(t, k('spreading'), 0.3)}><Tag x={1300} y={570} text="spreading person to person" s={pop(k('spreading'))} size={50} /></g>
        <g opacity={prog(t, k('mpi'), 0.3)}>
          <Title x={1300} y={720} size={56} s={pop(k('mpi'))} fill={C.cream}>MASS PSYCHOGENIC</Title>
          <Title x={1300} y={800} size={56} s={pop(k('mpi') + 0.1)} fill={C.cream}>ILLNESS</Title>
        </g>
        <g opacity={prog(t, k('only'), 0.3)}><Tag x={1300} y={950} text="only where people believed in dancing curses" s={pop(k('only'))} size={40} fill={C.fire2} /></g>
      </g>
      <g opacity={Cc}>
        <rect width={W} height={H} fill="#e9c98f" />
        <path d="M 1180 1080 Q 1120 900 1000 760 Q 900 640 860 480 Q 820 330 740 200 Q 700 120 640 0" stroke="#3e93a0" strokeWidth={46} fill="none" opacity={0.8} strokeLinecap="round" />
        <g opacity={prog(t, k('rhine'), 0.3)}><Tag x={1180} y={560} text="along the Rhine" s={pop(k('rhine'))} size={46} rot={-6} /></g>
        <DateCard x={380} y={230} top="DANCING MANIA" big="1374" s={pop(k('year')) * 0.8} />
        {towns.map(([nm, x, y, c]) => (
          <g key={c} opacity={prog(t, k(c), 0.3)}>
            <circle cx={x} cy={y} r={26 + 8 * Math.sin(t * 4)} fill={C.red} stroke={C.ink} strokeWidth={6} />
            <Title x={x + (nm === 'LIÈGE' ? -150 : 190)} y={y} size={52} s={pop(k(c))} fill={C.cream}>{nm}</Title>
          </g>
        ))}
        <g opacity={prog(t, k('guinness'), 0.3)}>
          <Panel x={1480} y={250} w={720} h={300} s={pop(k('guinness'))} fill={C.fire2}>
            <Title x={0} y={-80} size={40} fill={C.ink} stroke={C.fire2} sw={2}>GUINNESS WORLD RECORDS</Title>
            <Title x={0} y={20} size={52} fill={C.red} stroke={C.ink} sw={8}>WORST OUTBREAK OF</Title>
            <Title x={0} y={95} size={52} fill={C.red} stroke={C.ink} sw={8}>DANCING MANIA</Title>
          </Panel>
        </g>
        <Crowd t={t} n={6} y={1040} s={0.45} x0={160} x1={640} rows={1} />
      </g>
    </Stage>
  );
};

/* ===================== LISTEN ===================== */
const NOTES = (mcue as any).notes as [number, number, number][];
const L_START = (mcue as any).listen_scene_start as number;
const BEAT = ((mcue as any).beat as number) || 0.5;
export const Listen: React.FC = () => {
  const t = useT(); const pop = usePop(); const id = 'listen'; const k = (n: string) => cue(id, n);
  const gt = L_START + t;
  const L0 = (mcue as any).listen_music_start as number;
  const playing = gt > L0 - 0.2;
  let amp = 0; let cur = 0;
  for (const [at, d, m] of NOTES) if (gt >= at && gt < at + d) { amp = Math.max(amp, 1 - (gt - at) / (d + 0.3)); cur = m; }
  const pulse = playing ? Math.pow(1 - ((gt - L0) / BEAT) % 1, 3) : 0;
  const P = prog(t, k('listen') + 0.4, 0.6);
  return (
    <Stage frames={fr(id)} bg="#120c2c" zoom={[1, 1.04]} dip={14}>
      <Defs />
      <g opacity={1 - P}>
        <rect width={W} height={H} fill={C.terra} />
        <Halo x={400} y={640} r={280} />
        <MJ x={400} y={940} s={1.0} t={t} pose={t > k('recreation') ? 'present' : 'shrug'} talk={talkAt(id, t)} />
        <g opacity={1 - prog(t, k('recreation') - 0.3, 0.3)}>
          <g opacity={prog(t, k('dontknow'), 0.3)}><Tag x={1250} y={240} text="the tunes? we don't know" s={pop(k('dontknow'))} size={60} /></g>
          <g opacity={prog(t, k('instruments'), 0.3)}><Title x={1250} y={420} size={70} s={pop(k('instruments'))} fill={C.cream}>THE INSTRUMENTS:</Title></g>
          <g opacity={prog(t, k('drums'), 0.3)}><Drum x={880} y={720} s={0.7 * pop(k('drums'))} /></g>
          <g opacity={prog(t, k('fiddles'), 0.3)}><Fiddle x={1140} y={700} s={0.8 * pop(k('fiddles'))} /></g>
          <g opacity={prog(t, k('pipes'), 0.3)}><Pipe x={1420} y={700} s={0.7 * pop(k('pipes'))} rot={-40} /></g>
          <g opacity={prog(t, k('horns'), 0.3)}><Horn x={1700} y={720} s={0.8 * pop(k('horns'))} rot={-10} /></g>
        </g>
        <g opacity={prog(t, k('recreation') - 0.3, 0.3)}>
          <Title x={1250} y={300} size={84} s={pop(k('recreation'))} fill={C.cream}>OUR RECREATION</Title>
          <Drum x={1050} y={660} s={0.9} hit={0} />
          <Pipe x={1500} y={640} s={1.0} rot={-30} />
          <g opacity={prog(t, k('imagine'), 0.3)}><Tag x={1250} y={900} text="imagine this... for days" s={pop(k('imagine'))} size={58} fill={C.fire2} /></g>
        </g>
      </g>
      <g opacity={P}>
        <Street t={t} sky="url(#duskSky)" />
        <circle cx={960} cy={500} r={260 + pulse * 20} fill="url(#softglow)" opacity={0.5 + 0.4 * pulse} />
        <Crowd t={t} n={12} y={1040} s={0.6} />
        <Drum x={760} y={560} s={1.0} hit={pulse} />
        <g transform={`translate(1180,${520 - amp * 14})`}><Pipe x={0} y={0} s={1.2} rot={-25} /></g>
        {amp > 0 && Array.from({length: 3}).map((_, i) => <Note key={i} x={1250 + i * 150 + wob(t, 0.5, 30, i)} y={360 - ((t * 0.8 + i * 0.33) % 1) * 160 - (cur % 12) * 4} s={1.1} o={0.9} fill={i % 2 ? '#9ee6ff' : C.fire2} />)}
        <Title x={960} y={110} size={110} fill="#ffd34a" stroke="#2a0d3a">LISTEN</Title>
        <text x={960} y={205} fontFamily={FONT.hand} fontWeight={700} fontSize={56} textAnchor="middle" fill={C.cream} stroke="#2a0d3a" strokeWidth={8} paintOrder="stroke">our own pipe &amp; drum recreation · not a historic recording</text>
      </g>
    </Stage>
  );
};

/* ===================== OUTRO ===================== */
const Flag: React.FC<{x: number; y: number; s?: number; t: number}> = ({x, y, s = 1, t}) => (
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
export const Outro: React.FC = () => {
  const t = useT(); const pop = usePop(); const id = 'outro'; const k = (n: string) => cue(id, n); const vis = useVis(id);
  const A = vis('one', 'think'), B = vis('think', 'sub'), S = vis('sub', 'next'), N = vis('next', 'mj'), E = vis('mj');
  return (
    <Stage frames={fr(id)} zoom={[1, 1.03]} bg="#1d1410" dip={14}>
      <Defs />
      <g opacity={A}>
        <rect width={W} height={H} fill="url(#darkBg)" />
        <Title x={960} y={190} size={100} s={pop(k('one'))} fill={C.fire2}>ONE WOMAN</Title>
        <Title x={960} y={360} size={100} s={pop(k('hundreds'))}>HUNDREDS OF DANCERS</Title>
        <Title x={960} y={540} size={76} s={pop(k('city'))}>A BAND HIRED TO STOP A DANCE</Title>
        <g opacity={prog(t, k('banned'), 0.3)}><Title x={960} y={720} size={76} s={pop(k('banned'))} fill={C.red} stroke="#fff" sw={10}>THEN MUSIC BANNED</Title></g>
        <Crowd t={t} n={10} y={1060} s={0.45} />
      </g>
      <g opacity={B}>
        <rect width={W} height={H} fill={C.terra} />
        <MJ x={380} y={1020} s={1.05} t={t} pose="point" talk={talkAt(id, t)} />
        <g transform={`translate(1150,500) scale(${pop(k('think'))})`}>
          <rect x={-560} y={-300} width={1120} height={600} rx={36} fill={C.cream} stroke={C.ink} strokeWidth={9} />
          <text x={0} y={-200} fontFamily={FONT.title} fontSize={64} textAnchor="middle" fill={C.ink}>WHAT DO YOU THINK?</text>
          <g transform={`translate(-250,0) scale(${pop(k('mind'))})`}><rect x={-220} y={-80} width={440} height={160} rx={30} fill="#4a1d5e" stroke={C.ink} strokeWidth={8} /><text y={8} fontFamily={FONT.title} fontSize={66} textAnchor="middle" dominantBaseline="middle" fill="#fff">MIND</text></g>
          <g transform={`translate(250,0) scale(${pop(k('bread'))})`}><rect x={-220} y={-80} width={440} height={160} rx={30} fill="#b98a3a" stroke={C.ink} strokeWidth={8} /><text y={8} fontFamily={FONT.title} fontSize={66} textAnchor="middle" dominantBaseline="middle" fill="#fff">BREAD</text></g>
          <g opacity={prog(t, k('comments'), 0.3)}><text x={0} y={200} fontFamily={FONT.hand} fontWeight={700} fontSize={70} textAnchor="middle" fill={C.ink}>tell me in the comments!</text></g>
        </g>
      </g>
      <g opacity={S}>
        <rect width={W} height={H} fill={C.terra} />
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
        <g opacity={prog(t, k('argument'), 0.3)}><Tag x={960} y={250} text="a question that starts arguments" s={pop(k('argument'))} size={52} /></g>
        <g opacity={prog(t, k('filipino'), 0.3)}><Flag x={420} y={900} s={1.1 * pop(k('filipino'))} t={t} /></g>
        <g opacity={prog(t, k('karaoke'), 0.3)}>
          <Mic x={1500} y={960} s={1.0 * pop(k('karaoke'))} label="♪" />
          <Title x={960} y={520} size={92} fill={C.fire2} s={pop(k('karaoke'))}>DID A FILIPINO</Title>
          <Title x={960} y={650} size={92} fill={C.fire2} s={pop(k('karaoke') + 0.1)}>INVENT KARAOKE?</Title>
        </g>
      </g>
      <g opacity={E}>
        <rect width={W} height={H} fill={C.terra} />
        <circle cx={560} cy={560} r={330} fill="#f0a35c" stroke={C.ink} strokeWidth={8} />
        <MJ x={560} y={900} s={1.2} t={t} pose="wave" talk={talkAt(id, t)} />
        <Title x={1300} y={440} size={120} fill={C.cream} s={pop(k('mj'))}>MJ SOUND</Title>
        <Title x={1300} y={580} size={96} fill={C.fire2} s={pop(k('mj') + 0.2)}>CHRONICLES</Title>
        <Title x={1300} y={760} size={48} fill={C.cream} s={pop(k('end'))}>SEE YOU IN THE NEXT CHRONICLE</Title>
      </g>
    </Stage>
  );
};
