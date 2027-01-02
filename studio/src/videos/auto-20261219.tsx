import React from 'react';
import sNj from '../../videos/natraj/script.json';
import tNj from '../../videos/natraj/timings.json';
import sMs from '../../videos/mushak/script.json';
import tMs from '../../videos/mushak/timings.json';
import sSd from '../../videos/sudama/script.json';
import tSd from '../../videos/sudama/timings.json';
import {A, blink, CosmicBG, EndCard, FireAltar, Flash, ForestBG, Glow, Hills, lerp, p, PalaceBG, Rays, Sky, Stars, Svg} from '../kit';
import type {Look} from '../people';
import {CloseUp, Moon, Scroll} from './batch5';
import {Book, Diyas} from './auto-20261204';
import type {SP} from '../scenes';
import type {Cfg} from '../engine';

const END = {pill: 'कालचित्र', title: 'ऐसी ही\nअनसुनी कथाएँ', sub: 'फॉलो करें @kaalchitra.verse'};
const WARM: string[] = ['#3A1A06', '#C2703A', '#F7C27A'];
const NIGHT: string[] = ['#05060f', '#1A1A3A', '#2A2A50'];

// ---------- shared props ----------
const Ground: React.FC<{c?: string; y?: number}> = ({c = '#5A4A3A', y = 1700}) => <rect x={-200} y={y} width={1480} height={420} fill={c} />;
const Sparkle: React.FC<{f: number; cx: number; cy: number; r?: number; o?: number; c?: string}> = ({f, cx, cy, r = 200, o = 1, c = '#FFE9A0'}) => (
  <g opacity={o}>{Array.from({length: 16}).map((_, i) => { const a = i * 2.2 + f / 20; const rr = r * (0.3 + ((i * 41) % 70) / 100); return <circle key={i} cx={cx + Math.cos(a) * rr} cy={cy + Math.sin(a) * rr - (f % 40)} r={5 + (i % 3) * 3} fill={c} opacity={0.8} />; })}</g>
);
// Dark smoke swirling around a point.
const Smoke: React.FC<{f: number; cx: number; cy: number; r?: number; o?: number; c?: string}> = ({f, cx, cy, r = 160, o = 1, c = '#2A1A3A'}) => (
  <g opacity={o}>{Array.from({length: 10}).map((_, i) => { const a = i * 0.63 + f / 18; const rr = r * (0.5 + ((i * 37) % 50) / 100); return <circle key={i} cx={cx + Math.cos(a) * rr} cy={cy + Math.sin(a) * rr * 0.7} r={40 + (i % 3) * 18} fill={c} opacity={0.45} />; })}</g>
);
// Ring of fire (prabhamandal) behind Nataraja.
const FireRing: React.FC<{f: number; cx?: number; cy?: number; r?: number; gold?: boolean}> = ({f, cx = 540, cy = 1180, r = 470, gold}) => (
  <g>
    <Glow cx={cx} cy={cy} r={r + 120} c={gold ? '#FFD27A' : '#FF8A2A'} o={0.35} />
    <circle cx={cx} cy={cy} r={r} fill="none" stroke={gold ? '#D9A23A' : '#FF7A1A'} strokeWidth={22} />
    {Array.from({length: 28}).map((_, i) => {
      const a = (i / 28) * Math.PI * 2; const h = 46 + Math.sin(f / 4 + i * 1.3) * 14;
      const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
      return <path key={i} d={`M-16 0 Q-10 ${-h * 0.6} 0 ${-h} Q10 ${-h * 0.6} 16 0Z`} fill={gold ? '#EBB43C' : i % 2 ? '#FFB02E' : '#FF6A1A'} transform={`translate(${x} ${y}) rotate(${(a * 180) / Math.PI + 90})`} />;
    })}
  </g>
);
// Tiger facing right; origin = feet centre.
const Tiger: React.FC<{x: number; y: number; s?: number; f?: number; flip?: boolean; o?: number; rot?: number}> = ({x, y, s = 1, f = 0, flip, o = 1, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -s : s} ${s})`} opacity={o}>
    <path d={`M-120 -90 Q-190 ${-130 + Math.sin(f / 5) * 20} -200 -60`} stroke="#E5822B" strokeWidth={16} fill="none" strokeLinecap="round" />
    {[-80, 60].map((lx) => <rect key={lx} x={lx - 14} y={-70} width={28} height={70} rx={12} fill="#D9741F" />)}
    <ellipse cx={0} cy={-100} rx={135} ry={58} fill="#E5822B" />
    {[-70, -30, 10, 50].map((sx) => <path key={sx} d={`M${sx} -152 q10 30 -4 54`} stroke="#2A1A10" strokeWidth={10} fill="none" strokeLinecap="round" />)}
    <circle cx={135} cy={-130} r={52} fill="#E5822B" />
    <path d="M100 -175 l12 -26 l18 20Z M150 -178 l14 -24 l12 24Z" fill="#E5822B" />
    <ellipse cx={160} cy={-110} rx={26} ry={18} fill="#F4EFE4" />
    <circle cx={128} cy={-140} r={7} fill="#2A1A10" /><circle cx={158} cy={-142} r={7} fill="#2A1A10" />
    <path d="M170 -116 l14 4 M150 -96 q14 8 30 -2" stroke="#2A1A10" strokeWidth={5} fill="none" strokeLinecap="round" />
    <path d="M115 -165 q10 8 0 18 M160 -168 q-6 10 2 18" stroke="#2A1A10" strokeWidth={6} fill="none" />
  </g>
);
// Rearing cobra; origin = tail on the ground.
const Naag: React.FC<{x: number; y: number; s?: number; f?: number; o?: number; flip?: boolean}> = ({x, y, s = 1, f = 0, o = 1, flip}) => {
  const w = Math.sin(f / 6) * 20;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} opacity={o}>
      <path d={`M-160 0 Q-60 ${-30 + w} 0 -20 Q60 ${-10 - w} 30 -120 Q0 -220 40 -300`} stroke="#2E7A4A" strokeWidth={34} fill="none" strokeLinecap="round" />
      <path d={`M-160 0 Q-60 ${-30 + w} 0 -20 Q60 ${-10 - w} 30 -120 Q0 -220 40 -300`} stroke="#5AB07A" strokeWidth={10} fill="none" strokeLinecap="round" strokeDasharray="14 18" />
      <path d="M40 -300 Q-30 -330 -10 -390 Q40 -420 90 -390 Q110 -330 40 -300Z" fill="#2E7A4A" />
      <ellipse cx={40} cy={-370} rx={28} ry={22} fill="#3E9A5A" />
      <circle cx={28} cy={-378} r={6} fill="#FFE27A" /><circle cx={54} cy={-378} r={6} fill="#FFE27A" />
      <path d={`M40 -350 v${18 + Math.abs(w) * 0.6} m0 0 l-8 10 m8 -10 l8 10`} stroke="#E2413A" strokeWidth={4} fill="none" />
    </g>
  );
};
// Tiger-skin wrap drawn over an actor standing at (x, y) with scale s.
const Khaal: React.FC<{x: number; y: number; s: number; o?: number}> = ({x, y, s, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M-38 -30 h76 l10 52 l-14 -6 l-10 10 l-14 -8 l-12 10 l-12 -10 l-12 8 l-10 -10 l-14 6Z" fill="#E5822B" />
    {[-22, -4, 14, 30].map((sx) => <path key={sx} d={`M${sx} -28 q6 14 -2 30`} stroke="#2A1A10" strokeWidth={4} fill="none" />)}
  </g>
);
// Ganesh's mouse, facing right; origin = feet. squash < 1 flattens it.
const Mouse: React.FC<{x: number; y: number; s?: number; f?: number; flip?: boolean; o?: number; eyes?: 'open' | 'shock' | 'angry' | 'happy'; squash?: number; rot?: number}> = ({x, y, s = 1, f = 0, flip, o = 1, eyes = 'open', squash = 1, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -s : s} ${s * squash})`} opacity={o}>
    <path d={`M-70 -24 Q-130 ${-10 + Math.sin(f / 4) * 14} -170 -50`} stroke="#8A7A8A" strokeWidth={8} fill="none" strokeLinecap="round" />
    <path d="M-36 -4 v10 M36 -4 v10" stroke="#5A4A5A" strokeWidth={10} strokeLinecap="round" />
    <ellipse cx={0} cy={-44} rx={80} ry={46} fill="#8A7A8A" />
    <ellipse cx={0} cy={-30} rx={50} ry={22} fill="#A89AA8" />
    <ellipse cx={72} cy={-62} rx={42} ry={32} fill="#9A8A9A" />
    <circle cx={52} cy={-104} r={24} fill="#9A8A9A" /><circle cx={52} cy={-104} r={13} fill="#E2A0A8" />
    <circle cx={88} cy={-100} r={20} fill="#9A8A9A" /><circle cx={88} cy={-100} r={11} fill="#E2A0A8" />
    <circle cx={114} cy={-58} r={9} fill="#E2707A" />
    {eyes === 'happy' ? <path d="M74 -72 q8 -8 16 0" stroke="#111" strokeWidth={4} fill="none" strokeLinecap="round" /> : <circle cx={82} cy={-70} r={eyes === 'shock' ? 9 : 6} fill="#111" />}
    {eyes === 'shock' && <circle cx={82} cy={-70} r={13} fill="none" stroke="#fff" strokeWidth={3} />}
    {eyes === 'angry' && <path d="M70 -84 l22 6" stroke="#111" strokeWidth={5} strokeLinecap="round" />}
    <path d="M112 -56 l30 -6 M112 -54 l30 6" stroke="#5A4A5A" strokeWidth={2} />
  </g>
);
// Golden noose (paash) loop.
const Paash: React.FC<{cx: number; cy: number; r?: number; f: number; o?: number}> = ({cx, cy, r = 90, f, o = 1}) => (
  <g opacity={o}>
    <Glow cx={cx} cy={cy} r={r * 1.8} c="#FFE27A" o={0.45} />
    <ellipse cx={cx} cy={cy} rx={r} ry={r * 0.6} fill="none" stroke="#EBB43C" strokeWidth={12} transform={`rotate(${f * 6} ${cx} ${cy})`} />
    <ellipse cx={cx} cy={cy} rx={r * 0.7} ry={r * 0.4} fill="none" stroke="#FFE27A" strokeWidth={5} transform={`rotate(${-f * 4} ${cx} ${cy})`} />
  </g>
);
// Rope wound around something at (cx, cy).
const Bind: React.FC<{cx: number; cy: number; w: number}> = ({cx, cy, w}) => (
  <g>{[-1, 0, 1].map((i) => <ellipse key={i} cx={cx + i * w * 0.3} cy={cy} rx={w * 0.12} ry={w * 0.38} fill="none" stroke="#EBB43C" strokeWidth={10} />)}</g>
);
// Ashram hut.
const Hut: React.FC<{x: number; y?: number; s?: number}> = ({x, y = 1700, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-220} width={300} height={220} fill="#C9A06A" />
    <path d="M-200 -200 L0 -380 L200 -200Z" fill="#9A7A3A" /><path d="M-200 -200 L0 -380 L200 -200" stroke="#6A5020" strokeWidth={10} fill="none" />
    <path d="M-50 0 V-130 Q0 -170 50 -130 V0Z" fill="#5A3A1A" />
  </g>
);
const Pots: React.FC<{x: number; y: number; broken?: number}> = ({x, y, broken = 0}) => (
  <g>{[0, 1, 2].map((i) => <g key={i} transform={`translate(${x + i * 90} ${y}) rotate(${broken * (i - 1) * 40})`}><path d="M-34 0 Q-50 -50 -20 -70 H20 Q50 -50 34 0Z" fill="#B8622A" /><rect x={-22} y={-80} width={44} height={12} rx={4} fill="#8A4A1A" />{broken > 0.5 && <path d="M-20 -40 l14 10 l-6 14 l16 8" stroke="#3A1A0A" strokeWidth={4} fill="none" />}</g>)}</g>
);
// Cloth bundle (potli).
const Potli: React.FC<{x: number; y: number; s?: number; o?: number; open?: boolean}> = ({x, y, s = 1, o = 1, open}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M-60 0 Q-80 -70 -20 -90 L20 -90 Q80 -70 60 0Z" fill="#C2903A" />
    <path d="M-22 -88 l-16 -30 M22 -88 l16 -30 M-24 -96 h48" stroke="#8A5A1C" strokeWidth={8} strokeLinecap="round" />
    {open && [[-20, -94], [0, -100], [20, -94], [-8, -108], [12, -110]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={9} fill="#E8B86A" stroke="#A8783A" strokeWidth={2} />)}
  </g>
);
// Gram seeds flying from (x0,y0) to (x1,y1).
const Chane: React.FC<{f: number; x0: number; y0: number; x1: number; y1: number; n?: number; c?: string}> = ({f, x0, y0, x1, y1, n = 8, c = '#E8B86A'}) => (
  <g>{Array.from({length: n}).map((_, i) => { const t = ((f * 1.5 + i * 11) % 50) / 50; return <circle key={i} cx={lerp(t, x0, x1) + Math.sin(i * 2) * 16} cy={lerp(t, y0, y1) - Math.sin(t * Math.PI) * 60} r={9} fill={c} stroke="#A8783A" strokeWidth={2} />; })}</g>
);
const Rain: React.FC<{f: number; o?: number}> = ({f, o = 0.5}) => (
  <g opacity={o}>{Array.from({length: 40}).map((_, i) => { const x = (i * 83) % 1180 - 50; const y = ((f * 26 + i * 137) % 1400) + 400; return <path key={i} d={`M${x} ${y} l-14 50`} stroke="#BFD8FF" strokeWidth={4} strokeLinecap="round" />; })}</g>
);
const Laddoos: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={10} rx={120} ry={30} fill="#C9A24A" />
    {[[-55, 0], [0, 0], [55, 0], [-28, -42], [28, -42], [0, -82]].map(([dx, dy], i) => <g key={i}><circle cx={dx} cy={dy - 20} r={28} fill="#F2A93A" /><circle cx={dx - 8} cy={dy - 30} r={6} fill="#FFD27A" /></g>)}
  </g>
);
const Gopuram: React.FC<{f: number}> = ({f}) => (
  <g>
    {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={200 + i * 50} y={1300 - i * 130} width={680 - i * 100} height={130} fill={i % 2 ? '#D9A86A' : '#C9905A'} stroke="#8A5A2A" strokeWidth={4} />)}
    <path d="M440 650 Q540 560 640 650Z" fill="#E57A2B" />
    {[0, 1, 2].map((i) => <circle key={i} cx={500 + i * 40} cy={620} r={10} fill="#EBB43C" />)}
    <rect x={150} y={1430} width={780} height={300} fill="#C9905A" />
    <Glow cx={540} cy={1200} r={360} c="#FFD27A" o={0.35 + Math.sin(f / 10) * 0.1} />
  </g>
);
const SHIV_GOLD: Look = {skin: '#D9A23A', torso: '#D9A23A', dhoti: '#B8862E', sash: '#8A5A1C', crown: 'jata', hair: '#8A5A1C', snake: true, crescent: true, eyeCol: '#6A4426'};
const APA_GOLD: Look = {skin: '#C9922A', torso: '#B8862E', dhoti: '#8A5A1C', belt: '#8A5A1C', crown: 'wild', hair: '#8A5A1C', bulk: 1.3, eyeCol: '#6A4426'};
const dance = (f: number) => ({eyes: 'closed' as const, mouth: 'smile' as const, armL: 100 + Math.sin(f / 6) * 20, armR: -110 + Math.sin(f / 6 + 1) * 20, legL: 70 + Math.sin(f / 8) * 8, legR: -8});

// ================= NATRAJ / APASMARA =================
// Shiva dancing with right foot on Apasmara (lying, head to the left).
// Lotus pedestal the dance stands on, top at y.
const Peetha: React.FC<{y: number; gold?: boolean}> = ({y, gold}) => (
  <g>
    <rect x={330} y={y} width={420} height={60} rx={14} fill={gold ? '#B8862E' : '#5A3A5A'} />
    {[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${345 + i * 60} ${y + 4} q30 -50 60 0Z`} fill={gold ? '#EBB43C' : '#C25A8A'} />)}
    <rect x={380} y={y + 60} width={320} height={1760 - y - 60} fill={gold ? '#8A5A1C' : '#3A2440'} />
  </g>
);
const Tandav: React.FC<{f: number; who?: string | Look; apa?: string | Look; dy?: number; shock?: boolean}> = ({f, who = 'shiv', apa = 'apasmara', dy = 0, shock}) => (
  <g>
    <Peetha y={1500} gold={typeof who !== 'string'} />
    <A who={apa} x={600} y={1465} s={1.6} rot={-90} pose={{eyes: shock ? 'shock' : 'angry', mouth: shock ? 'o' : 'grit', armL: 40 + Math.sin(f / 3) * 15, armR: -40, legL: Math.sin(f / 4) * 20}} />
    <A who={who} x={540} y={1275 + dy} s={2.6} pose={dance(f)} />
  </g>
);
const NJ1: React.FC<SP> = ({f}) => (
  <Svg zoom={1.1 - p(f, 0, 40) * 0.1} oy={1400}>
    <Sky id="nj1" c={NIGHT} /><Stars n={40} f={f} seed="nj1" h={900} /><Ground c="#2A1A30" y={1720} />
    <FireRing f={f} cy={960} r={470} />
    <Glow cx={560} cy={1460} r={200} c="#9AD0FF" o={0.35 + Math.abs(Math.sin(f / 5)) * 0.3} />
    <Tandav f={f} />
  </Svg>
);
const NJ2: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="nj2" c={NIGHT} /><Stars n={30} f={f} seed="nj2" h={900} /><Ground c="#1E1428" />
    <Smoke f={f} cx={540} cy={1350} r={300} />
    <Glow cx={540} cy={1300} r={360} c="#7A5AD8" o={0.4} />
    <A who="apasmara" x={540} y={1660} s={2.8} pose={{eyes: 'angry', mouth: 'grit', armL: 50 + Math.sin(f / 5) * 15, armR: -50 - Math.sin(f / 5) * 15, legL: Math.sin(f / 6) * 10, legR: -Math.sin(f / 6) * 10}} />
  </Svg>
);
const NJ3: React.FC<SP> = ({f}) => (
  <Svg>
    <ForestBG f={f} />
    <FireAltar f={f} x={540} y={1640} s={0.9} />
    <A who="vyas" x={290} y={1690} s={2.3} pose={{eyes: 'closed', mouth: 'smile', head: -10, armR: -100 + Math.sin(f / 8) * 10, blink: blink(f)}} />
    <A who="atri" x={790} y={1690} s={2.3} flip pose={{eyes: 'closed', mouth: 'smile', head: -10, armR: -90, blink: blink(f, 30)}} />
  </Svg>
);
const NJ4: React.FC<SP> = ({f, dur}) => {
  const t = p(f, 0, dur * 0.8);
  return (
    <Svg>
      <ForestBG f={f} />
      <Glow cx={lerp(t, 800, 640)} cy={1300} r={300} c="#BFE0FF" o={0.4} />
      <A who="vyas" x={320} y={1690} s={2.4} pose={{eyes: t > 0.6 ? 'shock' : 'open', mouth: 'o', armR: -60, blink: blink(f)}} />
      <A who="shiv" x={lerp(t, 820, 650)} y={1660} s={2.6} flip pose={{eyes: 'open', mouth: 'smile', armR: -70, legL: Math.sin(f / 4) * 18 * (1 - t), legR: -Math.sin(f / 4) * 18 * (1 - t), blink: blink(f, 20)}} />
    </Svg>
  );
};
const NJ5: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.15, dur * 0.7);
  return (
    <Svg shake={k > 0.1 && k < 0.5 ? f : 0}>
      <ForestBG f={f} night />
      <FireAltar f={f} x={540} y={1660} s={1.1} />
      <Tiger x={lerp(k, 540, 600)} y={lerp(k, 1600, 1500) - Math.sin(k * Math.PI) * 260} s={lerp(k, 0.4, 1.5)} f={f} o={Math.min(1, k * 3)} />
      <A who="durvasa" x={290} y={1690} s={2.3} pose={{eyes: 'angry', mouth: 'grit', armR: -150, armL: 30, blink: blink(f)}} />
    </Svg>
  );
};
const NJ6: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.3, dur * 0.75);
  return (
    <Svg>
      <ForestBG f={f} night />
      <Glow cx={540} cy={1250} r={440} c="#BFE0FF" o={0.4} />
      <Tiger x={lerp(k, 760, 820)} y={1720} s={1.1} f={0} flip o={1 - k} rot={k * 20} />
      <A who="shiv" x={540} y={1640} s={2.8} prop="trishul" pose={{eyes: 'open', mouth: 'smile', armR: -30, armL: 20, blink: blink(f)}} />
      <Khaal x={540} y={1640} s={2.8} o={k} />
      <Sparkle f={f} cx={540} cy={1600} r={200} o={k} />
    </Svg>
  );
};
const NJ7: React.FC<SP> = ({f, dur}) => {
  const k = p(f, 0, dur * 0.7);
  return (
    <Svg>
      <ForestBG f={f} night />
      <Glow cx={540} cy={1250} r={420} c="#7AE0A0" o={0.3} />
      <A who="shiv" x={460} y={1640} s={2.8} pose={{eyes: 'open', mouth: 'smile', armR: -60 - k * 40, armL: 20, blink: blink(f)}} />
      <Khaal x={460} y={1640} s={2.8} />
      <Naag x={lerp(k, 900, 740)} y={1730} s={lerp(k, 0.8, 1.1)} f={f} flip />
    </Svg>
  );
};
const NJ8: React.FC<SP> = ({f, dur}) => {
  const t = p(f, 0, dur * 0.85);
  return (
    <Svg>
      <Sky id="nj8" c={NIGHT} /><Stars n={30} f={f} seed="nj8" h={900} /><Ground c="#1E1428" />
      <Smoke f={f} cx={lerp(t, 820, 640)} cy={1450} r={240} />
      <A who="shiv" x={330} y={1640} s={2.6} pose={{eyes: 'open', mouth: 'flat', armR: -40, blink: blink(f)}} />
      <Khaal x={330} y={1640} s={2.6} />
      <A who="apasmara" x={lerp(t, 820, 680)} y={1660} s={2.4} flip pose={{eyes: 'angry', mouth: 'grit', armR: -120, armL: 40, legL: Math.sin(f / 3) * 25, legR: -Math.sin(f / 3) * 25}} />
    </Svg>
  );
};
const NJ9: React.FC<SP> = ({f}) => (
  <Svg>
    <CosmicBG f={f} c="#3A1A5A" />
    <FireRing f={f} cy={1170} r={460} />
    <A who="shiv" x={540} y={1500} s={2.7} rot={Math.sin(f / 8) * 6} pose={dance(f)} />
    <Sparkle f={f} cx={540} cy={1200} r={420} />
  </Svg>
);
const NJ10: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.1, dur * 0.3);
  return (
    <Svg shake={k > 0.9 && f < dur * 0.45 ? f : 0}>
      <Sky id="nj10" c={WARM} /><Rays f={f} cx={540} cy={1150} op={0.25} /><Ground c="#4A2A24" y={1720} />
      <FireRing f={f} cy={960} r={470} />
      <Tandav f={f} dy={lerp(k, -80, 0)} shock />
      <Flash t={p(f, dur * 0.28, dur * 0.4)} c="#FFE9A0" />
    </Svg>
  );
};
const NJclose: React.FC<SP> = ({f}) => (
  <CloseUp who="shiv" f={f} id="njclose" c={['#7A2A06', '#F2803A', '#FFE2A0']} pose={{eyes: 'open', mouth: 'smile', blink: blink(f)}}>
    <Glow cx={540} cy={1050} r={700} c="#FFD27A" o={0.55} />
    <FireRing f={f} cy={1050} r={420} />
  </CloseUp>
);
const NJ12: React.FC<SP> = ({f}) => <Scroll f={f} id="nj12" />;
const NJ13: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="nj13" c={WARM} /><Rays f={f} cx={540} cy={1000} op={0.3} />
    <Gopuram f={f} /><Ground c="#8A5A34" y={1730} />
    <FireRing f={f} cy={960} r={470} gold />
    <Tandav f={0} who={SHIV_GOLD} apa={APA_GOLD} />
    <Diyas f={f} xs={[180, 900]} y={1780} />
  </Svg>
);
const NJ14: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="nj14" c={NIGHT} /><Stars n={40} f={f} seed="nj14" h={1000} /><Ground c="#1E1A38" />
    <Glow cx={260} cy={1000} r={260} c="#7A5AD8" o={0.45} /><Glow cx={820} cy={1000} r={260} c="#FFD27A" o={0.45} />
    <Smoke f={f} cx={260} cy={1000} r={110} c="#4A2A6A" />
    <Book x={820} y={1040} s={0.7} />
    <A who="shiv" x={540} y={1660} s={2.7} pose={{eyes: 'open', mouth: 'smile', armL: 70, armR: -70, blink: blink(f)}} />
  </Svg>
);
export const natraj: Cfg = {
  id: 'Natraj', voice: 'natraj.wav', script: sNj, timings: tNj, pushIn: true,
  hook: 'महादेव के पैर के नीचे एक राक्षस आज भी ज़िंदा दबा है',
  scenes: [[NJ1, [0]], [NJ2, [1]], [NJ3, [2]], [NJ4, [3]], [NJ5, [4]], [NJ6, [5]], [NJ7, [6]], [NJ8, [7]], [NJ9, [8]], [NJ10, [9]], [NJclose, [10]], [NJ12, [11]], [NJ13, [12]], [NJ14, [13]], [NJ1, [14]]],
  titles: Array.from({length: 15}, () => null),
  fx: {},
  end: END, endScene: EndCard,
};

// ================= MUSHAK (KRAUNCH) =================
const MS1: React.FC<SP> = ({f}) => (
  <Svg zoom={1.1 - p(f, 0, 40) * 0.1} oy={1400}>
    <PalaceBG tint="#7A3A08" /><Rays f={f} cx={680} cy={1150} op={0.3} /><Ground c="#5A3A2A" y={1740} />
    <Glow cx={690} cy={1250} r={360} c="#9AD0FF" o={0.45} />
    <A who="kraunch" x={700} y={1560} s={2.3} flip o={0.4 + Math.sin(f / 8) * 0.15} pose={{eyes: 'sad', mouth: 'flat', armL: 20, armR: -20}} />
    <Mouse x={720} y={1740} s={2.0} f={f} flip eyes="open" />
    <A who="ganesh" x={360} y={1680} s={2.6} pose={{eyes: 'open', mouth: 'smile', armR: -60, blink: blink(f)}} />
  </Svg>
);
const MS2: React.FC<SP> = ({f, dur}) => {
  const t = p(f, 0, dur * 0.6);
  const hit = f > dur * 0.6;
  return (
    <Svg shake={hit && f < dur * 0.7 ? f : 0}>
      <PalaceBG tint="#5A2A6A" /><Ground c="#3A2A3A" y={1740} />
      <A who="vamdev" x={330} y={1690} s={2.5} pose={{eyes: hit ? 'shock' : 'closed', mouth: hit ? 'o' : 'smile', armR: -30, blink: blink(f)}} />
      <A who="kraunch" x={lerp(t, 820, 560)} y={1660} s={2.5} flip pose={{eyes: hit ? 'shock' : 'open', mouth: hit ? 'o' : 'smile', legL: Math.sin(f / 3) * 25 * (1 - t), legR: -Math.sin(f / 3) * 25 * (1 - t), armR: -40, blink: blink(f, 30)}} />
      {hit && <Glow cx={450} cy={1730} r={110} c="#FF5A3A" o={0.6} />}
    </Svg>
  );
};
const MS3: React.FC<SP> = ({f}) => (
  <Svg shake={f % 30 < 3 ? f : 0}>
    <PalaceBG tint="#3A0A12" /><Ground c="#2A1A1A" y={1740} />
    <Glow cx={360} cy={1250} r={380} c="#FF5A3A" o={0.45 + Math.abs(Math.sin(f / 5)) * 0.2} />
    <A who="vamdev" x={370} y={1690} s={2.7} pose={{eyes: 'angry', mouth: 'grit', armR: -150 + Math.sin(f / 5) * 8, armL: 20, blink: blink(f)}} />
    <A who="kraunch" x={720} y={1660} s={2.4} flip pose={{eyes: 'shock', mouth: 'o', armR: -150, armL: 150, head: 8}} />
  </Svg>
);
const MS4: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.1, dur * 0.7);
  return (
    <Svg shake={k > 0.6 && k < 1 ? f : 0}>
      <PalaceBG tint="#3A1A5A" /><Ground c="#2A1A3A" y={1740} />
      <Glow cx={540} cy={1400} r={300 + k * 300} c="#C9B8FF" o={0.5} />
      <A who="kraunch" x={540} y={1660} s={2.6} o={1 - k} pose={{eyes: 'shock', mouth: 'o', armL: 150, armR: -150}} />
      <Mouse x={540 - 40 * lerp(k, 0.4, 2.8)} y={1740} s={lerp(k, 0.4, 2.8)} f={f} o={Math.min(1, k * 2)} eyes="shock" />
      <Flash t={p(f, dur * 0.25, dur * 0.5)} c="#E8DCFF" />
    </Svg>
  );
};
const MS5: React.FC<SP> = ({f, dur}) => {
  const k = p(f, 0, dur * 0.45);
  return (
    <Svg shake={k >= 1 && f < dur * 0.6 ? f : 0}>
      <Sky id="ms5" c={WARM} /><Rays f={f} cx={540} cy={1000} op={0.2} /><Hills c="#7A5A3A" y={1600} /><Ground c="#6A4A34" y={1720} />
      <Hut x={700} y={1720} s={1.1} />
      <A who="parashar" x={300} y={1700} s={2.4} pose={{eyes: k >= 1 ? 'shock' : 'open', mouth: 'o', armR: -150, armL: 30, blink: blink(f)}} />
      <Mouse x={640} y={lerp(k, 700, 1740)} s={2.2} f={f} rot={(1 - k) * 30} eyes="shock" />
      {k >= 1 && <ellipse cx={640} cy={1740} rx={260} ry={30} fill="#C9A06A" opacity={0.5 * (1 - p(f, dur * 0.45, dur * 0.8))} />}
    </Svg>
  );
};
const MS6: React.FC<SP> = ({f}) => {
  const side = Math.floor(f / 30) % 2 === 0;
  return (
    <Svg>
      <Sky id="ms6" c={WARM} /><Hills c="#7A5A3A" y={1600} /><Ground c="#6A4A34" y={1720} />
      <Hut x={540} y={1720} s={1.3} />
      <Pots x={170} y={1740} broken={1} />
      <Chane f={f} x0={540} y0={1600} x1={side ? 900 : 180} y1={1000} n={10} c="#F4EFE4" />
      {[0, 1, 2].map((i) => { const t = ((f + i * 25) % 70) / 70; return <rect key={i} x={600 + i * 60} y={1500 - t * 500} width={40} height={20} fill={i % 2 ? '#E57A2B' : '#F4EFE4'} transform={`rotate(${f * 8 + i * 60} ${620 + i * 60} ${1510 - t * 500})`} />; })}
      <Mouse x={540 + (side ? -60 : 60)} y={1745} s={2.4} f={f * 2} flip={!side} eyes="angry" />
    </Svg>
  );
};
const MS7: React.FC<SP> = ({f, dur}) => {
  const t = p(f, dur * 0.1, dur * 0.6);
  return (
    <Svg>
      <Sky id="ms7" c={WARM} /><Rays f={f} cx={360} cy={1100} op={0.3} /><Hills c="#7A5A3A" y={1600} /><Ground c="#6A4A34" y={1720} />
      <A who="ganesh" x={330} y={1680} s={2.6} pose={{eyes: 'open', mouth: 'smile', armR: lerp(t, -160, -80), armL: 20, blink: blink(f)}} />
      <Mouse x={700} y={1740} s={1.9} f={f} flip eyes="shock" />
      {t < 1 ? <Paash cx={lerp(t, 420, 700)} cy={lerp(t, 1250, 1620) - Math.sin(t * Math.PI) * 200} r={80} f={f} /> : <Bind cx={700} cy={1660} w={200} />}
    </Svg>
  );
};
const MS8: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="ms8" c={WARM} /><Hills c="#7A5A3A" y={1600} /><Ground c="#6A4A34" y={1720} />
    <A who="ganesh" x={360} y={1680} s={2.6} pose={{eyes: 'open', mouth: 'smile', armR: -40, blink: blink(f)}} />
    <Mouse x={700} y={1740} s={2.1 + Math.sin(f / 6) * 0.06} f={f} flip eyes="angry" />
    <Bind cx={700} cy={1650} w={230} />
  </Svg>
);
const MS9: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.2, dur * 0.8);
  return (
    <Svg>
      <Sky id="ms9" c={['#5A2A06', '#E2903A', '#FFE2A0']} /><Rays f={f} cx={400} cy={1100} op={0.2 + k * 0.2} /><Hills c="#7A5A3A" y={1600} /><Ground c="#6A4A34" y={1720} />
      <Glow cx={380} cy={1250} r={360} c="#FFE27A" o={0.4 + k * 0.2} />
      <A who="ganesh" x={380} y={1680} s={2.7} pose={{eyes: 'open', mouth: 'smile', armR: -110, armL: 20, blink: blink(f)}} />
      <Mouse x={720} y={1740} s={2.0} f={f} flip eyes="shock" />
      <Sparkle f={f} cx={720} cy={1640} r={200} o={k} />
    </Svg>
  );
};
const MS10: React.FC<SP> = ({f, dur}) => {
  const k = p(f, 0, dur * 0.5);
  const sq = lerp(k, 1, 0.7);
  return (
    <Svg>
      <Sky id="ms10" c={WARM} /><Hills c="#7A5A3A" y={1600} /><Ground c="#6A4A34" y={1720} />
      <Mouse x={520} y={1745} s={2.4} f={f} flip eyes="shock" squash={sq} />
      <A who="ganesh" x={540} y={1745 - 2.4 * 80 * sq - 60} s={2.2} pose={{eyes: 'open', mouth: 'smile', legL: 60, legR: -60, armL: 30, armR: -30, blink: blink(f)}} />
      {k >= 1 && [0, 1, 2].map((i) => { const t = ((f + i * 12) % 36) / 36; return <ellipse key={i} cx={700 + i * 30} cy={1560 + t * 80} rx={8} ry={12} fill="#9AD0FF" opacity={1 - t} />; })}
    </Svg>
  );
};
const MSclose: React.FC<SP> = ({f}) => (
  <CloseUp who="ganesh" f={f} id="msclose" c={['#7A2A06', '#F2903A', '#FFE2A0']} pose={{eyes: 'open', mouth: 'smile', blink: blink(f)}}>
    <Glow cx={540} cy={1050} r={700} c="#FFD27A" o={0.55} />
    <Sparkle f={f} cx={540} cy={1050} r={480} />
  </CloseUp>
);
const MS12: React.FC<SP> = ({f}) => <Scroll f={f} id="ms12" />;
const MS13: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="ms13" c={NIGHT} /><Stars n={40} f={f} seed="ms13" h={900} /><Moon x={760} y={620} r={70} /><Ground c="#3A2A30" />
    <Glow cx={480} cy={1300} r={420} c="#FFD27A" o={0.45} />
    <A who="ganesh" x={470} y={1650} s={2.6} pose={{eyes: 'open', mouth: 'smile', armR: -70, blink: blink(f)}} />
    <Mouse x={740} y={1720} s={1.3} f={f} flip eyes="happy" />
    <Laddoos x={740} y={1530} s={0.7} />
    <Diyas f={f} xs={[180, 900]} y={1760} />
  </Svg>
);
const MS14: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="ms14" c={NIGHT} /><Stars n={40} f={f} seed="ms14" h={1000} /><Ground c="#1E1A38" />
    <Glow cx={300} cy={1300} r={280} c="#FF5A3A" o={0.4} /><Glow cx={780} cy={1300} r={280} c="#9AD0FF" o={0.4} />
    <A who="vamdev" x={300} y={1690} s={2.1} pose={{eyes: 'angry', mouth: 'flat', armR: -110, blink: blink(f)}} />
    <A who="kraunch" x={780} y={1660} s={2.1} flip pose={{eyes: 'sad', mouth: 'flat', armL: 30, armR: -30, blink: blink(f, 20)}} />
    <Mouse x={520} y={1740} s={1.3} f={f} eyes="open" />
  </Svg>
);
export const mushak: Cfg = {
  id: 'Mushak', voice: 'mushak.wav', script: sMs, timings: tMs, pushIn: true,
  hook: 'बप्पा का चूहा असल में एक श्रापित गंधर्व है',
  scenes: [[MS1, [0]], [MS2, [1]], [MS3, [2]], [MS4, [3]], [MS5, [4]], [MS6, [5]], [MS7, [6]], [MS8, [7]], [MS9, [8]], [MS10, [9]], [MSclose, [10]], [MS12, [11]], [MS13, [12]], [MS14, [13]], [MS1, [14]]],
  titles: Array.from({length: 15}, () => null),
  fx: {},
  end: END, endScene: EndCard,
};

// ================= SUDAMA =================
const SD1: React.FC<SP> = ({f}) => (
  <Svg zoom={1.1 - p(f, 0, 40) * 0.1} oy={1400}>
    <ForestBG f={f} />
    <Glow cx={700} cy={1250} r={360} c="#FFE27A" o={0.45} />
    <Smoke f={f} cx={lerp(((f % 60) / 60), 680, 400)} cy={1350} r={90} c="#3A3040" o={0.8} />
    <A who="krishna" x={700} y={1660} s={2.5} flip prop="flute" pose={{eyes: 'open', mouth: 'smile', armR: -60, blink: blink(f)}} />
    <A who="sudama" x={370} y={1680} s={2.6} pose={{eyes: 'closed', mouth: 'o', armR: -150 + Math.abs(Math.sin(f / 5)) * 40, armL: 20}} />
    <Potli x={260} y={1730} s={0.9} open />
  </Svg>
);
const SD2: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="sd2" c={NIGHT} /><Stars n={40} f={f} seed="sd2" h={900} /><Moon x={800} y={640} r={60} /><Hills c="#2A2A40" y={1600} /><Ground c="#2A2438" />
    <Hut x={820} y={1720} s={0.9} />
    <Glow cx={480} cy={1450} r={300} c="#FFB06A" o={0.35} />
    <A who="oldwoman" x={480} y={1680} s={2.7} pose={{eyes: 'down', mouth: 'flat', head: 8, armR: -30 + Math.sin(f / 6) * 10, armL: 30}} />
    <Potli x={640} y={1730} s={0.9} open />
  </Svg>
);
const SD3: React.FC<SP> = ({f, dur}) => {
  const t = p(f, 0, dur * 0.5);
  const back = p(f, dur * 0.55, dur);
  const cx = back > 0 ? lerp(back, 680, 820) : lerp(t, 820, 680);
  return (
    <Svg>
      <Sky id="sd3" c={NIGHT} /><Stars n={40} f={f} seed="sd3" h={900} /><Hills c="#2A2A40" y={1600} /><Ground c="#2A2438" />
      <A who="oldwoman" x={290} y={1690} s={2.4} pose={{eyes: 'closed', mouth: 'flat', head: 14, armL: 20, armR: -20}} />
      <A who="chor" x={cx} y={1670} s={2.5} flip={back === 0} pose={{eyes: 'open', mouth: 'grit', armR: -60, legL: Math.sin(f / 3) * 20, legR: -Math.sin(f / 3) * 20, blink: blink(f)}} />
      <Potli x={back > 0 ? cx + 60 : 520} y={back > 0 ? 1560 : 1730} s={0.8} />
    </Svg>
  );
};
const SD4: React.FC<SP> = ({f}) => (
  <Svg shake={f % 40 < 3 ? f : 0}>
    <Sky id="sd4" c={NIGHT} /><Stars n={40} f={f} seed="sd4" h={900} /><Hills c="#2A2A40" y={1600} /><Ground c="#2A2438" />
    <Glow cx={540} cy={1250} r={400} c="#7A3AD8" o={0.4 + Math.abs(Math.sin(f / 6)) * 0.2} />
    <Smoke f={f} cx={540} cy={900} r={260} c="#3A2048" />
    <A who="oldwoman" x={540} y={1680} s={2.9} pose={{eyes: 'sad', mouth: 'sad', armR: -150 + Math.sin(f / 5) * 10, armL: 20, blink: blink(f)}} />
    {[0, 1].map((i) => { const t = ((f + i * 20) % 40) / 40; return <ellipse key={i} cx={520 + i * 40} cy={1250 + t * 80} rx={6} ry={10} fill="#9AD0FF" opacity={1 - t} />; })}
  </Svg>
);
const SD5: React.FC<SP> = ({f, dur}) => {
  const t = p(f, 0, dur * 0.8);
  return (
    <Svg>
      <Sky id="sd5" c={NIGHT} /><Stars n={30} f={f} seed="sd5" h={900} /><Hills c="#2A2A40" y={1600} /><Ground c="#2A2438" />
      <Hut x={540} y={1720} s={1.2} />
      <Potli x={t > 0.4 ? 470 : lerp(t / 0.4, 330, 470)} y={t > 0.4 ? 1730 : 1580} s={0.8} />
      <A who="chor" x={lerp(t, 320, 800)} y={1670} s={2.4} o={1 - p(f, dur * 0.7, dur)} pose={{eyes: 'shock', mouth: 'o', armR: -120, armL: 60, legL: Math.sin(f / 2.5) * 30, legR: -Math.sin(f / 2.5) * 30}} />
    </Svg>
  );
};
const SD6: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="sd6" c={WARM} /><Rays f={f} cx={540} cy={1000} op={0.25} /><Hills c="#7A5A3A" y={1600} /><Ground c="#6A4A34" />
    <A who="gurumaa" x={300} y={1680} s={2.2} pose={{eyes: 'open', mouth: 'smile', armR: -70, blink: blink(f)}} />
    <Potli x={420} y={1530} s={0.7} />
    <A who="krishna" x={560} y={1680} s={2.1} flip pose={{eyes: 'open', mouth: 'smile', armR: -60, blink: blink(f, 20)}} />
    <A who="sudama" x={780} y={1690} s={2.1} flip pose={{eyes: 'open', mouth: 'smile', armR: -40, blink: blink(f, 40)}} />
  </Svg>
);
const SD7: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.2, dur * 0.7);
  return (
    <Svg>
      <ForestBG f={f} night />
      <Glow cx={540} cy={1250} r={400} c="#7A3AD8" o={0.2 + k * 0.3} />
      <Smoke f={f} cx={700} cy={1450} r={120} c="#3A2048" o={k} />
      <A who="sudama" x={540} y={1680} s={2.9} pose={{eyes: k > 0.5 ? 'shock' : 'open', mouth: k > 0.5 ? 'o' : 'smile', armR: -70, armL: 20, blink: blink(f)}} />
      <Potli x={720} y={1520} s={0.8} />
    </Svg>
  );
};
const SD8: React.FC<SP> = ({f}) => (
  <Svg>
    <CosmicBG f={f} c="#1A2A6A" />
    <g transform={`translate(540 1100) rotate(${f * 0.6})`}>{[0, 1, 2].map((i) => <ellipse key={i} rx={420 - i * 70} ry={150 - i * 25} fill="none" stroke="#9AD0FF" strokeWidth={6} opacity={0.45} transform={`rotate(${i * 60})`} />)}</g>
    <Rays f={f} cx={540} cy={1150} op={0.35} />
    <Glow cx={540} cy={1250} r={420} c="#9AD0FF" o={0.5} />
    <A who="krishna" x={540} y={1660} s={2.9} prop="flute" pose={{eyes: 'closed', mouth: 'smile', armR: -110, armL: 40}} />
  </Svg>
);
const SD9: React.FC<SP> = ({f}) => (
  <Svg>
    <ForestBG f={f} night /><Rain f={f} o={0.5} />
    <A who="sudama" x={370} y={1680} s={2.6} pose={{eyes: 'closed', mouth: 'o', armR: -150 + Math.abs(Math.sin(f / 4)) * 50, armL: 30, head: -6}} />
    <Potli x={250} y={1730} s={0.8} open />
    <A who="krishna" x={710} y={1660} s={2.5} flip pose={{eyes: 'open', mouth: 'o', armR: -70, armL: 20, blink: blink(f)}} />
  </Svg>
);
const SDclose: React.FC<SP> = ({f}) => (
  <CloseUp who="sudama" f={f} id="sdclose" c={['#5A2A06', '#E2803A', '#FFE2A0']} pose={{eyes: 'sad', mouth: 'smile', blink: blink(f)}}>
    <Glow cx={540} cy={1050} r={700} c="#FFD27A" o={0.5} />
    <Chane f={f} x0={200} y0={1500} x1={880} y1={700} n={8} />
  </CloseUp>
);
const SD11: React.FC<SP> = ({f}) => (
  <Svg>
    <PalaceBG tint="#7A3A08" /><Rays f={f} cx={540} cy={1100} op={0.3} /><Ground c="#5A3A2A" y={1740} />
    <Glow cx={540} cy={1250} r={460} c="#FFD27A" o={0.5} />
    <A who="sudama" x={360} y={1690} s={2.5} pose={{eyes: 'sad', mouth: 'smile', armR: -60, head: 6, blink: blink(f)}} />
    <A who="krishna" x={710} y={1670} s={2.5} flip pose={{eyes: 'closed', mouth: 'smile', armR: -150 + Math.abs(Math.sin(f / 5)) * 40, armL: 20}} />
    <Chane f={f} x0={520} y0={1520} x1={720} y1={1300} n={6} c="#F4EFE4" />
  </Svg>
);
const SD12: React.FC<SP> = ({f}) => <Scroll f={f} id="sd12" />;
const SD13: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="sd13" c={WARM} /><Rays f={f} cx={540} cy={1100} op={0.3} /><Hills c="#7A5A3A" y={1600} /><Ground c="#6A4A34" />
    <Glow cx={540} cy={1300} r={420} c="#FFD27A" o={0.5} />
    <A who="sudama" x={450} y={1690} s={2.6} pose={{eyes: 'closed', mouth: 'smile', armR: 60, armL: 20}} />
    <A who="krishna" x={630} y={1670} s={2.6} flip pose={{eyes: 'closed', mouth: 'smile', armR: 60, armL: 20}} />
    <Diyas f={f} xs={[180, 900]} y={1760} />
  </Svg>
);
const SD14: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="sd14" c={NIGHT} /><Stars n={40} f={f} seed="sd14" h={1000} /><Ground c="#1E1A38" />
    <Glow cx={250} cy={1100} r={250} c="#FFB06A" o={0.45} /><Glow cx={830} cy={1100} r={250} c="#9AD0FF" o={0.45} />
    <Potli x={250} y={1160} s={1} open />
    <g transform="translate(830 1100) rotate(-20)"><rect x={-110} y={-8} width={220} height={16} rx={8} fill="#8A5A1C" />{[-60, -20, 20, 60].map((x) => <circle key={x} cx={x} cy={0} r={4} fill="#2A1A10" />)}</g>
    <A who="sudama" x={540} y={1680} s={2.7} pose={{eyes: 'open', mouth: 'smile', armL: 60, armR: -60, blink: blink(f)}} />
  </Svg>
);
export const sudama: Cfg = {
  id: 'Sudama', voice: 'sudama.wav', script: sSd, timings: tSd, pushIn: true,
  hook: 'सुदामा ने कृष्ण की गरीबी खुद खा ली थी',
  scenes: [[SD1, [0]], [SD2, [1]], [SD3, [2]], [SD4, [3]], [SD5, [4]], [SD6, [5]], [SD7, [6]], [SD8, [7]], [SD9, [8]], [SDclose, [9]], [SD11, [10]], [SD12, [11]], [SD13, [12]], [SD14, [13]], [SD1, [14]]],
  titles: Array.from({length: 15}, () => null),
  fx: {},
  end: END, endScene: EndCard,
};
