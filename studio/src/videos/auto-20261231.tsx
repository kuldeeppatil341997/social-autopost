import React from 'react';
import sSt from '../../videos/sankrantitil/script.json';
import tSt from '../../videos/sankrantitil/timings.json';
import sVn from '../../videos/vishnunetra/script.json';
import tVn from '../../videos/vishnunetra/timings.json';
import sDp from '../../videos/draupadipati/script.json';
import tDp from '../../videos/draupadipati/timings.json';
import {A, blink, CosmicBG, EndCard, FireAltar, Flash, ForestBG, Glow, Hills, lerp, p, PalaceBG, Rays, Sky, Stars, Svg} from '../kit';
import {Wheel} from '../people';
import {Moon, Scroll} from './batch5';
import {Diyas, Shivling} from './auto-20261204';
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
const Ring: React.FC<{f: number; id: string; c: [string, string, string]; glow?: string; children: React.ReactNode}> = ({f, id, c, glow = '#FFD27A', children}) => (
  <Svg voff={220}>
    <Sky id={id} c={c} />
    <Rays f={f} cx={540} cy={1050} op={0.3} />
    <Glow cx={540} cy={1050} r={700} c={glow} o={0.55} />
    <Sparkle f={f} cx={540} cy={1050} r={480} />
    <defs><clipPath id={id + 'c'}><circle cx={540} cy={1050} r={330} /></clipPath></defs>
    <circle cx={540} cy={1050} r={330} fill="#1A0E0A" />
    <g clipPath={`url(#${id}c)`}><Glow cx={540} cy={1050} r={330} c="#FFB06A" o={0.5} />{children}</g>
    <circle cx={540} cy={1050} r={330} fill="none" stroke="#F0C25A" strokeWidth={14} />
    <circle cx={540} cy={1050} r={352} fill="none" stroke="#F0C25A" strokeWidth={3} opacity={0.6} />
  </Svg>
);
const cs = (f: number) => 5.2 + f * 0.002;
const sit = {legL: 80, legR: -80, armL: 110, armR: -110};
const walk = (f: number, k = 1) => ({legL: Math.sin(f / 4) * 18 * k, legR: -Math.sin(f / 4) * 18 * k});
const Flames: React.FC<{x: number; y: number; w: number; h: number; f: number; n?: number; o?: number}> = ({x, y, w, h, f, n = 7, o = 0.9}) => (
  <g opacity={o}>{Array.from({length: n}).map((_, i) => { const dx = -w / 2 + (w * (i + 0.5)) / n; const hh = h * (0.65 + 0.35 * Math.sin(f / 3 + i * 1.9)) * (1 - Math.abs(dx) / w); const b = (w / n) * 0.9; return <path key={i} d={`M${x + dx - b} ${y} Q${x + dx - b * 0.7} ${y - hh * 0.5} ${x + dx} ${y - hh} Q${x + dx + b * 0.7} ${y - hh * 0.5} ${x + dx + b} ${y}Z`} fill={i % 3 === 0 ? '#E2461A' : i % 3 === 1 ? '#FF8A1A' : '#FFC23A'} />; })}</g>
);
const Tears: React.FC<{f: number; x: number; y: number}> = ({f, x, y}) => (
  <g>{[0, 1].map((i) => { const t = ((f + i * 20) % 40) / 40; return <ellipse key={i} cx={x + i * 36} cy={y + t * 80} rx={6} ry={10} fill="#9AD0FF" opacity={1 - t} />; })}</g>
);
const Lotus: React.FC<{x: number; y: number; s?: number; o?: number; rot?: number}> = ({x, y, s = 1, o = 1, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    {[-60, -30, 0, 30, 60].map((a, i) => <path key={i} d="M0 0 Q-34 -50 0 -110 Q34 -50 0 0Z" fill={i % 2 ? '#F29AC0' : '#E85A8A'} stroke="#B83A6A" strokeWidth={3} transform={`rotate(${a})`} />)}
    <ellipse cx={0} cy={4} rx={70} ry={16} fill="#3E8A5A" />
  </g>
);

// ================= MAKAR SANKRANTI, TIL KYON =================
// Hut with a pot (Kumbh) on top: Shani's house.
const Hut: React.FC<{x: number; y?: number; s?: number; burnt?: number}> = ({x, y = 1720, s = 1, burnt = 0}) => {
  const wall = burnt > 0.5 ? '#3A2A24' : '#B8864A';
  const roof = burnt > 0.5 ? '#2A1E1A' : '#7A4A2A';
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-210} y={-300} width={420} height={300} fill={wall} />
      <path d="M-260 -290 L0 -470 L260 -290Z" fill={roof} />
      <path d="M-50 0 V-170 Q0 -220 50 -170 V0Z" fill="#1A0E0A" />
      <rect x={-170} y={-230} width={70} height={70} fill="#1A0E0A" /><rect x={100} y={-230} width={70} height={70} fill="#1A0E0A" />
      <g transform="translate(0 -470)"><ellipse cx={0} cy={-40} rx={60} ry={55} fill={burnt > 0.5 ? '#3A3A3A' : '#C2703A'} /><rect x={-26} y={-110} width={52} height={30} rx={8} fill={burnt > 0.5 ? '#2A2A2A' : '#A85A2A'} /></g>
    </g>
  );
};
// Bowl of black sesame seeds.
const Til: React.FC<{x: number; y: number; s?: number; f?: number}> = ({x, y, s = 1, f = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Glow cx={0} cy={-40} r={150} c="#FFE27A" o={0.45} />
    <ellipse cx={0} cy={-38} rx={110} ry={34} fill="#141018" />
    {Array.from({length: 26}).map((_, i) => <ellipse key={i} cx={-90 + ((i * 37) % 180)} cy={-44 - ((i * 13) % 26) + Math.sin(f / 9 + i) * 1.5} rx={7} ry={4} fill={i % 4 ? '#2A2430' : '#5A5060'} transform={`rotate(${(i * 47) % 180} ${-90 + ((i * 37) % 180)} ${-44 - ((i * 13) % 26)})`} />)}
    <path d="M-120 -40 Q0 70 120 -40Z" fill="#B8864A" stroke="#7A4A2A" strokeWidth={6} />
  </g>
);
const Ladoo: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={40} fill="#C2863A" />{Array.from({length: 10}).map((_, i) => <ellipse key={i} cx={Math.cos(i * 2.4) * 24} cy={Math.sin(i * 2.4) * 24} rx={5} ry={3} fill="#F4EFE4" />)}
  </g>
);
const Kite: React.FC<{x: number; y: number; s?: number; c?: string; rot?: number}> = ({x, y, s = 1, c = '#E2413A', rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M0 -80 L60 0 L0 80 L-60 0Z" fill={c} stroke="#F4EFE4" strokeWidth={4} /><path d="M0 -80 V80 M-60 0 H60" stroke="#F4EFE4" strokeWidth={3} />
    <path d="M0 80 Q20 140 -10 200 Q-30 260 0 320" stroke="#F4EFE4" strokeWidth={3} fill="none" opacity={0.7} />
  </g>
);
const SunDisc: React.FC<{f: number; x: number; y: number; r?: number; o?: number}> = ({f, x, y, r = 110, o = 1}) => (
  <g opacity={o}><Glow cx={x} cy={y} r={r * 3} c="#FFD27A" o={0.6} /><circle cx={x} cy={y} r={r} fill="#FFE29A" />
    {Array.from({length: 12}).map((_, i) => <rect key={i} x={x - 6} y={y - r - 50} width={12} height={36} rx={6} fill="#FFD27A" transform={`rotate(${i * 30 + f / 3} ${x} ${y})`} />)}</g>
);

const ST1: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.2, dur * 0.55);
  return (
    <Svg zoom={1.1 - p(f, 0, 40) * 0.1} oy={1400} shake={k > 0 && k < 1 ? f : 0}>
      <Sky id="st1" c={['#1A0606', '#7A1E10', '#F2703A']} /><Hills c="#3A1A14" y={1560} /><Ground c="#3A2218" y={1720} />
      <Glow cx={700} cy={1350} r={500} c="#FF5A1A" o={0.3 + k * 0.4} />
      <Hut x={740} s={0.95} burnt={k} />
      {k > 0 && <Flames x={740} y={1720} w={560} h={lerp(k, 200, 760)} f={f} n={9} />}
      <A who="surya" x={330} y={1700} s={2.7} pose={{eyes: 'angry', mouth: 'grit', armR: lerp(p(f, 0, dur * 0.25), -40, -140), armL: 30, blink: false}} />
      <Flash t={p(f, dur * 0.18, dur * 0.3)} c="#FFE9C8" />
    </Svg>
  );
};
const ST2: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="st2" c={DUSK} /><Hills c="#4A3A5A" y={1560} /><Ground c="#5A4A3A" y={1720} />
    <SunDisc f={f} x={390} y={820} r={90} />
    <Glow cx={390} cy={1300} r={360} c="#FFB06A" o={0.4} /><Glow cx={700} cy={1300} r={340} c="#6A7AD8" o={0.35} />
    <A who="surya" x={370} y={1690} s={2.6} pose={{eyes: 'angry', mouth: 'flat', armR: -60, armL: 30, blink: blink(f)}} />
    <A who="shani" x={720} y={1700} s={2.5} flip pose={{eyes: 'sad', mouth: 'flat', head: 6, armL: 20, armR: -20, blink: blink(f, 30)}} />
  </Svg>
);
const ST3: React.FC<SP> = ({f, dur}) => {
  const t = p(f, 0, dur * 0.6);
  return (
    <Svg>
      <PalaceBG tint="#4A2A08" /><Ground c="#6A4A2A" y={1740} />
      <Glow cx={540} cy={1300} r={460} c="#FFD27A" o={0.35} />
      <A who="sanjna" x={lerp(t, 540, 360)} y={1690} s={2.6} o={lerp(t, 1, 0.9)} pose={{eyes: 'closed', mouth: 'smile', armL: 30, armR: -30}} />
      <A who="chhaya" x={lerp(t, 540, 720)} y={1690} s={2.6} o={lerp(t, 0.2, 0.95)} flip pose={{eyes: 'open', mouth: 'flat', armL: 30, armR: -30, blink: blink(f)}} />
    </Svg>
  );
};
const ST4: React.FC<SP> = ({f}) => (
  <Svg>
    <PalaceBG tint="#3A1A2A" /><Ground c="#3A2A2A" y={1740} />
    <Glow cx={330} cy={1300} r={340} c="#FF7A4A" o={0.3} />
    <A who="chhaya" x={330} y={1690} s={2.6} pose={{eyes: 'angry', mouth: 'flat', armR: -100 + Math.sin(f / 5) * 10, armL: 20, blink: blink(f)}} />
    <A who="shani" x={600} y={1720} s={1.7} pose={{eyes: 'open', mouth: 'smile', armL: 30, armR: -30, blink: blink(f, 20)}} />
    <A who="yama" x={800} y={1720} s={1.8} flip pose={{eyes: 'sad', mouth: 'sad', head: 8, armL: 20, armR: -20, blink: blink(f, 40)}} />
    <Tears f={f} x={790} y={1460} />
  </Svg>
);
const ST5: React.FC<SP> = ({f, dur}) => {
  const t = p(f, dur * 0.3, dur);
  return (
    <Svg>
      <PalaceBG tint="#5A1A0A" /><Ground c="#4A2A1A" y={1740} />
      <Glow cx={360} cy={1300} r={380} c="#FF9A3A" o={0.4} />
      <A who="surya" x={360} y={1690} s={2.7} pose={{eyes: 'angry', mouth: 'grit', armR: -120, armL: 30, blink: false}} />
      <A who="chhaya" x={lerp(t, 700, 790)} y={1690} s={2.3} o={1 - t * 0.5} flip pose={{eyes: 'sad', mouth: 'sad', armL: 20, armR: -20, ...walk(f, t)}} />
      <A who="shani" x={lerp(t, 600, 690)} y={1720} s={1.6} o={1 - t * 0.5} flip pose={{eyes: 'sad', mouth: 'flat', ...walk(f + 6, t)}} />
    </Svg>
  );
};
const ST6: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.15, dur * 0.6);
  return (
    <Svg shake={k > 0 && k < 0.4 ? f : 0}>
      <Sky id="st6" c={['#1A0606', '#5A1010', '#B23A1A']} /><Hills c="#2A1010" y={1560} /><Ground c="#2A1A14" y={1720} />
      <Glow cx={540} cy={1300} r={560} c="#FF5A1A" o={0.3 + k * 0.4} />
      <Hut x={540} s={1.15} burnt={k} />
      <Flames x={540} y={1720} w={700} h={lerp(k, 100, 900)} f={f} n={11} o={k > 0 ? 0.9 : 0} />
      <Sparkle f={f} cx={540} cy={1000} r={420} c="#FF9A3A" o={k} />
    </Svg>
  );
};
const STclose: React.FC<SP> = ({f}) => (
  <Ring f={f} id="stclose" c={BRIGHT} glow="#9AA8FF">
    <A who="shani" x={540} y={1050 + 150 * cs(f)} s={cs(f)} pose={{eyes: 'sad', mouth: 'sad', blink: blink(f)}} />
  </Ring>
);
const ST8: React.FC<SP> = ({f, dur}) => {
  const t = p(f, 0, dur * 0.8);
  return (
    <Svg>
      <Sky id="st8" c={DUSK} /><Rays f={f} cx={540} cy={1000} op={0.25} /><Hills c="#4A3A5A" y={1560} /><Ground c="#5A4A3A" y={1720} />
      <A who="yama" x={300} y={1700} s={2.3} pose={{eyes: 'open', mouth: 'flat', armR: -100, armL: 20, blink: blink(f, 20)}} />
      <A who="surya" x={lerp(t, 480, 680)} y={1690} s={2.6} flip pose={{eyes: 'open', mouth: 'flat', armL: 30, armR: -30, ...walk(f, 1 - t * 0.3), blink: blink(f)}} />
      <SunDisc f={f} x={800} y={760} r={70} o={0.8} />
    </Svg>
  );
};
const ST9: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="st9" c={NIGHT} /><Stars n={30} f={f} seed="st9" h={900} /><Hills c="#1A1414" y={1560} /><Ground c="#2A2220" y={1720} />
    <Hut x={540} s={1.05} burnt={1} />
    <Glow cx={540} cy={1640} r={260} c="#FFE27A" o={0.5} />
    <Til x={540} y={1720} s={1.4} f={f} />
    {[0, 1, 2, 3].map((i) => { const t = ((f + i * 25) % 100) / 100; return <circle key={i} cx={420 + i * 80} cy={1500 - t * 600} r={14 - t * 8} fill="#6A6A6A" opacity={0.5 * (1 - t)} />; })}
  </Svg>
);
const ST10: React.FC<SP> = ({f, dur}) => {
  const t = p(f, 0, dur * 0.5);
  return (
    <Svg>
      <Sky id="st10" c={WARM} /><Rays f={f} cx={540} cy={1000} op={0.3} /><Hills c="#5A3A2A" y={1560} /><Ground c="#5A3A2A" y={1720} />
      <Glow cx={540} cy={1350} r={460} c="#FFD27A" o={0.45} />
      <A who="surya" x={360} y={1690} s={2.5} pose={{eyes: 'open', mouth: 'o', armR: -60, armL: 30, blink: blink(f)}} />
      <A who="shani" x={720} y={1690} s={2.5} flip pose={{eyes: 'down', mouth: 'smile', armR: -90, armL: -90, blink: blink(f, 30)}} />
      <Til x={lerp(t, 640, 540)} y={lerp(t, 1450, 1380)} s={0.8} f={f} />
    </Svg>
  );
};
const ST11: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.3, dur * 0.8);
  return (
    <Svg>
      <Sky id="st11" c={WARM} /><Rays f={f} cx={540} cy={1000} op={0.35} /><Hills c="#7A4A2A" y={1560} /><Ground c="#8A6A3A" y={1720} />
      <Glow cx={540} cy={1300} r={520} c="#FFE27A" o={0.5} />
      <A who="surya" x={390} y={1690} s={2.6} pose={{eyes: 'closed', mouth: 'smile', armR: -150, armL: 140}} />
      <A who="shani" x={700} y={1690} s={2.5} flip pose={{eyes: 'open', mouth: 'smile', armL: 30, armR: -30, blink: blink(f)}} />
      <g transform={`translate(700 ${lerp(k, 1100, 960)}) scale(${0.4 + k * 0.4})`} opacity={k}><Hut x={0} y={0} s={0.5} /></g>
      <Sparkle f={f} cx={700} cy={1000} r={260} o={k} />
    </Svg>
  );
};
const ST12: React.FC<SP> = ({f}) => <Scroll f={f} id="st12" />;
const ST13: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="st13" c={DUSK} /><SunDisc f={f} x={540} y={780} r={100} />
    <Kite x={240 + Math.sin(f / 20) * 30} y={620 + Math.cos(f / 25) * 20} s={0.9} rot={Math.sin(f / 15) * 10} />
    <Kite x={860 + Math.cos(f / 22) * 30} y={700 + Math.sin(f / 18) * 20} s={0.8} c="#F2B632" rot={Math.sin(f / 13) * 12} />
    <Hills c="#4A3A5A" y={1560} /><Ground c="#6A4A2A" y={1720} />
    <A who="oldwoman" x={540} y={1700} s={2.8} pose={{eyes: 'open', mouth: 'smile', armR: -100 + Math.sin(f / 10) * 6, armL: 20, blink: blink(f)}} />
    <Ladoo x={800} y={1500 + Math.sin(f / 9) * 8} s={1.2} /><Ladoo x={280} y={1520 + Math.sin(f / 9 + 1) * 8} s={1.1} />
    <Diyas f={f} xs={[180, 900]} y={1800} />
  </Svg>
);
const ST14: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="st14" c={NIGHT} /><Stars n={40} f={f} seed="st14" h={1000} /><Ground c="#1E1A38" />
    <Glow cx={380} cy={1250} r={320} c="#FFB06A" o={0.5} /><Glow cx={710} cy={1250} r={320} c="#6A7AD8" o={0.45} />
    <A who="surya" x={380} y={1690} s={2.5} pose={{eyes: 'open', mouth: 'flat', armR: -60, blink: blink(f)}} />
    <A who="shani" x={710} y={1690} s={2.5} flip pose={{eyes: 'open', mouth: 'flat', armL: 30, armR: -30, blink: blink(f, 30)}} />
  </Svg>
);
export const sankrantitil: Cfg = {
  id: 'SankrantiTil', voice: 'sankrantitil.wav', script: sSt, timings: tSt, pushIn: true, opening: 'flash',
  hook: 'एक पिता ने बेटे का घर जला दिया',
  scenes: [[ST1, [0]], [ST2, [1]], [ST3, [2]], [ST4, [3]], [ST5, [4]], [ST6, [5]], [STclose, [6]], [ST8, [7]], [ST9, [8]], [ST10, [9]], [ST11, [10]], [ST12, [11]], [ST13, [12]], [ST14, [13]], [ST1, [14]]],
  titles: Array.from({length: 15}, () => null),
  fx: {},
  end: END, endScene: EndCard,
};

// ================= VISHNU KI AANKH, SUDARSHAN =================
const Chakra: React.FC<{f: number; x: number; y: number; s?: number; o?: number}> = ({f, x, y, s = 1, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <Glow cx={0} cy={0} r={200} c="#FFD27A" o={0.7} />
    <g transform={`rotate(${f * 8})`}>
      {Array.from({length: 16}).map((_, i) => <path key={i} d="M0 -130 L14 -96 L-14 -96Z" fill="#F7D27A" transform={`rotate(${i * 22.5})`} />)}
      <Wheel r={96} />
    </g>
  </g>
);
const VishnuShrine: React.FC<{f: number; n: number; gap?: boolean}> = ({f, n, gap}) => (
  <g>
    <Shivling x={540} y={1560} s={0.9} bel={false} />
    {Array.from({length: n}).map((_, i) => <Lotus key={i} x={400 + (i % 5) * 70} y={1520 - Math.floor(i / 5) * 40 + Math.sin(f / 12 + i) * 3} s={0.38} />)}
    {gap && <circle cx={680} cy={1440} r={30} fill="none" stroke="#FFE27A" strokeWidth={5} strokeDasharray="10 8" opacity={0.6 + Math.sin(f / 4) * 0.3} />}
  </g>
);
const VN1: React.FC<SP> = ({f, dur}) => {
  const t = p(f, dur * 0.2, dur * 0.8);
  return (
    <Svg zoom={1.1 - p(f, 0, 40) * 0.1} oy={1400}>
      <Sky id="vn1" c={NIGHT} /><Stars n={40} f={f} seed="vn1" h={1000} /><Hills c="#1A1A3A" y={1560} /><Ground c="#2A2438" y={1720} />
      <Glow cx={540} cy={1300} r={480} c="#9AA8FF" o={0.45} />
      <Shivling x={760} y={1760} s={0.8} />
      <A who="vishnu" x={420} y={1700} s={2.9} pose={{eyes: 'closed', mouth: 'flat', armR: lerp(t, -40, -165), armL: 30, head: -4}} />
      <Glow cx={430} cy={1250} r={90} c="#FFE27A" o={t} />
    </Svg>
  );
};
const VN2: React.FC<SP> = ({f}) => (
  <Svg>
    <CosmicBG f={f} c="#2A1A5A" /><Ground c="#1E1A38" y={1740} />
    <Glow cx={540} cy={1300} r={480} c="#9AD0FF" o={0.4} />
    <A who="vishnu" x={540} y={1700} s={3.0} pose={{eyes: 'open', mouth: 'smile', armR: -150, armL: 30, blink: blink(f)}} />
    <Chakra f={f} x={540 + 230} y={1010 - Math.sin(f / 10) * 10} s={0.9} />
  </Svg>
);
const VN3: React.FC<SP> = ({f, dur}) => {
  const t = p(f, 0, dur * 0.6);
  return (
    <Svg shake={f % 50 < 3 ? f : 0}>
      <Sky id="vn3" c={['#0A0606', '#3A1010', '#7A2A1A']} /><Hills c="#2A1010" y={1560} /><Ground c="#2A1A1A" y={1720} />
      <Glow cx={700} cy={1300} r={420} c="#FF5A3A" o={0.35} />
      <A who="asur" x={750} y={1700} s={3.0} flip prop="mace" pose={{eyes: 'angry', mouth: 'laugh', armR: -120, armL: 30, blink: blink(f)}} />
      <A who="indra" x={lerp(t, 420, 320)} y={1700} s={2.4} pose={{eyes: 'shock', mouth: 'o', armL: 140, armR: -140, ...walk(f, 1 - t)}} />
    </Svg>
  );
};
const VN4: React.FC<SP> = ({f, dur}) => {
  const n = Math.round(p(f, 0, dur * 0.9) * 15);
  return (
    <Svg>
      <Sky id="vn4" c={DUSK} /><Rays f={f} cx={540} cy={1000} op={0.25} /><Hills c="#4A3A5A" y={1560} /><Ground c="#5A4A3A" y={1720} />
      <Glow cx={540} cy={1300} r={460} c="#FFD27A" o={0.4} />
      <g transform="translate(150 0)"><VishnuShrine f={f} n={n} /></g>
      <A who="vishnu" x={360} y={1760} s={2.3} pose={{eyes: 'closed', mouth: 'o', ...sit}} />
      <Lotus x={560} y={1300 - (f % 30) * 2} s={0.5} o={1 - (f % 30) / 30} />
    </Svg>
  );
};
const VN5: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.3, dur * 0.8);
  return (
    <Svg>
      <Sky id="vn5" c={NIGHT} /><Stars n={40} f={f} seed="vn5" h={1000} /><Hills c="#1A1A3A" y={1560} /><Ground c="#2A2438" y={1720} />
      <Glow cx={540} cy={1200} r={420} c="#9AD0FF" o={0.35} />
      <A who="shiv" x={540} y={1240} s={1.4} o={0.55} pose={{eyes: 'open', mouth: 'smile', armR: lerp(k, -40, -150), armL: 30}} />
      <Lotus x={lerp(k, 540, 760)} y={lerp(k, 1500, 920)} s={0.8} rot={k * 120} o={1 - k * 0.8} />
      <Shivling x={540} y={1760} s={0.9} bel={false} />
    </Svg>
  );
};
const VN6: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="vn6" c={DUSK} /><Hills c="#4A3A5A" y={1560} /><Ground c="#5A4A3A" y={1720} />
    <Glow cx={540} cy={1300} r={460} c="#FFB0C0" o={0.35} />
    <g transform="translate(150 0)"><VishnuShrine f={f} n={15} gap /></g>
    <A who="vishnu" x={360} y={1760} s={2.3} pose={{eyes: 'shock', mouth: 'o', ...sit, armR: -60 + Math.sin(f / 6) * 10, blink: blink(f)}} />
  </Svg>
);
const VNclose: React.FC<SP> = ({f}) => (
  <Ring f={f} id="vnclose" c={BRIGHT} glow="#9AD0FF">
    <A who="vishnu" x={540} y={1050 + 150 * cs(f)} s={cs(f)} pose={{eyes: 'sad', mouth: 'flat', blink: blink(f)}} />
  </Ring>
);
const VN8: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.3, dur * 0.7);
  return (
    <Svg>
      <Sky id="vn8" c={DUSK} /><Rays f={f} cx={540} cy={1000} op={0.3} /><Hills c="#4A3A5A" y={1560} /><Ground c="#5A4A3A" y={1720} />
      <Glow cx={540} cy={1250} r={440} c="#F29AC0" o={0.35} />
      <A who="vishnu" x={540} y={1700} s={3.0} pose={{eyes: 'open', mouth: 'smile', armR: -110, armL: 30, blink: blink(f)}} />
      <Lotus x={780} y={1120} s={lerp(k, 0.4, 0.9)} o={k} />
      <Sparkle f={f} cx={780} cy={1060} r={140} o={k} c="#FFC0D8" />
    </Svg>
  );
};
const VN9: React.FC<SP> = ({f, dur}) => {
  const t = p(f, dur * 0.2, dur * 0.85);
  return (
    <Svg shake={t > 0.7 ? f : 0}>
      <Sky id="vn9" c={NIGHT} /><Stars n={40} f={f} seed="vn9" h={1000} /><Ground c="#1E1A38" y={1720} />
      <Glow cx={540} cy={1250} r={440} c="#FFE27A" o={0.3 + t * 0.3} />
      <Shivling x={780} y={1780} s={0.7} bel={false} />
      <A who="vishnu" x={470} y={1700} s={2.9} pose={{eyes: 'closed', mouth: 'grit', armR: lerp(t, -60, -170), armL: 30, head: -6}} />
    </Svg>
  );
};
const VN10: React.FC<SP> = ({f, dur}) => {
  const k = p(f, 0, dur * 0.35);
  return (
    <Svg>
      <Sky id="vn10" c={WARM} /><Rays f={f} cx={600} cy={1000} op={0.45} /><Ground c="#3A2A4A" y={1720} />
      <Flash t={p(f, 0, 10)} c="#FFF6D8" />
      <Glow cx={540} cy={1200} r={600} c="#BFE6FF" o={0.5 * k} />
      <A who="vishnu" x={380} y={1700} s={2.6} pose={{eyes: 'open', mouth: 'o', armR: -150, armL: 30, blink: blink(f)}} />
      <A who="shiv" x={700} y={1700} s={2.7} o={k} flip prop="trishul" pose={{eyes: 'open', mouth: 'smile', armR: -40, armL: lerp(k, 20, 150), blink: blink(f, 30)}} />
    </Svg>
  );
};
const VN11: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.2, dur * 0.7);
  return (
    <Svg>
      <CosmicBG f={f} c="#2A1A5A" /><Rays f={f} cx={540} cy={1000} op={0.35} /><Ground c="#2A2438" y={1740} />
      <Glow cx={540} cy={1250} r={480} c="#FFD27A" o={0.45} />
      <A who="shiv" x={330} y={1700} s={2.4} pose={{eyes: 'open', mouth: 'smile', armR: -100, armL: 30, blink: blink(f)}} />
      <A who="vishnu" x={740} y={1700} s={2.5} flip pose={{eyes: 'open', mouth: 'smile', armL: 30, armR: -150, blink: blink(f, 30)}} />
      <Chakra f={f} x={lerp(k, 400, 690)} y={lerp(k, 1100, 1010)} s={lerp(k, 0.5, 0.75)} />
    </Svg>
  );
};
const VN12: React.FC<SP> = ({f}) => <Scroll f={f} id="vn12" />;
const VN13: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="vn13" c={NIGHT} /><Stars n={40} f={f} seed="vn13" h={900} /><Moon x={820} y={620} r={60} /><Ground c="#2A2438" y={1720} />
    <Glow cx={540} cy={1450} r={460} c="#FFB06A" o={0.4} />
    <Shivling x={540} y={1740} s={1.3} />
    <Lotus x={540} y={1530 + Math.sin(f / 10) * 6} s={0.9} />
    <Diyas f={f} xs={[180, 900]} y={1800} />
  </Svg>
);
const VN14: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="vn14" c={NIGHT} /><Stars n={40} f={f} seed="vn14" h={1000} /><Ground c="#1E1A38" />
    <Glow cx={370} cy={1250} r={320} c="#9AD0FF" o={0.45} /><Glow cx={720} cy={1250} r={320} c="#FFD27A" o={0.45} />
    <A who="vishnu" x={370} y={1760} s={2.3} pose={{eyes: 'closed', mouth: 'smile', ...sit}} />
    <A who="shiv" x={720} y={1690} s={2.6} flip pose={{eyes: 'open', mouth: 'smile', armR: -60, armL: 20, blink: blink(f, 30)}} />
  </Svg>
);
export const vishnunetra: Cfg = {
  id: 'VishnuNetra', voice: 'vishnunetra.wav', script: sVn, timings: tVn, pushIn: true, opening: 'drop',
  hook: 'विष्णु ने शिव को अपनी आँख चढ़ाने का फैसला किया',
  scenes: [[VN1, [0]], [VN2, [1]], [VN3, [2]], [VN4, [3]], [VN5, [4]], [VN6, [5]], [VNclose, [6]], [VN8, [7]], [VN9, [8]], [VN10, [9]], [VN11, [10]], [VN12, [11]], [VN13, [12]], [VN14, [13]], [VN1, [14]]],
  titles: Array.from({length: 15}, () => null),
  fx: {},
  end: END, endScene: EndCard,
};

// ================= DRAUPADI KE PAANCH PATI =================
const FiveLights: React.FC<{f: number; cx: number; cy: number; k?: number}> = ({f, cx, cy, k = 1}) => (
  <g opacity={k}>{[0, 1, 2, 3, 4].map((i) => { const a = -Math.PI / 2 + (i - 2) * 0.45; const x = cx + Math.cos(a) * 260; const y = cy + Math.sin(a) * 200 + Math.sin(f / 9 + i) * 8; return <g key={i}><Glow cx={x} cy={y} r={70} c="#FFE27A" o={0.8} /><circle cx={x} cy={y} r={22} fill="#FFF3C0" /></g>; })}</g>
);
const DP1: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.15, dur * 0.7);
  return (
    <Svg zoom={1.1 - p(f, 0, 40) * 0.1} oy={1400}>
      <Sky id="dp1" c={WARM} /><Rays f={f} cx={540} cy={1000} op={0.35} /><Hills c="#5A3A2A" y={1560} /><Ground c="#5A3A2A" y={1720} />
      <Glow cx={540} cy={1250} r={520} c="#FFD27A" o={0.45} />
      <A who="shiv" x={540} y={1000} s={1.2} o={0.5} pose={{eyes: 'closed', mouth: 'smile', armR: -150, armL: 30}} />
      <FiveLights f={f} cx={540} cy={1180} k={k} />
      <A who="draupadi" x={540} y={1700} s={3.0} pose={{eyes: 'shock', mouth: 'o', armL: 60, armR: -60, blink: blink(f)}} />
    </Svg>
  );
};
const DP2: React.FC<SP> = ({f}) => (
  <Svg>
    <PalaceBG tint="#5A1A2A" /><Ground c="#3A2A2A" y={1740} />
    <Glow cx={540} cy={1300} r={460} c="#FFB06A" o={0.35} />
    <A who="kunti" x={540} y={1700} s={3.0} pose={{eyes: 'down', mouth: 'flat', head: 6, armL: 40, armR: -60 + Math.sin(f / 8) * 6, blink: blink(f)}} />
  </Svg>
);
const DP3: React.FC<SP> = ({f, dur}) => {
  const t = p(f, 0, dur * 0.5);
  return (
    <Svg>
      <Sky id="dp3" c={DUSK} /><Hills c="#4A3A5A" y={1560} /><Ground c="#5A4A3A" y={1720} />
      <rect x={140} y={1100} width={300} height={620} fill="#7A5A3A" /><path d="M100 1110 L290 930 L480 1110Z" fill="#5A3A2A" /><rect x={250} y={1450} width={80} height={270} fill="#1A0E0A" />
      <A who="kunti" x={290} y={1700} s={1.9} pose={{eyes: 'closed', mouth: 'o', armR: -110, armL: 20}} />
      <A who="arjun" x={lerp(t, 860, 590)} y={1700} s={2.4} flip prop="bow" pose={{eyes: 'open', mouth: 'smile', armL: 20, armR: -30, ...walk(f, 1 - t), blink: blink(f)}} />
      <A who="draupadi" x={lerp(t, 960, 770)} y={1700} s={2.1} flip pose={{eyes: 'down', mouth: 'flat', armL: 30, armR: -30, ...walk(f + 5, 1 - t), blink: blink(f, 30)}} />
    </Svg>
  );
};
const DP4: React.FC<SP> = ({f}) => (
  <Svg shake={f % 45 < 3 ? f : 0}>
    <PalaceBG tint="#3A1A3A" /><Ground c="#2A1A2A" y={1740} />
    <Glow cx={540} cy={1300} r={460} c="#FF7A4A" o={0.3} />
    <A who="drupad" x={540} y={1690} s={3.0} pose={{eyes: 'shock', mouth: 'o', armL: 140, armR: -140, head: Math.sin(f / 6) * 5}} />
  </Svg>
);
const DP5: React.FC<SP> = ({f}) => (
  <Svg>
    <PalaceBG tint="#2A1A4A" /><Ground c="#2A2438" y={1740} />
    <Glow cx={390} cy={1300} r={340} c="#FFD27A" o={0.4} />
    <A who="vyas" x={370} y={1700} s={2.6} pose={{eyes: 'open', mouth: 'o', armR: -110 + Math.sin(f / 8) * 8, armL: 30, blink: blink(f)}} />
    <A who="drupad" x={720} y={1700} s={2.5} flip pose={{eyes: 'open', mouth: 'flat', armL: 30, armR: -30, blink: blink(f, 30)}} />
  </Svg>
);
const DP6: React.FC<SP> = ({f, dur}) => {
  const t = p(f, 0, dur * 0.8);
  return (
    <Svg>
      <ForestBG f={f} />
      <Glow cx={540} cy={1300} r={460} c="#9AD0FF" o={0.3} />
      <A who="rishikanya" x={lerp(t, 460, 600)} y={1700} s={2.9} pose={{eyes: 'sad', mouth: 'flat', head: 6, armL: 30, armR: -30, ...walk(f, 0.6), blink: blink(f)}} />
    </Svg>
  );
};
const DP7: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="dp7" c={NIGHT} /><Stars n={40} f={f} seed="dp7" h={1000} /><Moon x={820} y={620} r={60} /><Hills c="#1A1A3A" y={1560} /><Ground c="#2A2438" y={1720} />
    <Glow cx={540} cy={1350} r={440} c="#9AA8FF" o={0.4} />
    <FireAltar f={f} x={540} y={1800} s={0.6} />
    <A who="rishikanya" x={540} y={1740} s={2.8} pose={{eyes: 'closed', mouth: 'flat', ...sit, armL: 150, armR: -150}} />
  </Svg>
);
const DP8: React.FC<SP> = ({f, dur}) => {
  const k = p(f, 0, dur * 0.35);
  return (
    <Svg>
      <Sky id="dp8" c={WARM} /><Rays f={f} cx={660} cy={1000} op={0.45} /><Hills c="#5A3A4A" y={1560} /><Ground c="#3A2A3A" y={1720} />
      <Flash t={p(f, 0, 10)} c="#FFF6D8" />
      <Glow cx={700} cy={1200} r={520} c="#BFE6FF" o={0.5 * k} />
      <A who="rishikanya" x={360} y={1740} s={2.4} pose={{eyes: 'shock', mouth: 'o', ...sit, armL: 150, armR: -150}} />
      <A who="shiv" x={730} y={1700} s={2.8} o={k} flip prop="trishul" pose={{eyes: 'open', mouth: 'smile', armR: -30, armL: 30, blink: blink(f, 30)}} />
    </Svg>
  );
};
const DPclose: React.FC<SP> = ({f, dur}) => {
  const n = Math.min(5, Math.floor(p(f, 0, dur * 0.95) * 5) + 1);
  return (
    <Svg voff={220}>
      <Sky id="dpclose" c={BRIGHT} />
      <Rays f={f} cx={540} cy={1050} op={0.3} />
      <Glow cx={540} cy={1050} r={700} c="#FFB0C0" o={0.55} />
      <defs><clipPath id="dpclosec"><circle cx={540} cy={1050} r={330} /></clipPath></defs>
      <circle cx={540} cy={1050} r={330} fill="#1A0E0A" />
      <g clipPath="url(#dpclosec)"><Glow cx={540} cy={1050} r={330} c="#FFB06A" o={0.5} /><A who="rishikanya" x={540} y={1050 + 150 * cs(f)} s={cs(f)} pose={{eyes: 'sad', mouth: f % 20 < 10 ? 'o' : 'flat', blink: blink(f)}} /></g>
      <circle cx={540} cy={1050} r={330} fill="none" stroke="#F0C25A" strokeWidth={14} />
      <circle cx={540} cy={1050} r={352} fill="none" stroke="#F0C25A" strokeWidth={3} opacity={0.6} />
      {Array.from({length: n}).map((_, i) => { const a = Math.PI * (0.15 + i * 0.175); return <g key={i}><Glow cx={540 - Math.cos(a) * 420} cy={1050 - Math.sin(a) * 420} r={60} c="#FFE27A" o={0.9} /><circle cx={540 - Math.cos(a) * 420} cy={1050 - Math.sin(a) * 420} r={22} fill="#FFF3C0" /></g>; })}
    </Svg>
  );
};
const DP10: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.3, dur * 0.8);
  return (
    <Svg>
      <Sky id="dp10" c={DUSK} /><Rays f={f} cx={540} cy={1000} op={0.35} /><Hills c="#4A3A5A" y={1560} /><Ground c="#5A4A3A" y={1720} />
      <Glow cx={540} cy={1300} r={480} c="#FFD27A" o={0.45} />
      <A who="shiv" x={540} y={1700} s={3.0} prop="trishul" pose={{eyes: 'open', mouth: 'smile', armR: -30, armL: lerp(k, 30, 150), blink: blink(f)}} />
      <FiveLights f={f} cx={540} cy={1000} k={k} />
    </Svg>
  );
};
const DP11: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.2, dur * 0.7);
  return (
    <Svg>
      <PalaceBG tint="#7A2A08" /><Rays f={f} cx={540} cy={1000} op={0.3} /><Ground c="#5A2A1A" y={1740} />
      <Glow cx={540} cy={1400} r={520} c="#FF8A3A" o={0.5} />
      <Flames x={540} y={1760} w={640} h={lerp(k, 300, 700)} f={f} n={9} />
      <A who="draupadi" x={540} y={lerp(k, 1900, 1700)} s={2.9} o={k} pose={{eyes: 'open', mouth: 'flat', armL: 30, armR: -30, blink: blink(f)}} />
      <Sparkle f={f} cx={540} cy={1250} r={360} o={k} c="#FFD27A" />
    </Svg>
  );
};
const DP12: React.FC<SP> = ({f}) => <Scroll f={f} id="dp12" />;
const DP13: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="dp13" c={NIGHT} /><Stars n={40} f={f} seed="dp13" h={900} /><Moon x={820} y={620} r={60} /><Ground c="#2A2438" y={1720} />
    <Glow cx={540} cy={1450} r={460} c="#FFB06A" o={0.4} />
    <Shivling x={540} y={1740} s={1.3} />
    <Diyas f={f} xs={[180, 900]} y={1800} />
  </Svg>
);
const DP14: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="dp14" c={NIGHT} /><Stars n={40} f={f} seed="dp14" h={1000} /><Ground c="#1E1A38" />
    <Glow cx={370} cy={1250} r={320} c="#FFB0C0" o={0.45} /><Glow cx={720} cy={1250} r={320} c="#9AD0FF" o={0.45} />
    <A who="kunti" x={370} y={1700} s={2.6} pose={{eyes: 'open', mouth: 'flat', armR: -60, armL: 20, blink: blink(f)}} />
    <A who="shiv" x={720} y={1700} s={2.6} flip pose={{eyes: 'open', mouth: 'smile', armR: -60, armL: 20, blink: blink(f, 30)}} />
  </Svg>
);
export const draupadipati: Cfg = {
  id: 'DraupadiPanchPati', voice: 'draupadipati.wav', script: sDp, timings: tDp, pushIn: true, opening: 'tilt',
  hook: 'द्रौपदी के पाँच पति, एक वरदान की वजह से',
  scenes: [[DP1, [0]], [DP2, [1]], [DP3, [2]], [DP4, [3]], [DP5, [4]], [DP6, [5]], [DP7, [6]], [DP8, [7]], [DPclose, [8]], [DP10, [9]], [DP11, [10]], [DP12, [11]], [DP13, [12]], [DP14, [13]], [DP1, [14]]],
  titles: Array.from({length: 15}, () => null),
  fx: {},
  end: END, endScene: EndCard,
};
