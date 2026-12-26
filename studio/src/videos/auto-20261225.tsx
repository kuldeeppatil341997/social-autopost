import React from 'react';
import sNs from '../../videos/narayani/script.json';
import tNs from '../../videos/narayani/timings.json';
import sRs from '../../videos/ramsetu/script.json';
import tRs from '../../videos/ramsetu/timings.json';
import sKd from '../../videos/kamdev/script.json';
import tKd from '../../videos/kamdev/timings.json';
import {A, BattleBG, blink, EndCard, Flash, ForestBG, Glow, Hills, lerp, p, PalaceBG, Peaks, Place, Rays, Sky, Stars, Svg} from '../kit';
import {Vanar} from '../chars';
import type {Pose} from '../chars';
import {Chariot, Moon, Scroll} from './batch5';
import {Diyas, Shivling, Waves} from './auto-20261204';
import type {SP} from '../scenes';
import type {Cfg} from '../engine';

const END = {pill: 'कालचित्र', title: 'ऐसी ही\nअनसुनी कथाएँ', sub: 'फॉलो करें @kaalchitra.verse'};
const WARM: string[] = ['#3A1A06', '#C2703A', '#F7C27A'];
const NIGHT: string[] = ['#05060f', '#1A1A3A', '#2A2A50'];
const DUSK: string[] = ['#2A2152', '#6E4478', '#C9707A', '#F0A86E'];
const BRIGHT: [string, string, string] = ['#7A2A06', '#F2803A', '#FFE2A0'];

// ---------- shared props ----------
const Ground: React.FC<{c?: string; y?: number}> = ({c = '#5A4A3A', y = 1700}) => <rect x={-200} y={y} width={1480} height={420} fill={c} />;
const Sparkle: React.FC<{f: number; cx: number; cy: number; r?: number; o?: number; c?: string}> = ({f, cx, cy, r = 200, o = 1, c = '#FFE9A0'}) => (
  <g opacity={o}>{Array.from({length: 16}).map((_, i) => { const a = i * 2.2 + f / 20; const rr = r * (0.3 + ((i * 41) % 70) / 100); return <circle key={i} cx={cx + Math.cos(a) * rr} cy={cy + Math.sin(a) * rr - (f % 40)} r={5 + (i % 3) * 3} fill={c} opacity={0.8} />; })}</g>
);
// Face close-up in a gold ring; `extra` is drawn over the face (inside the ring).
const Ring: React.FC<{f: number; id: string; c: [string, string, string]; glow?: string; children: React.ReactNode; extra?: React.ReactNode}> = ({f, id, c, glow = '#FFD27A', children, extra}) => (
  <Svg voff={220}>
    <Sky id={id} c={c} />
    <Rays f={f} cx={540} cy={1050} op={0.3} />
    <Glow cx={540} cy={1050} r={700} c={glow} o={0.55} />
    <Sparkle f={f} cx={540} cy={1050} r={480} />
    <defs><clipPath id={id + 'c'}><circle cx={540} cy={1050} r={330} /></clipPath></defs>
    <circle cx={540} cy={1050} r={330} fill="#1A0E0A" />
    <g clipPath={`url(#${id}c)`}><Glow cx={540} cy={1050} r={330} c="#FFB06A" o={0.5} />{children}{extra}</g>
    <circle cx={540} cy={1050} r={330} fill="none" stroke="#F0C25A" strokeWidth={14} />
    <circle cx={540} cy={1050} r={352} fill="none" stroke="#F0C25A" strokeWidth={3} opacity={0.6} />
  </Svg>
);
const cs = (f: number) => 5.2 + f * 0.002;

// ================= NARAYANI SENA =================
const Army: React.FC<{f: number; x0: number; x1: number; y: number; s?: number; o?: number; flip?: boolean; fall?: number}> = ({f, x0, x1, y, s = 0.9, o = 0.75, flip, fall = 0}) => (
  <g opacity={o}>{Array.from({length: 7}).map((_, i) => {
    const x = lerp(i / 6, x0, x1); const fl = fall > 0 && i % 2 === 0 ? fall : 0;
    return <A key={i} who="soldier" x={x} y={y + (i % 2) * 30} s={s} flip={flip} rot={fl * (flip ? -80 : 80)} prop="spear" pose={{eyes: 'angry', mouth: 'grit', armR: -150 + Math.sin(f / 6 + i) * 8, legL: Math.sin(f / 4 + i) * 10, legR: -Math.sin(f / 4 + i) * 10}} />;
  })}</g>
);
const Bed: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-300} y={-10} width={600} height={70} rx={18} fill="#7A4A9A" /><ellipse cx={-230} cy={-24} rx={70} ry={28} fill="#F4EFE4" />
    <rect x={-300} y={-10} width={600} height={14} rx={7} fill="#EBB43C" />
    <rect x={-290} y={60} width={24} height={70} fill="#7A4A2A" /><rect x={266} y={60} width={24} height={70} fill="#7A4A2A" />
  </g>
);
const NS1: React.FC<SP> = ({f, dur}) => {
  const k = p(f, 0, dur * 0.6);
  return (
    <Svg zoom={1.1 - p(f, 0, 40) * 0.1} oy={1400} shake={f % 28 < 3 ? f : 0}>
      <BattleBG f={f} />
      <Glow cx={540} cy={1300} r={420} c="#7AB0FF" o={0.45} />
      <Army f={f} x0={-40} x1={250} y={1600} s={1.2} />
      <Army f={f + 9} x0={830} x1={1120} y={1600} s={1.2} flip />
      <A who="soldier" x={lerp(k, 200, 290)} y={1680} s={2.1} prop="spear" pose={{eyes: 'angry', mouth: 'grit', armR: -150, legL: Math.sin(f / 3) * 20, legR: -Math.sin(f / 3) * 20}} />
      <A who="soldier" x={lerp(k, 880, 790)} y={1680} s={2.1} flip prop="spear" pose={{eyes: 'angry', mouth: 'grit', armR: -150, legL: Math.sin(f / 3 + 1) * 20, legR: -Math.sin(f / 3 + 1) * 20}} />
      <A who="krishna" x={540} y={1690} s={2.7} pose={{eyes: 'shock', mouth: 'o', armL: 60, armR: -60}} />
    </Svg>
  );
};
const NS2: React.FC<SP> = ({f, dur}) => {
  const t = p(f, 0, dur * 0.8);
  const walk = (o: number) => ({legL: Math.sin(f / 4 + o) * 22 * (1 - t), legR: -Math.sin(f / 4 + o) * 22 * (1 - t)});
  return (
    <Svg>
      <PalaceBG tint="#7A4A08" /><Rays f={f} cx={540} cy={1000} op={0.22} /><Ground c="#6A4A2A" y={1740} />
      <A who="arjun" x={lerp(t, 200, 390)} y={1680} s={2.6} prop="bow" pose={{eyes: 'open', mouth: 'flat', armR: -20, blink: blink(f), ...walk(0)}} />
      <A who="duryodhan" x={lerp(t, 900, 700)} y={1680} s={2.6} flip prop="mace" pose={{eyes: 'angry', mouth: 'smile', armR: -30, blink: blink(f, 30), ...walk(1)}} />
    </Svg>
  );
};
const NS3: React.FC<SP> = ({f}) => (
  <Svg>
    <PalaceBG tint="#3A1A5A" /><Ground c="#2A1A3A" y={1740} />
    <Moon x={860} y={620} r={60} />
    <Glow cx={540} cy={1450} r={420} c="#9AD0FF" o={0.3} />
    <A who="duryodhan" x={280} y={1680} s={2.2} pose={{eyes: 'open', mouth: 'flat', armR: -40, armL: 20, blink: blink(f)}} />
    <Bed x={600} y={1590} s={1.1} />
    <A who="krishna" x={650} y={1545} s={2.1} rot={-90} pose={{eyes: 'closed', mouth: 'smile', armL: 10, armR: -10}} />
    <A who="arjun" x={810} y={1740} s={2.1} flip pose={{eyes: 'down', mouth: 'smile', armL: 110, armR: -110, legL: 80, legR: -80}} />
  </Svg>
);
const NS4: React.FC<SP> = ({f, dur}) => {
  const k = p(f, 0, dur * 0.3);
  return (
    <Svg>
      <PalaceBG tint="#7A4A08" /><Rays f={f} cx={440} cy={1100} op={0.25} /><Ground c="#6A4A2A" y={1740} />
      <Glow cx={420} cy={1300} r={360} c="#9AD0FF" o={0.35} />
      <A who="krishna" x={420} y={1690} s={2.7} pose={{eyes: k < 0.5 ? 'closed' : 'open', mouth: 'smile', armR: -50, armL: 20, head: -6, blink: blink(f)}} />
      <A who="arjun" x={700} y={1700} s={2.5} flip pose={{eyes: 'open', mouth: 'smile', armL: 110, armR: -110, head: 8, blink: blink(f, 30)}} />
    </Svg>
  );
};
const NS5: React.FC<SP> = ({f, dur}) => {
  const t = p(f, 0, dur * 0.7);
  return (
    <Svg>
      <Sky id="ns5" c={WARM} /><Rays f={f} cx={540} cy={1000} op={0.2} /><Hills c="#7A4A2A" y={1500} /><Ground c="#6A4A2A" y={1720} />
      <Army f={f} x0={lerp(t, 1200, 600)} x1={lerp(t, 1500, 1050)} y={1480} s={0.9} />
      <Army f={f + 5} x0={lerp(t, 1100, 560)} x1={lerp(t, 1400, 1000)} y={1560} s={1} />
      <A who="krishna" x={420} y={1690} s={2.9} pose={{eyes: 'open', mouth: 'smile', armR: -100 + Math.sin(f / 8) * 6, armL: 20, blink: blink(f)}} />
    </Svg>
  );
};
const NS6: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="ns6" c={DUSK} /><Rays f={f} cx={540} cy={1100} op={0.3} /><Hills c="#4A3A5A" y={1560} /><Ground c="#5A4A3A" y={1720} />
    <Glow cx={540} cy={1250} r={460} c="#9AD0FF" o={0.45} />
    <Sparkle f={f} cx={540} cy={1250} r={360} />
    <A who="krishna" x={540} y={1690} s={3.0} pose={{eyes: 'open', mouth: 'smile', armL: 70 + Math.sin(f / 10) * 6, armR: -70 - Math.sin(f / 10) * 6, blink: blink(f)}} />
  </Svg>
);
// The choice: a path that splits, Krishna's light on one side, the army on the other.
const NS7: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="ns7" c={DUSK} /><Hills c="#4A3A5A" y={1500} /><Ground c="#5A4A3A" y={1720} />
    <path d="M440 2000 L520 1500 L300 1300 L260 1330 L470 1520 L390 2000Z" fill="#C9A878" opacity={0.6} />
    <path d="M640 2000 L560 1500 L780 1300 L820 1330 L610 1520 L690 2000Z" fill="#C9A878" opacity={0.6} />
    <Glow cx={250} cy={1150} r={230} c="#9AD0FF" o={0.6} />
    <A who="krishna" x={260} y={1300} s={1.1} o={0.9} pose={{eyes: 'open', mouth: 'smile', armR: -60}} />
    <Glow cx={830} cy={1150} r={230} c="#FF8A5A" o={0.4} />
    <Army f={f} x0={720} x1={940} y={1300} s={0.6} o={0.9} />
    <A who="arjun" x={540} y={1700} s={2.8} prop="bow" pose={{eyes: 'open', mouth: 'flat', head: Math.sin(f / 15) * 10, armR: -30, blink: blink(f)}} />
  </Svg>
);
const NS8: React.FC<SP> = ({f, dur}) => {
  const k = p(f, 0, dur * 0.4);
  return (
    <Svg>
      <PalaceBG tint="#7A4A08" /><Rays f={f} cx={690} cy={1100} op={0.3} /><Ground c="#6A4A2A" y={1740} />
      <Army f={f} x0={800} x1={1200} y={1560} s={0.9} o={0.35} />
      <Glow cx={690} cy={1300} r={380} c="#9AD0FF" o={0.4} />
      <A who="arjun" x={390} y={1700 + k * 30} s={2.6} pose={{eyes: 'closed', mouth: 'smile', head: 10 * k, armL: 110, armR: -110, legL: 40 * k, legR: -40 * k}} />
      <A who="krishna" x={690} y={1690} s={2.7} flip pose={{eyes: 'open', mouth: 'smile', armR: -110, armL: 20, blink: blink(f)}} />
    </Svg>
  );
};
const NS9: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="ns9" c={['#3A0E1A', '#8A2A3A', '#E2704A']} /><Hills c="#4A1A2A" y={1520} /><Ground c="#3A2A2A" y={1720} />
    <Army f={f} x0={-60} x1={300} y={1560} s={1} />
    <Army f={f + 4} x0={780} x1={1140} y={1560} s={1} flip />
    <Glow cx={540} cy={1300} r={400} c="#FF5A3A" o={0.35} />
    <A who="duryodhan" x={540} y={1680} s={3.0} prop="mace" pose={{eyes: 'closed', mouth: 'laugh', head: Math.sin(f / 4) * 6, armR: -150, armL: 40}} />
  </Svg>
);
const NSclose: React.FC<SP> = ({f}) => (
  <Ring f={f} id="nsclose" c={BRIGHT}>
    <A who="krishna" x={540} y={1050 + 150 * cs(f)} s={cs(f)} pose={{eyes: 'open', mouth: 'smile', blink: blink(f)}} />
  </Ring>
);
const NS11: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.2, dur * 0.8);
  return (
    <Svg shake={f % 20 < 3 ? f : 0}>
      <BattleBG f={f} night />
      <Army f={f} x0={-40} x1={260} y={1620} s={1.2} fall={k} />
      <Army f={f + 7} x0={820} x1={1120} y={1620} s={1.2} flip fall={k} />
      <Chariot x={560} y={1730} s={1.1} f={f} />
      <A who="arjun" x={500} y={1640} s={2.5} prop="bow" pose={{eyes: 'angry', mouth: 'grit', armR: -90, armL: -80}} />
    </Svg>
  );
};
const NS12: React.FC<SP> = ({f}) => <Scroll f={f} id="ns12" />;
const NS13: React.FC<SP> = ({f, dur}) => {
  const t = p(f, 0, dur);
  return (
    <Svg>
      <Sky id="ns13" c={WARM} />
      <Glow cx={540} cy={lerp(t, 1450, 1250)} r={420} c="#FFD27A" o={0.6} />
      <circle cx={540} cy={lerp(t, 1500, 1300)} r={130} fill="#FFE29A" />
      <Rays f={f} cx={540} cy={1300} op={0.3} />
      <Hills c="#7A4A2A" y={1580} /><Ground c="#6A4A2A" y={1720} />
      <Chariot x={600} y={1740} s={1.2} f={f} />
      <A who="krishna" x={480} y={1680} s={2.7} pose={{eyes: 'open', mouth: 'smile', armR: -60, armL: 30, blink: blink(f)}} />
      <Diyas f={f} xs={[170, 910]} y={1790} />
    </Svg>
  );
};
const NS14: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="ns14" c={NIGHT} /><Stars n={40} f={f} seed="ns14" h={1000} /><Ground c="#1E1A38" />
    <Glow cx={370} cy={1300} r={320} c="#7AB0FF" o={0.5} /><Glow cx={720} cy={1300} r={320} c="#FF7A4A" o={0.4} />
    <A who="krishna" x={370} y={1690} s={2.6} pose={{eyes: 'open', mouth: 'smile', armR: -80, armL: 20, blink: blink(f)}} />
    <A who="soldier" x={720} y={1690} s={2.5} flip prop="spear" pose={{eyes: 'angry', mouth: 'grit', armR: -150, blink: blink(f, 30)}} />
  </Svg>
);
export const narayani: Cfg = {
  id: 'NarayaniSena', voice: 'narayani.wav', script: sNs, timings: tNs, pushIn: true,
  hook: 'कृष्ण की अपनी सेना कृष्ण के ही खिलाफ लड़ी',
  scenes: [[NS1, [0]], [NS2, [1]], [NS3, [2]], [NS4, [3]], [NS5, [4]], [NS6, [5]], [NS7, [6]], [NS8, [7]], [NS9, [8]], [NSclose, [9]], [NS11, [10]], [NS12, [11]], [NS13, [12]], [NS14, [13]], [NS1, [14]]],
  titles: Array.from({length: 15}, () => null),
  fx: {},
  end: END, endScene: EndCard,
};

// ================= RAM SETU (NAL NEEL) =================
const NAL = '#C9963A';
const NEEL = '#6A7FB0';
const Kapi: React.FC<{x: number; y: number; s?: number; flip?: boolean; rot?: number; fur: string; pose?: Pose; o?: number}> = ({x, y, s = 2.5, flip, rot, fur, pose, o}) => (
  <Place x={x} y={y} s={s} flip={flip} rot={rot} o={o}><Vanar kind="hanuman" kid pose={pose} furC={fur} /></Place>
);
// Rock; `ram` > 0 lights up the carved lines (no letters).
const Stone: React.FC<{x: number; y: number; s?: number; rot?: number; ram?: number}> = ({x, y, s = 1, rot = 0, ram = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {ram > 0 && <Glow cx={0} cy={0} r={150} c="#FFD27A" o={0.6 * ram} />}
    <path d="M-90 10 Q-100 -50 -40 -60 Q20 -80 70 -50 Q110 -20 90 20 Q60 50 0 45 Q-70 50 -90 10Z" fill="#7A7A86" stroke="#4A4A56" strokeWidth={5} />
    <path d="M-50 -30 Q0 -50 50 -25" stroke="#9A9AA8" strokeWidth={8} fill="none" opacity={0.6} />
    {ram > 0 && <g opacity={ram}><path d="M-30 -10 h60 M0 -28 v44 M-22 14 q22 14 44 0" stroke="#FFE27A" strokeWidth={9} fill="none" strokeLinecap="round" /></g>}
  </g>
);
const Splash: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => (t > 0 && t < 1 ? (
  <g opacity={1 - t}>{[-2, -1, 0, 1, 2].map((i) => <ellipse key={i} cx={x + i * 30 * (1 + t)} cy={y - Math.sin(t * Math.PI) * (60 - Math.abs(i) * 15)} rx={10} ry={16} fill="#BFE6FF" />)}<ellipse cx={x} cy={y} rx={80 * (0.5 + t)} ry={16} fill="none" stroke="#BFE6FF" strokeWidth={5} /></g>
) : null);
const Island: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={0.75}><path d="M-200 0 Q-120 -90 -40 -60 Q20 -140 90 -70 Q160 -90 210 0Z" fill="#2A2040" /><rect x={-20} y={-180} width={40} height={120} fill="#2A2040" /><path d="M-30 -180 L0 -240 L30 -180Z" fill="#2A2040" /></g>
);
const SeaBG: React.FC<{f: number; id: string; c?: string[]; y?: number}> = ({f, id, c = DUSK, y = 1480}) => (
  <g><Sky id={id} c={c} /><Island x={820} y={y} s={0.8} /><Waves f={f} y={y} /></g>
);
const RS1: React.FC<SP> = ({f}) => (
  <Svg zoom={1.1 - p(f, 0, 40) * 0.1} oy={1400}>
    <SeaBG f={f} id="rs1" />
    <Glow cx={540} cy={1500} r={460} c="#FFD27A" o={0.45} />
    {[[200, 1620], [860, 1640], [330, 1820], [760, 1830]].map(([x, y], i) => <Stone key={i} x={x} y={y + Math.sin(f / 10 + i) * 12} s={0.9} rot={Math.sin(f / 14 + i) * 6} ram={1} />)}
    <Stone x={540} y={1770 + Math.sin(f / 10) * 8} s={1.7} ram={1} />
    <A who="ram" x={540} y={1700 + Math.sin(f / 10) * 8} s={2.6} prop="bow" pose={{eyes: 'open', mouth: 'smile', armR: -30, blink: blink(f)}} />
  </Svg>
);
const RS2: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="rs2" c={DUSK} /><Island x={800} y={1420} s={0.7} /><Waves f={f} y={1420} />
    <rect x={-200} y={1640} width={1480} height={480} fill="#C9A878" />
    <A who="ram" x={500} y={1720} s={2.8} prop="bow" pose={{eyes: 'open', mouth: 'flat', armR: -20, head: Math.sin(f / 20) * 4, blink: blink(f)}} />
    <A who="lakshman" x={800} y={1730} s={2.2} o={0.9} prop="bow" pose={{eyes: 'open', mouth: 'flat', armR: -20, blink: blink(f, 40)}} />
  </Svg>
);
const RS3: React.FC<SP> = ({f, dur}) => {
  const t = p(f, dur * 0.1, dur * 0.5);
  const sink = p(f, dur * 0.5, dur * 0.9);
  return (
    <Svg>
      <SeaBG f={f} id="rs3" y={1460} />
      <rect x={-200} y={1680} width={600} height={440} fill="#8A7A60" />
      <Kapi x={400} y={1700} s={2.7} fur="#B8602B" pose={{eyes: 'angry', mouth: 'grit', armR: lerp(t, -170, -40), armL: 30}} />
      {sink === 0 && <Stone x={lerp(t, 470, 760)} y={lerp(t, 1300, 1500) - Math.sin(t * Math.PI) * 260} s={0.8} rot={t * 300} />}
      {sink > 0 && <Stone x={760} y={1500 + sink * 260} s={0.8 * (1 - sink * 0.5)} />}
      <Splash x={760} y={1520} t={sink} />
    </Svg>
  );
};
const RS4: React.FC<SP> = ({f}) => (
  <Svg>
    <SeaBG f={f} id="rs4" c={WARM} y={1500} />
    <rect x={-200} y={1700} width={1480} height={420} fill="#8A7A60" />
    <Glow cx={390} cy={1350} r={300} c="#FFD27A" o={0.4} /><Glow cx={690} cy={1350} r={300} c="#9AD0FF" o={0.4} />
    <Kapi x={390} y={1720} s={2.6} fur={NAL} pose={{eyes: 'open', mouth: 'smile', armR: -60, armL: 20, blink: blink(f)}} />
    <Kapi x={690} y={1720} s={2.6} flip fur={NEEL} pose={{eyes: 'open', mouth: 'smile', armR: -60, armL: 20, blink: blink(f, 30)}} />
  </Svg>
);
const RS5: React.FC<SP> = ({f}) => (
  <Svg>
    <ForestBG f={f} />
    <Waves f={f} y={1760} c="#2A6A8A" />
    <Kapi x={390} y={1700 - Math.abs(Math.sin(f / 6)) * 90} s={2.2} fur={NAL} pose={{eyes: 'open', mouth: 'laugh', armL: 140, armR: -140, legL: 30, legR: -30}} />
    <Kapi x={690} y={1700 - Math.abs(Math.sin(f / 6 + 1.5)) * 90} s={2.2} flip fur={NEEL} pose={{eyes: 'closed', mouth: 'laugh', armL: 140, armR: -140, legL: 30, legR: -30}} />
  </Svg>
);
const Kamandal: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><ellipse cx={0} cy={0} rx={40} ry={34} fill="#8A5A1C" /><rect x={-14} y={-50} width={28} height={22} fill="#8A5A1C" /><path d="M30 -10 q40 -10 40 -50" stroke="#8A5A1C" strokeWidth={8} fill="none" /></g>
);
const RS6: React.FC<SP> = ({f, dur}) => {
  const t = p(f, dur * 0.2, dur * 0.7);
  return (
    <Svg>
      <ForestBG f={f} />
      <Waves f={f} y={1760} c="#2A6A8A" />
      <A who="rishi" x={360} y={1740} s={2.6} pose={{eyes: 'closed', mouth: 'flat', armL: 110, armR: -110, legL: 80, legR: -80}} />
      <Kapi x={700} y={1720} s={2.3} flip fur={NAL} pose={{eyes: 'open', mouth: 'laugh', armR: lerp(t, -40, -170), armL: 20}} />
      <Kamandal x={lerp(t, 640, 880)} y={lerp(t, 1450, 1780) - Math.sin(t * Math.PI) * 200} s={0.8} rot={t * 200} />
      <Splash x={880} y={1780} t={p(f, dur * 0.7, dur)} />
    </Svg>
  );
};
const RS7: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.1, dur * 0.4);
  return (
    <Svg shake={k > 0 && k < 1 ? f : 0}>
      <ForestBG f={f} night />
      <Glow cx={540} cy={1250} r={440} c="#FFB06A" o={0.3 + k * 0.3} />
      <A who="rishi" x={540} y={1690} s={2.9} pose={{eyes: 'angry', mouth: 'o', armR: -110, armL: 30, blink: false}} />
      <Kapi x={300} y={1740} s={1.6} fur={NAL} pose={{eyes: 'shock', mouth: 'o', armL: 140, armR: -140}} />
      <Kapi x={790} y={1740} s={1.6} flip fur={NEEL} pose={{eyes: 'shock', mouth: 'o', armL: 140, armR: -140}} />
      <Flash t={p(f, dur * 0.25, dur * 0.45)} c="#FFE9C8" />
    </Svg>
  );
};
const RS8: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.2, dur * 0.7);
  return (
    <Svg>
      <SeaBG f={f} id="rs8" y={1500} />
      <rect x={-200} y={1700} width={1480} height={420} fill="#8A7A60" />
      <Glow cx={540} cy={1250} r={420} c="#FFD27A" o={0.3 + k * 0.3} />
      <Kapi x={540} y={1720} s={lerp(k, 2.0, 3.0)} fur={NAL} pose={{eyes: 'open', mouth: 'smile', armR: -160, armL: 30, blink: blink(f)}} />
      <Stone x={540} y={lerp(k, 1250, 1000) + Math.sin(f / 10) * 10} s={1} ram={k} />
    </Svg>
  );
};
const RS9: React.FC<SP> = ({f, dur}) => {
  const k = p(f, 0, dur * 0.5);
  return (
    <Svg>
      <SeaBG f={f} id="rs9" c={WARM} y={1500} />
      <rect x={-200} y={1700} width={1480} height={420} fill="#8A7A60" />
      <Kapi x={360} y={1720} s={2.6} fur={NAL} pose={{eyes: 'down', mouth: 'smile', armR: -70, armL: 60, head: 10}} />
      <Kapi x={720} y={1720} s={2.6} flip fur={NEEL} pose={{eyes: 'open', mouth: 'smile', armR: -90, armL: 20, blink: blink(f)}} />
      <Stone x={540} y={1560} s={0.9} ram={k} />
      <Sparkle f={f} cx={540} cy={1560} r={160} o={k} />
    </Svg>
  );
};
const RSclose: React.FC<SP> = ({f}) => (
  <Ring f={f} id="rsclose" c={BRIGHT}>
    <A who="ram" x={540} y={1050 + 150 * cs(f)} s={cs(f)} pose={{eyes: 'open', mouth: 'smile', blink: blink(f)}} />
  </Ring>
);
const RS11: React.FC<SP> = ({f, dur}) => {
  const t = p(f, 0, dur);
  return (
    <Svg>
      <Sky id="rs11" c={WARM} /><Rays f={f} cx={540} cy={1100} op={0.25} /><Island x={540} y={1300} s={0.6} /><Waves f={f} y={1300} />
      {Array.from({length: 12}).map((_, i) => { const d = i / 11; return <Stone key={i} x={540 + (i % 2 ? 1 : -1) * lerp(d, 260, 20)} y={lerp(d, 1880, 1320)} s={lerp(d, 1.5, 0.3)} ram={0.8} />; })}
      {Array.from({length: 12}).map((_, i) => { const d = i / 11; return <Stone key={'b' + i} x={540 - (i % 2 ? 1 : -1) * lerp(d, 120, 10)} y={lerp(d, 1830, 1310)} s={lerp(d, 1.4, 0.3)} ram={0.8} />; })}
      {[0, 1, 2, 3].map((i) => { const d = ((t * 0.6 + i * 0.25) % 1); return <Kapi key={i} x={540 + (i % 2 ? 40 : -40) * (1 - d)} y={lerp(d, 1800, 1340)} s={lerp(d, 1.9, 0.4)} fur={i % 2 ? NEEL : '#B8602B'} pose={{eyes: 'open', mouth: 'smile', legL: Math.sin(f / 3 + i) * 25, legR: -Math.sin(f / 3 + i) * 25}} />; })}
    </Svg>
  );
};
const RS12: React.FC<SP> = ({f}) => <Scroll f={f} id="rs12" />;
const Temple: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-180 0 V-260 H180 V0Z" fill="#B8864A" /><path d="M-140 -260 L-100 -520 H100 L140 -260Z" fill="#C9965A" />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={-100 + i * 8} y={-520 + i * 60} width={200 - i * 16} height={14} fill="#8A5A2A" />)}
    <path d="M-30 0 V-140 Q0 -180 30 -140 V0Z" fill="#3A1A0A" /><path d="M-10 -520 L0 -580 L10 -520Z" fill="#EBB43C" />
  </g>
);
const RS13: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="rs13" c={NIGHT} /><Stars n={40} f={f} seed="rs13" h={900} /><Moon x={820} y={600} r={60} />
    <Glow cx={540} cy={1200} r={460} c="#FFB06A" o={0.35} />
    <Temple x={540} y={1460} s={1.2} />
    <rect x={-200} y={1460} width={1480} height={660} fill="#3A2A2A" />
    <ellipse cx={540} cy={1660} rx={280} ry={70} fill="#6A4A2A" /><ellipse cx={540} cy={1650} rx={250} ry={55} fill="#2A5A8A" />
    <Stone x={540} y={1630 + Math.sin(f / 10) * 8} s={1.2} ram={1} />
    <Diyas f={f} xs={[180, 900]} y={1780} />
  </Svg>
);
const RS14: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="rs14" c={NIGHT} /><Stars n={40} f={f} seed="rs14" h={1000} /><Ground c="#1E1A38" />
    <Glow cx={300} cy={1200} r={260} c="#FF6A4A" o={0.45} /><Glow cx={790} cy={1200} r={260} c="#FFD27A" o={0.5} />
    <Stone x={290} y={1220 + Math.sin(f / 10) * 10} s={1.1} />
    <Stone x={790} y={1220 + Math.sin(f / 10 + 1) * 10} s={1.1} ram={1} />
    <Kapi x={540} y={1720} s={2.8} fur={NAL} pose={{eyes: 'open', mouth: 'smile', armL: 70, armR: -70, blink: blink(f)}} />
  </Svg>
);
export const ramsetu: Cfg = {
  id: 'RamSetu', voice: 'ramsetu.wav', script: sRs, timings: tRs, pushIn: true,
  hook: 'राम सेतु के पत्थर एक श्राप से तैरते थे',
  scenes: [[RS1, [0]], [RS2, [1]], [RS3, [2]], [RS4, [3]], [RS5, [4]], [RS6, [5]], [RS7, [6]], [RS8, [7]], [RS9, [8]], [RSclose, [9]], [RS11, [10]], [RS12, [11]], [RS13, [12]], [RS14, [13]], [RS1, [14]]],
  titles: Array.from({length: 15}, () => null),
  fx: {},
  end: END, endScene: EndCard,
};

// ================= KAMDEV BHASM =================
const sit = {legL: 80, legR: -80, armL: 110, armR: -110};
const Kailash: React.FC<{f: number; id: string; c?: string[]}> = ({f, id, c = NIGHT}) => (
  <g><Sky id={id} c={c} /><Stars n={30} f={f} seed={id} h={900} /><Peaks y={1500} />
    <path d="M300 1500 L540 1000 L780 1500Z" fill="#E8EEF8" opacity={0.85} /><path d="M440 1200 L540 1000 L640 1200 Q540 1160 440 1200Z" fill="#FFFFFF" />
    <Ground c="#C8D0E0" y={1720} /></g>
);
const Blossom: React.FC<{x: number; y?: number; s?: number; f: number}> = ({x, y = 1720, s = 1, f}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-16 0 Q-10 -200 -30 -380 H30 Q10 -200 16 0Z" fill="#6A4A3A" />
    {Array.from({length: 14}).map((_, i) => { const a = i * 0.9; const r = 90 + (i * 37) % 90; return <circle key={i} cx={Math.cos(a) * r} cy={-420 + Math.sin(a) * r * 0.6 + Math.sin(f / 12 + i) * 4} r={46} fill={i % 2 ? '#F2A0C0' : '#F7C2D8'} />; })}
  </g>
);
const Petals: React.FC<{f: number; o?: number}> = ({f, o = 0.8}) => (
  <g opacity={o}>{Array.from({length: 22}).map((_, i) => { const x = (i * 97 + Math.sin(f / 12 + i) * 40) % 1180 - 50; const y = ((f * 3 + i * 151) % 1400) + 450; return <ellipse key={i} cx={x} cy={y} rx={10} ry={6} fill="#F7A8C8" transform={`rotate(${f * 3 + i * 30} ${x} ${y})`} />; })}</g>
);
const FlowerArrow: React.FC<{x: number; y: number; rot?: number; s?: number}> = ({x, y, rot = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <Glow cx={60} cy={0} r={90} c="#FF9AC8" o={0.6} />
    <rect x={-120} y={-4} width={180} height={8} fill="#5A8A3A" />
    {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={80} cy={0} rx={22} ry={10} fill="#F25A8A" transform={`rotate(${a} 80 0) translate(18 0)`} />)}
    <circle cx={80} cy={0} r={10} fill="#FFE27A" />
  </g>
);
const Ash: React.FC<{x: number; y: number; k?: number; f: number}> = ({x, y, k = 1, f}) => (
  <g opacity={k}>
    <ellipse cx={x} cy={y} rx={180} ry={40} fill="#5A5560" /><ellipse cx={x} cy={y - 14} rx={120} ry={28} fill="#7A7480" />
    {Array.from({length: 10}).map((_, i) => { const t = ((f + i * 11) % 60) / 60; return <circle key={i} cx={x + (i - 5) * 30 + Math.sin(f / 8 + i) * 10} cy={y - 20 - t * 300} r={5} fill="#FF8A3A" opacity={1 - t} />; })}
  </g>
);
const EyeBeam: React.FC<{f: number; x0: number; y0: number; x1: number; y1: number; k?: number}> = ({f, x0, y0, x1, y1, k = 1}) => {
  const x = lerp(k, x0, x1), y = lerp(k, y0, y1);
  return (
    <g>
      <line x1={x0} y1={y0} x2={x} y2={y} stroke="#FF5A1A" strokeWidth={70 + Math.sin(f) * 10} strokeLinecap="round" opacity={0.8} />
      <line x1={x0} y1={y0} x2={x} y2={y} stroke="#FFE27A" strokeWidth={26} strokeLinecap="round" />
      <Glow cx={x} cy={y} r={220} c="#FF7A1A" o={0.7} />
    </g>
  );
};
const KD1: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.35, dur * 0.55);
  const burn = p(f, dur * 0.5, dur * 0.85);
  return (
    <Svg zoom={1.1 - p(f, 0, 40) * 0.1} oy={1400} shake={k > 0 && burn < 1 ? f : 0}>
      <Sky id="kd1" c={['#1A0606', '#7A1E10', '#F2703A']} /><Peaks y={1500} /><Ground c="#3A2A2A" y={1720} />
      <Glow cx={540} cy={1300} r={460} c={burn > 0 ? '#FF5A1A' : '#FF9AC8'} o={0.45} />
      {k > 0 && <EyeBeam f={f} x0={540} y0={300} x1={540} y1={1300} k={Math.min(1, k * 1.5)} />}
      {burn < 1 && <A who="kamdev" x={540} y={1690} s={2.8} o={1 - burn} prop="bow" pose={{eyes: k > 0 ? 'shock' : 'angry', mouth: k > 0 ? 'o' : 'grit', armR: -90, armL: -80}} />}
      {burn > 0.3 && <Ash x={540} y={1720} k={p(burn, 0.3, 1)} f={f} />}
      <Flash t={p(f, dur * 0.45, dur * 0.65)} c="#FFE9A0" />
    </Svg>
  );
};
const KD2: React.FC<SP> = ({f}) => (
  <Svg>
    <Kailash f={f} id="kd2" />
    <Glow cx={540} cy={1400} r={420} c="#9AD0FF" o={0.4} />
    <A who="shiv" x={540} y={1740} s={3.0} pose={{eyes: 'closed', mouth: 'flat', ...sit}} />
  </Svg>
);
const KD3: React.FC<SP> = ({f}) => (
  <Svg shake={f % 30 < 3 ? f : 0}>
    <Sky id="kd3" c={['#1A0606', '#5A1010', '#B23A1A']} /><Hills c="#2A0E0E" y={1520} /><Ground c="#2A1414" y={1720} />
    <Glow cx={540} cy={1250} r={520} c="#FF3A1A" o={0.4} />
    <A who="asur" x={540} y={1700} s={3.6} prop="sword" pose={{eyes: 'angry', mouth: 'laugh', armR: -150 + Math.sin(f / 5) * 10, armL: 40, head: Math.sin(f / 6) * 5}} />
  </Svg>
);
const KD4: React.FC<SP> = ({f}) => (
  <Svg>
    <Kailash f={f} id="kd4" c={DUSK} />
    <Glow cx={380} cy={1400} r={320} c="#9AD0FF" o={0.4} /><Glow cx={710} cy={1400} r={300} c="#FFB0C0" o={0.4} />
    <A who="shiv" x={380} y={1740} s={2.6} pose={{eyes: 'closed', mouth: 'flat', ...sit}} />
    <A who="parvati" x={720} y={1740} s={2.4} flip pose={{eyes: 'closed', mouth: 'smile', ...sit}} />
  </Svg>
);
const KD5: React.FC<SP> = ({f}) => (
  <Svg>
    <PalaceBG tint="#7A5A0A" /><Rays f={f} cx={540} cy={900} op={0.3} /><Ground c="#C9A050" y={1740} />
    <A who="indra" x={380} y={1690} s={2.7} pose={{eyes: 'open', mouth: 'o', armR: -100 + Math.sin(f / 6) * 8, armL: 20, blink: blink(f)}} />
    <A who="kamdev" x={700} y={1690} s={2.6} flip prop="bow" pose={{eyes: 'open', mouth: 'smile', armL: 110, armR: -110, head: 8, blink: blink(f, 30)}} />
  </Svg>
);
const KD6: React.FC<SP> = ({f, dur}) => {
  const t = p(f, dur * 0.4, dur);
  return (
    <Svg>
      <Sky id="kd6" c={DUSK} /><Hills c="#5A7A3A" y={1560} /><Ground c="#4A6A2A" y={1720} />
      <Blossom x={140} s={1.1} f={f} /><Blossom x={950} s={1.15} f={f + 20} />
      <Petals f={f} />
      <A who="kamdev" x={480} y={1690} s={2.9} prop="bow" pose={{eyes: 'angry', mouth: 'grit', armR: -90, armL: -80, blink: false}} />
      <FlowerArrow x={lerp(t, 640, 1200)} y={1300 - t * 120} rot={-8} s={1.2} />
    </Svg>
  );
};
const KD7: React.FC<SP> = ({f, dur}) => {
  const hit = p(f, dur * 0.25, dur * 0.4);
  return (
    <Svg shake={hit > 0 && hit < 1 ? f : 0}>
      <Kailash f={f} id="kd7" />
      <Petals f={f} o={0.7 * hit} />
      <Glow cx={540} cy={1400} r={420} c={hit > 0.5 ? '#FF7A3A' : '#9AD0FF'} o={0.45} />
      <A who="shiv" x={540} y={1740} s={3.0} pose={{eyes: hit > 0.5 ? 'shock' : 'closed', mouth: hit > 0.5 ? 'o' : 'flat', ...sit}} />
      {hit < 1 && <FlowerArrow x={lerp(hit, -150, 520)} y={lerp(hit, 1250, 1400)} rot={10} s={1.2} />}
      <Flash t={p(f, dur * 0.35, dur * 0.5)} c="#FFC2D8" />
    </Svg>
  );
};
const KDclose: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.2, dur * 0.5);
  const s = cs(f);
  return (
    <Ring f={f} id="kdclose" c={['#3A0A06', '#B2321E', '#FF9A4A']} glow="#FF7A3A" extra={k > 0 ? (
      <g><Glow cx={540} cy={1050 - 22 * s} r={140 * k} c="#FF5A1A" o={0.8} /><ellipse cx={540} cy={1050 - 22 * s} rx={9 * s * 0.5} ry={18 * s * 0.5 * k} fill="#FFE27A" stroke="#C2262E" strokeWidth={6} /></g>
    ) : null}>
      <A who="shiv" x={540} y={1050 + 150 * s} s={s} pose={{eyes: 'angry', mouth: 'grit', blink: false}} />
    </Ring>
  );
};
const KD9: React.FC<SP> = ({f, dur}) => {
  const burn = p(f, dur * 0.1, dur * 0.6);
  return (
    <Svg shake={burn < 1 ? f : 0}>
      <Sky id="kd9" c={['#1A0606', '#7A1E10', '#F2703A']} /><Hills c="#3A1A1A" y={1540} /><Ground c="#3A2A2A" y={1720} />
      <EyeBeam f={f} x0={-60} y0={500} x1={540} y1={1300} />
      <Glow cx={540} cy={1400} r={460} c="#FF5A1A" o={0.5} />
      {burn < 1 && <A who={{skin: '#2A1A1A', torso: '#2A1A1A', dhoti: '#3A2A2A', crown: 'mukut', hair: '#1d1410'}} x={540} y={1690} s={2.8} o={1 - burn} pose={{eyes: 'shock', mouth: 'o', armL: 140, armR: -140}} />}
      <Ash x={540} y={1730} k={burn} f={f} />
    </Svg>
  );
};
const KD10: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="kd10" c={NIGHT} /><Stars n={40} f={f} seed="kd10" h={900} /><Moon x={800} y={620} r={60} /><Hills c="#1A1A2A" y={1540} /><Ground c="#2A2438" y={1720} />
    <Glow cx={540} cy={1500} r={380} c="#FF8AA0" o={0.3} />
    <Ash x={720} y={1750} f={f} />
    <A who="rati" x={460} y={1740} s={2.8} pose={{eyes: 'sad', mouth: 'sad', head: 12, armL: 60, armR: -100 + Math.sin(f / 8) * 6, legL: 80, legR: -80}} />
    {[0, 1].map((i) => { const t = ((f + i * 20) % 40) / 40; return <ellipse key={i} cx={440 + i * 36} cy={1300 + t * 80} rx={6} ry={10} fill="#9AD0FF" opacity={1 - t} />; })}
  </Svg>
);
const KD11: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.3, dur * 0.8);
  return (
    <Svg>
      <Kailash f={f} id="kd11" c={DUSK} />
      <Glow cx={540} cy={1000} r={300} c="#FF9AC8" o={0.45 * k} />
      <A who="kamdev" x={540} y={1150} s={1.6} o={0.35 * k} prop="bow" pose={{eyes: 'closed', mouth: 'smile', armL: 30, armR: -30}} />
      <A who="shiv" x={380} y={1690} s={2.7} prop="trishul" pose={{eyes: 'open', mouth: 'smile', armR: -110, armL: 20, blink: blink(f)}} />
      <A who="rati" x={710} y={1700} s={2.5} flip pose={{eyes: 'open', mouth: 'smile', armL: 110, armR: -110, blink: blink(f, 30)}} />
    </Svg>
  );
};
const KD12: React.FC<SP> = ({f}) => <Scroll f={f} id="kd12" />;
const KD13: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="kd13" c={NIGHT} /><Stars n={40} f={f} seed="kd13" h={900} /><Moon x={780} y={620} r={70} /><Ground c="#2A2438" />
    <Glow cx={540} cy={1450} r={460} c="#9AD0FF" o={0.4} />
    <Shivling x={540} y={1760} s={1.6} />
    {[0, 1, 2].map((i) => { const t = ((f + i * 15) % 45) / 45; return <ellipse key={i} cx={540} cy={1230 + t * 220} rx={8} ry={14} fill="#9AD0FF" opacity={1 - t} />; })}
    <Petals f={f} o={0.35} />
    <Diyas f={f} xs={[170, 910]} y={1780} />
  </Svg>
);
const KD14: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="kd14" c={NIGHT} /><Stars n={40} f={f} seed="kd14" h={1000} /><Ground c="#1E1A38" />
    <Glow cx={370} cy={1300} r={320} c="#FF8AC0" o={0.45} /><Glow cx={720} cy={1300} r={320} c="#FFD27A" o={0.45} />
    <A who="kamdev" x={370} y={1690} s={2.6} prop="bow" pose={{eyes: 'open', mouth: 'flat', armR: -40, blink: blink(f)}} />
    <A who="indra" x={720} y={1690} s={2.6} flip pose={{eyes: 'down', mouth: 'flat', armR: -40, blink: blink(f, 30)}} />
  </Svg>
);
export const kamdev: Cfg = {
  id: 'Kamdev', voice: 'kamdev.wav', script: sKd, timings: tKd, pushIn: true,
  hook: 'महादेव पर बाण चलाने वाला देवता राख हो गया',
  scenes: [[KD1, [0]], [KD2, [1]], [KD3, [2]], [KD4, [3]], [KD5, [4]], [KD6, [5]], [KD7, [6]], [KDclose, [7]], [KD9, [8]], [KD10, [9]], [KD11, [10]], [KD12, [11]], [KD13, [12]], [KD14, [13]], [KD1, [14]]],
  titles: Array.from({length: 15}, () => null),
  fx: {},
  end: END, endScene: EndCard,
};
