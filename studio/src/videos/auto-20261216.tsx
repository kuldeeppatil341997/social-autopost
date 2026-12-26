import React from 'react';
import sAp from '../../videos/annapurna/script.json';
import tAp from '../../videos/annapurna/timings.json';
import sEd from '../../videos/ekdant/script.json';
import tEd from '../../videos/ekdant/timings.json';
import sSv from '../../videos/suvarchala/script.json';
import tSv from '../../videos/suvarchala/timings.json';
import {A, blink, CosmicBG, EndCard, Glow, Hills, lerp, p, PalaceBG, Peaks, Place, Rays, Sky, Stars, Svg} from '../kit';
import {Vanar} from '../chars';
import type {Pose} from '../chars';
import {CloseUp, Scroll} from './batch5';
import {Book, Diyas, Waves} from './auto-20261204';
import type {SP} from '../scenes';
import type {Cfg} from '../engine';

const END = {pill: 'कालचित्र', title: 'ऐसी ही\nअनसुनी कथाएँ', sub: 'फॉलो करें @kaalchitra.verse'};
const WARM: string[] = ['#3A1A06', '#C2703A', '#F7C27A'];
const NIGHT: string[] = ['#05060f', '#1A1A3A', '#2A2A50'];
const SNOW: string[] = ['#2A3A6A', '#8AB0E0', '#EAF2FF'];

// ---------- shared props ----------
const Ground: React.FC<{c?: string; y?: number}> = ({c = '#5A4A3A', y = 1700}) => <rect x={-200} y={y} width={1480} height={420} fill={c} />;
const Hanu: React.FC<{x: number; y: number; s?: number; flip?: boolean; rot?: number; pose?: Pose; gada?: boolean; o?: number}> = ({x, y, s = 2.2, flip, rot, pose, gada = false, o}) => (
  <Place x={x} y={y} s={s} flip={flip} rot={rot} o={o}><Vanar kind="hanuman" prop={gada ? 'gada' : 'none'} pose={pose} /></Place>
);
const Bowl: React.FC<{x: number; y: number; s?: number; full?: number}> = ({x, y, s = 1, full = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {full > 0 && <ellipse cx={0} cy={-6} rx={50} ry={14 + full * 14} fill="#F4EFE4" />}
    <path d="M-62 -8 Q-58 46 0 50 Q58 46 62 -8Z" fill="#6A4A2A" /><ellipse cx={0} cy={-8} rx={62} ry={14} fill="none" stroke="#8A6A3A" strokeWidth={6} />
  </g>
);
const Thali: React.FC<{x: number; y: number; s?: number; f: number}> = ({x, y, s = 1, f}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={120} ry={40} fill="#C9A24A" /><ellipse cx={0} cy={-4} rx={104} ry={32} fill="#E8C86A" />
    <ellipse cx={-40} cy={-12} rx={34} ry={14} fill="#F4EFE4" /><circle cx={30} cy={-14} r={16} fill="#E5A81E" /><circle cx={60} cy={-4} r={12} fill="#6AA03A" /><ellipse cx={0} cy={10} rx={26} ry={10} fill="#D9A06A" />
    {[0, 1, 2].map((i) => { const t = ((f + i * 20) % 60) / 60; return <path key={i} d={`M${-30 + i * 30} ${-30 - t * 80} q10 -14 0 -28`} stroke="#FFF" strokeWidth={5} fill="none" opacity={(1 - t) * 0.6} strokeLinecap="round" />; })}
  </g>
);
const Pot: React.FC<{x: number; y: number; s?: number; f: number; fire?: number; steam?: number}> = ({x, y, s = 1, f, fire = 1, steam = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-110 40 h220 l-20 40 h-180z" fill="#5A3A2A" />
    {fire > 0 && [-50, 0, 50].map((dx, i) => <path key={dx} d={`M${dx - 20} 40 Q${dx} ${-10 - Math.sin(f / 3 + i) * 14} ${dx + 20} 40Z`} fill={i % 2 ? '#FFB02E' : '#FF6A1A'} opacity={fire} />)}
    <path d="M-90 -100 Q-120 0 -70 30 H70 Q120 0 90 -100Z" fill="#8A5A2A" /><ellipse cx={0} cy={-100} rx={92} ry={20} fill="#5A3A1A" />
    {steam > 0 && [0, 1, 2, 3].map((i) => { const t = ((f + i * 15) % 60) / 60; return <circle key={i} cx={-40 + i * 26 + Math.sin(f / 8 + i) * 10} cy={-120 - t * 160} r={16 + t * 20} fill="#FFFFFF" opacity={(1 - t) * 0.45 * steam} />; })}
  </g>
);
const Ladle: React.FC<{x: number; y: number; rot?: number; s?: number}> = ({x, y, rot = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><rect x={-5} y={-150} width={10} height={150} rx={5} fill="#C9A24A" /><path d="M-30 0 Q0 40 30 0Z" fill="#C9A24A" /></g>
);
const Grains: React.FC<{f: number; x: number; y0: number; y1: number; n?: number}> = ({f, x, y0, y1, n = 10}) => (
  <g>{Array.from({length: n}).map((_, i) => { const t = ((f * 2 + i * 13) % 60) / 60; return <ellipse key={i} cx={x + Math.sin(i * 3) * 14} cy={lerp(t, y0, y1)} rx={5} ry={8} fill="#F4EFE4" opacity={0.95} />; })}</g>
);
const Farsa: React.FC<{x: number; y: number; rot?: number; s?: number; glow?: boolean}> = ({x, y, rot = 0, s = 1, glow}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {glow && <Glow cx={0} cy={-120} r={140} c="#9AD0FF" o={0.6} />}
    <rect x={-8} y={-200} width={16} height={300} rx={8} fill="#8A5A1C" />
    <path d="M6 -200 Q90 -230 110 -140 Q80 -150 6 -120Z" fill="#C9D2E0" stroke="#7A8AA0" strokeWidth={4} />
    <circle cx={0} cy={-210} r={12} fill="#EBB43C" />
  </g>
);
const Tusk: React.FC<{x: number; y: number; rot?: number; s?: number}> = ({x, y, rot = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><path d="M0 0 Q30 10 60 -10 Q34 18 0 16Z" fill="#F4EFE4" stroke="#C9B8A0" strokeWidth={2} /></g>
);
const Modaks: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={10} rx={110} ry={28} fill="#C9A24A" />
    {[[-50, 0], [0, 0], [50, 0], [-25, -34], [25, -34], [0, -66]].map(([dx, dy], i) => <path key={i} d={`M${dx - 24} ${dy} Q${dx - 24} ${dy - 30} ${dx} ${dy - 44} Q${dx + 24} ${dy - 30} ${dx + 24} ${dy}Z`} fill="#F4E2B8" stroke="#D9B878" strokeWidth={3} />)}
  </g>
);
const Orbs: React.FC<{f: number; lit: number; cy?: number; r?: number; locked?: boolean}> = ({f, lit, cy = 720, r = 300, locked}) => (
  <g>{Array.from({length: 9}).map((_, i) => {
    const a = Math.PI + (i / 8) * Math.PI;
    const x = 540 + Math.cos(a) * r, y = cy + 260 + Math.sin(a) * 260 + Math.sin(f / 10 + i) * 8;
    const on = i < lit;
    return <g key={i}>{on && <Glow cx={x} cy={y} r={60} c="#FFE27A" o={0.6} />}<circle cx={x} cy={y} r={26} fill={on ? '#FFE27A' : '#4A4A6A'} stroke="#F0C25A" strokeWidth={3} />{locked && !on && <path d={`M${x - 12} ${y - 2} h24 v18 h-24z M${x - 7} ${y - 2} v-8 q7 -10 14 0 v8`} fill="none" stroke="#F0C25A" strokeWidth={3} />}</g>;
  })}</g>
);
const Mala: React.FC<{cx: number; cy: number; r?: number; f: number}> = ({cx, cy, r = 70, f}) => (
  <g>{Array.from({length: 18}).map((_, i) => { const a = (i / 18) * Math.PI * 2 + f / 60; return <circle key={i} cx={cx + Math.cos(a) * r} cy={cy + Math.sin(a) * r * 1.2} r={11} fill={i % 2 ? '#FF8A1A' : '#FFD23A'} />; })}</g>
);
const Petals: React.FC<{f: number; n?: number}> = ({f, n = 16}) => (
  <g>{Array.from({length: n}).map((_, i) => { const t = ((f * 0.8 + i * 23) % 140) / 140; return <ellipse key={i} cx={180 + ((i * 97) % 720) + Math.sin(f / 12 + i) * 30} cy={500 + t * 1200} rx={9} ry={14} fill={i % 2 ? '#FF7A9A' : '#FFB02E'} opacity={0.85} transform={`rotate(${f * 3 + i * 40} ${180 + ((i * 97) % 720)} ${500 + t * 1200})`} />; })}</g>
);
const Sparkle: React.FC<{f: number; cx: number; cy: number; r?: number; o?: number}> = ({f, cx, cy, r = 200, o = 1}) => (
  <g opacity={o}>{Array.from({length: 16}).map((_, i) => { const a = i * 2.2 + f / 20; const rr = r * (0.3 + ((i * 41) % 70) / 100); return <circle key={i} cx={cx + Math.cos(a) * rr} cy={cy + Math.sin(a) * rr - (f % 40)} r={5 + (i % 3) * 3} fill="#FFE9A0" opacity={0.8} />; })}</g>
);
const Temple: React.FC<{f: number; children?: React.ReactNode}> = ({f, children}) => (
  <g>
    {[0, 1, 2, 3].map((i) => <rect key={i} x={140 + i * 20} y={1600 + i * 40} width={800 - i * 40} height={40} fill={i % 2 ? '#C9A880' : '#B8946A'} />)}
    <rect x={250} y={1060} width={580} height={540} fill="#E8CFA0" />
    <path d="M220 1060 L540 640 L860 1060Z" fill="#E57A2B" /><path d="M300 1060 L540 760 L780 1060Z" fill="#F2A93A" />
    <path d="M540 700 V560" stroke="#8A5A1C" strokeWidth={8} /><path d={`M540 565 Q610 ${555 + Math.sin(f / 5) * 12} 670 ${585 + Math.sin(f / 5 + 1) * 12} L540 630Z`} fill="#E57A2B" />
    <path d="M330 1600 V1240 Q540 1060 750 1240 V1600Z" fill="#5A2A1A" /><Glow cx={540} cy={1420} r={240} c="#FFD27A" o={0.7} />
    {children}
  </g>
);
const Field: React.FC<{f: number; dry?: number}> = ({f, dry = 1}) => (
  <g>
    <rect x={-200} y={1600} width={1480} height={520} fill={dry > 0.5 ? '#A5875A' : '#6A8A3A'} />
    {Array.from({length: 9}).map((_, i) => <path key={i} d={`M${-100 + i * 150} 1640 l60 40 l-30 50 M${-60 + i * 150} 1760 l70 -20 l20 60`} stroke="#6A4A2A" strokeWidth={4} fill="none" opacity={dry} />)}
    {Array.from({length: 12}).map((_, i) => <path key={'s' + i} d={`M${60 + i * 90} 1640 q${8 + Math.sin(f / 20 + i) * 4} -60 ${30 * dry} -${120 - dry * 50}`} stroke={dry > 0.5 ? '#8A6A2A' : '#4A8A2A'} strokeWidth={6} fill="none" strokeLinecap="round" />)}
  </g>
);

// ================= ANNAPURNA =================
const AP1: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.2, dur * 0.9);
  return (
    <Svg zoom={1.1 - p(f, 0, 40) * 0.1} oy={1400}>
      <PalaceBG tint="#7A3A08" /><Rays f={f} cx={700} cy={1150} op={0.3} /><Ground c="#5A3A2A" y={1740} />
      <Glow cx={700} cy={1250} r={420} c="#FFD27A" o={0.5} />
      <A who="shiv" x={360} y={1660} s={2.5} pose={{eyes: 'down', mouth: 'flat', armR: -70, blink: blink(f)}} />
      <A who="annapurna" x={720} y={1650} s={2.5} flip pose={{eyes: 'open', mouth: 'smile', armR: -80, blink: blink(f, 30)}} />
      <Bowl x={540} y={1560} s={1.1} full={k} />
      <Ladle x={610} y={1480} rot={-60 + Math.sin(f / 8) * 8} s={1} />
      <Grains f={f} x={555} y0={1480} y1={1545} n={8} />
    </Svg>
  );
};
const AP2: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="ap2" c={SNOW} /><Peaks y={1500} /><Rays f={f} cx={540} cy={1100} op={0.2} /><Ground c="#B8C8DA" y={1690} />
    <A who="shiv" x={390} y={1650} s={2.5} pose={{eyes: 'open', mouth: 'o', armR: -110 + Math.sin(f / 6) * 15, blink: blink(f)}} />
    <A who="parvati" x={700} y={1650} s={2.4} flip pose={{eyes: 'angry', mouth: 'flat', armR: -60 - Math.sin(f / 7) * 15, blink: blink(f, 20)}} />
  </Svg>
);
const AP3: React.FC<SP> = ({f}) => (
  <Svg>
    <CosmicBG f={f} c="#2A1A5A" /><Glow cx={540} cy={1150} r={560} c="#8A7AD8" o={0.4} />
    <g transform={`translate(540 880) rotate(${f * 0.8})`}>{Array.from({length: 3}).map((_, i) => <ellipse key={i} rx={300 - i * 60} ry={120 - i * 20} fill="none" stroke="#C9B8FF" strokeWidth={6} opacity={0.5} transform={`rotate(${i * 60})`} />)}</g>
    <g opacity={0.4 + Math.sin(f / 8) * 0.4}><Thali x={540} y={880} s={1.2} f={f} /></g>
    <A who="shiv" x={540} y={1660} s={2.8} pose={{eyes: 'closed', mouth: 'smile', armR: -130, armL: 20}} />
  </Svg>
);
const AP4: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="ap4" c={SNOW} /><Peaks y={1500} /><Ground c="#B8C8DA" y={1690} />
    <Glow cx={540} cy={1250} r={500} c="#FFD27A" o={0.45} />
    {[260, 820].map((x, i) => <g key={x}><ellipse cx={x} cy={1680} rx={110} ry={40} fill="#E5C06A" /><path d={`M${x - 100} 1680 Q${x} ${1540 + Math.sin(f / 10 + i) * 6} ${x + 100} 1680Z`} fill="#F2D27A" /></g>)}
    <A who="parvati" x={540} y={1650} s={2.9} pose={{eyes: 'sad', mouth: 'flat', head: -8, armL: 20, armR: -20, blink: blink(f)}} />
  </Svg>
);
const AP5: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.25, dur * 0.85);
  return (
    <Svg>
      <Sky id="ap5" c={SNOW} /><Peaks y={1500} /><Ground c="#B8C8DA" y={1690} />
      <Glow cx={540} cy={1250} r={500} c="#FFE9A0" o={0.3 + k * 0.4} />
      <A who="parvati" x={540} y={1650 - k * 100} s={2.9} o={1 - k} pose={{eyes: 'closed', mouth: 'flat', armL: 30, armR: -30}} />
      <Sparkle f={f} cx={540} cy={1250} r={320} o={k} />
    </Svg>
  );
};
const AP6: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="ap6" c={WARM} /><Hills c="#7A5A3A" y={1580} /><Field f={f} dry={1} />
    <Pot x={540} y={1620} s={1.1} f={f} fire={0} steam={0} />
    <A who="oldman" x={300} y={1690} s={2.2} pose={{eyes: 'sad', mouth: 'sad', head: 8, armR: -40}} />
    <A who="mother" x={790} y={1690} s={2.2} flip pose={{eyes: 'sad', mouth: 'sad', head: 8, armR: -60}} />
  </Svg>
);
const AP7: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="ap7" c={NIGHT} /><Stars n={40} f={f} seed="ap7" h={900} /><Peaks y={1520} /><Ground c="#2A2A40" y={1690} />
    <Glow cx={540} cy={1250} r={460} c="#9AD0FF" o={0.35} />
    <A who="shiv" x={540} y={1660} s={2.9} pose={{eyes: 'sad', mouth: 'flat', head: Math.sin(f / 14) * 6, armL: 30, armR: -20, blink: blink(f)}} />
    <Bowl x={760} y={1660} s={1.2} />
  </Svg>
);
const AP8: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="ap8" c={WARM} /><Rays f={f} cx={540} cy={1050} op={0.3} />
    <Waves f={f} y={1560} c="#2A6A9A" />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={-100} y={1600 + i * 40} width={1280} height={40} fill={i % 2 ? '#C9A880' : '#B8946A'} />)}
    {[230, 850].map((x) => <g key={x}><rect x={x - 70} y={1150} width={140} height={450} fill="#E8CFA0" /><path d={`M${x - 90} 1150 L${x} 980 L${x + 90} 1150Z`} fill="#E57A2B" /></g>)}
    <rect x={380} y={1250} width={320} height={350} fill="#D9B88A" /><path d="M360 1250 Q540 1120 720 1250Z" fill="#C2262E" />
    <path d="M470 1600 V1430 Q540 1370 610 1430 V1600Z" fill="#5A2A1A" /><Glow cx={540} cy={1480} r={160} c="#FFD27A" o={0.8} />
    {[0, 1, 2, 3].map((i) => { const t = ((f + i * 15) % 60) / 60; return <circle key={i} cx={500 + i * 26 + Math.sin(f / 8 + i) * 10} cy={1230 - t * 220} r={18 + t * 22} fill="#FFFFFF" opacity={(1 - t) * 0.45} />; })}
    <Diyas f={f} xs={[160, 920]} y={1740} />
  </Svg>
);
const APclose: React.FC<SP> = ({f}) => (
  <CloseUp who="annapurna" f={f} id="apclose" c={['#7A2A06', '#F2903A', '#FFE2A0']} pose={{eyes: 'open', mouth: 'smile', blink: blink(f)}}>
    <Glow cx={540} cy={1050} r={700} c="#FFD27A" o={0.6} />
    <Grains f={f} x={240} y0={700} y1={1500} n={8} /><Grains f={f + 20} x={840} y0={700} y1={1500} n={8} />
  </CloseUp>
);
const AP10: React.FC<SP> = ({f, dur}) => {
  const k = p(f, 0, dur * 0.8);
  return (
    <Svg>
      <PalaceBG tint="#7A3A08" /><Rays f={f} cx={540} cy={1150} op={0.3} /><Ground c="#5A3A2A" y={1740} />
      <Glow cx={540} cy={1300} r={420} c="#FFD27A" o={0.5} />
      <A who="shiv" x={370} y={1660} s={2.5} pose={{eyes: 'closed', mouth: 'smile', armR: -70}} />
      <A who="annapurna" x={710} y={1650} s={2.5} flip pose={{eyes: 'open', mouth: 'smile', armR: -90, blink: blink(f)}} />
      <Pot x={830} y={1640} s={0.7} f={f} />
      <Bowl x={540} y={1560} s={1.1} full={k} />
      <Ladle x={610} y={1470} rot={-70} s={1} />
      <Grains f={f} x={555} y0={1470} y1={1545} n={10} />
    </Svg>
  );
};
const AP11: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="ap11" c={SNOW} /><Peaks y={1500} /><Rays f={f} cx={540} cy={1000} op={0.35} /><Ground c="#B8C8DA" y={1690} />
    <Glow cx={540} cy={1100} r={460} c="#FFE2A0" o={0.5} />
    <Thali x={540} y={640} s={1.2} f={f} />
    <A who="shiv" x={540} y={1660} s={2.8} pose={{eyes: 'open', mouth: 'smile', armL: 120, armR: -120, blink: blink(f)}} />
  </Svg>
);
const AP12: React.FC<SP> = ({f}) => <Scroll f={f} id="ap12" />;
const AP13: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="ap13" c={WARM} /><Rays f={f} cx={540} cy={1100} op={0.25} /><Hills c="#7A5A3A" y={1600} /><Ground c="#6A4A34" />
    <Glow cx={540} cy={1300} r={380} c="#FFD27A" o={0.5} />
    <A who="mother" x={380} y={1680} s={2.4} pose={{eyes: 'open', mouth: 'smile', armR: -80, blink: blink(f)}} />
    <A who="oldman" x={720} y={1690} s={2.3} flip pose={{eyes: 'open', mouth: 'smile', armR: -60, blink: blink(f, 30)}} />
    <Thali x={550} y={1560} s={0.8} f={f} />
    <Diyas f={f} xs={[180, 900]} y={1760} />
  </Svg>
);
const AP14: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="ap14" c={NIGHT} /><Stars n={40} f={f} seed="ap14" h={1000} /><Ground c="#1E1A38" />
    <Glow cx={260} cy={1000} r={260} c="#C9B8FF" o={0.4} /><Glow cx={820} cy={1000} r={260} c="#FFD27A" o={0.45} />
    <g opacity={0.5 + Math.sin(f / 8) * 0.3}><Thali x={260} y={1000} s={0.8} f={f} /></g>
    <Thali x={820} y={1000} s={0.8} f={f} />
    <A who="annapurna" x={540} y={1660} s={2.7} pose={{eyes: 'open', mouth: 'smile', armL: 90, armR: -90, blink: blink(f)}} />
  </Svg>
);
export const annapurna: Cfg = {
  id: 'Annapurna', voice: 'annapurna.wav', script: sAp, timings: tAp, pushIn: true,
  hook: 'महादेव को माँ पार्वती से भिक्षा माँगनी पड़ी',
  scenes: [[AP1, [0]], [AP2, [1]], [AP3, [2]], [AP4, [3]], [AP5, [4]], [AP6, [5]], [AP7, [6]], [AP8, [7]], [APclose, [8]], [AP10, [9]], [AP11, [10]], [AP12, [11]], [AP13, [12]], [AP14, [13]], [AP1, [14]]],
  titles: Array.from({length: 15}, () => null),
  fx: {},
  end: END, endScene: EndCard,
};

// ================= EKDANT =================
const ED1: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.1, dur * 0.45);
  const fall = p(f, dur * 0.45, dur * 0.9);
  return (
    <Svg zoom={1.1 - p(f, 0, 40) * 0.1} oy={1400} shake={k > 0.95 && fall < 0.2 ? f : 0}>
      <Sky id="ed1" c={SNOW} /><Peaks y={1500} /><Rays f={f} cx={540} cy={1150} op={0.25} /><Ground c="#B8C8DA" y={1690} />
      <Glow cx={540} cy={1250} r={440} c="#FFD27A" o={0.4} />
      <A who="ganesh" x={540} y={1660} s={2.9} pose={{eyes: k >= 1 ? 'closed' : 'open', mouth: 'flat', head: 6, armL: 20, armR: -20}} />
      {k < 1 && <Farsa x={lerp(k, 1000, 600)} y={lerp(k, 900, 1300)} rot={f * 14} s={1.1} glow />}
      {k >= 1 && <Glow cx={500} cy={1280} r={160} c="#FFFFFF" o={0.6 * (1 - fall)} />}
      {k >= 1 && <Tusk x={lerp(fall, 480, 400)} y={lerp(fall, 1280, 1680)} rot={fall * 400} s={2.2} />}
    </Svg>
  );
};
const ED2: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="ed2" c={WARM} /><Rays f={f} cx={540} cy={1100} op={0.2} /><Hills c="#7A5A3A" y={1600} /><Ground c="#6A4A34" />
    <A who="vyas" x={360} y={1690} s={2.4} pose={{eyes: 'closed', mouth: 'o', armR: -100 + Math.sin(f / 8) * 10, blink: blink(f)}} />
    <A who="ganesh" x={720} y={1680} s={2.4} flip pose={{eyes: 'down', mouth: 'smile', armR: -50 + Math.sin(f / 3) * 8}} />
    <Book x={545} y={1640} s={0.8} />
  </Svg>
);
const ED3: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="ed3" c={NIGHT} /><Stars n={50} f={f} seed="ed3" h={1100} /><Peaks y={1520} /><Ground c="#2A2A40" y={1690} />
    <Glow cx={540} cy={1000} r={380} c="#C9B8FF" o={0.45} />
    <g transform={`translate(0 ${Math.sin(f / 12) * 14})`}><Book x={540} y={1000} s={1.4} k={Math.min(1, f / 40)} c="#8A2A5A" /></g>
    <A who="ganesh" x={540} y={1680} s={2.7} pose={{eyes: 'down', mouth: 'flat', head: -6, blink: blink(f)}} />
  </Svg>
);
const ED4: React.FC<SP> = ({f, dur}) => {
  const t = p(f, 0, dur * 0.85);
  return (
    <Svg>
      <Sky id="ed4" c={SNOW} /><Peaks y={1500} /><Rays f={f} cx={540} cy={1000} op={0.2} /><Ground c="#B8C8DA" y={1690} />
      <A who="parashuram" x={lerp(t, 820, 560)} y={1660} s={2.8} flip pose={{eyes: 'open', mouth: 'flat', armR: -150, legL: Math.sin(f / 4) * 20 * (1 - t), legR: -Math.sin(f / 4) * 20 * (1 - t), blink: blink(f)}} />
      <Farsa x={lerp(t, 820, 560) - 120} y={1230} rot={-15} s={1.2} />
    </Svg>
  );
};
const Gate: React.FC<{x: number}> = ({x}) => (
  <g><rect x={x - 200} y={1100} width={40} height={600} fill="#8A6A4A" /><rect x={x + 160} y={1100} width={40} height={600} fill="#8A6A4A" /><path d={`M${x - 220} 1110 Q${x} 960 ${x + 220} 1110 V1140 Q${x} 1000 ${x - 220} 1140Z`} fill="#B8862E" /></g>
);
const ED5: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="ed5" c={SNOW} /><Peaks y={1500} /><Ground c="#B8C8DA" y={1690} />
    <Glow cx={720} cy={1250} r={300} c="#BFE0FF" o={0.6} />
    <A who="shiv" x={720} y={1440} s={1.5} pose={{eyes: 'closed', mouth: 'smile', legL: 60, legR: -60, armL: 24, armR: -24}} />
    <Gate x={720} />
    <A who="ganesh" x={360} y={1680} s={2.7} prop="mace" pose={{eyes: 'open', mouth: 'smile', blink: blink(f)}} />
  </Svg>
);
const ED6: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="ed6" c={SNOW} /><Peaks y={1500} /><Ground c="#B8C8DA" y={1690} />
    <A who="ganesh" x={380} y={1680} s={2.6} pose={{eyes: 'open', mouth: 'flat', armR: -150 + Math.sin(f / 8) * 6, blink: blink(f)}} />
    <A who="parashuram" x={710} y={1660} s={2.6} flip pose={{eyes: 'angry', mouth: 'grit', armR: -40, blink: blink(f, 20)}} />
    <Farsa x={830} y={1350} rot={10} s={1.1} />
  </Svg>
);
const ED7: React.FC<SP> = ({f}) => {
  const d = Math.sin(f / 4) * 30;
  return (
    <Svg shake={f % 24 < 3 ? f : 0}>
      <Sky id="ed7" c={NIGHT} /><Peaks y={1520} /><Ground c="#2A2A40" y={1690} />
      <Glow cx={540} cy={1250} r={300} c="#FFB02E" o={0.4 + Math.abs(Math.sin(f / 4)) * 0.3} />
      <A who="ganesh" x={360 + d * 0.5} y={1680} s={2.5} prop="mace" pose={{eyes: 'angry', mouth: 'grit', armR: -120 + d, armL: 30}} />
      <A who="parashuram" x={720 - d * 0.5} y={1660} s={2.5} flip pose={{eyes: 'angry', mouth: 'grit', armR: -130 - d, armL: 30}} />
      {Array.from({length: 8}).map((_, i) => { const a = i * 0.8 + f / 5; return <path key={i} d={`M${540 + Math.cos(a) * 40} ${1250 + Math.sin(a) * 40} L${540 + Math.cos(a) * 110} ${1250 + Math.sin(a) * 110}`} stroke="#FFE27A" strokeWidth={6} strokeLinecap="round" />; })}
    </Svg>
  );
};
const ED8: React.FC<SP> = ({f, dur}) => {
  const t = p(f, dur * 0.2, dur * 0.9);
  return (
    <Svg>
      <Sky id="ed8" c={NIGHT} /><Stars n={40} f={f} seed="ed8" h={900} /><Peaks y={1520} /><Ground c="#2A2A40" y={1690} />
      <A who="parashuram" x={380} y={1660} s={2.7} pose={{eyes: 'angry', mouth: 'grit', armR: lerp(t, -170, -60), armL: 30}} />
      <Farsa x={lerp(t, 470, 900)} y={lerp(t, 1100, 1250)} rot={t * 900} s={1.2} glow />
      {t > 0 && [0, 1, 2].map((i) => <path key={i} d={`M${lerp(t, 470, 900) - 80 - i * 50} ${lerp(t, 1100, 1250) - 120 + i * 30} h-60`} stroke="#9AD0FF" strokeWidth={6} strokeLinecap="round" opacity={0.6} />)}
    </Svg>
  );
};
const ED9: React.FC<SP> = ({f, dur}) => {
  const t = p(f, 0, dur);
  return (
    <Svg>
      <Sky id="ed9" c={NIGHT} /><Stars n={40} f={f} seed="ed9" h={900} /><Peaks y={1520} /><Ground c="#2A2A40" y={1690} />
      <Glow cx={540} cy={820} r={260} c="#9AD0FF" o={0.4} />
      <A who="shiv" x={540} y={1000} s={1.1} o={0.45} pose={{eyes: 'closed', mouth: 'smile', legL: 60, legR: -60, armL: 24, armR: -24}} />
      <A who="ganesh" x={540} y={1690} s={2.8} pose={{eyes: 'closed', mouth: 'smile', head: 8, armL: 20, armR: -20}} />
      <Farsa x={lerp(t, 880, 780)} y={1250} rot={f * 10} s={0.9} glow />
    </Svg>
  );
};
const EDclose: React.FC<SP> = ({f}) => (
  <CloseUp who="ganesh" f={f} id="edclose" c={['#7A2A06', '#F2903A', '#FFE2A0']} pose={{eyes: 'closed', mouth: 'smile'}}>
    <Glow cx={540} cy={1050} r={700} c="#FFD27A" o={0.55} />
    <Sparkle f={f} cx={540} cy={1050} r={480} />
  </CloseUp>
);
const ED11: React.FC<SP> = ({f, dur}) => {
  const t = p(f, 0, dur * 0.5);
  const g = p(f, dur * 0.4, dur);
  return (
    <Svg>
      <Sky id="ed11" c={SNOW} /><Peaks y={1500} /><Rays f={f} cx={540} cy={1100} op={0.15 + g * 0.3} /><Ground c="#B8C8DA" y={1690} />
      <Glow cx={540} cy={1250} r={300 + g * 250} c="#FFE2A0" o={0.5} />
      <A who="ganesh" x={540} y={1680} s={2.8} pose={{eyes: g > 0.3 ? 'open' : 'closed', mouth: 'smile', armL: 30 + g * 60, armR: -30 - g * 60, blink: blink(f)}} />
      <Tusk x={lerp(t, 470, 330)} y={lerp(t, 1290, 1680)} rot={t * 300} s={2.2} />
    </Svg>
  );
};
const ED12: React.FC<SP> = ({f}) => <Scroll f={f} id="ed12" />;
const ED13: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="ed13" c={WARM} /><Rays f={f} cx={540} cy={1100} op={0.3} /><Ground c="#6A4A34" />
    <Glow cx={540} cy={1250} r={480} c="#FFD27A" o={0.5} />
    <A who="ganesh" x={540} y={1640} s={2.6} pose={{eyes: 'open', mouth: 'smile', armL: 30, armR: -60, blink: blink(f)}} />
    <Modaks x={300} y={1680} s={0.9} />
    <Diyas f={f} xs={[800]} y={1720} />
    <Petals f={f} n={10} />
  </Svg>
);
const ED14: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="ed14" c={NIGHT} /><Stars n={40} f={f} seed="ed14" h={1000} /><Ground c="#1E1A38" />
    <Glow cx={300} cy={1000} r={240} c="#FFD27A" o={0.45} /><Glow cx={790} cy={1000} r={240} c="#9AD0FF" o={0.45} />
    <Book x={300} y={1000} s={0.75} />
    <Farsa x={790} y={1120} rot={20 + Math.sin(f / 10) * 6} s={0.8} />
    <A who="ganesh" x={540} y={1660} s={2.7} pose={{eyes: 'open', mouth: 'smile', armL: 60, armR: -60, blink: blink(f)}} />
  </Svg>
);
export const ekdant: Cfg = {
  id: 'Ekdant', voice: 'ekdant.wav', script: sEd, timings: tEd, pushIn: true,
  hook: 'बप्पा का दाँत परशुराम के फरसे ने तोड़ा',
  scenes: [[ED1, [0]], [ED2, [1]], [ED3, [2]], [ED4, [3]], [ED5, [4]], [ED6, [5]], [ED7, [6]], [ED8, [7]], [ED9, [8]], [EDclose, [9]], [ED11, [10]], [ED12, [11]], [ED13, [12]], [ED14, [13]], [ED1, [14]]],
  titles: Array.from({length: 15}, () => null),
  fx: {},
  end: END, endScene: EndCard,
};

// ================= SUVARCHALA =================
const HanuClose: React.FC<{f: number; id: string; pose?: Pose; c?: string[]; children?: React.ReactNode}> = ({f, id, pose, c = WARM, children}) => {
  const s = 5.2 + f * 0.002;
  return (
    <Svg voff={220}>
      <Sky id={id} c={c} />
      <Rays f={f} cx={540} cy={1050} op={0.22} />
      {children}
      <defs><clipPath id={id + 'c'}><circle cx={540} cy={1050} r={330} /></clipPath></defs>
      <circle cx={540} cy={1050} r={330} fill="#1A0E0A" />
      <g clipPath={`url(#${id}c)`}><Glow cx={540} cy={1050} r={330} c="#FFB06A" o={0.5} /><Hanu x={540} y={1050 + 150 * s} s={s} pose={pose} /></g>
      <circle cx={540} cy={1050} r={330} fill="none" stroke="#F0C25A" strokeWidth={14} />
      <circle cx={540} cy={1050} r={352} fill="none" stroke="#F0C25A" strokeWidth={3} opacity={0.6} />
    </Svg>
  );
};
const Sun: React.FC<{x: number; y: number; r?: number; f: number}> = ({x, y, r = 110, f}) => (
  <g><Glow cx={x} cy={y} r={r * 2.6} c="#FFD27A" o={0.6} />{Array.from({length: 12}).map((_, i) => <path key={i} d={`M${x} ${y - r - 20} l14 -50 l-28 0Z`} fill="#FFB02E" transform={`rotate(${i * 30 + f} ${x} ${y})`} />)}<circle cx={x} cy={y} r={r} fill="#FFD23A" /><circle cx={x} cy={y} r={r * 0.75} fill="#FFE27A" /></g>
);
const SV1: React.FC<SP> = ({f}) => (
  <Svg zoom={1.1 - p(f, 0, 40) * 0.1} oy={1400}>
    <PalaceBG tint="#7A3A08" /><Rays f={f} cx={540} cy={1100} op={0.3} /><Ground c="#5A3A2A" y={1740} />
    <Glow cx={540} cy={1250} r={460} c="#FFD27A" o={0.5} />
    <Hanu x={380} y={1700} s={2.5} gada pose={{eyes: 'open', mouth: 'smile', blink: blink(f)}} />
    <A who="suvarchala" x={710} y={1650} s={2.4} flip pose={{eyes: 'open', mouth: 'smile', blink: blink(f, 30)}} />
    <Petals f={f} n={12} />
    <Diyas f={f} xs={[160, 920]} y={1760} />
  </Svg>
);
const SV2: React.FC<SP> = ({f}) => <Scroll f={f} id="sv2" />;
const SV3: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="sv3" c={WARM} /><Sun x={540} y={760} f={f} /><Hills c="#7A5A3A" y={1600} /><Ground c="#6A4A34" />
    <A who="surya" x={700} y={1650} s={2.5} flip pose={{eyes: 'open', mouth: 'smile', armR: -110, blink: blink(f)}} />
    <Hanu x={370} y={1700} s={2.4} pose={{eyes: 'closed', mouth: 'smile', head: 12, armL: -60, armR: 60}} />
  </Svg>
);
const SV4: React.FC<SP> = ({f, dur}) => {
  const t = p(f, 0, dur);
  return (
    <Svg>
      <Sky id="sv4" c={WARM} /><Hills c="#7A5A3A" y={1650} /><Ground c="#6A4A34" y={1760} />
      <Sun x={lerp(t, 640, 720)} y={850} f={f} />
      <Orbs f={f} lit={Math.floor(lerp(t, 1, 5.99))} cy={600} r={320} />
      <Hanu x={lerp(t, 300, 520)} y={1500 + Math.sin(f / 8) * 20} s={2.4} rot={-25} pose={{eyes: 'open', mouth: 'smile', armL: 160, armR: -160, legL: 40, legR: 20}} />
    </Svg>
  );
};
const SV5: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="sv5" c={WARM} /><Rays f={f} cx={540} cy={1000} op={0.25} /><Hills c="#7A5A3A" y={1600} /><Ground c="#6A4A34" />
    <Orbs f={f} lit={5} cy={620} r={330} locked />
    <A who="surya" x={540} y={1650} s={2.8} pose={{eyes: 'open', mouth: 'flat', armR: -150 + Math.sin(f / 8) * 5, blink: blink(f)}} />
  </Svg>
);
const SV6: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="sv6" c={WARM} /><Hills c="#7A5A3A" y={1600} /><Ground c="#6A4A34" />
    <Glow cx={540} cy={1000} r={240} c="#FFD27A" o={0.5} />
    <Mala cx={540} cy={1000} r={80} f={f} />
    <A who="surya" x={720} y={1650} s={2.5} flip pose={{eyes: 'open', mouth: 'o', armR: -100 + Math.sin(f / 7) * 10, blink: blink(f)}} />
    <Hanu x={360} y={1700} s={2.4} pose={{eyes: 'shock', mouth: 'o', blink: blink(f, 20)}} />
  </Svg>
);
const SV7: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="sv7" c={NIGHT} /><Stars n={40} f={f} seed="sv7" h={900} /><Ground c="#2A2440" />
    <path d="M540 2000 L540 1820 Q520 1740 260 1700 M540 1820 Q560 1740 820 1700" stroke="#C9A880" strokeWidth={70} fill="none" strokeLinecap="round" opacity={0.8} />
    <Glow cx={260} cy={1060} r={150} c="#FFE27A" o={0.6} /><circle cx={260} cy={1060} r={50} fill="#FFE27A" /><Mala cx={820} cy={1060} r={60} f={f} />
    <Hanu x={540} y={1700} s={2.8} pose={{eyes: 'sad', mouth: 'flat', head: Math.sin(f / 10) * 10, armR: -150, armL: 10, blink: blink(f)}} />
  </Svg>
);
const SV8: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.2, dur * 0.85);
  return (
    <Svg>
      <Sky id="sv8" c={WARM} /><Rays f={f} cx={700} cy={1200} op={0.2 + k * 0.3} /><Hills c="#7A5A3A" y={1600} /><Ground c="#6A4A34" />
      <A who="surya" x={370} y={1650} s={2.5} pose={{eyes: 'closed', mouth: 'smile', armR: -90, blink: blink(f)}} />
      <Glow cx={700} cy={1300} r={200 + k * 200} c="#FFE27A" o={0.7} />
      <A who="suvarchala" x={710} y={1650} s={2.4} flip o={k} pose={{eyes: 'closed', mouth: 'smile'}} />
      <Sparkle f={f} cx={700} cy={1300} r={260} o={1 - k * 0.5} />
    </Svg>
  );
};
const SV9: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="sv9" c={['#5A2A06', '#E2903A', '#FFE2A0']} /><Rays f={f} cx={540} cy={1100} op={0.3} /><Hills c="#7A5A3A" y={1600} /><Ground c="#6A4A34" />
    <Glow cx={540} cy={1250} r={460} c="#FFE2A0" o={0.5} />
    <A who="suvarchala" x={540} y={1650} s={2.9} pose={{eyes: 'open', mouth: 'smile', armL: 20, armR: -20, blink: blink(f)}} />
    <Petals f={f} />
  </Svg>
);
const SV10: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="sv10" c={NIGHT} /><Stars n={50} f={f} seed="sv10" h={1000} /><Peaks y={1520} /><Ground c="#2A2A40" y={1690} />
    <Glow cx={540} cy={1250} r={420} c="#FFD27A" o={0.4} />
    <FireLite f={f} />
    <A who="suvarchala" x={540} y={1650} s={2.8} pose={{eyes: 'closed', mouth: 'smile', legL: 60, legR: -60, armL: 24, armR: -24}} />
    <Mala cx={830} cy={1500} r={50} f={f} />
  </Svg>
);
const FireLite: React.FC<{f: number}> = ({f}) => (
  <g>{Array.from({length: 10}).map((_, i) => { const t = ((f * 1.2 + i * 20) % 200) / 200; return <circle key={i} cx={300 + i * 55} cy={1500 - t * 600} r={6} fill="#FFE27A" opacity={(1 - t) * 0.7} />; })}</g>
);
const SVclose: React.FC<SP> = ({f}) => (
  <HanuClose f={f} id="svclose" pose={{eyes: 'open', mouth: 'smile', blink: blink(f)}} c={['#7A2A06', '#F2803A', '#FFE2A0']}>
    <Glow cx={540} cy={1050} r={700} c="#FFD27A" o={0.55} />
    <Orbs f={f} lit={9} cy={330} r={430} />
  </HanuClose>
);
const SV12: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="sv12" c={WARM} /><Rays f={f} cx={540} cy={1000} op={0.25} /><Ground c="#6A4A34" />
    <Temple f={f}>
      <Hanu x={470} y={1590} s={1.0} pose={{eyes: 'open', mouth: 'smile', blink: blink(f)}} />
      <A who="suvarchala" x={610} y={1570} s={0.95} flip pose={{eyes: 'open', mouth: 'smile', blink: blink(f, 30)}} />
    </Temple>
    <Diyas f={f} xs={[180, 900]} y={1760} />
  </Svg>
);
const SV13: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="sv13" c={NIGHT} /><Stars n={40} f={f} seed="sv13" h={1000} /><Ground c="#1E1A38" />
    <Glow cx={540} cy={1250} r={460} c="#FF8A3A" o={0.4} />
    <Hanu x={540} y={1700} s={2.8} gada pose={{eyes: 'open', mouth: 'smile', blink: blink(f)}} />
    <Book x={830} y={1520} s={0.8} c="#C2262E" />
    <Diyas f={f} xs={[220]} y={1740} />
  </Svg>
);
const SV14: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="sv14" c={NIGHT} /><Stars n={40} f={f} seed="sv14" h={1000} /><Ground c="#1E1A38" />
    <Glow cx={250} cy={1000} r={260} c="#FF8A3A" o={0.45} /><Glow cx={830} cy={1000} r={260} c="#FFE27A" o={0.45} />
    <Mala cx={250} cy={1000} r={70} f={f} />
    <circle cx={830} cy={1000} r={60} fill="#FFE27A" stroke="#F0C25A" strokeWidth={6} />
    <Hanu x={540} y={1700} s={2.7} pose={{eyes: 'open', mouth: 'smile', armL: 80, armR: -80, blink: blink(f)}} />
  </Svg>
);
export const suvarchala: Cfg = {
  id: 'Suvarchala', voice: 'suvarchala.wav', script: sSv, timings: tSv, pushIn: true,
  hook: 'ब्रह्मचारी हनुमान जी की पत्नी भी हैं',
  scenes: [[SV1, [0]], [SV2, [1]], [SV3, [2]], [SV4, [3]], [SV5, [4]], [SV6, [5]], [SV7, [6]], [SV8, [7]], [SV9, [8]], [SV10, [9]], [SVclose, [10]], [SV12, [11]], [SV13, [12]], [SV14, [13]], [SV1, [14]]],
  titles: Array.from({length: 15}, () => null),
  fx: {},
  end: END, endScene: EndCard,
};
