import React from 'react';
import sPp from '../../videos/pippalad/script.json';
import tPp from '../../videos/pippalad/timings.json';
import sDv from '../../videos/durva/script.json';
import tDv from '../../videos/durva/timings.json';
import sKa from '../../videos/krishnaant/script.json';
import tKa from '../../videos/krishnaant/timings.json';
import {A, Arrow, BattleBG, blink, CosmicBG, EndCard, ForestBG, Glow, Hills, lerp, p, PalaceBG, Peaks, Rays, Sky, Stars, Svg} from '../kit';
import {Fish} from '../chars';
import {Tree} from '../people';
import {Baby, CloseUp, Moon, Scroll} from './batch5';
import {Diyas, Waves} from './auto-20261204';
import type {SP} from '../scenes';
import type {Cfg} from '../engine';

const END = {pill: 'कालचित्र', title: 'ऐसी ही\nअनसुनी कथाएँ', sub: 'फॉलो करें @kaalchitra.verse'};
const DAY: string[] = ['#3A6A9A', '#9AC8E8', '#F2E2B0'];
const WARM: string[] = ['#3A1A06', '#C2703A', '#F7C27A'];
const NIGHT: string[] = ['#05060f', '#1A1A3A', '#2A2A50'];

// ---------- shared props ----------
const Ground: React.FC<{c?: string; y?: number}> = ({c = '#5A4A3A', y = 1700}) => <rect x={-200} y={y} width={1480} height={420} fill={c} />;
const Peepal: React.FC<{x: number; y?: number; s?: number; f: number}> = ({x, y = 1740, s = 2.2, f}) => <g transform={`translate(${x} ${y}) scale(${s})`}><Tree f={f} /></g>;
// Flames in an actor's outline or on the ground; origin = base centre.
const Flames: React.FC<{x: number; y: number; w: number; h: number; f: number; n?: number; o?: number}> = ({x, y, w, h, f, n = 7, o = 0.9}) => (
  <g opacity={o}>{Array.from({length: n}).map((_, i) => { const dx = -w / 2 + (w * (i + 0.5)) / n; const hh = h * (0.65 + 0.35 * Math.sin(f / 3 + i * 1.9)) * (1 - Math.abs(dx) / w); const b = (w / n) * 0.9; return <path key={i} d={`M${x + dx - b} ${y} Q${x + dx - b * 0.7} ${y - hh * 0.5} ${x + dx} ${y - hh} Q${x + dx + b * 0.7} ${y - hh * 0.5} ${x + dx + b} ${y}Z`} fill={i % 3 === 0 ? '#E2461A' : i % 3 === 1 ? '#FF8A1A' : '#FFC23A'} />; })}</g>
);
// Glowing gaze from (x1,y1) to (x2,y2).
const Gaze: React.FC<{x1: number; y1: number; x2: number; y2: number; k?: number; c?: string; f: number}> = ({x1, y1, x2, y2, k = 1, c = '#FFD25A', f}) => (
  <g opacity={0.85 + Math.sin(f / 2) * 0.12}>
    <path d={`M${x1} ${y1} L${lerp(k, x1, x2)} ${lerp(k, y1, y2)}`} stroke={c} strokeWidth={34} opacity={0.3} strokeLinecap="round" />
    <path d={`M${x1} ${y1} L${lerp(k, x1, x2)} ${lerp(k, y1, y2)}`} stroke="#FFF6D0" strokeWidth={11} strokeLinecap="round" />
  </g>
);
// A bunch of durva grass; origin = tied base.
const DurvaB: React.FC<{x: number; y: number; s?: number; f: number; n?: number}> = ({x, y, s = 1, f, n = 21}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({length: n}).map((_, i) => { const a = -60 + (120 * i) / (n - 1) + Math.sin(f / 14 + i) * 3; const h = 150 + ((i * 37) % 50); return <path key={i} d={`M-5 0 Q-9 ${-h * 0.6} 0 ${-h} Q9 ${-h * 0.6} 5 0Z`} fill={i % 2 ? '#5BBF4A' : '#3E9A3A'} transform={`rotate(${a})`} />; })}
    <rect x={-20} y={-16} width={40} height={18} rx={6} fill="#D2322F" /><path d="M-8 0 L-16 50 M0 0 V54 M8 0 L16 50" stroke="#8ACB6A" strokeWidth={7} strokeLinecap="round" />
  </g>
);
const LotusF: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>{[-70, 70, -42, 42, 0].map((a, i) => <path key={a} d="M0 0 Q-34 -50 0 -110 Q34 -50 0 0Z" fill={i % 2 ? '#FF9AC0' : '#F26A9A'} transform={`rotate(${a})`} />)}<ellipse cy={2} rx={40} ry={12} fill="#3E8A4A" /></g>
);
const Modak: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-60 0 Q-66 -50 -20 -74 Q-6 -84 0 -110 Q6 -84 20 -74 Q66 -50 60 0 Q0 22 -60 0Z" fill="#F7E6BE" />{[-34, -12, 12, 34].map((dx) => <path key={dx} d={`M${dx} 4 Q${dx * 0.9} -50 0 -98`} stroke="#D9B878" strokeWidth={4} fill="none" />)}</g>
);
// Fire burning inside the belly of a Ganesh drawn at (x, y, s).
const Belly: React.FC<{x: number; y: number; s: number; f: number; o?: number}> = ({x, y, s, f, o = 1}) => (
  <g opacity={o}><Glow cx={x} cy={y - 55 * s} r={110 * s} c="#FF5A1A" o={0.75} /><Flames x={x} y={y - 30 * s} w={62 * s} h={62 * s} f={f} n={5} /></g>
);
// Gandhari's blindfold; (x, y, s) = her actor placement.
const Blindfold: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-41 -160 Q0 -153 41 -160 L40 -134 Q0 -127 -40 -134Z" fill="#F4EFE4" /><path d="M-38 -150 Q0 -143 38 -150" stroke="#C9BFA8" strokeWidth={2} fill="none" /><path d="M39 -152 l22 14 M39 -146 l18 24" stroke="#F4EFE4" strokeWidth={6} strokeLinecap="round" /></g>
);
// The iron musal (club).
const Musal: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><rect x={-26} y={-230} width={52} height={460} rx={24} fill="#6A7280" /><rect x={-18} y={-220} width={12} height={440} rx={6} fill="#B8C2CE" opacity={0.6} />{[-170, 0, 170].map((y2) => <rect key={y2} x={-34} y={y2 - 14} width={68} height={28} rx={8} fill="#3A404A" />)}</g>
);
// Krishna resting under the tree, one foot raised on the knee; (x, y) = hips.
const KrishnaRest: React.FC<{x: number; y: number; s?: number; f: number; eyes?: string; mouth?: string}> = ({x, y, s = 2.2, f, eyes = 'closed', mouth = 'smile'}) => (
  <g>
    <ellipse cx={x} cy={y + 34 * s} rx={110 * s} ry={30 * s} fill="#6A5A4A" /><ellipse cx={x} cy={y + 22 * s} rx={96 * s} ry={22 * s} fill="#8A7862" />
    <Glow cx={x} cy={y - 90 * s} r={170 * s} c="#9AC8FF" o={0.4} />
    <A who="krishna" x={x} y={y} s={s} pose={{eyes: eyes as any, mouth: mouth as any, legL: 62, legR: -82, armL: 14, armR: -24}} />
    <g transform={`translate(${x + 76 * s} ${y + 2 * s}) scale(${s})`}><ellipse rx={10} ry={17} fill="#E2707A" /><ellipse rx={5} ry={10} fill="#F7A0A0" opacity={0.5 + 0.4 * Math.sin(f / 8)} /></g>
  </g>
);

// ================= PIPPALAD =================
const PP1: React.FC<SP> = ({f, dur}) => {
  const t = p(f, 0, dur * 0.75);
  const sx = lerp(t, 790, 820), sy = lerp(t, 1000, 1400);
  return (
    <Svg zoom={1.1 - p(f, 0, 40) * 0.1} oy={1400} shake={t >= 1 && f < dur * 0.75 + 12 ? f : 0}>
      <Sky id="pp1" c={NIGHT} />
      <Stars n={60} f={f} seed="pp1" h={1200} />
      <Hills c="#2A2448" y={1600} /><Ground c="#1E1A38" />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${sx - 210 + i * 60} ${sy - 480} v${-260 - i * 30}`} stroke="#8A9AFF" strokeWidth={10} opacity={0.35 * (1 - t * 0.6)} strokeLinecap="round" />)}
      <Glow cx={sx} cy={sy - 150} r={380} c="#6A7AE8" o={0.45} />
      <Gaze x1={375} y1={1395} x2={sx - 90} y2={sy - 110} f={f} />
      <A who="shani" x={sx} y={sy} s={2.2} rot={lerp(t, -22, -48)} pose={{eyes: 'shock', mouth: 'o', armL: 130, armR: -140, legL: 30, legR: -30}} />
      <A who="pippalad" x={350} y={1660} s={1.8} pose={{eyes: 'angry', mouth: 'grit', armR: -90}} />
    </Svg>
  );
};
const PP2: React.FC<SP> = ({f}) => (
  <Svg>
    <CosmicBG f={f} c="#2A2A6A" />
    <Rays f={f} cx={540} cy={1150} op={0.16} />
    {[330, 400].map((r, i) => <ellipse key={r} cx={540} cy={1180} rx={r} ry={r * 0.28} fill="none" stroke="#C9B8FF" strokeWidth={12 - i * 5} opacity={0.5} transform={`rotate(${-14 + Math.sin(f / 30) * 3} 540 1180)`} />)}
    <A who="shani" x={540} y={1600} s={2.9} pose={{eyes: 'open', mouth: 'flat', armR: -28, armL: 60, blink: blink(f)}} />
  </Svg>
);
const PP3: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="pp3" c={WARM} /><Peaks y={1500} /><Rays f={f} cx={540} cy={1200} op={0.28} />
    <Glow cx={540} cy={1250} r={520} c="#FFD27A" o={0.5} /><Ground c="#6A5A4A" />
    <A who="dadhichi" x={540} y={1640} s={2.8} pose={{eyes: 'closed', mouth: 'flat', legL: 60, legR: -60, armL: 24, armR: -24}} />
  </Svg>
);
const PP4: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.2, dur * 0.8);
  return (
    <Svg>
      <Sky id="pp4" c={NIGHT} /><Stars n={40} f={f} seed="pp4" h={1000} /><Ground c="#2A2448" />
      <Glow cx={540} cy={1010} r={420} c="#FFF0B0" o={0.3 + k * 0.4} />
      <g transform={`translate(540 ${1040 - k * 40}) rotate(${-30 + Math.sin(f / 20) * 8}) scale(${0.8 + k * 0.5})`}>
        <rect x={-14} y={-60} width={28} height={120} rx={12} fill="#FFF6D8" />
        {[-1, 1].map((d) => <g key={d} transform={`scale(1 ${d})`}><path d="M-12 -56 Q-70 -110 -30 -170 Q-34 -120 0 -110 Q34 -120 30 -170 Q70 -110 12 -56Z" fill="#FFF6D8" /><path d="M0 -60 L-14 -120 L0 -190 L14 -120Z" fill="#F7D27A" /></g>)}
      </g>
      {Array.from({length: 7}).map((_, i) => { const a = i * 0.9 + f / 25; return <path key={i} d={`M${540 + Math.cos(a) * 190} ${1010 + Math.sin(a) * 190} l20 -34 l8 22 l22 -36`} stroke="#BFE0FF" strokeWidth={6} fill="none" opacity={k * (0.5 + 0.5 * Math.sin(f / 2 + i))} />; })}
      <A who="dadhichi" x={370} y={1620} s={2.2} o={1 - k * 0.45} pose={{eyes: 'closed', mouth: 'flat', armL: 40, armR: -140}} />
      <A who="indra" x={720} y={1620} s={2.2} flip pose={{eyes: 'sad', mouth: 'flat', armL: 30, armR: -120}} />
    </Svg>
  );
};
const PP5: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="pp5" c={NIGHT} /><Stars n={40} f={f} seed="pp5" h={1000} /><Moon x={300} y={720} r={60} />
    <Hills c="#2A2448" y={1600} /><Ground c="#1E2A28" y={1690} />
    <Peepal x={560} f={f} s={2.3} />
    <Glow cx={540} cy={1640} r={260} c="#FFE2A0" o={0.5} />
    <Baby x={540} y={1650 + Math.sin(f / 10) * 4} s={1.6} cry />
    {Array.from({length: 5}).map((_, i) => { const t = (f * 0.012 + i / 5) % 1; return <path key={i} d="M0 -22 Q18 0 0 22 Q-18 0 0 -22Z" fill="#5BAA5A" transform={`translate(${300 + i * 130 + Math.sin(f / 12 + i) * 30} ${950 + t * 720}) rotate(${f * 3 + i * 50})`} opacity={1 - t * 0.5} />; })}
  </Svg>
);
const PP6: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="pp6" c={DAY} /><Hills c="#5A7A4A" y={1580} /><Ground c="#4A6A3A" />
    <Peepal x={760} f={f} s={2.5} />
    <Glow cx={460} cy={1350} r={400} c="#FFE2A0" o={0.35} />
    <A who="pippalad" x={460} y={1630} s={2.4} pose={{eyes: 'open', mouth: 'laugh', armR: -150 + Math.sin(f / 8) * 10, blink: blink(f)}} />
    {[[640, 1290], [600, 1350], [690, 1350]].map(([x, y], i) => <circle key={i} cx={x} cy={y + Math.sin(f / 10 + i) * 5} r={17} fill="#B23A5A" />)}
  </Svg>
);
const PP7: React.FC<SP> = ({f}) => (
  <Svg>
    <ForestBG f={f} />
    <A who="narad" x={700} y={1620} s={2.3} flip pose={{eyes: 'open', mouth: 'flat', armR: -60, blink: blink(f)}} />
    <A who="pippalad" x={380} y={1630} s={2.2} pose={{eyes: 'sad', mouth: 'o', armR: -100, armL: 40}} />
  </Svg>
);
const PP8: React.FC<SP> = ({f}) => (
  <Svg>
    <CosmicBG f={f} c="#1E1A4A" />
    <Glow cx={540} cy={1000} r={560} c="#5A6AE8" o={0.45} />
    <ellipse cx={540} cy={900} rx={420} ry={110} fill="none" stroke="#C9B8FF" strokeWidth={10} opacity={0.5} transform={`rotate(${-12 + Math.sin(f / 30) * 3} 540 900)`} />
    <A who="shani" x={540} y={1440} s={3.4} pose={{eyes: 'angry', mouth: 'flat', armL: 50, armR: -50}} />
    <path d="M0 1640 Q540 1480 1080 1640 V2100 H0Z" fill="#0E0C22" />
    <A who="pippalad" x={540} y={1690} s={1.1} pose={{eyes: 'sad', mouth: 'sad'}} />
  </Svg>
);
const PPclose: React.FC<SP> = ({f}) => (
  <CloseUp who="pippalad" f={f} id="ppclose" c={['#5A2A06', '#E2903A', '#FFE2A0']} pose={{eyes: 'angry', mouth: 'grit'}}>
    <Glow cx={540} cy={1050} r={680} c="#FF6A2A" o={0.5} />
    <Flames x={540} y={1450} w={1180} h={420} f={f} n={13} o={0.85} /><rect x={-200} y={1446} width={1480} height={700} fill="#2A0E10" />
  </CloseUp>
);
const PP10: React.FC<SP> = ({f, dur}) => {
  const t = p(f, dur * 0.3, dur * 0.62) ** 2;
  const hit = p(f, dur * 0.6, dur * 0.75);
  return (
    <Svg shake={hit > 0 && hit < 1 ? f : 0}>
      <Sky id="pp10" c={NIGHT} /><Stars n={50} f={f} seed="pp10" h={1100} /><Hills c="#2A2448" y={1600} /><Ground c="#1E1A38" />
      <Gaze x1={330} y1={1330} x2={lerp(t, 650, 620)} y2={lerp(t, 950, 1600)} k={p(f, 0, dur * 0.25)} f={f} />
      {hit > 0 && <g opacity={1 - hit * 0.5}>{[0, 1, 2].map((i) => <ellipse key={i} cx={730} cy={1730} rx={120 + hit * (160 + i * 70)} ry={26 + hit * (24 + i * 10)} fill="none" stroke="#C9B8FF" strokeWidth={8} opacity={0.6 - i * 0.15} />)}</g>}
      <A who="shani" x={lerp(t, 700, 585)} y={lerp(t, 1080, 1690)} s={lerp(t, 2.2, 1.9)} rot={lerp(t, 0, 80)} pose={{eyes: 'shock', mouth: 'o', armL: 120, armR: -120}} />
      <A who="pippalad" x={310} y={1630} s={2} pose={{eyes: 'angry', mouth: 'grit', armR: -80}} />
    </Svg>
  );
};
const PP11: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="pp11" c={WARM} /><Rays f={f} cx={400} cy={1250} op={0.25} /><Hills c="#6A4A3A" y={1580} /><Ground c="#5A3E34" />
    <A who="pippalad" x={380} y={1620} s={2.5} pose={{eyes: 'angry', mouth: 'o', armR: -110 + Math.sin(f / 6) * 8}} />
    <A who="shani" x={710} y={1680} s={2} flip pose={{eyes: 'down', mouth: 'sad', head: 14, armL: -34, armR: 34}} />
  </Svg>
);
const PP12: React.FC<SP> = ({f}) => <Scroll f={f} id="pp12" />;
const PP13: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="pp13" c={WARM} /><Rays f={f} cx={700} cy={1050} op={0.25} /><Hills c="#6A4A3A" y={1600} /><Ground c="#5A4A34" />
    <Peepal x={740} f={f} s={2.4} />
    <path d="M690 1600 q50 22 100 0 M690 1570 q50 22 100 0" stroke="#D2322F" strokeWidth={8} fill="none" />
    <A who="mother" x={400} y={1620} s={2.4} pose={{eyes: 'down', mouth: 'smile', armR: -84, armL: 10}} />
    <g transform="translate(580 1390) rotate(40)"><path d="M-38 -34 Q0 -50 38 -34 Q56 10 0 34 Q-56 10 -38 -34Z" fill="#C98A2A" /><rect x={-26} y={-52} width={52} height={14} rx={6} fill="#EBB43C" /></g>
    {Array.from({length: 7}).map((_, i) => { const t = ((f * 5 + i * 40) % 280) / 280; return <ellipse key={i} cx={622 + t * 60} cy={1410 + t * t * 290} rx={7} ry={13} fill="#9AD0FF" opacity={0.85} />; })}
    <Diyas f={f} xs={[590, 750]} y={1770} />
  </Svg>
);
const PP14: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="pp14" c={NIGHT} /><Stars n={40} f={f} seed="pp14" h={1100} /><Ground c="#1E1A38" />
    <Glow cx={360} cy={1350} r={340} c="#6A7AE8" o={0.45} /><Glow cx={720} cy={1350} r={340} c="#FFB02E" o={0.35} />
    <A who="shani" x={375} y={1620} s={2.4} pose={{eyes: 'angry', mouth: 'flat', blink: blink(f)}} />
    <A who="shravan" x={710} y={1630} s={2.2} flip pose={{eyes: 'open', mouth: 'smile', armL: -34, armR: 34, blink: blink(f, 30)}} />
  </Svg>
);
export const pippalad: Cfg = {
  id: 'Pippalad', voice: 'pippalad.wav', script: sPp, timings: tPp, pushIn: true,
  hook: 'एक बच्चे ने शनि देव को गिरा दिया',
  scenes: [[PP1, [0]], [PP2, [1]], [PP3, [2]], [PP4, [3]], [PP5, [4]], [PP6, [5]], [PP7, [6]], [PP8, [7]], [PPclose, [8]], [PP10, [9]], [PP11, [10]], [PP12, [11]], [PP13, [12]], [PP14, [13]], [PP1, [14]]],
  titles: Array.from({length: 15}, () => null),
  fx: {},
  end: END, endScene: EndCard,
};

// ================= DURVA =================
// Giant Ganesh swallowing the burning asur: the asur shrinks into his mouth.
const Swallow: React.FC<{f: number; t: number}> = ({f, t}) => {
  const x = lerp(t, 760, 560), y = lerp(t, 1480, 1180), s = lerp(t, 1.5, 0.15);
  return (
    <g>
      <Rays f={f} cx={540} cy={1100} op={0.28} />
      <Glow cx={540} cy={1200} r={620} c="#FFB03A" o={0.4} />
      <A who="ganesh" x={510} y={1640} s={3.7} pose={{eyes: 'angry', mouth: 'o', armL: 60, armR: -90}} />
      {t >= 1 && <Belly x={510} y={1640} s={3.7} f={f} />}
      {t < 1 && <g><Glow cx={x} cy={y - 60 * s} r={260 * s + 30} c="#FF6A1A" o={0.7} /><Flames x={x} y={y + 70 * s} w={240 * s} h={380 * s} f={f} /><A who="analasur" x={x} y={y} s={s} rot={t * 260} pose={{eyes: 'shock', mouth: 'o', armL: 140, armR: -140}} /></g>}
    </g>
  );
};
const DV1: React.FC<SP> = ({f, dur}) => (
  <Svg zoom={1.1 - p(f, 0, 40) * 0.1} oy={1400}>
    <Sky id="dv1" c={NIGHT} /><Stars n={50} f={f} seed="dv1" h={1100} /><Hills c="#2A2448" y={1620} /><Ground c="#1E1A38" />
    <Swallow f={f} t={p(f, dur * 0.2, dur * 0.8)} />
  </Svg>
);
const DV2: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="dv2" c={NIGHT} /><Stars n={40} f={f} seed="dv2" h={1000} /><Ground c="#2A2448" />
    <A who="indra" x={290} y={1600} s={1.5} pose={{eyes: 'shock', mouth: 'o', armL: 140, armR: -60}} />
    <A who="brahma" x={800} y={1600} s={1.5} flip pose={{eyes: 'shock', mouth: 'o', armL: 140, armR: -60}} />
    <A who="ganesh" x={540} y={1640} s={2.9} pose={{eyes: 'closed', mouth: 'o', armL: -34, armR: 34, head: Math.sin(f / 4) * 8}} />
    <Belly x={540} y={1640} s={2.9} f={f} />
  </Svg>
);
const DV3: React.FC<SP> = ({f}) => (
  <Svg>
    <BattleBG f={f} night /><Glow cx={540} cy={1250} r={640} c="#FF5A1A" o={0.5} />
    <Flames x={540} y={1760} w={1000} h={900} f={f} n={11} o={0.65} />
    <A who="analasur" x={540} y={1600} s={3.3} pose={{eyes: 'angry', mouth: 'grit', armL: 60 + Math.sin(f / 8) * 8, armR: -60}} />
    <Flames x={540} y={1800} w={1100} h={260} f={f + 9} n={12} o={0.9} />
  </Svg>
);
const DV4: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.1, dur * 0.4);
  return (
    <Svg>
      <Sky id="dv4" c={NIGHT} /><Hills c="#2A1A28" y={1600} /><Ground c="#1E1220" />
      {[640, 780, 900].map((x, i) => <g key={x} opacity={1 - p(f, dur * 0.5, dur * 0.95) * 0.5}><rect x={x - 50} y={1560} width={100} height={150} fill="#4A3A34" /><path d={`M${x - 70} 1560 L${x} 1470 L${x + 70} 1560Z`} fill="#6A4A34" /><Flames x={x} y={1710} w={150} h={320 * k + 10} f={f + i * 7} n={5} /></g>)}
      <A who="analasur" x={370} y={1590} s={2.8} pose={{eyes: 'angry', mouth: 'grit', armR: -80}} />
      <Gaze x1={418} y1={1178} x2={790} y2={1580} k={k} c="#FF7A1A" f={f} />
    </Svg>
  );
};
const DV5: React.FC<SP> = ({f}) => (
  <Svg>
    <PalaceBG tint="#5A2A08" /><Rays f={f} cx={680} cy={1250} op={0.25} /><Ground c="#3A2440" y={1740} />
    <A who="ganesh" x={690} y={1610} s={2.5} pose={{eyes: 'open', mouth: 'smile', armL: 120, blink: blink(f)}} />
    <A who="indra" x={360} y={1670} s={2} pose={{eyes: 'sad', mouth: 'sad', armL: -34, armR: 34, head: 10}} />
  </Svg>
);
const DV6: React.FC<SP> = ({f, dur}) => (
  <Svg>
    <BattleBG f={f} night />
    <Glow cx={700} cy={1100} r={520} c="#FF5A1A" o={0.5} /><Glow cx={340} cy={1560} r={260} c="#FFE2A0" o={0.6} />
    <Flames x={700} y={1760} w={620} h={700} f={f} o={0.6} />
    <A who="analasur" x={690} y={1570} s={lerp(p(f, 0, dur), 3, 3.3)} pose={{eyes: 'angry', mouth: 'grit', armL: 80, armR: -50}} />
    <A who="ganesh" x={320} y={1690} s={1.2} pose={{eyes: 'open', mouth: 'smile', armL: 30, armR: -30, blink: blink(f)}} />
  </Svg>
);
const DV7: React.FC<SP> = ({f, dur}) => (
  <Svg>
    <CosmicBG f={f} c="#3A2A7A" /><Ground c="#1E1A38" y={1740} />
    <g transform={`translate(540 1740) scale(${lerp(p(f, 0, dur * 0.35), 0.5, 1.08)}) translate(-540 -1740)`}><Swallow f={f} t={p(f, dur * 0.4, dur * 0.85)} /></g>
  </Svg>
);
const DVclose: React.FC<SP> = ({f}) => (
  <CloseUp who="ganesh" f={f} id="dvclose" c={['#5A2A06', '#E2903A', '#FFE2A0']} pose={{eyes: 'sad', mouth: 'sad'}}>
    <Glow cx={540} cy={1050} r={680} c="#FF6A2A" o={0.5} />
    <Flames x={540} y={1450} w={1180} h={420} f={f} n={13} o={0.85} /><rect x={-200} y={1446} width={1480} height={700} fill="#2A0E10" />
  </CloseUp>
);
const DV9: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="dv9" c={NIGHT} /><Stars n={40} f={f} seed="dv9" h={900} /><Peaks y={1560} />
    <A who="shiv" x={320} y={1600} s={1.9} pose={{eyes: 'open', mouth: 'flat', armR: -80, blink: blink(f)}} />
    <A who="chandra" x={790} y={1590} s={1.8} flip pose={{eyes: 'open', mouth: 'flat', armR: -100}} />
    <A who="ganesh" x={550} y={1650} s={2.4} pose={{eyes: 'closed', mouth: 'sad', head: Math.sin(f / 5) * 6}} />
    <Belly x={550} y={1650} s={2.4} f={f} o={0.85} />
    <path d="M462 1560 Q550 1625 640 1560" stroke="#3E8A5A" strokeWidth={24} fill="none" strokeLinecap="round" /><circle cx={646} cy={1552} r={20} fill="#3E8A5A" /><circle cx={652} cy={1547} r={4} fill="#111" />
    <Moon x={550} y={1010 + Math.sin(f / 14) * 8} r={48} />
  </Svg>
);
const DV10: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="dv10" c={NIGHT} /><Ground c="#24305A" />
    {Array.from({length: 26}).map((_, i) => <path key={i} d={`M${(i * 139) % 1080} ${500 + ((f * 22 + i * 97) % 1250)} v46`} stroke="#9AD0FF" strokeWidth={5} opacity={0.55} strokeLinecap="round" />)}
    <A who="vishnu" x={315} y={1600} s={1.9} pose={{eyes: 'open', mouth: 'flat', armR: -90, blink: blink(f)}} />
    <A who="varun" x={790} y={1600} s={1.9} flip pose={{eyes: 'open', mouth: 'flat', armR: -130}} />
    <A who="ganesh" x={550} y={1660} s={2.3} pose={{eyes: 'closed', mouth: 'sad', head: Math.sin(f / 5) * 6}} />
    <Belly x={550} y={1660} s={2.3} f={f} />
    <LotusF x={420} y={1530} s={1.1} />
  </Svg>
);
const DV11: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.35, dur * 0.8);
  return (
    <Svg>
      <Sky id="dv11" c={WARM} /><Rays f={f} cx={620} cy={1200} op={0.12 + 0.25 * k} /><Hills c="#5A6A3A" y={1600} /><Ground c="#4A5A34" />
      <Glow cx={670} cy={1250} r={460} c="#B8FF9A" o={0.4 * k} />
      <A who="ganesh" x={680} y={1640} s={2.5} pose={{eyes: k > 0.6 ? 'open' : 'closed', mouth: 'smile', armL: 20, armR: -20}} />
      <Belly x={680} y={1640} s={2.5} f={f} o={1 - k} />
      <A who="kashyap" x={345} y={1650} s={2.1} pose={{eyes: 'open', mouth: 'smile', armR: -110}} />
      <DurvaB x={lerp(k, 490, 680)} y={lerp(k, 1430, 1125)} s={0.9} f={f} />
    </Svg>
  );
};
const DV12: React.FC<SP> = ({f}) => (
  <Svg zoom={1 + f * 0.001} oy={1300}>
    <Sky id="dv12" c={WARM} /><Rays f={f} cx={540} cy={1200} op={0.35} /><Glow cx={540} cy={1250} r={520} c="#FFF0A0" o={0.6} />
    <Ground c="#5A3E34" />
    <path d="M300 1620 h480 l-50 110 h-380Z" fill="#B8862E" /><rect x={280} y={1590} width={520} height={40} rx={16} fill="#EBB43C" />
    <DurvaB x={540} y={1530} s={2.15} f={f} />
    <Diyas f={f} xs={[270, 770]} y={1775} />
  </Svg>
);
const DV13: React.FC<SP> = ({f}) => (
  <Svg>
    <PalaceBG tint="#5A2A08" /><Rays f={f} cx={540} cy={1150} op={0.28} /><Ground c="#3A2440" y={1740} />
    <rect x={280} y={1570} width={520} height={60} rx={16} fill="#C2262E" /><rect x={250} y={1620} width={580} height={130} rx={18} fill="#B8862E" />
    <A who="ganesh" x={540} y={1480} s={2.5} pose={{eyes: 'open', mouth: 'smile', armL: 30, armR: -120, blink: blink(f)}} />
    <DurvaB x={340} y={1690} s={0.95} f={f} /><Modak x={700} y={1700} s={0.8} /><Modak x={790} y={1710} s={0.75} /><Modak x={745} y={1640} s={0.75} />
    <Diyas f={f} xs={[500]} y={1715} />
  </Svg>
);
const DV14: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="dv14" c={NIGHT} /><Stars n={30} f={f} seed="dv14" h={900} /><Ground c="#1E1A38" />
    <Glow cx={290} cy={1450} r={320} c="#FFB02E" o={0.4} /><Glow cx={800} cy={1450} r={320} c="#7AE87A" o={0.35} />
    <A who="ganesh" x={540} y={1620} s={2.5} pose={{eyes: 'open', mouth: 'smile', armL: 80, armR: -80, head: Math.sin(f / 12) * 10}} />
    <Modak x={290} y={1430 + Math.sin(f / 10) * 8} s={1.3} /><DurvaB x={785} y={1470 - Math.sin(f / 10) * 8} s={0.8} f={f} />
  </Svg>
);
export const durva: Cfg = {
  id: 'Durva', voice: 'durva.wav', script: sDv, timings: tDv, pushIn: true,
  hook: 'गणेश जी ने जलते असुर को निगल लिया',
  scenes: [[DV1, [0]], [DV2, [1]], [DV3, [2]], [DV4, [3]], [DV5, [4]], [DV6, [5]], [DV7, [6]], [DVclose, [7]], [DV9, [8]], [DV10, [9]], [DV11, [10]], [DV12, [11]], [DV13, [12]], [DV14, [13]], [DV1, [14]]],
  titles: Array.from({length: 15}, () => null),
  fx: {},
  end: END, endScene: EndCard,
};

// ================= KRISHNA'S LAST DAY =================
const KA1: React.FC<SP> = ({f, dur}) => {
  const t = p(f, dur * 0.1, dur * 0.95);
  return (
    <Svg zoom={1.1 - p(f, 0, 40) * 0.1} oy={1400}>
      <Sky id="ka1" c={NIGHT} /><Stars n={40} f={f} seed="ka1" h={900} /><Hills c="#1E2A38" y={1600} /><Ground c="#16222A" />
      <Peepal x={330} f={f} s={2.5} />
      <KrishnaRest x={370} y={1620} s={2.1} f={f} />
      <A who="jara" x={810} y={1640} s={1.9} pose={{eyes: 'angry', mouth: 'flat', armL: 92, armR: 60}} propL="bow" />
      <g transform={`translate(${lerp(t, 655, 590)} ${lerp(t, 1475, 1590)}) scale(1.5)`}><Arrow x={0} y={0} rot={180 - 40} glow="#FF8A5A" /></g>
    </Svg>
  );
};
const KA2: React.FC<SP> = ({f, dur}) => {
  const k = p(f, 0, dur);
  return (
    <Svg>
      <Sky id="ka2" c={NIGHT} /><Stars n={40} f={f} seed="ka2" h={1100} /><Ground c="#1E1A38" />
      <A who="samba" x={540} y={1620} s={2.9} o={0.55} pose={{eyes: 'down', mouth: 'sad'}} />
      <Glow cx={540} cy={1330} r={420} c="#FF6A3A" o={0.45} />
      <g transform={`translate(${lerp(k, 500, 580)} 1330) rotate(${-18 + Math.sin(f / 20) * 4}) scale(3.2)`}><Arrow x={0} y={0} rot={0} glow="#FF8A5A" /></g>
    </Svg>
  );
};
const KA3: React.FC<SP> = ({f}) => (
  <Svg>
    <BattleBG f={f} night />
    <Glow cx={370} cy={1300} r={420} c="#E23A3A" o={0.4} /><Glow cx={710} cy={1300} r={360} c="#7AB0FF" o={0.35} />
    <A who="gandhari" x={380} y={1620} s={2.4} pose={{eyes: 'closed', mouth: 'o', armR: -110 + Math.sin(f / 5) * 8, armL: 30}} />
    <Blindfold x={380} y={1620} s={2.4} />
    <A who="krishna" x={710} y={1620} s={2.3} flip pose={{eyes: 'down', mouth: 'flat', blink: blink(f)}} />
  </Svg>
);
const KA4: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.3, dur * 0.9);
  return (
    <Svg shake={f % 24 < 3 ? f : 0}>
      <Sky id="ka4" c={NIGHT} /><Glow cx={540} cy={1250} r={560} c="#E2402A" o={0.4} />
      {[250, 430, 650, 830].map((x, i) => <g key={x}><rect x={x - 70} y={1180 + (i % 2) * 70} width={140} height={560} fill="#4A3A5A" /><path d={`M${x - 85} ${1180 + (i % 2) * 70} L${x} ${1080 + (i % 2) * 70} L${x + 85} ${1180 + (i % 2) * 70}Z`} fill="#8A6A3A" /></g>)}
      <Ground c="#2A1A2A" />
      <A who="samba" x={390} y={1630} s={2.2} o={1 - k * 0.5} rot={-8 + Math.sin(f / 5) * 6} pose={{eyes: 'angry', mouth: 'grit', armR: -110 + Math.sin(f / 4) * 30}} prop="sword" />
      <A who="jayadrath" x={690} y={1630} s={2.2} o={1 - k * 0.5} flip rot={8 - Math.sin(f / 5) * 6} pose={{eyes: 'angry', mouth: 'grit', armR: -110 - Math.sin(f / 4) * 30}} prop="sword" />
      <Flames x={540} y={1800} w={1100} h={80 + 420 * k} f={f} n={12} o={0.75} />
    </Svg>
  );
};
const KA5: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="ka5" c={WARM} /><Hills c="#6A5A3A" y={1580} /><Ground c="#6A5640" />
    <A who="samba" x={390} y={1620} s={2.4} pose={{eyes: 'open', mouth: 'laugh', armR: -90 + Math.sin(f / 4) * 14, head: Math.sin(f / 5) * 8}} />
    <A who="vishwamitra" x={700} y={1630} s={2.2} flip pose={{eyes: 'angry', mouth: 'flat', armR: -20}} />
  </Svg>
);
const KA6: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.2, dur * 0.6);
  return (
    <Svg>
      <Sky id="ka6" c={NIGHT} /><Ground c="#2A2238" />
      <Glow cx={690} cy={1200} r={440} c="#E23A3A" o={0.5 * k + 0.1} />
      <A who="vishwamitra" x={380} y={1620} s={2.6} pose={{eyes: 'angry', mouth: 'o', armR: -120 + Math.sin(f / 5) * 8}} />
      <g opacity={k}><Musal x={720} y={1330 + Math.sin(f / 12) * 12} s={1.25} rot={16} /></g>
    </Svg>
  );
};
const KA7: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="ka7" c={NIGHT} /><Moon x={760} y={760} r={64} /><Stars n={30} f={f} seed="ka7" h={900} />
    <Waves f={f} y={1560} c="#1E4A7A" />
    <path d="M-200 1700 L470 1700 Q560 1720 600 1800 L600 2100 L-200 2100Z" fill="#6A5640" />
    <A who="samba" x={360} y={1620} s={2.4} pose={{eyes: 'sad', mouth: 'flat', armR: -100, armL: 20}} />
    {Array.from({length: 26}).map((_, i) => { const t = (f * 0.018 + i / 26) % 1; return <circle key={i} cx={510 + t * 330 + Math.sin(i * 3) * 26} cy={1400 - Math.sin(t * Math.PI) * 130 + t * 200 + Math.cos(i * 5) * 24} r={5 + (i % 4) * 2} fill={i % 2 ? '#B8C2CE' : '#7A8290'} opacity={1 - t * 0.6} />; })}
  </Svg>
);
const KA8: React.FC<SP> = ({f, dur}) => {
  const t = p(f, 0, dur * 0.45);
  return (
    <Svg>
      <Sky id="ka8" c={NIGHT} />
      <rect x={-200} y={300} width={1480} height={1700} fill="#12406A" opacity={0.85} />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${120 + i * 210} 400 L${40 + i * 210} 1800 L${170 + i * 210} 1800Z`} fill="#9AD8FF" opacity={0.08} />)}
      <path d="M-200 1720 Q300 1640 540 1710 T1280 1690 V2100 H-200Z" fill="#3A4A4A" />
      {[230, 840].map((x, i) => <path key={x} d={`M${x} 1730 Q${x - 40 + Math.sin(f / 10 + i) * 20} 1580 ${x + 10} 1440 M${x + 40} 1730 Q${x + 70 + Math.sin(f / 10 + i) * 20} 1620 ${x + 40} 1530`} stroke="#2E8A6A" strokeWidth={16} fill="none" strokeLinecap="round" />)}
      <g transform={`translate(${620 - t * 20} ${1270 + Math.sin(f / 12) * 14}) scale(1.6)`}><Fish mouthOpen={t < 1 ? 1 : 0.1} tail={Math.sin(f / 4) * 14} /></g>
      {t < 1 ? <g transform={`translate(${lerp(t, 190, 340)} ${lerp(t, 1150, 1285)}) rotate(${f * 4})`}><Glow cx={0} cy={0} r={90} c="#FFB08A" o={0.7} /><path d="M-30 -12 L22 -20 L34 14 L-18 22Z" fill="#C8D2DE" /></g> : <g transform={`translate(650 ${1275 + Math.sin(f / 12) * 14})`}><Glow cx={0} cy={0} r={150} c="#FF8A5A" o={0.8} /><path d="M-30 -12 L22 -20 L34 14 L-18 22Z" fill="#E8EEF4" /></g>}
      {Array.from({length: 10}).map((_, i) => <circle key={i} cx={180 + i * 80} cy={1700 - ((f * 4 + i * 130) % 1100)} r={6 + (i % 3) * 4} fill="none" stroke="#BFE6FF" strokeWidth={3} opacity={0.6} />)}
    </Svg>
  );
};
const KA9: React.FC<SP> = ({f}) => (
  <Svg>
    <ForestBG f={f} night />
    <Glow cx={640} cy={1330} r={380} c="#FF8A3A" o={0.4} />
    <A who="jara" x={500} y={1610} s={2.8} pose={{eyes: 'down', mouth: 'flat', armR: -78, armL: 20}} />
    <g transform={`translate(720 1330) rotate(${-40 + Math.sin(f / 18) * 4}) scale(2.2)`}><Arrow x={0} y={0} rot={0} glow="#FFB05A" /></g>
    {Array.from({length: 9}).map((_, i) => { const t = ((f + i * 5) % 22) / 22; return <circle key={i} cx={805 + Math.cos(i * 0.8) * t * 110} cy={1255 + Math.sin(i * 0.8) * t * 110} r={5} fill="#FFE27A" opacity={1 - t} />; })}
  </Svg>
);
const KA10: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="ka10" c={WARM} /><Rays f={f} cx={540} cy={1250} op={0.25} /><Hills c="#4A5A4A" y={1600} /><Ground c="#3E4E3A" />
    <Peepal x={540} f={f} s={3} />
    <KrishnaRest x={540} y={1610} s={2.7} f={f} />
  </Svg>
);
const KA11: React.FC<SP> = ({f, dur}) => {
  const t = p(f, dur * 0.55, dur * 0.85);
  return (
    <Svg>
      <ForestBG f={f} night />
      <Glow cx={300} cy={1560} r={200} c="#FF8A9A" o={0.5} />
      <g transform="translate(290 1570) rotate(14) scale(3)"><ellipse rx={16} ry={27} fill="#4A78DC" /><ellipse rx={12} ry={23} fill="#E2707A" /><ellipse cx={0} cy={-8} rx={5} ry={5} fill="#8A2A3A" />{[-10, -4, 2, 8].map((x, i) => <circle key={x} cx={x} cy={-29 + (i % 3)} r={4} fill="#E2707A" />)}</g>
      <path d="M60 1760 Q120 1600 220 1680 Q300 1620 380 1700 Q440 1660 480 1760Z" fill="#1F4A2A" />
      <A who="jara" x={720} y={1610} s={2.6} pose={{eyes: 'angry', mouth: 'grit', armL: 88, armR: t > 0 ? 30 : 70}} propL="bow" />
      <g transform={`translate(${lerp(t, 530, 340)} ${lerp(t, 1390, 1540)}) scale(1.6)`}><Arrow x={0} y={0} rot={180 - 38} glow="#FF8A5A" /></g>
    </Svg>
  );
};
const KAclose: React.FC<SP> = ({f}) => (
  <CloseUp who="krishna" f={f} id="kaclose" c={['#5A2A06', '#E2903A', '#FFE2A0']} pose={{eyes: 'open', mouth: 'smile', blink: blink(f)}}>
    <Glow cx={540} cy={1050} r={680} c="#FFE2A0" o={0.6} />
  </CloseUp>
);
const KA13: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="ka13" c={WARM} /><Rays f={f} cx={540} cy={1000} op={0.25} />
    <Waves f={f} y={1520} c="#2A6A9A" /><Ground c="#A5875A" y={1690} />
    <rect x={260} y={1400} width={560} height={320} fill="#E8CFA0" /><rect x={230} y={1380} width={620} height={34} rx={8} fill="#C9A24A" />
    <path d="M370 1380 Q380 1060 540 900 Q700 1060 710 1380Z" fill="#E2BE84" />{[0, 1, 2].map((i) => <path key={i} d={`M${392 + i * 26} ${1290 - i * 110} Q540 ${1330 - i * 110} ${688 - i * 26} ${1290 - i * 110}`} stroke="#B8862E" strokeWidth={10} fill="none" />)}
    <circle cx={540} cy={890} r={24} fill="#EBB43C" /><path d="M540 870 V740" stroke="#8A5A1C" strokeWidth={8} /><path d={`M540 745 Q600 ${735 + Math.sin(f / 5) * 12} 660 ${765 + Math.sin(f / 5 + 1) * 12} L540 815Z`} fill="#E57A2B" />
    <path d="M460 1720 V1540 Q540 1450 620 1540 V1720Z" fill="#5A2A1A" /><Glow cx={540} cy={1620} r={130} c="#FFD27A" o={0.8} />
    {[320, 760].map((x) => <rect key={x} x={x - 22} y={1430} width={44} height={290} fill="#C9A24A" />)}
    <A who="shravan" x={390} y={1730} s={1.3} pose={{eyes: 'closed', mouth: 'smile', armL: -34, armR: 34}} /><A who="mother" x={690} y={1730} s={1.3} flip pose={{eyes: 'closed', mouth: 'smile', armL: -34, armR: 34}} />
  </Svg>
);
const KA14: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="ka14" c={NIGHT} /><Stars n={40} f={f} seed="ka14" h={1000} /><Ground c="#1E1A38" />
    <Glow cx={370} cy={1350} r={340} c="#E23A3A" o={0.4} /><Glow cx={710} cy={1350} r={360} c="#FFD27A" o={0.4} />
    <A who="gandhari" x={380} y={1620} s={2.3} pose={{eyes: 'closed', mouth: 'sad', armL: 30}} />
    <Blindfold x={380} y={1620} s={2.3} />
    <A who="krishna" x={705} y={1620} s={2.4} flip pose={{eyes: 'open', mouth: 'smile', armR: -60, blink: blink(f)}} prop="flute" />
  </Svg>
);
export const krishnaant: Cfg = {
  id: 'KrishnaAnt', voice: 'krishnaant.wav', script: sKa, timings: tKa, pushIn: true,
  hook: 'कृष्ण को एक मामूली शिकारी ने मारा',
  scenes: [[KA1, [0]], [KA2, [1]], [KA3, [2]], [KA4, [3]], [KA5, [4]], [KA6, [5]], [KA7, [6]], [KA8, [7]], [KA9, [8]], [KA10, [9]], [KA11, [10]], [KAclose, [11]], [KA13, [12]], [KA14, [13]], [KA1, [14]]],
  titles: Array.from({length: 15}, () => null),
  fx: {},
  end: END, endScene: EndCard,
};
