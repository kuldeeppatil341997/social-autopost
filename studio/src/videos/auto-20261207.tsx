import React from 'react';
import sKt from '../../videos/kartikeya/script.json';
import tKt from '../../videos/kartikeya/timings.json';
import sKm from '../../videos/kharmas/script.json';
import tKm from '../../videos/kharmas/timings.json';
import sMk from '../../videos/mokshada/script.json';
import tMk from '../../videos/mokshada/timings.json';
import {A, blink, CosmicBG, EndCard, FireAltar, Glow, Hills, lerp, p, PalaceBG, Peaks, Rays, Sky, Stars, Svg} from '../kit';
import {Diya} from '../chars';
import {Chariot, CloseUp, Moon, Scroll} from './batch5';
import {Diyas, Shivling, Waves} from './auto-20261204';
import type {SP} from '../scenes';
import type {Cfg} from '../engine';

const END = {pill: 'कालचित्र', title: 'ऐसी ही\nअनसुनी कथाएँ', sub: 'फॉलो करें @kaalchitra.verse'};

// ---------- shared props ----------
// Kartikeya's peacock, side view facing right; origin = feet.
const Peacock: React.FC<{x: number; y: number; s?: number; f: number; flip?: boolean; fan?: number}> = ({x, y, s = 1, f, flip, fan = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <g transform="translate(-60 -110)">
      {Array.from({length: 9}).map((_, i) => {
        const a = -80 + i * 20 * fan;
        return <g key={i} transform={`rotate(${a - 90 * (1 - fan)})`}><path d="M0 0 L-16 -200 Q0 -230 16 -200Z" fill="#1F8A6A" /><ellipse cx={0} cy={-196} rx={16} ry={20} fill="#2BB58F" /><ellipse cx={0} cy={-196} rx={9} ry={12} fill="#1E5FB0" /><circle cx={0} cy={-196} r={4} fill="#0e1a2a" /></g>;
      })}
    </g>
    <path d="M-20 -40 L-30 0 M20 -40 L28 0" stroke="#C98A2A" strokeWidth={8} strokeLinecap="round" />
    <ellipse cx={0} cy={-90} rx={80} ry={52} fill="#1E5FB0" />
    <path d="M40 -120 Q60 -190 80 -220" stroke="#1E5FB0" strokeWidth={34} fill="none" strokeLinecap="round" />
    <circle cx={84} cy={-226} r={22} fill="#1E5FB0" />
    <path d="M100 -232 l26 8 l-26 6z" fill="#E2B04A" />
    <circle cx={90} cy={-232} r={5} fill="#fff" /><circle cx={91} cy={-232} r={2.5} fill="#111" />
    {[-12, 0, 12].map((dx) => <g key={dx}><path d={`M${80 + dx} -246 v-30`} stroke="#1E5FB0" strokeWidth={3} /><circle cx={80 + dx} cy={-278} r={5} fill="#2BB58F" /></g>)}
    <path d={`M-40 -100 Q0 ${-140 + Math.sin(f / 3) * 10} 50 -100`} stroke="#2BB58F" strokeWidth={10} fill="none" />
  </g>
);
// Ganesh's mouse, facing right; origin = feet.
const Mouse: React.FC<{x: number; y: number; s?: number; f?: number}> = ({x, y, s = 1, f = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M-60 -20 Q-110 ${-10 + Math.sin(f / 4) * 10} -140 -40`} stroke="#8A7A8A" strokeWidth={6} fill="none" strokeLinecap="round" />
    <ellipse cx={0} cy={-36} rx={66} ry={38} fill="#8A7A8A" />
    <ellipse cx={58} cy={-50} rx={34} ry={26} fill="#9A8A9A" />
    <circle cx={44} cy={-84} r={18} fill="#9A8A9A" /><circle cx={44} cy={-84} r={10} fill="#E2A0A8" />
    <circle cx={92} cy={-46} r={7} fill="#E2707A" /><circle cx={66} cy={-56} r={5} fill="#111" />
    <path d="M-30 -2 v6 M30 -2 v6" stroke="#5A4A5A" strokeWidth={8} strokeLinecap="round" />
  </g>
);
// Earth seen from space.
const Globe: React.FC<{x: number; y: number; r: number; f: number}> = ({x, y, r, f}) => (
  <g>
    <Glow cx={x} cy={y} r={r * 1.5} c="#7AC8FF" o={0.35} />
    <defs><clipPath id={`gl${x}${y}`}><circle cx={x} cy={y} r={r} /></clipPath></defs>
    <circle cx={x} cy={y} r={r} fill="#2A6AC8" />
    <g clipPath={`url(#gl${x}${y})`}>
      {[[-0.4, -0.3, 0.5, 0.3], [0.3, 0.1, 0.4, 0.5], [-0.2, 0.5, 0.3, 0.2]].map(([a, b, w, h], i) => <ellipse key={i} cx={x + (((a + f * 0.004 + 1.5) % 2) - 1) * r * 1.4} cy={y + b * r} rx={w * r} ry={h * r} fill="#4EA84A" />)}
    </g>
    <circle cx={x} cy={y} r={r} fill="none" stroke="#BFE6FF" strokeWidth={4} opacity={0.6} />
  </g>
);
// Seat / aasan on which Shiv-Parvati sit.
const Aasan: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-260} y={-30} width={520} height={60} rx={20} fill="#B8862E" /><rect x={-240} y={-50} width={480} height={30} rx={12} fill="#C2262E" />
  </g>
);
// Horse (Surya's) or khar (donkey), facing right; origin = hooves.
const Steed: React.FC<{x: number; y: number; s?: number; f: number; kind?: 'horse' | 'khar'; run?: number; droop?: number; flip?: boolean; drink?: boolean}> = ({x, y, s = 1, f, kind = 'horse', run = 1, droop = 0, flip, drink}) => {
  const H = kind === 'horse';
  const body = H ? '#F4EFE4' : '#8A8494';
  const dark = H ? '#D8CDBC' : '#6A6474';
  const sw = (o: number) => Math.sin(f / (H ? 3 : 5) + o) * 22 * run;
  const neck = drink ? 50 : -droop * 30;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {[[-70, 0], [-50, 2], [60, 1], [80, 3]].map(([lx, o], i) => <g key={i} transform={`translate(${lx} -110) rotate(${sw(o)})`}><rect x={-9} y={0} width={18} height={H ? 110 : 90} rx={8} fill={i % 2 ? dark : body} /><rect x={-10} y={H ? 100 : 80} width={20} height={12} rx={3} fill="#3a2a20" /></g>)}
      <path d={`M-110 -150 Q-160 ${-110 + Math.sin(f / 5) * 10} -150 -60`} stroke={H ? '#E2603A' : dark} strokeWidth={H ? 16 : 8} fill="none" strokeLinecap="round" />
      <ellipse cx={0} cy={-150} rx={120} ry={H ? 52 : 46} fill={body} />
      <g transform={`translate(90 -170) rotate(${neck})`}>
        <path d="M0 0 Q20 -70 50 -110" stroke={body} strokeWidth={46} fill="none" strokeLinecap="round" />
        {H && <path d="M-10 0 Q8 -70 36 -118" stroke="#E2603A" strokeWidth={14} fill="none" strokeLinecap="round" />}
        <g transform="translate(60 -120) rotate(30)">
          <ellipse cx={20} cy={0} rx={H ? 50 : 46} ry={22} fill={body} />
          <circle cx={4} cy={-8} r={5} fill="#111" />
          {H ? <path d="M-14 -16 l-6 -28 l16 18z" fill={body} /> : <g><ellipse cx={-14} cy={-46} rx={10} ry={34} fill={body} transform="rotate(-20 -14 -46)" /><ellipse cx={-2} cy={-44} rx={9} ry={32} fill={dark} transform="rotate(10 -2 -44)" /></g>}
          <circle cx={58} cy={6} r={4} fill="#3a2a20" />
        </g>
      </g>
      {H && <path d="M-40 -175 h80" stroke="#EBB43C" strokeWidth={8} />}
    </g>
  );
};
// Little pond.
const Pond: React.FC<{x: number; y: number; s?: number; f: number}> = ({x, y, s = 1, f}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={240} ry={56} fill="#5A6A3A" /><ellipse cx={0} cy={0} rx={220} ry={46} fill="#3A7AB8" />
    <ellipse cx={-40 + Math.sin(f / 9) * 20} cy={-6} rx={80} ry={10} fill="#9AC8F2" opacity={0.5} />
  </g>
);
// Blazing sun disc.
const SunDisc: React.FC<{x: number; y: number; r: number; f: number; dim?: number}> = ({x, y, r, f, dim = 0}) => (
  <g opacity={1 - dim * 0.5}>
    <Glow cx={x} cy={y} r={r * 2.6} c="#FFC24A" o={0.6 - dim * 0.35} />
    {Array.from({length: 12}).map((_, i) => <path key={i} d={`M${x} ${y - r - 10} l14 -${40 - dim * 20} l14 ${40 - dim * 20}Z`} fill="#FFB02E" transform={`rotate(${i * 30 + f * 0.5} ${x} ${y}) translate(-14 0)`} />)}
    <circle cx={x} cy={y} r={r} fill={dim > 0.5 ? '#E8A04A' : '#FFD25A'} />
  </g>
);
// Zodiac wheel; `hi` = highlighted house.
const Rashi: React.FC<{x: number; y: number; r: number; f: number; hi?: number}> = ({x, y, r, f, hi = 8}) => (
  <g transform={`rotate(${f * 0.2} ${x} ${y})`}>
    <circle cx={x} cy={y} r={r} fill="#1A1438" stroke="#F0C25A" strokeWidth={6} />
    <circle cx={x} cy={y} r={r * 0.55} fill="none" stroke="#F0C25A" strokeWidth={3} opacity={0.6} />
    {Array.from({length: 12}).map((_, i) => {
      const a = (i * 30 * Math.PI) / 180, b = ((i + 1) * 30 * Math.PI) / 180;
      return <g key={i}>
        <path d={`M${x + Math.cos(a) * r * 0.55} ${y + Math.sin(a) * r * 0.55} L${x + Math.cos(a) * r} ${y + Math.sin(a) * r}`} stroke="#F0C25A" strokeWidth={3} opacity={0.6} />
        {i === hi && <path d={`M${x + Math.cos(a) * r * 0.55} ${y + Math.sin(a) * r * 0.55} L${x + Math.cos(a) * r} ${y + Math.sin(a) * r} A${r} ${r} 0 0 1 ${x + Math.cos(b) * r} ${y + Math.sin(b) * r} L${x + Math.cos(b) * r * 0.55} ${y + Math.sin(b) * r * 0.55} A${r * 0.55} ${r * 0.55} 0 0 0 ${x + Math.cos(a) * r * 0.55} ${y + Math.sin(a) * r * 0.55}Z`} fill="#F0C25A" opacity={0.45} />}
        <circle cx={x + Math.cos((a + b) / 2) * r * 0.78} cy={y + Math.sin((a + b) / 2) * r * 0.78} r={8} fill="#F7D27A" opacity={i === hi ? 1 : 0.45} />
      </g>;
    })}
  </g>
);
// Wedding mandap (with optional cross = closed).
const Mandap: React.FC<{x: number; y: number; s?: number; closed?: number}> = ({x, y, s = 1, closed = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-200, 200].map((dx) => <rect key={dx} x={dx - 14} y={-380} width={28} height={380} fill="#C2602A" />)}
    <path d="M-250 -380 Q0 -480 250 -380Z" fill="#E2403A" /><path d="M-250 -380 h500" stroke="#EBB43C" strokeWidth={14} />
    {[-150, -75, 0, 75, 150].map((dx, i) => <path key={dx} d={`M${dx} -370 v${60 + (i % 2) * 30}`} stroke={i % 2 ? '#F2B632' : '#E85A2A'} strokeWidth={14} strokeLinecap="round" />)}
    <FireAltar f={0} x={0} y={0} s={0.5} />
    {closed > 0 && <g opacity={closed}><path d="M-240 -360 L240 0 M240 -360 L-240 0" stroke="#3A2A3A" strokeWidth={22} strokeLinecap="round" opacity={0.75} /></g>}
  </g>
);
// Hell fire pit.
const Narak: React.FC<{f: number; y?: number}> = ({f, y = 1720}) => (
  <g>
    <Glow cx={540} cy={y} r={700} c="#FF3A1A" o={0.45} />
    {Array.from({length: 14}).map((_, i) => { const h = 160 + Math.sin(f / 3 + i * 1.7) * 60 + (i % 3) * 40; const x = i * 80 + 20; return <path key={i} d={`M${x - 46} ${y + 40} Q${x - 30} ${y - h * 0.5} ${x} ${y - h} Q${x + 30} ${y - h * 0.5} ${x + 46} ${y + 40}Z`} fill={i % 2 ? '#FF7A1A' : '#E23A1A'} opacity={0.85} />; })}
    <rect y={y + 30} width={1080} height={300} fill="#2A0A08" />
  </g>
);
const Petals: React.FC<{f: number; n?: number}> = ({f, n = 26}) => (
  <g>{Array.from({length: n}).map((_, i) => { const t = ((f * 0.012 + i / n) % 1); return <ellipse key={i} cx={(i * 137) % 1080 + Math.sin(f / 10 + i) * 30} cy={200 + t * 1500} rx={12} ry={7} fill={i % 3 ? '#FF8AB0' : '#F7D27A'} transform={`rotate(${f * 3 + i * 40} ${(i * 137) % 1080} ${200 + t * 1500})`} opacity={Math.sin(t * Math.PI)} />; })}</g>
);
// Dream bubble frame: anything inside is clipped to a soft circle.
const Dream: React.FC<{id: string; cx: number; cy: number; r: number; children: React.ReactNode}> = ({id, cx, cy, r, children}) => (
  <g>
    <defs><clipPath id={id}><circle cx={cx} cy={cy} r={r} /></clipPath></defs>
    <circle cx={cx} cy={cy} r={r} fill="#1A0E1A" />
    <g clipPath={`url(#${id})`}>{children}</g>
    <circle cx={cx} cy={cy} r={r} fill="none" stroke="#C8B8FF" strokeWidth={8} strokeDasharray="24 14" opacity={0.8} />
    <circle cx={cx - r * 0.55} cy={cy + r + 50} r={26} fill="#C8B8FF" opacity={0.5} /><circle cx={cx - r * 0.75} cy={cy + r + 110} r={16} fill="#C8B8FF" opacity={0.4} />
  </g>
);

// ================= KARTIKEYA =================
const KT1: React.FC<SP> = ({f, dur}) => {
  const t = p(f, dur * 0.1, dur * 0.9);
  return (
    <Svg zoom={1.2 - p(f, 0, 40) * 0.16} oy={1350}>
      <Sky id="kt1" c={['#05060f', '#1A1A3A', '#2A2A50']} />
      <Stars n={50} f={f} seed="kt1" h={1100} />
      <Peaks y={1500} />
      <Glow cx={250} cy={1400} r={360} c="#9AD0FF" o={0.35} />
      <A who="shiv" x={281} y={1720} s={1.8} pose={{eyes: 'sad', mouth: 'flat', armR: -60}} prop="trishul" />
      <A who="parvati" x={410} y={1730} s={1.7} pose={{eyes: 'sad', mouth: 'sad', armR: -110}} />
      <g opacity={1 - t * 0.5}><A who="kartikeya" x={lerp(t, 620, 1000)} y={1760} s={2.1} flip pose={{eyes: 'angry', mouth: 'flat', legL: t < 1 ? Math.sin(f / 5) * 12 : 0, legR: t < 1 ? -Math.sin(f / 5) * 12 : 0}} prop="spear" /></g>
    </Svg>
  );
};
const KT2: React.FC<SP> = ({f}) => <Scroll f={f} id="kt2" />;
const KT3: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="kt3" c={['#3A1A06', '#C2703A', '#F7C27A']} />
    <Peaks y={1500} />
    <Rays f={f} cx={540} cy={1200} op={0.22} />
    <A who="kartikeya" x={367} y={1730} s={2.1} pose={{eyes: 'open', mouth: 'smile', blink: blink(f)}} prop="spear" />
    <A who="ganesh" x={713} y={1730} s={2} flip pose={{eyes: 'open', mouth: 'smile', blink: blink(f, 40)}} />
    <path d="M540 1100 q0 -60 40 -60 q40 0 40 40 q0 30 -40 40 v40 M580 1210 v10" stroke="#F0C25A" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.85} />
  </Svg>
);
const KT4: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="kt4" c={['#3A1A06', '#C2703A', '#F7C27A']} />
    <Rays f={f} cx={540} cy={1000} op={0.22} />
    <Globe x={540} y={900} r={220} f={f} />
    <circle cx={540} cy={900} r={320} fill="none" stroke="#F0C25A" strokeWidth={6} strokeDasharray="22 18" transform={`rotate(${f * 2} 540 900)`} />
    <Aasan x={540} y={1690} s={1} />
    <A who="shiv" x={454} y={1650} s={1.9} pose={{eyes: 'open', mouth: 'smile', armR: -120, blink: blink(f)}} />
    <A who="parvati" x={626} y={1660} s={1.8} flip pose={{eyes: 'open', mouth: 'smile'}} />
  </Svg>
);
const KT5: React.FC<SP> = ({f, dur}) => {
  const t = p(f, 0, dur);
  const a = Math.PI * 0.15 + t * Math.PI * 0.7;
  return (
    <Svg>
      <CosmicBG f={f} c="#2A3A7A" />
      <Globe x={540} y={900} r={230} f={f} />
      <ellipse cx={540} cy={900} rx={420} ry={330} fill="none" stroke="#F0C25A" strokeWidth={4} strokeDasharray="14 18" opacity={0.6} />
      <g transform={`translate(${540 + Math.cos(a) * 420} ${900 + Math.sin(a) * 330})`}>
        <Peacock x={0} y={40} s={0.9} f={f} fan={0.5} flip />
        <A who="kartikeya" x={144} y={-20} s={1.5} flip pose={{eyes: 'open', mouth: 'grit', armR: -150}} prop="spear" />
      </g>
    </Svg>
  );
};
const KT6: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="kt6" c={['#3A1A06', '#C2703A', '#F7C27A']} />
    <Hills c="#5A3A2A" y={1560} />
    <A who="ganesh" x={454} y={1730} s={2.3} pose={{eyes: 'down', mouth: 'smile', head: Math.sin(f / 8) * 6, armR: -40}} />
    <Mouse x={760} y={1740} s={1.4} f={f} />
    <path d="M820 1500 q0 -40 26 -40 q26 0 26 26 q0 20 -26 26 v26 M846 1570 v6" stroke="#F0C25A" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.8} />
  </Svg>
);
const KT7: React.FC<SP> = ({f, dur}) => {
  const a = p(f, 0, dur) * Math.PI * 4;
  const gx = 540 + Math.cos(a) * 380, gy = 1650 + Math.sin(a) * 90;
  const behind = Math.sin(a) < 0;
  const G = <A who="ganesh" x={gx} y={gy} s={1.5} flip={Math.cos(a + Math.PI / 2) < 0} pose={{eyes: 'closed', mouth: 'smile', armL: -150, armR: 150}} />;
  return (
    <Svg>
      <PalaceBG tint="#5A2A08" />
      <Rays f={f} cx={540} cy={1250} op={0.25} />
      <ellipse cx={540} cy={1670} rx={400} ry={100} fill="none" stroke="#F0C25A" strokeWidth={5} strokeDasharray="16 14" opacity={0.6} />
      {behind && G}
      <Aasan x={540} y={1640} s={0.8} />
      <A who="shiv" x={482} y={1610} s={1.6} pose={{eyes: 'open', mouth: 'smile', blink: blink(f)}} />
      <A who="parvati" x={605} y={1620} s={1.5} flip pose={{eyes: 'open', mouth: 'smile'}} />
      {!behind && G}
    </Svg>
  );
};
const KT8: React.FC<SP> = ({f}) => (
  <Svg>
    <PalaceBG tint="#5A2A08" />
    <Glow cx={700} cy={1200} r={420} c="#7AC8FF" o={0.3} />
    <Globe x={720} y={1150} r={180} f={f} />
    <A who="shiv" x={554} y={1250} s={1.1} o={0.9} pose={{eyes: 'open', mouth: 'smile'}} />
    <A who="parvati" x={785} y={1250} s={1.05} o={0.9} pose={{eyes: 'open', mouth: 'smile'}} />
    <A who="ganesh" x={367} y={1740} s={2.3} pose={{eyes: 'open', mouth: 'smile', armR: -130, blink: blink(f)}} />
  </Svg>
);
const KT9: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="kt9" c={['#3A1A06', '#C2703A', '#F7C27A']} />
    <Rays f={f} cx={540} cy={1200} op={0.3} />
    <Mandap x={540} y={1720} s={1.4} />
    <A who="ganesh" x={540} y={1720} s={1.9} pose={{eyes: 'open', mouth: 'smile', blink: blink(f)}} />
    <A who="lakshmi" x={338} y={1740} s={1.6} pose={{eyes: 'open', mouth: 'smile', armR: -100}} />
    <A who="saraswati" x={742} y={1740} s={1.6} flip pose={{eyes: 'open', mouth: 'smile', armR: -100}} />
    <Petals f={f} n={18} />
  </Svg>
);
const KTclose: React.FC<SP> = ({f}) => (
  <CloseUp who="kartikeya" f={f} id="ktclose" c={['#5A2A06', '#E2903A', '#FFE2A0']} pose={{eyes: 'sad', mouth: 'sad'}}>
    <Glow cx={540} cy={1050} r={640} c="#FF8A3A" o={0.4} />
  </CloseUp>
);
const KT11: React.FC<SP> = ({f, dur}) => {
  const t = p(f, 0, dur * 0.8);
  return (
    <Svg>
      <Sky id="kt11" c={['#05060f', '#1A1A3A', '#2A2A50']} />
      <Moon x={820} y={700} r={60} />
      <path d="M0 1920 L0 1500 L300 1250 L540 1080 L800 1300 L1080 1500 L1080 1920Z" fill="#2A2A48" />
      <path d="M300 1250 L540 1080 L800 1300" stroke="#4A4A70" strokeWidth={10} fill="none" />
      <A who="kartikeya" x={lerp(t, 200, 520)} y={lerp(t, 1700, 1120)} s={1.6} flip={false} pose={{eyes: 'down', mouth: 'sad', head: 6, legL: t < 1 ? Math.sin(f / 5) * 10 : 0, legR: t < 1 ? -Math.sin(f / 5) * 10 : 0}} prop="spear" />
      <Peacock x={lerp(t, 80, 400)} y={lerp(t, 1780, 1220)} s={0.6} f={f} fan={0.7} />
    </Svg>
  );
};
const KT12: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.15, dur * 0.7);
  return (
    <Svg>
      <Sky id="kt12" c={['#3A1A06', '#C2703A', '#F7C27A']} />
      <Peaks y={1450} />
      <Rays f={f} cx={540} cy={1350} op={0.3 * k} />
      <Glow cx={540} cy={1450} r={460 * k} c="#FFD27A" o={0.55} />
      <Shivling x={540} y={1760} s={1.3} />
      <A who="shiv" x={389} y={1280} s={1.3} o={1 - k * 0.6} pose={{eyes: 'closed', mouth: 'smile'}} />
      <A who="parvati" x={691} y={1290} s={1.25} o={1 - k * 0.6} flip pose={{eyes: 'closed', mouth: 'smile'}} />
      <A who="kartikeya" x={252} y={1790} s={1.5} pose={{eyes: 'open', mouth: 'smile', armL: -160, armR: 160}} />
    </Svg>
  );
};
const KT13: React.FC<SP> = ({f}) => (
  <Svg zoom={1 + f * 0.0012} oy={1450}>
    <Sky id="kt13" c={['#1A0E06', '#5A3A14', '#C2903A']} />
    <Glow cx={540} cy={1300} r={460} c="#FFD27A" o={0.35} />
    <A who="oldman" x={331} y={1720} s={1.9} pose={{eyes: 'closed', mouth: 'smile', armR: -60}} />
    <A who="oldwoman" x={490} y={1730} s={1.8} pose={{eyes: 'closed', mouth: 'smile', armR: -60}} />
    <A who="shravan" x={734} y={1750} s={1.9} flip pose={{eyes: 'down', mouth: 'smile', head: 18, armL: -70, armR: -60}} />
    <Diyas f={f} xs={[120, 980]} y={1760} />
  </Svg>
);
const KT14: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="kt14" c={['#0a0608', '#2A1438', '#0a0608']} />
    <Glow cx={280} cy={1350} r={340} c="#FFB02E" o={0.3} />
    <Glow cx={800} cy={1350} r={340} c="#FF5A5A" o={0.3} />
    <A who="ganesh" x={353} y={1700} s={2} pose={{eyes: 'open', mouth: 'smile', blink: blink(f)}} />
    <A who="kartikeya" x={727} y={1700} s={2} flip pose={{eyes: 'open', mouth: 'flat'}} prop="spear" />
  </Svg>
);
export const kartikeya: Cfg = {
  id: 'KartikeyaRooth', voice: 'kartikeya.wav', script: sKt, timings: tKt, pushIn: true,
  hook: 'शिव का बेटा रूठकर कैलाश छोड़ गया',
  scenes: [[KT1, [0]], [KT2, [1]], [KT3, [2]], [KT4, [3]], [KT5, [4]], [KT6, [5]], [KT7, [6]], [KT8, [7]], [KT9, [8]], [KTclose, [9]], [KT11, [10]], [KT12, [11]], [KT13, [12]], [KT14, [13]], [KT1, [14]]],
  titles: Array.from({length: 15}, () => null),
  fx: {},
  end: END, endScene: EndCard,
};

// ================= KHARMAS =================
// Surya on his chariot pulled by horses or donkeys.
const SunRath: React.FC<{f: number; kind: 'horse' | 'khar'; run?: number; droop?: number; x?: number; y?: number}> = ({f, kind, run = 1, droop = 0, x = -60, y = -170}) => (
  <g transform={`translate(${x} ${y}) translate(540 1700) scale(0.85) translate(-540 -1700)`}>
    <Steed x={820} y={1700} s={0.85} f={f} kind={kind} run={run} droop={droop} />
    <Steed x={700} y={1730} s={0.85} f={f + 7} kind={kind} run={run} droop={droop} />
    <path d="M440 1560 L700 1580" stroke="#8A5A1C" strokeWidth={10} />
    <Chariot x={300} y={1720} f={f * run} s={1} />
    <A who="surya" x={367} y={1600} s={1.6} pose={{eyes: 'open', mouth: 'flat', armR: -60}} />
  </g>
);
const KM1: React.FC<SP> = ({f, dur}) => (
  <Svg zoom={1.2 - p(f, 0, 40) * 0.16} oy={1400}>
    <Sky id="km1" c={['#3A1A06', '#C2703A', '#F7C27A']} />
    <SunDisc x={540} y={800} r={130} f={f} dim={p(f, dur * 0.2, dur * 0.8) * 0.6} />
    <Hills c="#6A4A2A" y={1450} />
    <SunRath f={f} kind="khar" run={0.5} />
  </Svg>
);
const KM2: React.FC<SP> = ({f, dur}) => (
  <Svg>
    <Sky id="km2" c={['#05060f', '#1A1A3A', '#2A2A50']} />
    <Stars n={40} f={f} seed="km2" h={1000} />
    <Moon x={860} y={700} r={55} />
    <Mandap x={540} y={1720} s={1.5} closed={p(f, dur * 0.3, dur * 0.7)} />
    <Diyas f={f} xs={[140, 940]} y={1760} />
  </Svg>
);
const KM3: React.FC<SP> = ({f}) => (
  <Svg>
    <CosmicBG f={f} c="#3A2A7A" />
    <Rays f={f} cx={540} cy={1200} op={0.3} />
    <SunDisc x={540} y={1150} r={150} f={f} />
    <A who="surya" x={540} y={1760} s={2.4} pose={{eyes: 'open', mouth: 'flat', armL: -40, armR: 40, blink: blink(f)}} />
  </Svg>
);
const KM4: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.2, dur * 0.7);
  return (
    <Svg>
      <Sky id="km4" c={['#3A6A9A', '#9AC8E8', '#F2E2B0']} />
      <SunDisc x={540} y={700} r={110} f={f * (1 - k)} dim={k * 0.8} />
      <Hills c="#5A7A4A" y={1450} />
      <rect y={1700} width={1080} height={220} fill="#4A6A3A" />
      {[[200, 'brahmin'], [540, 'oldwoman'], [860, 'shravan']].map(([x, w], i) => <A key={i} who={w as string} x={x as number} y={1740} s={1.7} o={1 - k * 0.5} pose={{eyes: k > 0.5 ? 'closed' : 'open', mouth: 'flat', armR: -60}} />)}
      <rect width={1080} height={1920} fill="#0A0A30" opacity={k * 0.45} />
    </Svg>
  );
};
const KM5: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="km5" c={['#3A1A06', '#C2703A', '#F7C27A']} />
    <SunDisc x={300} y={700} r={90} f={f} />
    <rect y={1540} width={1080} height={380} fill="#8A6A3A" />
    {Array.from({length: 8}).map((_, i) => <path key={i} d={`M${((f * 30 + i * 200) % 1400) - 200} ${1000 + i * 60} h-160`} stroke="#FFE2A0" strokeWidth={6} opacity={0.5} strokeLinecap="round" />)}
    <SunRath f={f} kind="horse" run={1.2} />
  </Svg>
);
const KM6: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="km6" c={['#3A1A06', '#C2703A', '#F7C27A']} />
    <SunDisc x={760} y={650} r={120} f={f} />
    <rect y={1700} width={1080} height={220} fill="#8A6A3A" />
    <Steed x={300} y={1760} s={1.3} f={f} run={0.25} droop={1} />
    <Steed x={760} y={1780} s={1.25} f={f + 9} run={0.25} droop={1.2} />
    {[0, 1].map((i) => <ellipse key={i} cx={480 + i * 470} cy={1560 + ((f * 3 + i * 40) % 80)} rx={8} ry={12} fill="#9AD0FF" opacity={0.8} />)}
  </Svg>
);
const KMclose: React.FC<SP> = ({f}) => (
  <CloseUp who="surya" f={f} id="kmclose" c={['#5A2A06', '#E2903A', '#FFE2A0']} pose={{eyes: 'sad', mouth: 'sad'}}>
    <Glow cx={540} cy={1050} r={680} c="#FFC24A" o={0.5} />
  </CloseUp>
);
const KM8: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="km8" c={['#3A6A9A', '#9AC8E8', '#F2E2B0']} />
    <Hills c="#5A7A4A" y={1500} />
    <rect y={1700} width={1080} height={220} fill="#4A6A3A" />
    <Pond x={420} y={1720} s={1.4} f={f} />
    <Steed x={700} y={1770} s={1} f={f} kind="khar" run={0} />
    <Steed x={880} y={1800} s={0.9} f={f + 20} kind="khar" run={0} flip />
  </Svg>
);
const KM9: React.FC<SP> = ({f, dur}) => {
  const t = p(f, dur * 0.2, dur * 0.85);
  return (
    <Svg>
      <Sky id="km9" c={['#3A6A9A', '#9AC8E8', '#F2E2B0']} />
      <Hills c="#5A7A4A" y={1500} />
      <rect y={1700} width={1080} height={220} fill="#4A6A3A" />
      <Pond x={240} y={1760} s={1.1} f={f} />
      <Steed x={130} y={1730} s={0.8} f={f} run={0} drink flip />
      <Steed x={380} y={1740} s={0.8} f={f} run={0} drink />
      <Steed x={lerp(t, 1150, 860)} y={1720} s={0.8} f={f} kind="khar" run={t < 1 ? 0.6 : 0} flip />
      <Chariot x={720} y={1720} f={0} s={0.8} />
      <A who="surya" x={670} y={1620} s={1.3} pose={{eyes: 'open', mouth: 'smile', armR: -120}} />
    </Svg>
  );
};
const KM10: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="km10" c={['#2A3A5A', '#7A8AA8', '#C2B8A0']} />
    <SunDisc x={540} y={700} r={110} f={f * 0.3} dim={0.7} />
    <Hills c="#4A5A4A" y={1450} />
    <SunRath f={f} kind="khar" run={0.35} />
  </Svg>
);
const KM11: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.2, dur * 0.8);
  return (
    <Svg>
      <Sky id="km11" c={['#3A1A06', '#C2703A', '#F7C27A']} />
      <SunDisc x={540} y={720} r={130} f={f} dim={0.7 - k * 0.7} />
      <Rays f={f} cx={540} cy={720} op={0.3 * k} />
      {Array.from({length: 6}).map((_, i) => <g key={i} transform={`translate(${150 + i * 160} ${1150 + Math.sin(f / 10 + i) * 30}) rotate(45)`}><rect x={-34} y={-34} width={68} height={68} fill={i % 2 ? '#E2403A' : '#F2B632'} /><path d="M0 34 q10 60 -10 120" stroke="#F4EFE4" strokeWidth={3} fill="none" /></g>)}
      <Hills c="#6A4A2A" y={1450} />
      <SunRath f={f} kind="horse" run={1} />
    </Svg>
  );
};
const KM12: React.FC<SP> = ({f, dur}) => {
  const t = p(f, 0, dur * 0.8);
  const a = (-90 + lerp(t, 200, 255)) * Math.PI / 180;
  return (
    <Svg>
      <CosmicBG f={f} c="#2A2A6A" />
      <Rashi x={540} y={1150} r={380} f={0} hi={8} />
      <g transform={`translate(${540 + Math.cos(a) * 300} ${1150 + Math.sin(a) * 300})`}><SunDisc x={0} y={0} r={48} f={f} dim={t * 0.6} /></g>
      <A who="brahmin" x={540} y={1800} s={1.6} pose={{eyes: 'open', mouth: 'o', armR: -140}} />
    </Svg>
  );
};
const KM13: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.1, dur * 0.8);
  return (
    <Svg zoom={1 + f * 0.0012} oy={1450}>
      <Sky id="km13" c={['#3A1A06', '#C2703A', '#F7C27A']} />
      <SunDisc x={540} y={760} r={120} f={f} />
      <Waves f={f} y={1680} c="#3A6AA8" />
      <A who="brahmin" x={482} y={1720} s={2.2} pose={{eyes: 'closed', mouth: 'smile', armL: -150, armR: 150}} />
      <g transform="translate(460 1290)"><rect x={-40} y={-30} width={80} height={60} rx={14} fill="#C98A2A" /></g>
      {k > 0 && Array.from({length: 6}).map((_, i) => <ellipse key={i} cx={460 + Math.sin(i) * 14} cy={1330 + ((f * 6 + i * 60) % 350)} rx={7} ry={12} fill="#9AD0FF" opacity={0.8} />)}
      <Diyas f={f} xs={[860]} y={1720} />
    </Svg>
  );
};
const KM14: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="km14" c={['#0a0608', '#2A1438', '#0a0608']} />
    <Glow cx={280} cy={1350} r={340} c="#FFB02E" o={0.3} />
    <Glow cx={800} cy={1350} r={340} c="#9AD0FF" o={0.3} />
    <Steed x={280} y={1700} s={1} f={f} run={0} />
    <Steed x={820} y={1700} s={1} f={f} kind="khar" run={0} flip />
    <SunDisc x={540} y={1050} r={70} f={f} />
  </Svg>
);
export const kharmas: Cfg = {
  id: 'Kharmas', voice: 'kharmas.wav', script: sKm, timings: tKm, pushIn: true,
  hook: 'सूर्य के रथ में घोड़े नहीं, गधे',
  scenes: [[KM1, [0]], [KM2, [1]], [KM3, [2]], [KM4, [3]], [KM5, [4]], [KM6, [5]], [KMclose, [6]], [KM8, [7]], [KM9, [8]], [KM10, [9]], [KM11, [10]], [KM12, [11]], [KM13, [12]], [KM14, [13]], [KM1, [14]]],
  titles: Array.from({length: 15}, () => null),
  fx: {},
  end: END, endScene: EndCard,
};

// ================= MOKSHADA EKADASHI =================
const MK1: React.FC<SP> = ({f}) => (
  <Svg zoom={1.2 - p(f, 0, 40) * 0.16} oy={1350}>
    <Sky id="mk1" c={['#05060f', '#1A1A3A', '#2A2A50']} />
    <Stars n={40} f={f} seed="mk1" h={700} />
    <Dream id="mk1d" cx={620} cy={720} r={290}>
      <Sky id="mk1s" c={['#0a0408', '#2A0A1A', '#4A1020']} />
      <Narak f={f} y={880} />
      <A who="vaikpita" x={598} y={860} s={1.5} pose={{eyes: 'sad', mouth: 'o', armL: -160, armR: 160}} />
    </Dream>
    <rect x={220} y={1320} width={620} height={70} rx={20} fill="#5A3A6A" /><rect x={230} y={1390} width={22} height={90} fill="#3A2A3A" /><rect x={808} y={1390} width={22} height={90} fill="#3A2A3A" /><ellipse cx={300} cy={1300} rx={80} ry={30} fill="#F4EFE4" />
    <A who="vaikhanas" x={670} y={1300} s={1.6} rot={-90} pose={{eyes: 'closed', mouth: 'sad'}} />
  </Svg>
);
const MK2: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.3, dur * 0.9);
  return (
    <Svg>
      <Sky id="mk2" c={['#3A1A06', '#C2703A', '#F7C27A']} />
      <Rays f={f} cx={540} cy={1000} op={0.3 * k} />
      <Glow cx={540} cy={1100} r={460} c="#FFD27A" o={0.4 * k} />
      <A who="vaikpita" x={540} y={lerp(k, 1350, 1060)} s={1.6} o={0.4 + k * 0.6} pose={{eyes: 'closed', mouth: 'smile', armL: -150, armR: 150}} />
      <A who="vaikhanas" x={540} y={1780} s={2} pose={{eyes: 'closed', mouth: 'smile', armL: -30, armR: 30}} />
      <Diyas f={f} xs={[200, 880]} y={1760} />
    </Svg>
  );
};
const MK3: React.FC<SP> = ({f}) => (
  <Svg>
    <PalaceBG tint="#5A2A08" />
    <Glow cx={300} cy={1350} r={420} c="#FFD27A" o={0.35} />
    <A who="krishna" x={367} y={1720} s={2.1} pose={{eyes: 'open', mouth: 'smile', armR: -110, blink: blink(f)}} />
    <A who={{skin: '#D9A877', dhoti: '#F4EFE4', armor: '#E2B04A', crown: 'tall', hair: '#1d1410', beard: '#1d1410', mustache: true, kundal: true, tilak: '#D2322F'}} x={713} y={1730} s={2} flip pose={{eyes: 'open', mouth: 'o'}} />
  </Svg>
);
const MK4: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="mk4" c={['#3A6A9A', '#9AC8E8', '#F2E2B0']} />
    <Rays f={f} cx={540} cy={1100} op={0.2} />
    {[150, 330, 750, 930].map((x, i) => <g key={x}><rect x={x - 70} y={1250 - (i % 2) * 80} width={140} height={500} fill="#E2B04A" /><path d={`M${x - 85} ${1250 - (i % 2) * 80} L${x} ${1130 - (i % 2) * 80} L${x + 85} ${1250 - (i % 2) * 80}Z`} fill="#C2602A" /></g>)}
    <rect y={1720} width={1080} height={200} fill="#8A6A3A" />
    <A who="vaikhanas" x={540} y={1740} s={2.3} pose={{eyes: 'open', mouth: 'smile', armR: -120, blink: blink(f)}} />
  </Svg>
);
const MK5: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.4, dur * 0.85);
  return (
    <Svg>
      <Sky id="mk5" c={['#3A6A9A', '#9AC8E8', '#F2E2B0']} />
      <rect y={1720} width={1080} height={200} fill="#8A6A3A" />
      <A who="brahmin" x={310} y={1740} s={1.8} pose={{eyes: 'open', mouth: 'smile', armR: -100}} />
      <A who="vaikhanas" x={540} y={1740} s={2} pose={{eyes: 'open', mouth: 'smile', blink: blink(f)}} />
      <A who="oldwoman" x={770} y={1750} s={1.7} flip pose={{eyes: 'open', mouth: 'smile', armR: -100}} />
      <rect width={1080} height={1920} fill="#0A0A30" opacity={k * 0.75} />
      <g opacity={k}><Moon x={820} y={600} r={60} /></g>
    </Svg>
  );
};
const MK6: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="mk6" c={['#0a0408', '#2A0A1A', '#4A1020']} />
    <Narak f={f} y={1700} />
    <A who="yama" x={785} y={1650} s={1.8} flip pose={{eyes: 'angry', mouth: 'flat'}} />
    <A who="vaikpita" x={454} y={1680} s={2.2} pose={{eyes: 'sad', mouth: 'o', armL: -150, armR: 150, head: Math.sin(f / 4) * 6}} />
  </Svg>
);
const MKclose: React.FC<SP> = ({f}) => (
  <CloseUp who="vaikhanas" f={f} id="mkclose" c={['#3A1A5A', '#8A5AB8', '#E2A0D0']} pose={{eyes: 'sad', mouth: 'sad'}}>
    <Glow cx={540} cy={1050} r={620} c="#9A7AFF" o={0.35} />
    {[0, 1].map((i) => <ellipse key={i} cx={505 + i * 70} cy={1060 + ((f * 2 + i * 30) % 60)} rx={7} ry={11} fill="#9AD0FF" opacity={0.85} />)}
  </CloseUp>
);
const MK8: React.FC<SP> = ({f, dur}) => {
  const t = p(f, 0, dur * 0.7);
  return (
    <Svg>
      <Sky id="mk8" c={['#3A6A9A', '#9AC8E8', '#F2E2B0']} />
      <Peaks y={1450} />
      <path d="M760 1720 L860 1560 L960 1720Z" fill="#B8862E" /><path d="M780 1720 L860 1590 L940 1720Z" fill="#8A5A1C" />
      <A who="sadhu" x={770} y={1760} s={1.6} flip pose={{eyes: 'closed', mouth: 'smile'}} />
      <A who="vaikhanas" x={lerp(t, 100, 440)} y={1760} s={2} pose={{eyes: 'sad', mouth: 'flat', legL: t < 1 ? Math.sin(f / 5) * 12 : 0, legR: t < 1 ? -Math.sin(f / 5) * 12 : 0}} />
    </Svg>
  );
};
const MK9: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="mk9" c={['#05060f', '#1A1A3A', '#2A2A50']} />
    <Glow cx={540} cy={1350} r={460} c="#9AD0FF" o={0.35} />
    {[260, 340, 420].map((r, i) => <circle key={r} cx={540} cy={1300} r={r} fill="none" stroke="#9AD0FF" strokeWidth={4} strokeDasharray="18 16" opacity={0.5 - i * 0.12} transform={`rotate(${f * (i % 2 ? -1 : 1)} 540 1300)`} />)}
    <Dream id="mk9d" cx={540} cy={760} r={210}>
      <Sky id="mk9s" c={['#0a0408', '#2A0A1A', '#4A1020']} />
      <A who="vaikpita" x={540} y={900} s={1.1} pose={{eyes: 'down', mouth: 'flat', armR: -60}} />
      <A who="oldwoman" x={641} y={900} s={1} flip pose={{eyes: 'sad', mouth: 'sad'}} />
    </Dream>
    <A who="sadhu" x={540} y={1740} s={2.3} pose={{eyes: 'closed', mouth: 'flat', armL: -40, armR: 40}} />
  </Svg>
);
const MK10: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="mk10" c={['#3A1A06', '#C2703A', '#F7C27A']} />
    <Moon x={540} y={760} r={90} />
    <Rays f={f} cx={540} cy={760} op={0.22} />
    <A who="sadhu" x={367} y={1740} s={2.1} pose={{eyes: 'open', mouth: 'smile', armR: -140, blink: blink(f)}} />
    <A who="vaikhanas" x={720} y={1760} s={2} flip pose={{eyes: 'open', mouth: 'o', armL: -70, armR: 70}} />
  </Svg>
);
const MK11: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.4, dur * 0.9);
  return (
    <Svg zoom={1 + f * 0.0012} oy={1450}>
      <Sky id="mk11" c={['#1A0E06', '#5A3A14', '#C2903A']} />
      <Glow cx={540} cy={1350} r={460} c="#FFD27A" o={0.35} />
      <A who="vishnu" x={540} y={1060} s={1.1} o={0.6} pose={{eyes: 'open', mouth: 'smile'}} />
      <A who="vaikhanas" x={540} y={1760} s={2.1} pose={{eyes: 'closed', mouth: 'smile', armL: -150, armR: 150}} />
      <A who="queen" x={317} y={1760} s={1.8} pose={{eyes: 'closed', mouth: 'smile', armL: -60, armR: 60}} />
      <A who="nachiketa" x={763} y={1780} s={1.5} flip pose={{eyes: 'closed', mouth: 'smile', armL: -60, armR: 60}} />
      {k > 0 && Array.from({length: 10}).map((_, i) => { const t = ((f * 0.02 + i / 10) % 1); return <circle key={i} cx={540 + Math.sin(i * 2.3) * 120} cy={1350 - t * 600} r={10} fill="#F7D27A" opacity={(1 - t) * k} />; })}
    </Svg>
  );
};
const MK12: React.FC<SP> = ({f, dur}) => {
  const t = p(f, dur * 0.2, dur * 0.95);
  return (
    <Svg>
      <Sky id="mk12" c={['#3A6A9A', '#9AC8E8', '#F2E2B0']} />
      <Rays f={f} cx={540} cy={500} op={0.35} />
      <Glow cx={540} cy={600} r={500} c="#FFF3B0" o={0.5} />
      <A who="vaikpita" x={lerp(t, 640, 600)} y={lerp(t, 1500, 1000)} s={1.6} o={1 - t * 0.4} pose={{eyes: 'closed', mouth: 'smile', armR: -150}} />
      <A who="vaikhanas" x={410} y={1780} s={2} pose={{eyes: 'open', mouth: 'smile', armL: -160, armR: 160}} />
      <Petals f={f} />
    </Svg>
  );
};
const MK13: React.FC<SP> = ({f}) => (
  <Svg zoom={1 + f * 0.0012} oy={1450}>
    <Sky id="mk13" c={['#1A0E06', '#5A3A14', '#C2903A']} />
    <Glow cx={540} cy={1300} r={460} c="#FFD27A" o={0.35} />
    <A who="krishna" x={540} y={1100} s={1.2} o={0.6} pose={{eyes: 'open', mouth: 'smile', armR: -120}} />
    <A who="brahmin" x={540} y={1760} s={2.1} pose={{eyes: 'closed', mouth: 'smile', armL: -60, armR: 60}} />
    <g transform="translate(540 1690) scale(0.8)"><rect x={-150} y={-90} width={300} height={100} rx={10} fill="#C2262E" /><rect x={-140} y={-80} width={280} height={80} fill="#F2DDA8" /></g>
    <Diyas f={f} xs={[160, 920]} y={1760} />
  </Svg>
);
const MK14: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="mk14" c={['#0a0608', '#2A1438', '#0a0608']} />
    <Glow cx={280} cy={1350} r={340} c="#FFB02E" o={0.3} />
    <Glow cx={800} cy={1350} r={340} c="#9AD0FF" o={0.3} />
    <A who="brahmin" x={353} y={1700} s={2} pose={{eyes: 'closed', mouth: 'smile', armL: -150, armR: 150}} />
    <g transform="translate(280 1300) scale(1.4)"><Diya flame={1} t={f} /></g>
    <A who="vaikhanas" x={727} y={1700} s={2} flip pose={{eyes: 'open', mouth: 'smile', armR: -110, blink: blink(f)}} />
  </Svg>
);
export const mokshada: Cfg = {
  id: 'Mokshada', voice: 'mokshada.wav', script: sMk, timings: tMk, pushIn: true,
  hook: 'पिता नरक में, एक व्रत से मुक्ति',
  scenes: [[MK1, [0]], [MK2, [1]], [MK3, [2]], [MK4, [3]], [MK5, [4]], [MK6, [5]], [MKclose, [6]], [MK8, [7]], [MK9, [8]], [MK10, [9]], [MK11, [10]], [MK12, [11]], [MK13, [12]], [MK14, [13]], [MK1, [14]]],
  titles: Array.from({length: 15}, () => null),
  fx: {},
  end: END, endScene: EndCard,
};

