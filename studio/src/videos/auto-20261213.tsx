import React from 'react';
import sHs from '../../videos/hanumansindoor/script.json';
import tHs from '../../videos/hanumansindoor/timings.json';
import sSj from '../../videos/shivjal/script.json';
import tSj from '../../videos/shivjal/timings.json';
import sLt from '../../videos/lakshmantyag/script.json';
import tLt from '../../videos/lakshmantyag/timings.json';
import {A, blink, CosmicBG, EndCard, Glow, Hills, lerp, p, PalaceBG, Peaks, Place, Rays, Sky, Stars, Svg} from '../kit';
import {Vanar} from '../chars';
import type {Pose} from '../chars';
import {CloseUp, Moon, Scroll} from './batch5';
import {Diyas, Shivling, Waves} from './auto-20261204';
import type {SP} from '../scenes';
import type {Cfg} from '../engine';

const END = {pill: 'कालचित्र', title: 'ऐसी ही\nअनसुनी कथाएँ', sub: 'फॉलो करें @kaalchitra.verse'};
const WARM: string[] = ['#3A1A06', '#C2703A', '#F7C27A'];
const NIGHT: string[] = ['#05060f', '#1A1A3A', '#2A2A50'];
const SIND = '#E2401A';
const FUR = '#C0602B';

// ---------- shared props ----------
const Ground: React.FC<{c?: string; y?: number}> = ({c = '#5A4A3A', y = 1700}) => <rect x={-200} y={y} width={1480} height={420} fill={c} />;
const mix = (t: number, a: string, b: string) => {
  const h = (s: string, i: number) => parseInt(s.slice(1 + i * 2, 3 + i * 2), 16);
  return '#' + [0, 1, 2].map((i) => Math.round(lerp(Math.max(0, Math.min(1, t)), h(a, i), h(b, i))).toString(16).padStart(2, '0')).join('');
};
const Hanu: React.FC<{x: number; y: number; s?: number; flip?: boolean; rot?: number; pose?: Pose; gada?: boolean; o?: number; red?: number}> = ({x, y, s = 2.2, flip, rot, pose, gada = false, o, red = 0}) => (
  <Place x={x} y={y} s={s} flip={flip} rot={rot} o={o}><Vanar kind="hanuman" prop={gada ? 'gada' : 'none'} pose={pose} furC={mix(red, FUR, SIND)} /></Place>
);
// Face close-up of Hanuman inside the gold ring (same frame as CloseUp).
const HanuClose: React.FC<{f: number; id: string; red?: number; pose?: Pose; c?: string[]; children?: React.ReactNode}> = ({f, id, red = 0, pose, c = WARM, children}) => {
  const s = 5.2 + f * 0.002;
  return (
    <Svg voff={220}>
      <Sky id={id} c={c} />
      <Rays f={f} cx={540} cy={1050} op={0.22} />
      {children}
      <defs><clipPath id={id + 'c'}><circle cx={540} cy={1050} r={330} /></clipPath></defs>
      <circle cx={540} cy={1050} r={330} fill="#1A0E0A" />
      <g clipPath={`url(#${id}c)`}><Glow cx={540} cy={1050} r={330} c="#FFB06A" o={0.5} /><Hanu x={540} y={1050 + 150 * s} s={s} red={red} pose={pose} /></g>
      <circle cx={540} cy={1050} r={330} fill="none" stroke="#F0C25A" strokeWidth={14} />
      <circle cx={540} cy={1050} r={352} fill="none" stroke="#F0C25A" strokeWidth={3} opacity={0.6} />
    </Svg>
  );
};
// Red powder puffs around (cx, cy).
const Powder: React.FC<{cx: number; cy: number; f: number; r?: number; n?: number; o?: number}> = ({cx, cy, f, r = 220, n = 22, o = 1}) => (
  <g opacity={o}>{Array.from({length: n}).map((_, i) => { const a = i * 2.4 + f / 18; const rr = r * (0.4 + ((i * 37) % 60) / 100) + Math.sin(f / 9 + i) * 20; return <circle key={i} cx={cx + Math.cos(a) * rr} cy={cy + Math.sin(a) * rr * 0.8} r={8 + (i % 4) * 5} fill={i % 3 ? SIND : '#FF7A3A'} opacity={0.75} />; })}</g>
);
const SindoorBox: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse cx={0} cy={0} rx={60} ry={20} fill="#8A1E10" /><path d="M-60 0 V-40 Q0 -60 60 -40 V0 Q0 20 -60 0Z" fill="#B8862E" /><ellipse cx={0} cy={-42} rx={56} ry={16} fill={SIND} /><ellipse cx={-10} cy={-46} rx={20} ry={5} fill="#FF8A5A" /></g>
);
const Throne: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-120 0 V-260 Q0 -330 120 -260 V0Z" fill="#B8862E" /><path d="M-96 -20 V-240 Q0 -296 96 -240 V-20Z" fill="#7A1E22" /><rect x={-150} y={-90} width={300} height={90} rx={14} fill="#C9A24A" /><circle cx={0} cy={-260} r={18} fill="#F7D27A" /></g>
);
const Door: React.FC<{x: number; y?: number; open?: number; glow?: string}> = ({x, y = 1720, open = 0, glow = '#C9B8FF'}) => (
  <g>
    <path d={`M${x - 170} ${y} V${y - 520} Q${x} ${y - 680} ${x + 170} ${y - 520} V${y}Z`} fill="#8A5A2A" />
    <path d={`M${x - 140} ${y} V${y - 500} Q${x} ${y - 640} ${x + 140} ${y - 500} V${y}Z`} fill="#1A1028" />
    {open > 0 && <Glow cx={x} cy={y - 300} r={260} c={glow} o={0.7 * open} />}
    <path d={`M${x - 140} ${y} V${y - 500} Q${x - 70} ${y - 580} ${x} ${y - 588} V${y}Z`} fill="#6A3A1A" transform={`translate(${x - 140} 0) scale(${1 - open * 0.75} 1) translate(${-(x - 140)} 0)`} />
    <path d={`M${x + 140} ${y} V${y - 500} Q${x + 70} ${y - 580} ${x} ${y - 588} V${y}Z`} fill="#6A3A1A" transform={`translate(${x + 140} 0) scale(${1 - open * 0.75} 1) translate(${-(x + 140)} 0)`} />
    {[-1, 1].map((d) => <circle key={d} cx={x + d * 30 * (1 - open)} cy={y - 260} r={10} fill="#EBB43C" />)}
  </g>
);
const Tears: React.FC<{f: number; x?: number; y?: number}> = ({f, x = 540, y = 1000}) => (
  <g>{[-1, 1].map((d) => { const t = ((f + (d > 0 ? 20 : 0)) % 50) / 50; return <ellipse key={d} cx={x + d * 88} cy={y + 20 + t * 150} rx={9} ry={14} fill="#BFE6FF" opacity={1 - t * 0.6} />; })}</g>
);

// ================= HANUMAN SINDOOR =================
const HS1: React.FC<SP> = ({f, dur}) => {
  const t = p(f, dur * 0.1, dur * 0.7);
  return (
    <Svg zoom={1.1 - p(f, 0, 40) * 0.1} oy={1400}>
      <Sky id="hs1" c={WARM} /><Rays f={f} cx={540} cy={1200} op={0.3} /><Hills c="#7A4A3A" y={1600} /><Ground c="#6A4034" />
      <Glow cx={540} cy={1250} r={560} c="#FF6A2A" o={0.25 + t * 0.35} />
      <Hanu x={540} y={1650} s={2.9} red={t} pose={{eyes: t > 0.9 ? 'closed' : 'open', mouth: 'smile', armL: 140 - t * 100, armR: -140 + t * 100}} />
      <Powder cx={540} cy={1300} f={f} r={330} o={Math.sin(Math.min(1, t * 1.2) * Math.PI) * 0.9 + 0.1} />
    </Svg>
  );
};
const HS2: React.FC<SP> = ({f}) => (
  <Svg>
    <PalaceBG tint="#7A3A08" /><Rays f={f} cx={540} cy={1150} op={0.25} /><Ground c="#5A3A2A" y={1740} />
    {Array.from({length: 18}).map((_, i) => { const t = ((f * 0.01 + i / 18) % 1); return <circle key={i} cx={150 + (i * 131) % 800} cy={500 + t * 1200} r={9} fill={i % 2 ? '#FFD25A' : '#FF7A9A'} opacity={1 - t * 0.5} />; })}
    <A who="ram" x={390} y={1650} s={2.5} pose={{eyes: 'open', mouth: 'smile', armR: -40, blink: blink(f)}} prop="bow" />
    <A who="sita" x={700} y={1650} s={2.4} flip pose={{eyes: 'open', mouth: 'smile', blink: blink(f, 30)}} />
  </Svg>
);
const HS3: React.FC<SP> = ({f}) => (
  <Svg>
    <PalaceBG tint="#5A2A08" /><Rays f={f} cx={680} cy={1150} op={0.22} /><Ground c="#4A2A2A" y={1740} />
    <Glow cx={680} cy={1200} r={360} c="#FFD27A" o={0.4} />
    <A who="sita" x={680} y={1650} s={2.7} pose={{eyes: 'closed', mouth: 'smile', armR: -165 + Math.sin(f / 10) * 6, armL: 10}} />
    <circle cx={680 + 2.7 * 0} cy={1650 - 2.7 * 178} r={9} fill={SIND} />
    <Hanu x={300} y={1700} s={2.1} pose={{eyes: 'open', mouth: 'o', head: 10, blink: blink(f)}} />
  </Svg>
);
const HS4: React.FC<SP> = ({f}) => (
  <Svg>
    <PalaceBG tint="#5A2A08" /><Ground c="#4A2A2A" y={1740} />
    <Glow cx={540} cy={1500} r={200} c="#FF6A2A" o={0.5} />
    <Hanu x={360} y={1700} s={2.5} pose={{eyes: 'open', mouth: 'o', armR: -90 + Math.sin(f / 6) * 10, head: -8, blink: blink(f)}} />
    <A who="sita" x={720} y={1650} s={2.4} flip pose={{eyes: 'open', mouth: 'smile', blink: blink(f, 40)}} />
    <SindoorBox x={545} y={1560} s={1.1} />
  </Svg>
);
const HS5: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="hs5" c={WARM} /><Rays f={f} cx={540} cy={1000} op={0.3} /><Hills c="#7A5A3A" y={1600} /><Ground c="#6A4A34" />
    <Glow cx={760} cy={1150} r={260} c="#9AC8FF" o={0.6} />
    <A who="ram" x={760} y={1330} s={1.3} o={0.85} pose={{eyes: 'closed', mouth: 'smile', armR: -60}} />
    <A who="sita" x={430} y={1660} s={2.7} pose={{eyes: 'open', mouth: 'smile', armL: 30, armR: -100, blink: blink(f)}} />
  </Svg>
);
const HS6: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="hs6" c={WARM} /><Hills c="#7A5A3A" y={1600} /><Ground c="#6A4A34" />
    <circle cx={770} cy={960} r={130} fill="#FFF4DA" opacity={0.92} /><circle cx={680} cy={1120} r={26} fill="#FFF4DA" opacity={0.9} /><circle cx={650} cy={1180} r={14} fill="#FFF4DA" opacity={0.9} />
    <SindoorBox x={770} y={1000} s={1.2} />
    <Hanu x={430} y={1690} s={2.9} pose={{eyes: 'open', mouth: 'flat', head: 10 + Math.sin(f / 12) * 6, armR: -150, armL: 10, blink: blink(f)}} />
  </Svg>
);
const HS7: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.2, dur * 0.85);
  return (
    <Svg>
      <Sky id="hs7" c={WARM} /><Rays f={f} cx={540} cy={1150} op={0.25} /><Ground c="#6A4A34" />
      <Glow cx={540} cy={1100} r={200 + k * 300} c="#FF5A1A" o={0.5} />
      <circle cx={540} cy={1050} r={18 + k * 240} fill={SIND} opacity={0.9} />
      <circle cx={500} cy={1010} r={6 + k * 70} fill="#FF8A5A" opacity={0.6} />
      <Hanu x={540} y={1700} s={2.4} pose={{eyes: 'shock', mouth: 'laugh', armL: 150, armR: -150}} />
    </Svg>
  );
};
const HS8: React.FC<SP> = ({f, dur}) => {
  const t = p(f, 0, dur * 0.8);
  return (
    <Svg>
      <Sky id="hs8" c={WARM} /><Rays f={f} cx={540} cy={1150} op={0.28} /><Hills c="#7A4A3A" y={1600} /><Ground c="#6A4034" />
      {[0, 1, 2].map((i) => <ellipse key={i} cx={lerp(t, 300, 560) - 160 - i * 110} cy={1640 - i * 20} rx={70 + i * 20} ry={40} fill={SIND} opacity={0.35 - i * 0.1} />)}
      <Powder cx={lerp(t, 300, 560)} cy={1330} f={f} r={260} />
      <Hanu x={lerp(t, 300, 560)} y={1690} s={2.7} red={t} rot={Math.sin(f / 3) * 4} pose={{eyes: 'closed', mouth: 'laugh', armL: 60 + Math.sin(f / 3) * 40, armR: -60 - Math.sin(f / 3) * 40, legL: Math.sin(f / 3) * 30, legR: -Math.sin(f / 3) * 30}} />
    </Svg>
  );
};
const HS9: React.FC<SP> = ({f}) => (
  <Svg>
    <PalaceBG tint="#5A2A08" /><Rays f={f} cx={540} cy={1150} op={0.2} /><Ground c="#3A2440" y={1740} />
    <A who="soldier" x={260} y={1680} s={1.7} pose={{eyes: 'closed', mouth: 'laugh', head: Math.sin(f / 4) * 8, armR: -70}} />
    <A who="brahmin" x={820} y={1680} s={1.7} flip pose={{eyes: 'closed', mouth: 'laugh', head: Math.sin(f / 4 + 1) * 8, armR: -70}} />
    <Glow cx={540} cy={1300} r={360} c="#FF5A1A" o={0.45} />
    <Hanu x={540} y={1700} s={2.8} red={1} pose={{eyes: 'open', mouth: 'smile', armL: -20, armR: 20, blink: blink(f)}} />
  </Svg>
);
const HSclose: React.FC<SP> = ({f}) => (
  <CloseUp who="ram" f={f} id="hsclose" c={['#5A2A06', '#E2903A', '#FFE2A0']} pose={{eyes: 'sad', mouth: 'smile'}}>
    <Glow cx={540} cy={1050} r={680} c="#FF7A3A" o={0.5} />
    <Tears f={f} x={540} y={1050} />
  </CloseUp>
);
const HS11: React.FC<SP> = ({f}) => (
  <Svg>
    <PalaceBG tint="#7A3A08" /><Rays f={f} cx={380} cy={1100} op={0.35} /><Ground c="#4A2A2A" y={1740} />
    <Throne x={360} y={1740} s={1.3} />
    <Glow cx={380} cy={1250} r={360} c="#FFE2A0" o={0.5} />
    <A who="ram" x={370} y={1640} s={2.4} pose={{eyes: 'open', mouth: 'smile', armR: -120 + Math.sin(f / 10) * 5, blink: blink(f)}} />
    <Hanu x={720} y={1720} s={2.3} red={1} pose={{eyes: 'closed', mouth: 'smile', head: 14, armL: -30, armR: 30}} />
    {Array.from({length: 8}).map((_, i) => { const t = ((f + i * 9) % 70) / 70; return <circle key={i} cx={lerp(t, 520, 700)} cy={1300 + Math.sin(t * Math.PI) * -80 + i * 6} r={6} fill="#FFE27A" opacity={1 - t} />; })}
  </Svg>
);
const HS12: React.FC<SP> = ({f}) => <Scroll f={f} id="hs12" />;
const HS13: React.FC<SP> = ({f}) => (
  <HanuClose f={f} id="hs13" red={1} pose={{eyes: 'open', mouth: 'smile', blink: blink(f)}} c={['#7A2A06', '#F2803A', '#FFE2A0']}>
    <Glow cx={540} cy={1050} r={700} c="#FF6A2A" o={0.55} />
    <Powder cx={540} cy={1050} f={f} r={430} n={26} o={0.8} />
    <Diyas f={f} xs={[200, 880]} y={1600} />
  </HanuClose>
);
const HS14: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="hs14" c={NIGHT} /><Stars n={40} f={f} seed="hs14" h={1000} /><Ground c="#1E1A38" />
    <Glow cx={300} cy={1300} r={320} c="#BFE6FF" o={0.4} /><Glow cx={790} cy={1300} r={320} c="#FF6A2A" o={0.45} />
    <circle cx={300} cy={1250 + Math.sin(f / 10) * 8} r={60} fill="#F4EFE4" opacity={0.85} />
    <SindoorBox x={790} y={1290 - Math.sin(f / 10) * 8} s={1.3} />
    <Hanu x={540} y={1700} s={2.6} red={1} pose={{eyes: 'open', mouth: 'smile', armL: 80, armR: -80, head: Math.sin(f / 12) * 8, blink: blink(f)}} />
  </Svg>
);
export const hanumansindoor: Cfg = {
  id: 'HanumanSindoor', voice: 'hanumansindoor.wav', script: sHs, timings: tHs, pushIn: true,
  hook: 'हनुमान जी ने पूरा शरीर सिंदूर से रंग लिया',
  scenes: [[HS1, [0]], [HS2, [1]], [HS3, [2]], [HS4, [3]], [HS5, [4]], [HS6, [5]], [HS7, [6]], [HS8, [7]], [HS9, [8]], [HSclose, [9]], [HS11, [10]], [HS12, [11]], [HS13, [12]], [HS14, [13]], [HS1, [14]]],
  titles: Array.from({length: 15}, () => null),
  fx: {},
  end: END, endScene: EndCard,
};

// ================= SHIV JAL / NEELKANTH =================
const Poison: React.FC<{cx: number; cy: number; f: number; r?: number; o?: number}> = ({cx, cy, f, r = 200, o = 1}) => (
  <g opacity={o}>
    <Glow cx={cx} cy={cy} r={r * 1.8} c="#5AE83A" o={0.35} />
    {Array.from({length: 9}).map((_, i) => { const a = i * 0.7 + f / 30; return <circle key={i} cx={cx + Math.cos(a) * r * 0.55} cy={cy + Math.sin(a) * r * 0.4 - ((f * 2 + i * 30) % 120)} r={r * (0.28 + (i % 3) * 0.08)} fill={i % 2 ? '#2E7A3A' : '#4AAA3A'} opacity={0.6} />; })}
    <circle cx={cx} cy={cy} r={r * 0.45} fill="#1E3A1E" /><circle cx={cx - r * 0.15} cy={cy - r * 0.1} r={r * 0.1} fill="#9AFF6A" opacity={0.7} />
  </g>
);
const Mandar: React.FC<{x: number; y: number; f: number; s?: number}> = ({x, y, f, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-150 0 L-40 -620 Q0 -660 40 -620 L150 0Z" fill="#5A4A3A" /><path d="M-40 -620 Q0 -660 40 -620 L20 -540 Q0 -560 -20 -540Z" fill="#8A7A6A" />
    {[-460, -320, -180].map((yy, i) => <path key={yy} d={`M${-110 + i * 6} ${yy + 60 * i * 0} Q0 ${yy + 40 + Math.sin(f / 6 + i) * 12} ${110 - i * 6} ${yy}`} stroke="#2E8A4A" strokeWidth={34} fill="none" strokeLinecap="round" />)}
    {[-460, -320, -180].map((yy, i) => <path key={'s' + yy} d={`M${-110 + i * 6} ${yy} Q0 ${yy + 40 + Math.sin(f / 6 + i) * 12} ${110 - i * 6} ${yy}`} stroke="#9AD86A" strokeWidth={8} fill="none" strokeDasharray="14 18" />)}
  </g>
);
const NeelThroat: React.FC<{x: number; y: number; s: number; k?: number}> = ({x, y, s, k = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={k}><rect x={-15} y={-112} width={30} height={16} rx={7} fill="#1E5AD8" /><Glow cx={0} cy={-104} r={30} c="#4A8AFF" o={0.6} /></g>
);
const SJ1: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.15, dur * 0.8);
  return (
    <Svg zoom={1.1 - p(f, 0, 40) * 0.1} oy={1400}>
      <Sky id="sj1" c={NIGHT} /><Stars n={50} f={f} seed="sj1" h={1000} /><Ground c="#24223A" />
      <Glow cx={540} cy={1400} r={520} c="#5AE83A" o={0.3 * (1 - k) + 0.05} /><Glow cx={540} cy={1300} r={520} c="#9AD0FF" o={0.35 * k} />
      <Shivling x={540} y={1720} s={1.9} />
      <Poison cx={540} cy={1180} f={f} r={150} o={1 - k} />
      <g transform="translate(700 1000) rotate(-30)"><path d="M-70 -50 Q-90 40 -40 70 H40 Q90 40 70 -50Z" fill="#B8862E" /><rect x={-60} y={-70} width={120} height={24} rx={10} fill="#8A5A1C" /></g>
      {Array.from({length: 14}).map((_, i) => { const t = ((f * 4 + i * 26) % 360) / 360; return <ellipse key={i} cx={650 - t * 90 + Math.sin(i) * 8} cy={1030 + t * 360} rx={9} ry={15} fill="#9AD0FF" opacity={0.9} />; })}
    </Svg>
  );
};
const SJ2: React.FC<SP> = ({f}) => {
  const d = Math.sin(f / 10) * 40;
  return (
    <Svg>
      <Sky id="sj2" c={NIGHT} /><Stars n={40} f={f} seed="sj2" h={900} />
      <Waves f={f} y={1560} c="#1E4A7A" />
      <Mandar x={540} y={1640} f={f} s={1.1} />
      <path d={`M120 ${1300 + d * 0.3} Q330 ${1260} 450 ${1270} M630 1270 Q760 1260 960 ${1300 - d * 0.3}`} stroke="#2E8A4A" strokeWidth={30} fill="none" strokeLinecap="round" />
      <A who="indra" x={280 + d * 0.3} y={1620} s={1.8} pose={{eyes: 'open', mouth: 'grit', armL: -100, armR: -110}} />
      <A who="asur" x={800 - d * 0.3} y={1620} s={1.8} flip pose={{eyes: 'angry', mouth: 'grit', armL: -100, armR: -110}} />
    </Svg>
  );
};
const SJ3: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.1, dur * 0.7);
  return (
    <Svg>
      <Sky id="sj3" c={NIGHT} /><Stars n={30} f={f} seed="sj3" h={800} />
      <Waves f={f} y={1560} c="#1E3A4A" />
      <Poison cx={540} cy={lerp(k, 1650, 1180)} f={f} r={lerp(k, 80, 260)} />
    </Svg>
  );
};
const SJ4: React.FC<SP> = ({f}) => (
  <Svg shake={f % 20 < 3 ? f : 0}>
    <Sky id="sj4" c={NIGHT} /><Hills c="#1E2A1E" y={1580} /><Ground c="#16221A" />
    <Glow cx={540} cy={1100} r={700} c="#5AE83A" o={0.4} />
    {[200, 420, 660, 880].map((x, i) => <g key={x}><rect x={x - 60} y={1500 + (i % 2) * 40} width={120} height={220} fill="#3A3A2A" /><path d={`M${x - 75} ${1500 + (i % 2) * 40} L${x} ${1420 + (i % 2) * 40} L${x + 75} ${1500 + (i % 2) * 40}Z`} fill="#5A4A2A" /></g>)}
    <Poison cx={540} cy={1000} f={f} r={320} o={0.85} />
    <Poison cx={250} cy={1250} f={f + 30} r={160} o={0.6} /><Poison cx={830} cy={1250} f={f + 60} r={160} o={0.6} />
  </Svg>
);
const SJ5: React.FC<SP> = ({f, dur}) => {
  const t = p(f, 0, dur);
  return (
    <Svg>
      <Sky id="sj5" c={NIGHT} /><Ground c="#1E1A28" />
      <Poison cx={540} cy={1150} f={f} r={220} />
      <A who="indra" x={lerp(t, 360, 250)} y={1640} s={2.2} flip pose={{eyes: 'shock', mouth: 'o', armL: 140, armR: 60, legL: Math.sin(f / 3) * 25, legR: -Math.sin(f / 3) * 25}} />
      <A who="asur" x={lerp(t, 720, 830)} y={1640} s={2.2} pose={{eyes: 'shock', mouth: 'o', armL: 140, armR: 60, legL: Math.sin(f / 3) * 25, legR: -Math.sin(f / 3) * 25}} />
    </Svg>
  );
};
const SJ6: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="sj6" c={['#2A3A6A', '#8AB0E0', '#EAF2FF']} /><Peaks y={1500} /><Moon x={760} y={700} r={56} />
    <Rays f={f} cx={540} cy={1200} op={0.25} /><Ground c="#B8C8DA" y={1690} />
    <Glow cx={540} cy={1250} r={460} c="#BFE0FF" o={0.5} />
    <A who="shiv" x={540} y={1640} s={2.8} prop="trishul" pose={{eyes: 'closed', mouth: 'smile', legL: 60, legR: -60, armL: 24}} />
    <A who="brahma" x={280} y={1700} s={1.5} pose={{eyes: 'sad', mouth: 'o', armR: -110}} />
    <A who="indra" x={810} y={1700} s={1.5} flip pose={{eyes: 'sad', mouth: 'o', armR: -110}} />
  </Svg>
);
const SJ7: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.2, dur * 0.75);
  return (
    <Svg>
      <Sky id="sj7" c={NIGHT} /><Stars n={40} f={f} seed="sj7" h={900} /><Peaks y={1520} /><Ground c="#2A2A40" y={1690} />
      <Glow cx={540} cy={1200} r={480} c="#9AD0FF" o={0.4} />
      <A who="shiv" x={540} y={1650} s={2.9} pose={{eyes: 'closed', mouth: 'o', armR: -150, armL: 20, head: -6}} />
      <Poison cx={lerp(k, 680, 560)} cy={lerp(k, 1000, 1160)} f={f} r={lerp(k, 130, 20)} o={1 - k * 0.8} />
      <NeelThroat x={540} y={1650} s={2.9} k={k} />
    </Svg>
  );
};
const SJ8: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="sj8" c={NIGHT} /><Stars n={40} f={f} seed="sj8" h={900} /><Peaks y={1520} /><Ground c="#2A2A40" y={1690} />
    <Glow cx={540} cy={1200} r={460} c="#4A8AFF" o={0.45} />
    <A who="shiv" x={390} y={1650} s={2.7} pose={{eyes: 'closed', mouth: 'grit', armL: 20, armR: -20, head: Math.sin(f / 4) * 4}} />
    <NeelThroat x={390} y={1650} s={2.7} />
    <A who="parvati" x={740} y={1650} s={2.5} flip pose={{eyes: 'shock', mouth: 'o', armL: -120, armR: -140}} />
  </Svg>
);
const SJclose: React.FC<SP> = ({f}) => {
  const s = 5.2 + f * 0.002;
  return (
    <Svg voff={220}>
      <Sky id="sjclose" c={['#1A2A6A', '#4A7AD8', '#BFE0FF']} />
      <Rays f={f} cx={540} cy={1050} op={0.2} />
      <Glow cx={540} cy={1050} r={700} c="#6AA0FF" o={0.6} />
      <defs><clipPath id="sjclosec"><circle cx={540} cy={1050} r={330} /></clipPath></defs>
      <circle cx={540} cy={1050} r={330} fill="#1A0E0A" />
      <g clipPath="url(#sjclosec)"><A who="shiv" x={540} y={1050 + 150 * s} s={s} pose={{eyes: 'closed', mouth: 'smile'}} /><NeelThroat x={540} y={1050 + 150 * s} s={s} /></g>
      <circle cx={540} cy={1050} r={330} fill="none" stroke="#F0C25A" strokeWidth={14} />
      <circle cx={540} cy={1050} r={352} fill="none" stroke="#F0C25A" strokeWidth={3} opacity={0.6} />
    </Svg>
  );
};
const SJ10: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="sj10" c={NIGHT} /><Stars n={40} f={f} seed="sj10" h={900} /><Ground c="#2A1A28" y={1690} />
    <Glow cx={540} cy={1300} r={520} c="#FF6A3A" o={0.3 + Math.sin(f / 6) * 0.08} />
    <A who="shiv" x={540} y={1650} s={2.9} pose={{eyes: 'closed', mouth: 'flat', legL: 60, legR: -60, armL: 24, armR: -24}} />
    <NeelThroat x={540} y={1650} s={2.9} />
    {Array.from({length: 10}).map((_, i) => { const t = ((f * 1.5 + i * 20) % 200) / 200; return <path key={i} d={`M${330 + i * 45} ${1500 - t * 500} q12 -20 0 -40 q-12 -20 0 -40`} stroke="#FF8A5A" strokeWidth={5} fill="none" opacity={(1 - t) * 0.6} />; })}
  </Svg>
);
const SJ11: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="sj11" c={['#2A3A6A', '#8AB0E0', '#EAF2FF']} /><Peaks y={1520} /><Rays f={f} cx={540} cy={1100} op={0.3} /><Ground c="#B8C8DA" y={1690} />
    <Glow cx={540} cy={1250} r={460} c="#BFE0FF" o={0.55} />
    <A who="shiv" x={540} y={1650} s={2.7} pose={{eyes: 'closed', mouth: 'smile', legL: 60, legR: -60, armL: 24, armR: -24}} />
    <NeelThroat x={540} y={1650} s={2.7} />
    {Array.from({length: 16}).map((_, i) => { const t = ((f * 5 + i * 30) % 480) / 480; return <ellipse key={i} cx={420 + (i % 4) * 80 + Math.sin(i) * 10} cy={700 + t * 500} rx={8} ry={14} fill="#9AD0FF" opacity={0.85} />; })}
    {[0, 1, 2].map((i) => { const t = ((f * 0.8 + i * 40) % 120) / 120; return <g key={i} transform={`translate(${300 + i * 240} ${700 + t * 500}) rotate(${f * 2 + i * 60})`}>{[-40, 0, 40].map((a) => <path key={a} d="M0 0 Q-14 -24 0 -50 Q14 -24 0 0Z" fill="#3E9A3A" transform={`rotate(${a})`} />)}</g>; })}
  </Svg>
);
const SJ12: React.FC<SP> = ({f}) => <Scroll f={f} id="sj12" />;
const SJ13: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="sj13" c={WARM} /><Rays f={f} cx={540} cy={1200} op={0.3} /><Glow cx={540} cy={1350} r={520} c="#FFE2A0" o={0.5} /><Ground c="#5A3E34" />
    <Shivling x={540} y={1720} s={1.8} />
    <A who="mother" x={830} y={1680} s={1.9} flip pose={{eyes: 'closed', mouth: 'smile', armR: -100}} />
    <g transform="translate(700 1150) rotate(-35)"><path d="M-50 -36 Q-64 30 -28 52 H28 Q64 30 50 -36Z" fill="#B8862E" /><rect x={-42} y={-52} width={84} height={18} rx={8} fill="#8A5A1C" /></g>
    {Array.from({length: 10}).map((_, i) => { const t = ((f * 4 + i * 30) % 300) / 300; return <ellipse key={i} cx={650 - t * 90} cy={1180 + t * 260} rx={8} ry={13} fill="#9AD0FF" opacity={0.9} />; })}
    <Diyas f={f} xs={[220]} y={1760} />
  </Svg>
);
const SJ14: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="sj14" c={NIGHT} /><Stars n={40} f={f} seed="sj14" h={1000} /><Ground c="#1E1A38" />
    <Glow cx={290} cy={1300} r={320} c="#FFD27A" o={0.4} /><Glow cx={800} cy={1300} r={320} c="#6AA0FF" o={0.45} />
    <A who="shiv" x={540} y={1650} s={2.7} pose={{eyes: 'open', mouth: 'smile', armL: 90, armR: -90, blink: blink(f)}} />
    <NeelThroat x={540} y={1650} s={2.7} />
  </Svg>
);
export const shivjal: Cfg = {
  id: 'ShivJal', voice: 'shivjal.wav', script: sSj, timings: tSj, pushIn: true,
  hook: 'शिवलिंग पर जल, ज़हर की आग बुझाने के लिए',
  scenes: [[SJ1, [0]], [SJ2, [1]], [SJ3, [2]], [SJ4, [3]], [SJ5, [4]], [SJ6, [5]], [SJ7, [6]], [SJ8, [7]], [SJclose, [8]], [SJ10, [9]], [SJ11, [10]], [SJ12, [11]], [SJ13, [12]], [SJ14, [13]], [SJ1, [14]]],
  titles: Array.from({length: 15}, () => null),
  fx: {},
  end: END, endScene: EndCard,
};

// ================= LAKSHMAN TYAG =================
const LT1: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.3, dur * 0.8);
  return (
    <Svg zoom={1.1 - p(f, 0, 40) * 0.1} oy={1400}>
      <PalaceBG tint="#3A1030" /><Ground c="#2A1A2A" y={1740} />
      <Glow cx={380} cy={1250} r={380} c="#9AC8FF" o={0.35} /><Glow cx={720} cy={1300} r={380} c="#E23A3A" o={0.25 + k * 0.3} />
      <A who="ram" x={380} y={1650} s={2.6} pose={{eyes: 'sad', mouth: 'sad', armR: -100 + k * 20, blink: blink(f)}} />
      <A who="lakshman" x={710} y={1660} s={2.4} flip o={1 - k * 0.35} pose={{eyes: 'down', mouth: 'flat', head: 12, armL: -20, armR: 20}} />
    </Svg>
  );
};
const LT2: React.FC<SP> = ({f, dur}) => {
  const t = p(f, 0, dur * 0.8);
  return (
    <Svg>
      <PalaceBG tint="#5A2A08" /><Rays f={f} cx={540} cy={1150} op={0.15} /><Ground c="#3A2440" y={1740} />
      <Throne x={360} y={1740} s={1.2} />
      <A who="ram" x={360} y={1640} s={2.3} pose={{eyes: 'open', mouth: 'flat', blink: blink(f)}} />
      <A who="kaal" x={lerp(t, 900, 720)} y={1650} s={2.4} flip pose={{eyes: 'down', mouth: 'flat', legL: Math.sin(f / 5) * 15 * (1 - t), legR: -Math.sin(f / 5) * 15 * (1 - t), armR: -40}} />
    </Svg>
  );
};
const LT3: React.FC<SP> = ({f}) => (
  <Svg>
    <CosmicBG f={f} c="#2A1A5A" /><Glow cx={540} cy={1200} r={560} c="#8A7AD8" o={0.4} />
    <g transform={`translate(540 950) rotate(${f * 0.6})`}>{Array.from({length: 12}).map((_, i) => <rect key={i} x={-6} y={-330} width={12} height={46} rx={6} fill="#C9B8FF" transform={`rotate(${i * 30})`} />)}<circle r={300} fill="none" stroke="#C9B8FF" strokeWidth={8} opacity={0.6} /><rect x={-5} y={-220} width={10} height={220} rx={5} fill="#F0C25A" transform={`rotate(${f * 3})`} /></g>
    <A who="kaal" x={540} y={1660} s={2.8} pose={{eyes: 'glow', mouth: 'flat', armL: 40, armR: -40}} />
  </Svg>
);
const LT4: React.FC<SP> = ({f}) => (
  <Svg>
    <PalaceBG tint="#2A1030" /><Ground c="#2A1A2A" y={1740} />
    <Glow cx={700} cy={1250} r={400} c="#8A7AD8" o={0.45} />
    <A who="ram" x={370} y={1650} s={2.4} pose={{eyes: 'shock', mouth: 'o', blink: blink(f)}} />
    <A who="kaal" x={710} y={1650} s={2.5} flip pose={{eyes: 'glow', mouth: 'flat', armR: -150 + Math.sin(f / 8) * 6}} />
    <g transform={`translate(${650} ${1080 + Math.sin(f / 10) * 8})`}><rect x={-8} y={-110} width={16} height={180} rx={8} fill="#C9C2D8" /><path d="M-60 -110 Q0 -180 60 -110 Q0 -140 -60 -110Z" fill="#C9C2D8" /></g>
  </Svg>
);
const LT5: React.FC<SP> = ({f}) => (
  <Svg>
    <PalaceBG tint="#3A1408" /><Ground c="#3A2440" y={1740} />
    <Door x={710} />
    <A who="lakshman" x={360} y={1690} s={2.7} prop="bow" pose={{eyes: 'open', mouth: 'flat', armR: -20, blink: blink(f)}} />
  </Svg>
);
const LT6: React.FC<SP> = ({f, dur}) => {
  const t = p(f, 0, dur * 0.7);
  return (
    <Svg>
      <Sky id="lt6" c={WARM} /><Hills c="#6A4A3A" y={1600} /><Ground c="#5A3E34" />
      <Glow cx={lerp(t, 900, 560)} cy={1300} r={380} c="#FF5A1A" o={0.45} />
      <A who="durvasa" x={lerp(t, 900, 560)} y={1650} s={2.8} flip pose={{eyes: 'angry', mouth: 'grit', armR: -60, legL: Math.sin(f / 4) * 20 * (1 - t), legR: -Math.sin(f / 4) * 20 * (1 - t)}} />
    </Svg>
  );
};
const LT7: React.FC<SP> = ({f}) => (
  <Svg shake={f % 30 < 3 ? f : 0}>
    <Sky id="lt7" c={NIGHT} /><Glow cx={680} cy={1200} r={560} c="#FF5A1A" o={0.4} />
    {[180, 360, 720, 900].map((x, i) => <g key={x}><rect x={x - 70} y={1300 + (i % 2) * 60} width={140} height={440} fill="#4A3A5A" /><path d={`M${x - 85} ${1300 + (i % 2) * 60} L${x} ${1200 + (i % 2) * 60} L${x + 85} ${1300 + (i % 2) * 60}Z`} fill="#8A6A3A" /></g>)}
    <Ground c="#2A1A2A" />
    <A who="lakshman" x={330} y={1650} s={2.3} pose={{eyes: 'shock', mouth: 'o', armR: -60}} />
    <A who="durvasa" x={700} y={1640} s={2.7} flip pose={{eyes: 'angry', mouth: 'grit', armR: -150 + Math.sin(f / 4) * 10, armL: 40}} />
  </Svg>
);
const LT8: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="lt8" c={NIGHT} /><Stars n={40} f={f} seed="lt8" h={1000} /><Ground c="#1E1A38" />
    <Glow cx={280} cy={1350} r={330} c="#FFD27A" o={0.4} /><Glow cx={800} cy={1350} r={330} c="#E23A3A" o={0.4} />
    {[230, 300, 370].map((x, i) => <A key={x} who={i === 1 ? 'mother' : 'oldman'} x={x} y={1700} s={1.1} pose={{eyes: 'sad', mouth: 'flat'}} />)}
    <g transform={`translate(800 ${1250 + Math.sin(f / 10) * 8}) rotate(-30)`}><rect x={-8} y={-150} width={16} height={240} rx={6} fill="#C9C2D8" /><rect x={-40} y={60} width={80} height={16} rx={6} fill="#EBB43C" /><rect x={-10} y={76} width={20} height={60} rx={6} fill="#8A5A1C" /></g>
    <A who="lakshman" x={540} y={1680} s={2.7} pose={{eyes: 'sad', mouth: 'flat', head: Math.sin(f / 14) * 10, blink: blink(f)}} />
  </Svg>
);
const LT9: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.35, dur * 0.85);
  return (
    <Svg>
      <PalaceBG tint="#2A1030" /><Ground c="#2A1A2A" y={1740} />
      <Door x={700} open={k} glow="#C9B8FF" />
      <A who="lakshman" x={lerp(k, 380, 470)} y={1700} s={2.6} pose={{eyes: 'closed', mouth: 'flat', armR: -60 - k * 40}} />
    </Svg>
  );
};
const LTclose: React.FC<SP> = ({f}) => (
  <CloseUp who="ram" f={f} id="ltclose" c={['#1A1040', '#4A3A8A', '#9A8AD8']} pose={{eyes: 'sad', mouth: 'sad'}}>
    <Glow cx={540} cy={1050} r={680} c="#9AC8FF" o={0.45} />
    <Tears f={f} x={540} y={1050} />
  </CloseUp>
);
const LT11: React.FC<SP> = ({f}) => (
  <Svg>
    <PalaceBG tint="#3A1408" /><Rays f={f} cx={700} cy={1150} op={0.2} /><Ground c="#3A2440" y={1740} />
    <A who="ram" x={370} y={1660} s={2.4} pose={{eyes: 'down', mouth: 'sad', head: 10}} />
    <A who="vashishtha" x={710} y={1650} s={2.5} flip pose={{eyes: 'closed', mouth: 'flat', armR: -110 + Math.sin(f / 10) * 6, blink: blink(f)}} />
  </Svg>
);
const LT12: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.35, dur * 0.95);
  return (
    <Svg>
      <Sky id="lt12" c={WARM} /><Rays f={f} cx={540} cy={1100} op={0.15 + k * 0.3} />
      <Waves f={f} y={1600} c="#2A5A8A" /><path d="M-200 1720 Q540 1660 1280 1720 V2100 H-200Z" fill="#A5875A" />
      <Glow cx={540} cy={1250} r={400} c="#FFF0B0" o={0.3 + k * 0.4} />
      <A who="lakshman" x={540} y={1690 - k * 120} s={2.7} o={1 - k * 0.6} pose={{eyes: 'closed', mouth: 'smile', legL: 60, legR: -60, armL: 24, armR: -24}} />
    </Svg>
  );
};
const LT13: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="lt13" c={WARM} /><Rays f={f} cx={540} cy={1000} op={0.25} /><Waves f={f} y={1560} c="#2A6A9A" />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={140 + i * 20} y={1600 + i * 40} width={800 - i * 40} height={40} fill={i % 2 ? '#C9A880' : '#B8946A'} />)}
    <rect x={380} y={1300} width={320} height={300} fill="#E8CFA0" /><path d="M360 1300 Q540 1120 720 1300Z" fill="#E57A2B" /><path d="M540 1180 V1060" stroke="#8A5A1C" strokeWidth={8} /><path d={`M540 1065 Q600 ${1055 + Math.sin(f / 5) * 12} 650 ${1080 + Math.sin(f / 5 + 1) * 12} L540 1120Z`} fill="#E57A2B" />
    <path d="M490 1600 V1460 Q540 1400 590 1460 V1600Z" fill="#5A2A1A" /><Glow cx={540} cy={1520} r={120} c="#FFD27A" o={0.8} />
    <Diyas f={f} xs={[260, 820]} y={1730} />
  </Svg>
);
const LT14: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="lt14" c={NIGHT} /><Stars n={40} f={f} seed="lt14" h={1000} /><Ground c="#1E1A38" />
    <Glow cx={380} cy={1350} r={340} c="#9AC8FF" o={0.4} /><Glow cx={710} cy={1350} r={340} c="#FFB02E" o={0.4} />
    <A who="ram" x={380} y={1650} s={2.4} pose={{eyes: 'open', mouth: 'flat', blink: blink(f)}} prop="bow" />
    <A who="lakshman" x={710} y={1650} s={2.4} flip pose={{eyes: 'open', mouth: 'smile', blink: blink(f, 30)}} />
  </Svg>
);
export const lakshmantyag: Cfg = {
  id: 'LakshmanTyag', voice: 'lakshmantyag.wav', script: sLt, timings: tLt, pushIn: true,
  hook: 'राम ने लक्ष्मण को मौत की सज़ा दी',
  scenes: [[LT1, [0]], [LT2, [1]], [LT3, [2]], [LT4, [3]], [LT5, [4]], [LT6, [5]], [LT7, [6]], [LT8, [7]], [LT9, [8]], [LTclose, [9]], [LT11, [10]], [LT12, [11]], [LT13, [12]], [LT14, [13]], [LT1, [14]]],
  titles: Array.from({length: 15}, () => null),
  fx: {},
  end: END, endScene: EndCard,
};
