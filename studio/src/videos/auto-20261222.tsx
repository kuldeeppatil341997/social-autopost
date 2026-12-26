import React from 'react';
import sBh from '../../videos/bheemhanuman/script.json';
import tBh from '../../videos/bheemhanuman/timings.json';
import sKt from '../../videos/ketaki/script.json';
import tKt from '../../videos/ketaki/timings.json';
import sSp from '../../videos/saphala/script.json';
import tSp from '../../videos/saphala/timings.json';
import {A, blink, CosmicBG, EndCard, Flash, ForestBG, Glow, Hills, lerp, p, PalaceBG, Peaks, Place, Rays, Sky, Stars, Svg} from '../kit';
import {Vanar} from '../chars';
import type {Pose} from '../chars';
import type {Look} from '../people';
import {CloseUp, Moon, Scroll} from './batch5';
import {Diyas, Shivling} from './auto-20261204';
import type {SP} from '../scenes';
import type {Cfg} from '../engine';

const END = {pill: 'कालचित्र', title: 'ऐसी ही\nअनसुनी कथाएँ', sub: 'फॉलो करें @kaalchitra.verse'};
const WARM: string[] = ['#3A1A06', '#C2703A', '#F7C27A'];
const NIGHT: string[] = ['#05060f', '#1A1A3A', '#2A2A50'];
const BRIGHT: [string, string, string] = ['#7A2A06', '#F2803A', '#FFE2A0'];

// ---------- shared props ----------
const Ground: React.FC<{c?: string; y?: number}> = ({c = '#5A4A3A', y = 1700}) => <rect x={-200} y={y} width={1480} height={420} fill={c} />;
const Sparkle: React.FC<{f: number; cx: number; cy: number; r?: number; o?: number; c?: string}> = ({f, cx, cy, r = 200, o = 1, c = '#FFE9A0'}) => (
  <g opacity={o}>{Array.from({length: 16}).map((_, i) => { const a = i * 2.2 + f / 20; const rr = r * (0.3 + ((i * 41) % 70) / 100); return <circle key={i} cx={cx + Math.cos(a) * rr} cy={cy + Math.sin(a) * rr - (f % 40)} r={5 + (i % 3) * 3} fill={c} opacity={0.8} />; })}</g>
);
const mix = (t: number, a: string, b: string) => {
  const h = (s: string, i: number) => parseInt(s.slice(1 + i * 2, 3 + i * 2), 16);
  return '#' + [0, 1, 2].map((i) => Math.round(lerp(Math.max(0, Math.min(1, t)), h(a, i), h(b, i))).toString(16).padStart(2, '0')).join('');
};

// ================= BHEEM & HANUMAN =================
const OLD_FUR = '#9A8F86';
const FUR = '#C0602B';
// Hanuman; old = grey disguise without crown.
const Hanu: React.FC<{x: number; y: number; s?: number; flip?: boolean; rot?: number; pose?: Pose; gada?: boolean; o?: number; old?: number}> = ({x, y, s = 2.4, flip, rot, pose, gada = false, o, old = 1}) => (
  <Place x={x} y={y} s={s} flip={flip} rot={rot} o={o}><Vanar kind="hanuman" kid={old > 0.5} prop={gada ? 'gada' : 'none'} pose={pose} furC={mix(1 - old, OLD_FUR, FUR)} /></Place>
);
// Long tail lying across the path, from (x0, y0) to the left end x1.
const Tail: React.FC<{x0: number; y0: number; x1: number; y?: number; c?: string; lift?: number; f?: number}> = ({x0, y0, x1, y = 1650, c = OLD_FUR, lift = 0, f = 0}) => {
  const w = Math.sin(f / 10) * 6;
  const mid = (x0 + x1) / 2;
  return (
    <g>
      <path d={`M${x0} ${y0} Q${x0 - 40} ${y} ${mid} ${y - lift + w} T${x1} ${y - 10}`} stroke="#4A4038" strokeWidth={50} fill="none" strokeLinecap="round" />
      <path d={`M${x0} ${y0} Q${x0 - 40} ${y} ${mid} ${y - lift + w} T${x1} ${y - 10}`} stroke={c} strokeWidth={40} fill="none" strokeLinecap="round" />
      <path d={`M${x1} ${y - 10} q-50 -10 -40 -60 q20 -30 46 -6`} stroke={c} strokeWidth={30} fill="none" strokeLinecap="round" />
    </g>
  );
};
const Banana: React.FC<{x: number; y?: number; s?: number; f?: number}> = ({x, y = 1720, s = 1, f = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-18 0 L-12 -420 H12 L18 0Z" fill="#7A8A3A" />
    {[-60, -25, 15, 55].map((a, i) => <path key={i} d="M0 -420 Q120 -470 230 -400 Q120 -420 0 -400Z" fill={i % 2 ? '#4E9A3A' : '#3E8A2E'} transform={`rotate(${a + Math.sin(f / 15 + i) * 3} 0 -420) ${i % 2 ? 'scale(-1 1)' : ''}`} />)}
    <g transform="translate(14 -330)">{[0, 1, 2].map((i) => <path key={i} d={`M0 ${i * 22} q30 6 40 -20`} stroke="#E8C83A" strokeWidth={12} fill="none" strokeLinecap="round" />)}</g>
  </g>
);
const Lotus: React.FC<{x: number; y: number; s?: number; c?: string; o?: number; rot?: number}> = ({x, y, s = 1, c = '#F2C24A', o = 1, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <Glow cx={0} cy={-30} r={110} c="#FFE27A" o={0.6} />
    {[-60, -30, 0, 30, 60].map((a) => <path key={a} d="M0 0 Q-26 -50 0 -90 Q26 -50 0 0Z" fill={c} stroke="#B8862E" strokeWidth={3} transform={`rotate(${a})`} />)}
    <circle cx={0} cy={-8} r={12} fill="#FFF3B0" />
  </g>
);
const Elephant: React.FC<{x: number; y: number; s?: number; o?: number; f?: number}> = ({x, y, s = 1, o = 1, f = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    {[-60, -20, 30, 70].map((lx, i) => <rect key={lx} x={lx - 16} y={-80 + (i % 2 ? Math.sin(f / 5) * 4 : 0)} width={32} height={80} rx={8} fill="#6A6A7A" />)}
    <ellipse cx={0} cy={-120} rx={110} ry={70} fill="#7A7A8A" />
    <circle cx={110} cy={-150} r={50} fill="#7A7A8A" />
    <ellipse cx={86} cy={-150} rx={34} ry={44} fill="#6A6A7A" />
    <path d={`M150 -140 Q${170 + Math.sin(f / 8) * 10} -60 140 -20`} stroke="#7A7A8A" strokeWidth={18} fill="none" strokeLinecap="round" />
    <circle cx={124} cy={-160} r={5} fill="#111" />
  </g>
);
const Drops: React.FC<{f: number; cx: number; cy: number; n?: number}> = ({f, cx, cy, n = 4}) => (
  <g>{Array.from({length: n}).map((_, i) => { const t = ((f + i * 9) % 30) / 30; return <ellipse key={i} cx={cx + (i - n / 2) * 30} cy={cy + t * 90} rx={7} ry={11} fill="#BFE6FF" opacity={1 - t} />; })}</g>
);
const BanaBG: React.FC<{f: number}> = ({f}) => (
  <g>
    <Sky id="bhban" c={WARM} /><Rays f={f} cx={540} cy={1000} op={0.18} /><Hills c="#5A7A3A" y={1560} /><Ground c="#6A5A34" y={1720} />
    <Banana x={130} s={1.1} f={f} /><Banana x={950} s={1.15} f={f + 20} />
  </g>
);
const bheemStrain = (f: number, k: number): Pose & {eyes: string; mouth: string} => ({eyes: 'angry', mouth: 'grit', armL: 40 + Math.sin(f / 2) * 4, armR: -40 - Math.sin(f / 2) * 4, legL: 20, legR: -20, head: 6 * k});
const BH1: React.FC<SP> = ({f}) => (
  <Svg zoom={1.1 - p(f, 0, 40) * 0.1} oy={1400} shake={f % 24 < 3 ? f : 0}>
    <BanaBG f={f} />
    <A who="bheem" x={400} y={1640} s={2.8} rot={8} pose={bheemStrain(f, 1)} />
    <Tail x0={720} y0={1660} x1={210} f={f} lift={Math.abs(Math.sin(f / 3)) * 8} />
    <Drops f={f} cx={420} cy={1180} />
    <Hanu x={740} y={1700} s={2.4} flip pose={{eyes: 'closed', mouth: 'smile', armL: 20, armR: -20}} />
  </Svg>
);
const BH2: React.FC<SP> = ({f, dur}) => {
  const t = p(f, 0, dur * 0.8);
  return (
    <Svg>
      <ForestBG f={f} />
      <Lotus x={lerp(t, 900, 560)} y={lerp(t, 900, 1180) + Math.sin(f / 8) * 30} s={1.1} rot={Math.sin(f / 10) * 15} />
      <A who="draupadi" x={390} y={1680} s={2.6} pose={{eyes: 'open', mouth: 'smile', armR: -110, armL: 20, head: -6, blink: blink(f)}} />
      <A who="bheem" x={720} y={1660} s={2.6} flip prop="mace" pose={{eyes: 'open', mouth: 'smile', armR: -30, blink: blink(f, 30)}} />
    </Svg>
  );
};
const BH3: React.FC<SP> = ({f, dur}) => {
  const t = p(f, 0, dur);
  return (
    <Svg>
      <Sky id="bh3" c={['#2A2152', '#6E4478', '#F0A86E']} /><Peaks y={1500} /><Ground c="#6A5A4A" y={1720} />
      <Lotus x={760} y={760} s={0.7} />
      {[0, 1, 2].map((i) => <ellipse key={i} cx={lerp(t, 300, 640) - 160 - i * 70} cy={1730} rx={50 - i * 10} ry={16} fill="#C9B8A0" opacity={0.5 - i * 0.12} />)}
      <A who="bheem" x={lerp(t, 320, 640)} y={1650} s={2.9} prop="mace" rot={6} pose={{eyes: 'angry', mouth: 'grit', armR: -120, armL: 50 + Math.sin(f / 3) * 30, legL: Math.sin(f / 2.5) * 32, legR: -Math.sin(f / 2.5) * 32}} />
    </Svg>
  );
};
const BH4: React.FC<SP> = ({f}) => (
  <Svg>
    <BanaBG f={f} />
    <Tail x0={640} y0={1660} x1={200} f={f} />
    <Hanu x={660} y={1700} s={2.8} flip pose={{eyes: 'closed', mouth: 'smile', armL: 20, armR: -20, head: Math.sin(f / 20) * 4}} />
  </Svg>
);
const BH5: React.FC<SP> = ({f}) => (
  <Svg shake={f % 30 < 3 ? f : 0}>
    <BanaBG f={f} />
    <Glow cx={380} cy={1300} r={340} c="#FF6A3A" o={0.35} />
    <Tail x0={720} y0={1660} x1={520} f={f} />
    <A who="bheem" x={370} y={1650} s={2.9} prop="mace" pose={{eyes: 'angry', mouth: 'o', armR: -160 + Math.sin(f / 4) * 8, armL: 30, blink: false}} />
    <Hanu x={740} y={1700} s={2.4} flip pose={{eyes: 'closed', mouth: 'smile', armL: 20, armR: -20}} />
  </Svg>
);
const BH6: React.FC<SP> = ({f}) => (
  <Svg>
    <BanaBG f={f} />
    <Glow cx={540} cy={1300} r={380} c="#FFE27A" o={0.3} />
    <Tail x0={580} y0={1660} x1={180} f={f * 2} lift={Math.sin(f / 6) * 20} />
    <Hanu x={560} y={1700} s={3.0} pose={{eyes: 'open', mouth: 'smile', armR: -70, armL: 20, head: -6, blink: blink(f)}} />
  </Svg>
);
const BH7: React.FC<SP> = ({f, dur}) => {
  const k = p(f, 0, dur * 0.4);
  return (
    <Svg>
      <BanaBG f={f} />
      <A who="bheem" x={420} y={1640} s={2.8} prop="mace" rot={k * 6} pose={{eyes: k > 0.9 ? 'shock' : 'open', mouth: k > 0.9 ? 'o' : 'laugh', armR: -10, armL: lerp(k, 20, 50), legL: 15, legR: -15, blink: blink(f)}} />
      <Tail x0={760} y0={1660} x1={250} f={f} lift={k * 10} />
      <Hanu x={780} y={1700} s={2.2} flip pose={{eyes: 'closed', mouth: 'smile', armL: 20, armR: -20}} />
    </Svg>
  );
};
const BH8: React.FC<SP> = ({f, dur}) => {
  const k = p(f, 0, dur * 0.8);
  const red: Look = {skin: mix(k, '#C98A5A', '#D2503A'), torso: mix(k, '#C98A5A', '#D2503A'), dhoti: '#7A1E22', sash: '#EBB43C', crown: 'mukut', hair: '#1d1410', bulk: 1.3, mustache: true};
  return (
    <Svg shake={f % 12 < 3 ? f : 0}>
      <BanaBG f={f} />
      <A who={red} x={540} y={1640} s={3.0} rot={10} pose={bheemStrain(f, 1)} />
      <Tail x0={980} y0={1660} x1={140} f={f} lift={Math.abs(Math.sin(f / 2)) * 6} />
      <Drops f={f} cx={560} cy={1150} n={6} />
    </Svg>
  );
};
const BH9: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="bh9" c={['#2A2152', '#6E4478', '#C9707A', '#F0A86E']} /><Hills c="#4A3A5A" y={1560} /><Ground c="#5A4A3A" y={1720} />
    {[150, 380, 700, 930].map((x, i) => <Elephant key={x} x={x} y={1560} s={0.9} o={0.55} f={f + i * 10} />)}
    <Glow cx={540} cy={1300} r={420} c="#FFD27A" o={0.35} />
    <Tail x0={1100} y0={1700} x1={-40} f={f} />
    <A who="bheem" x={540} y={1640} s={3.0} prop="mace" pose={{eyes: 'sad', mouth: 'flat', armR: -30, armL: 20, blink: blink(f)}} />
  </Svg>
);
const BH10: React.FC<SP> = ({f, dur}) => {
  const k = p(f, 0, dur * 0.5);
  return (
    <Svg>
      <BanaBG f={f} />
      <Glow cx={740} cy={1300} r={360} c="#FFE27A" o={0.25 + k * 0.25} />
      <Tail x0={780} y0={1660} x1={560} f={f} />
      <A who="bheem" x={380} y={1650 + k * 30} s={2.8} pose={{eyes: 'down', mouth: 'flat', head: 14 * k, armL: lerp(k, 20, 120), armR: lerp(k, -20, -120)}} />
      <Hanu x={760} y={1700} s={2.5} flip pose={{eyes: 'open', mouth: 'smile', armL: 20, armR: -50, blink: blink(f)}} />
    </Svg>
  );
};
const BHclose: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.1, dur * 0.5);
  const s = 5.2 + f * 0.002;
  return (
    <Svg voff={220}>
      <Sky id="bhclose" c={BRIGHT} />
      <Rays f={f} cx={540} cy={1050} op={0.3} />
      <Glow cx={540} cy={1050} r={700} c="#FFD27A" o={0.55} />
      <Sparkle f={f} cx={540} cy={1050} r={480} />
      <defs><clipPath id="bhclosec"><circle cx={540} cy={1050} r={330} /></clipPath></defs>
      <circle cx={540} cy={1050} r={330} fill="#1A0E0A" />
      <g clipPath="url(#bhclosec)"><Glow cx={540} cy={1050} r={330} c="#FFB06A" o={0.5} /><Hanu x={540} y={1050 + 150 * s} s={s} old={1 - k} pose={{eyes: 'open', mouth: 'smile', blink: blink(f)}} /></g>
      <circle cx={540} cy={1050} r={330} fill="none" stroke="#F0C25A" strokeWidth={14} />
      <circle cx={540} cy={1050} r={352} fill="none" stroke="#F0C25A" strokeWidth={3} opacity={0.6} />
      <Flash t={p(f, dur * 0.2, dur * 0.4)} c="#FFF3C0" />
    </Svg>
  );
};
const BH12: React.FC<SP> = ({f}) => <Scroll f={f} id="bh12" />;
const BH13: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="bh13" c={WARM} /><Rays f={f} cx={540} cy={1100} op={0.3} /><Hills c="#7A4A2A" y={1600} /><Ground c="#7A3A22" y={1720} />
    <Glow cx={540} cy={1250} r={460} c="#FF9A3A" o={0.5} />
    <Hanu x={540} y={1700} s={3.0} old={0} gada pose={{eyes: 'open', mouth: 'smile', armL: 30, armR: -50, blink: blink(f)}} />
    <Diyas f={f} xs={[180, 900]} y={1770} />
  </Svg>
);
const BH14: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="bh14" c={NIGHT} /><Stars n={40} f={f} seed="bh14" h={1000} /><Ground c="#1E1A38" />
    <Glow cx={330} cy={1300} r={300} c="#FF6A3A" o={0.4} /><Glow cx={760} cy={1300} r={300} c="#FFE27A" o={0.4} />
    <A who="bheem" x={340} y={1650} s={2.5} prop="mace" pose={{eyes: 'open', mouth: 'grit', armR: -150, armL: 30, blink: blink(f)}} />
    <Hanu x={750} y={1700} s={2.5} flip old={0} pose={{eyes: 'closed', mouth: 'smile', armL: 110, armR: -110}} />
  </Svg>
);
export const bheemhanuman: Cfg = {
  id: 'BheemHanuman', voice: 'bheemhanuman.wav', script: sBh, timings: tBh, pushIn: true,
  hook: 'महाभारत का सबसे ताकतवर योद्धा एक पूँछ नहीं हिला पाया',
  scenes: [[BH1, [0]], [BH2, [1]], [BH3, [2]], [BH4, [3]], [BH5, [4]], [BH6, [5]], [BH7, [6]], [BH8, [7]], [BH9, [8]], [BH10, [9]], [BHclose, [10]], [BH12, [11]], [BH13, [12]], [BH14, [13]], [BH1, [14]]],
  titles: Array.from({length: 15}, () => null),
  fx: {},
  end: END, endScene: EndCard,
};

// ================= KETAKI =================
// Ketaki (screwpine) flower: long cream bracts.
const Ketaki: React.FC<{x: number; y: number; s?: number; rot?: number; o?: number; glow?: string}> = ({x, y, s = 1, rot = 0, o = 1, glow = '#FFF3B0'}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <Glow cx={0} cy={-60} r={140} c={glow} o={0.5} />
    {[-28, -12, 6, 22].map((a, i) => <path key={a} d="M0 0 Q-26 -80 0 -170 Q26 -80 0 0Z" fill={i % 2 ? '#F4ECC8' : '#E8DC9A'} stroke="#B8A85A" strokeWidth={3} transform={`rotate(${a})`} />)}
    <path d="M0 0 Q-8 -60 0 -110 Q8 -60 0 0Z" fill="#F2C24A" />
    <rect x={-6} y={0} width={12} height={40} rx={5} fill="#5A8A3A" />
  </g>
);
const KetakiBush: React.FC<{x: number; y?: number; s?: number; f: number}> = ({x, y = 1720, s = 1, f}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({length: 11}).map((_, i) => <path key={i} d="M0 0 Q20 -200 10 -380" stroke={i % 2 ? '#3E8A3A' : '#2E6A2E'} strokeWidth={22} fill="none" strokeLinecap="round" transform={`rotate(${-50 + i * 10 + Math.sin(f / 18 + i) * 3})`} />)}
    <Ketaki x={-60} y={-260} s={0.8} rot={-14} /><Ketaki x={70} y={-300} s={0.9} rot={12} /><Ketaki x={0} y={-360} s={1} />
  </g>
);
const Scent: React.FC<{f: number; cx: number; cy: number; o?: number}> = ({f, cx, cy, o = 1}) => (
  <g opacity={o}>{[0, 1, 2, 3, 4].map((i) => { const t = ((f + i * 18) % 90) / 90; return <path key={i} d={`M${cx + (i - 2) * 90} ${cy - t * 500} q30 -40 0 -80 q-30 -40 0 -80`} stroke="#FFF3C0" strokeWidth={8} fill="none" strokeLinecap="round" opacity={Math.sin(t * Math.PI) * 0.8} />; })}</g>
);
// Endless column of fire, centred at x, between y0 (top) and y1 (bottom).
const Stambh: React.FC<{f: number; x?: number; w?: number; y0?: number; y1?: number; k?: number}> = ({f, x = 540, w = 200, y0 = -200, y1 = 2100, k = 1}) => {
  const top = lerp(k, 1720, y0);
  return (
    <g>
      <Glow cx={x} cy={1100} r={w * 2.6} c="#FF8A2A" o={0.45 * k} />
      <rect x={x - w / 2} y={top} width={w} height={y1 - top} fill="#FF7A1A" />
      <rect x={x - w * 0.3} y={top} width={w * 0.6} height={y1 - top} fill="#FFB43A" />
      <rect x={x - w * 0.12} y={top} width={w * 0.24} height={y1 - top} fill="#FFF0A0" />
      {Array.from({length: 18}).map((_, i) => { const yy = top + (((f * 14 + i * 137) % 2200)); return yy < y1 ? <path key={i} d={`M${x + (i % 2 ? w / 2 : -w / 2)} ${yy} q${i % 2 ? 40 : -40} -30 ${i % 2 ? 10 : -10} -80`} stroke="#FFB02E" strokeWidth={14} fill="none" strokeLinecap="round" /> : null; })}
    </g>
  );
};
const Varaha: React.FC<{x: number; y: number; s?: number; rot?: number; f?: number}> = ({x, y, s = 1, rot = 0, f = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <Glow cx={0} cy={-60} r={220} c="#9AD0FF" o={0.5} />
    {[-60, -20, 30, 70].map((lx, i) => <rect key={lx} x={lx - 14} y={-50 + (i % 2 ? Math.sin(f / 3) * 6 : 0)} width={28} height={56} rx={8} fill="#2E4A8A" />)}
    <ellipse cx={0} cy={-90} rx={110} ry={62} fill="#3A63C8" />
    <ellipse cx={104} cy={-104} rx={52} ry={42} fill="#3A63C8" />
    <rect x={140} y={-110} width={34} height={30} rx={10} fill="#5A7AD8" />
    <path d="M136 -82 q24 4 30 -24" stroke="#F4EFE4" strokeWidth={8} fill="none" strokeLinecap="round" />
    <path d="M84 -144 l10 -30 l14 26Z" fill="#2E4A8A" />
    <circle cx={112} cy={-118} r={6} fill="#111" />
    <path d="M-40 -150 h80 l-10 -30 l-20 16 l-10 -24 l-10 24 l-20 -16Z" fill="#EBB43C" transform="translate(100 0) scale(0.6)" />
  </g>
);
const Hans: React.FC<{x: number; y: number; s?: number; f?: number; rot?: number}> = ({x, y, s = 1, f = 0, rot = 0}) => {
  const wg = Math.sin(f / 3) * 30;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Glow cx={0} cy={0} r={200} c="#FFF3C0" o={0.4} />
      <path d={`M-20 -10 Q-120 ${-90 - wg} -200 ${-40 - wg} Q-100 -20 -20 10Z`} fill="#F4F2EA" stroke="#C9C2B0" strokeWidth={3} />
      <ellipse cx={0} cy={0} rx={90} ry={44} fill="#FAF8F0" />
      <path d={`M-10 0 Q80 ${-60 - wg} 180 ${-30 - wg} Q90 10 10 20Z`} fill="#F4F2EA" stroke="#C9C2B0" strokeWidth={3} />
      <path d="M70 -10 Q110 -40 100 -110" stroke="#FAF8F0" strokeWidth={22} fill="none" strokeLinecap="round" />
      <circle cx={102} cy={-116} r={22} fill="#FAF8F0" /><path d="M120 -116 l30 8 l-30 6Z" fill="#F2A93A" /><circle cx={108} cy={-120} r={4} fill="#111" />
    </g>
  );
};
const KT1: React.FC<SP> = ({f, dur}) => {
  const k = p(f, 0, dur * 0.4);
  const back = p(f, dur * 0.4, dur * 0.9);
  return (
    <Svg zoom={1.1 - p(f, 0, 40) * 0.1} oy={1400} shake={back > 0 && back < 0.2 ? f : 0}>
      <Sky id="kt1" c={NIGHT} /><Stars n={40} f={f} seed="kt1" h={900} /><Moon x={800} y={640} r={60} /><Ground c="#2A2438" y={1720} />
      <Glow cx={540} cy={1400} r={420} c="#9AD0FF" o={0.35} />
      <A who="shiv" x={540} y={1500} s={2.2} o={0.35} pose={{eyes: 'angry', mouth: 'flat', armR: -110, armL: 20}} />
      <Shivling x={540} y={1760} s={1.3} />
      <Ketaki x={back > 0 ? lerp(back, 560, 880) : 560} y={back > 0 ? lerp(back, 1300, 1600) - Math.sin(back * Math.PI) * 300 : lerp(k, 700, 1300)} s={1.1} rot={back * 160} />
      {back > 0 && <Glow cx={540} cy={1350} r={200} c="#FF5A3A" o={0.6 * (1 - back)} />}
    </Svg>
  );
};
const KT2: React.FC<SP> = ({f}) => (
  <Svg>
    <ForestBG f={f} />
    <Glow cx={540} cy={1300} r={420} c="#FFF3B0" o={0.35} />
    <KetakiBush x={540} y={1740} s={1.6} f={f} />
    <Scent f={f} cx={540} cy={1200} />
  </Svg>
);
const KT3: React.FC<SP> = ({f}) => (
  <Svg>
    <CosmicBG f={f} c="#2A1A5A" />
    <Ground c="#2A2048" y={1720} />
    <A who="brahma" x={380} y={1660} s={2.7} pose={{eyes: 'angry', mouth: 'o', armR: -130 + Math.sin(f / 4) * 15, armL: 20, blink: blink(f)}} />
    <A who="vishnu" x={700} y={1660} s={2.7} flip pose={{eyes: 'angry', mouth: 'grit', armR: -110 + Math.sin(f / 4 + 1) * 15, armL: 20, blink: blink(f, 30)}} />
  </Svg>
);
const KT4: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.1, dur * 0.6);
  return (
    <Svg shake={k > 0 && k < 1 ? f : 0}>
      <CosmicBG f={f} c="#2A1A5A" />
      <Ground c="#2A2048" y={1720} />
      <Stambh f={f} k={k} />
      <A who="brahma" x={350} y={1660} s={2.3} pose={{eyes: k > 0.3 ? 'shock' : 'angry', mouth: 'o', armR: -60, armL: 60}} />
      <A who="vishnu" x={770} y={1660} s={2.3} flip pose={{eyes: k > 0.3 ? 'shock' : 'angry', mouth: 'o', armR: -60, armL: 60}} />
    </Svg>
  );
};
const KT5: React.FC<SP> = ({f}) => (
  <Svg>
    <CosmicBG f={f} c="#3A1A4A" />
    <Ground c="#2A2048" y={1720} />
    <Stambh f={f} />
    <A who="brahma" x={320} y={1660} s={2.3} pose={{eyes: 'open', mouth: 'flat', armR: -150, armL: 20, blink: blink(f)}} />
    <A who="vishnu" x={770} y={1660} s={2.3} flip pose={{eyes: 'open', mouth: 'smile', armR: -150, armL: 20, blink: blink(f, 30)}} />
  </Svg>
);
const KT6: React.FC<SP> = ({f, dur}) => {
  const t = p(f, 0, dur);
  return (
    <Svg>
      <CosmicBG f={f} c="#1A2A5A" />
      <rect x={-200} y={1500} width={1480} height={600} fill="#3A2A20" />
      <Stambh f={f} w={160} />
      <Hans x={330} y={lerp(t, 1250, 900)} s={1.2} f={f} rot={-20} />
      <Varaha x={700} y={lerp(t, 1520, 1660)} s={1.3} f={f} rot={25} />
    </Svg>
  );
};
const KT7: React.FC<SP> = ({f, dur}) => {
  const t = p(f, 0, dur * 0.7);
  return (
    <Svg>
      <CosmicBG f={f} c="#2A1A5A" />
      <Stambh f={f} x={180} w={160} />
      <Place x={600} y={1640 + Math.sin(f / 10) * 20} s={1}><A who="brahma" x={0} y={0} s={2.7} pose={{eyes: t > 0.8 ? 'shock' : 'open', mouth: 'o', armR: -100, armL: 30, blink: blink(f)}} /></Place>
      <Ketaki x={lerp(t, 760, 700)} y={lerp(t, 500, 1180)} s={1.1} rot={Math.sin(f / 6) * 25} />
    </Svg>
  );
};
const KT8: React.FC<SP> = ({f}) => (
  <Svg>
    <CosmicBG f={f} c="#3A1A3A" />
    <Stambh f={f} x={120} w={140} />
    <Glow cx={700} cy={1150} r={240} c="#C9B8FF" o={0.4} />
    <A who="brahma" x={430} y={1660} s={2.8} pose={{eyes: 'open', mouth: 'smile', head: 10, armR: -70 + Math.sin(f / 6) * 8, armL: 20, blink: blink(f)}} />
    <Ketaki x={720} y={1240 + Math.sin(f / 8) * 15} s={1.3} rot={-10} />
  </Svg>
);
const KT9: React.FC<SP> = ({f}) => (
  <Svg>
    <CosmicBG f={f} c="#2A1A5A" />
    <Ground c="#2A2048" y={1720} />
    <Stambh f={f} x={540} w={90} />
    <A who="vishnu" x={380} y={1660} s={2.4} pose={{eyes: 'closed', mouth: 'smile', armL: 110, armR: -110}} />
    <A who="brahma" x={710} y={1660} s={2.4} flip pose={{eyes: 'open', mouth: 'smile', armR: -120, armL: 20, blink: blink(f)}} />
    <Ketaki x={820} y={1230} s={0.9} rot={Math.sin(f / 5) * 15} />
  </Svg>
);
const KT10: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.1, dur * 0.5);
  return (
    <Svg shake={k > 0 && k < 0.6 ? f : 0}>
      <CosmicBG f={f} c="#3A1A2A" />
      <Ground c="#2A2048" y={1720} />
      <Stambh f={f} w={lerp(k, 200, 700)} />
      <Glow cx={540} cy={1250} r={500} c="#FFF3C0" o={0.6 * k} />
      <A who="shiv" x={540} y={1660} s={3.0} o={k} prop="trishul" pose={{eyes: 'angry', mouth: 'flat', armR: -30, armL: 30}} />
      <Flash t={p(f, dur * 0.15, dur * 0.4)} c="#FFE9A0" />
    </Svg>
  );
};
const KTclose: React.FC<SP> = ({f}) => (
  <CloseUp who="shiv" f={f} id="ktclose" c={BRIGHT} pose={{eyes: 'angry', mouth: 'flat', blink: blink(f)}}>
    <Glow cx={540} cy={1050} r={700} c="#FFD27A" o={0.55} />
    <Sparkle f={f} cx={540} cy={1050} r={480} />
  </CloseUp>
);
const KT12: React.FC<SP> = ({f}) => <Scroll f={f} id="kt12" />;
const KT13: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="kt13" c={NIGHT} /><Stars n={40} f={f} seed="kt13" h={900} /><Moon x={780} y={620} r={70} /><Ground c="#2A2438" />
    <Glow cx={540} cy={1450} r={460} c="#FFD27A" o={0.45} />
    <Shivling x={540} y={1760} s={1.5} />
    {[0, 1, 2].map((i) => { const t = ((f + i * 15) % 45) / 45; return <ellipse key={i} cx={540} cy={1250 + t * 220} rx={8} ry={14} fill="#9AD0FF" opacity={1 - t} />; })}
    <Diyas f={f} xs={[170, 910]} y={1780} />
  </Svg>
);
const KT14: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="kt14" c={NIGHT} /><Stars n={40} f={f} seed="kt14" h={1000} /><Ground c="#1E1A38" />
    <Glow cx={330} cy={1300} r={300} c="#FF9A3A" o={0.4} /><Glow cx={770} cy={1250} r={300} c="#FFF3B0" o={0.45} />
    <A who="brahma" x={340} y={1660} s={2.5} pose={{eyes: 'down', mouth: 'flat', armR: -40, blink: blink(f)}} />
    <Ketaki x={760} y={1500} s={1.9} rot={Math.sin(f / 10) * 8} />
  </Svg>
);
export const ketaki: Cfg = {
  id: 'Ketaki', voice: 'ketaki.wav', script: sKt, timings: tKt, pushIn: true,
  hook: 'एक फूल ने महादेव से झूठ बोला',
  scenes: [[KT1, [0]], [KT2, [1]], [KT3, [2]], [KT4, [3]], [KT5, [4]], [KT6, [5]], [KT7, [6]], [KT8, [7]], [KT9, [8]], [KT10, [9]], [KTclose, [10]], [KT12, [11]], [KT13, [12]], [KT14, [13]], [KT1, [14]]],
  titles: Array.from({length: 15}, () => null),
  fx: {},
  end: END, endScene: EndCard,
};

// ================= SAPHALA EKADASHI (LUMPAK) =================
const Peepal: React.FC<{x: number; y?: number; s?: number; f: number; night?: boolean}> = ({x, y = 1720, s = 1, f, night}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-70 0 Q-40 -200 -50 -420 H50 Q40 -200 70 0Z" fill={night ? '#3A2A20' : '#6A4A2A'} />
    <path d="M-60 0 q-60 10 -110 30 M60 0 q60 10 110 30" stroke={night ? '#3A2A20' : '#6A4A2A'} strokeWidth={26} strokeLinecap="round" />
    {Array.from({length: 26}).map((_, i) => {
      const a = (i / 26) * Math.PI * 2; const r = 180 + ((i * 47) % 120);
      const cx = Math.cos(a) * r, cy = -560 + Math.sin(a) * r * 0.6;
      return <path key={i} d="M0 0 Q-34 -30 0 -70 Q34 -30 0 0Z" fill={night ? ['#14361f', '#1a4426'][i % 2] : ['#3E8A3A', '#5AA84A'][i % 2]} transform={`translate(${cx} ${cy}) rotate(${(i * 53) % 360 + Math.sin(f / 15 + i) * 6}) scale(1.6)`} />;
    })}
    <ellipse cx={0} cy={-560} rx={240} ry={150} fill={night ? '#14361f' : '#4E9A3A'} opacity={0.85} />
  </g>
);
const Fruits: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={6} rx={90} ry={20} fill="#3E7A2E" />
    {[[-44, -10, '#E2903A'], [0, -16, '#C2262E'], [44, -10, '#E8C83A'], [-20, -46, '#E8C83A'], [24, -44, '#E2903A']].map(([cx, cy, c], i) => <circle key={i} cx={cx as number} cy={cy as number} r={24} fill={c as string} />)}
  </g>
);
const Snow: React.FC<{f: number; o?: number}> = ({f, o = 0.8}) => (
  <g opacity={o}>{Array.from({length: 40}).map((_, i) => { const x = (i * 83 + Math.sin(f / 10 + i) * 30) % 1180 - 50; const y = ((f * 4 + i * 137) % 1400) + 400; return <circle key={i} cx={x} cy={y} r={5 + (i % 3) * 2} fill="#E8F2FF" />; })}</g>
);
const Crown: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <Glow cx={0} cy={-40} r={160} c="#FFE27A" o={0.6} />
    <path d="M-80 0 L-80 -60 L-40 -30 L0 -90 L40 -30 L80 -60 L80 0Z" fill="#EBB43C" stroke="#B8862E" strokeWidth={5} />
    <circle cx={0} cy={-30} r={12} fill="#C2262E" /><circle cx={-50} cy={-20} r={8} fill="#2E7A5A" /><circle cx={50} cy={-20} r={8} fill="#2E7A5A" />
  </g>
);
const Dice: React.FC<{x: number; y: number; rot?: number}> = ({x, y, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}><rect x={-26} y={-26} width={52} height={52} rx={8} fill="#F4EFE4" stroke="#8A5A1C" strokeWidth={3} /><circle cx={-10} cy={-10} r={5} fill="#2A1A10" /><circle cx={10} cy={10} r={5} fill="#2A1A10" /></g>
);
const shiver = (f: number) => ({armL: 120 + Math.sin(f) * 4, armR: -120 - Math.sin(f) * 4});
const SP1: React.FC<SP> = ({f}) => (
  <Svg zoom={1.1 - p(f, 0, 40) * 0.1} oy={1400}>
    <Sky id="sp1" c={NIGHT} /><Stars n={40} f={f} seed="sp1" h={900} /><Ground c="#1E2A20" y={1720} />
    <Peepal x={540} f={f} night />
    <Glow cx={540} cy={1350} r={420} c="#FFD27A" o={0.4} />
    <Crown x={540} y={860 + Math.sin(f / 10) * 20} s={1.1} />
    <A who="lumpak" x={540} y={1680} s={2.9} pose={{eyes: 'closed', mouth: 'smile', armL: 110, armR: -110}} />
    <Fruits x={760} y={1740} s={0.9} />
  </Svg>
);
const SP2: React.FC<SP> = ({f}) => (
  <Svg>
    <PalaceBG tint="#7A3A08" /><Rays f={f} cx={540} cy={1100} op={0.2} /><Ground c="#5A3A2A" y={1740} />
    <A who="mahishmat" x={380} y={1680} s={2.7} pose={{eyes: 'open', mouth: 'flat', armR: -60, blink: blink(f)}} />
    <A who="lumpakprince" x={710} y={1680} s={2.6} flip pose={{eyes: 'open', mouth: 'laugh', head: Math.sin(f / 6) * 6, armR: -50, blink: blink(f, 30)}} />
  </Svg>
);
const SP3: React.FC<SP> = ({f, dur}) => {
  const t = p(f, dur * 0.3, dur);
  return (
    <Svg>
      <PalaceBG tint="#5A1A0A" /><Ground c="#3A2A2A" y={1740} />
      <Glow cx={380} cy={1250} r={360} c="#FF5A3A" o={0.4} />
      <A who="mahishmat" x={370} y={1680} s={2.8} pose={{eyes: 'angry', mouth: 'grit', armR: -100, armL: 20, blink: blink(f)}} />
      <A who="lumpak" x={lerp(t, 660, 790)} y={1680} s={2.5} pose={{eyes: 'sad', mouth: 'flat', head: 8, legL: Math.sin(f / 4) * 20 * Math.min(1, t * 5), legR: -Math.sin(f / 4) * 20 * Math.min(1, t * 5)}} />
      {[0, 1].map((i) => <Dice key={i} x={560 + i * 70} y={lerp(p(f, 0, dur * 0.3), 1300, 1720)} rot={f * 6 + i * 40} />)}
    </Svg>
  );
};
const SP4: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="sp4" c={WARM} /><Hills c="#4A5A2A" y={1600} /><Ground c="#3A4A22" y={1720} />
    <Peepal x={540} f={f} />
    <A who="lumpak" x={560} y={1680} s={2.8} pose={{eyes: 'sad', mouth: 'flat', head: 6, armL: 20, armR: -20, blink: blink(f)}} />
  </Svg>
);
const SP5: React.FC<SP> = ({f}) => (
  <Svg shake={f % 6 < 1 ? f : 0}>
    <Sky id="sp5" c={NIGHT} /><Stars n={30} f={f} seed="sp5" h={900} /><Ground c="#2A3440" y={1720} />
    <Peepal x={540} f={f} night />
    <Glow cx={540} cy={1500} r={420} c="#9AD0FF" o={0.35} />
    <A who="lumpak" x={680} y={1700} s={2.6} rot={-90} pose={{eyes: 'closed', mouth: 'sad', ...shiver(f)}} />
    <Snow f={f} />
  </Svg>
);
const SP6: React.FC<SP> = ({f, dur}) => {
  const t = p(f, 0, dur * 0.8);
  return (
    <Svg>
      <Sky id="sp6" c={['#2A2152', '#6E4478', '#C9707A', '#F0A86E']} /><Hills c="#4A5A2A" y={1600} /><Ground c="#3A4A22" y={1720} />
      <Peepal x={540} f={f} />
      {[0, 1, 2].map((i) => { const k = ((t * 2 + i * 0.33) % 1); return <circle key={i} cx={420 + i * 120} cy={lerp(k, 1000, 1700)} r={22} fill={i % 2 ? '#E2903A' : '#E8C83A'} />; })}
      <A who="lumpak" x={540} y={1690} s={2.8} rot={4} pose={{eyes: 'sad', mouth: 'flat', armR: -150 + Math.sin(f / 6) * 10, armL: 30, blink: blink(f)}} />
    </Svg>
  );
};
const SP7: React.FC<SP> = ({f, dur}) => {
  const k = p(f, 0, dur * 0.6);
  return (
    <Svg>
      <Sky id="sp7" c={['#2A2152', '#6E4478', '#C9707A', '#F0A86E']} /><Ground c="#3A4A22" y={1720} />
      <Peepal x={680} f={f} />
      <Glow cx={640} cy={1600} r={260} c="#FFE27A" o={0.25 + k * 0.3} />
      <A who="lumpak" x={420} y={1740} s={2.7} pose={{eyes: 'sad', mouth: 'sad', head: 10, armL: 60, armR: lerp(k, -40, -90), legL: 80, legR: -80}} />
      <Fruits x={620} y={1740} s={0.9} o={Math.min(1, k * 2)} />
      {[0, 1].map((i) => { const t = ((f + i * 20) % 40) / 40; return <ellipse key={i} cx={400 + i * 34} cy={1270 + t * 80} rx={6} ry={10} fill="#9AD0FF" opacity={1 - t} />; })}
    </Svg>
  );
};
const SP8: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="sp8" c={NIGHT} /><Stars n={40} f={f} seed="sp8" h={900} /><Moon x={800} y={620} r={60} /><Ground c="#2A3440" y={1720} />
    <Peepal x={540} f={f} night />
    <Glow cx={540} cy={1450} r={360} c="#9AD0FF" o={0.3} />
    <A who="lumpak" x={540} y={1740} s={2.8} rot={Math.sin(f) * 1.2} pose={{eyes: 'open', mouth: 'flat', legL: 80, legR: -80, ...shiver(f), blink: blink(f)}} />
    <Snow f={f} o={0.6} />
  </Svg>
);
const SP9: React.FC<SP> = ({f}) => (
  <Svg>
    <CosmicBG f={f} c="#1A2A6A" />
    <Ground c="#1E2A3A" y={1720} />
    <Glow cx={540} cy={1100} r={460} c="#9AD0FF" o={0.4} />
    <A who="vishnu" x={540} y={1300} s={2.6} o={0.4 + Math.sin(f / 12) * 0.1} pose={{eyes: 'closed', mouth: 'smile', armR: -90, armL: 20}} />
    <A who="lumpak" x={540} y={1740} s={2.8} pose={{eyes: 'closed', mouth: 'flat', legL: 80, legR: -80, armL: 120, armR: -120}} />
  </Svg>
);
const SPclose: React.FC<SP> = ({f}) => (
  <CloseUp who="lumpak" f={f} id="spclose" c={BRIGHT} pose={{eyes: 'sad', mouth: 'smile', blink: blink(f)}}>
    <Glow cx={540} cy={1050} r={700} c="#FFD27A" o={0.55} />
    <Sparkle f={f} cx={540} cy={1050} r={480} />
  </CloseUp>
);
const SP11: React.FC<SP> = ({f, dur}) => {
  const k = p(f, 0, dur * 0.7);
  return (
    <Svg>
      <Sky id="sp11" c={WARM} /><Rays f={f} cx={540} cy={800} op={0.35} /><Hills c="#7A5A3A" y={1600} /><Ground c="#5A5A2A" y={1720} />
      <Glow cx={540} cy={800} r={400} c="#FFE9A0" o={0.6} />
      <Crown x={540} y={lerp(k, 650, 1080)} s={1.1} />
      <A who={k > 0.95 ? 'lumpakprince' : 'lumpak'} x={540} y={1680} s={2.9} pose={{eyes: k > 0.95 ? 'open' : 'shock', mouth: k > 0.95 ? 'smile' : 'o', armL: 100, armR: -100, blink: blink(f)}} />
      <Flash t={p(f, dur * 0.6, dur * 0.8)} c="#FFF3C0" />
    </Svg>
  );
};
const SP12: React.FC<SP> = ({f}) => <Scroll f={f} id="sp12" />;
const SP13: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="sp13" c={NIGHT} /><Stars n={40} f={f} seed="sp13" h={900} /><Ground c="#1E2A20" y={1720} />
    <Peepal x={540} f={f} night />
    <Glow cx={540} cy={1650} r={360} c="#FFB06A" o={0.5} />
    <Diyas f={f} xs={[380, 540, 700]} y={1770} />
    <Fruits x={540} y={1690} s={0.7} />
  </Svg>
);
const SP14: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="sp14" c={NIGHT} /><Stars n={40} f={f} seed="sp14" h={1000} /><Ground c="#1E1A38" />
    <Glow cx={260} cy={1150} r={260} c="#FF8AA0" o={0.45} /><Glow cx={820} cy={1150} r={260} c="#9AD0FF" o={0.45} />
    <path d="M260 1230 C120 1120 180 1000 260 1070 C340 1000 400 1120 260 1230Z" fill="#E2506A" />
    <Fruits x={820} y={1200} s={1} />
    <A who="lumpak" x={540} y={1680} s={2.8} pose={{eyes: 'open', mouth: 'smile', armL: 70, armR: -70, blink: blink(f)}} />
  </Svg>
);
export const saphala: Cfg = {
  id: 'Saphala', voice: 'saphala.wav', script: sSp, timings: tSp, pushIn: true,
  hook: 'एक चोर ने अनजाने में एकादशी का व्रत रखा',
  scenes: [[SP1, [0]], [SP2, [1]], [SP3, [2]], [SP4, [3]], [SP5, [4]], [SP6, [5]], [SP7, [6]], [SP8, [7]], [SP9, [8]], [SPclose, [9]], [SP11, [10]], [SP12, [11]], [SP13, [12]], [SP14, [13]], [SP1, [14]]],
  titles: Array.from({length: 15}, () => null),
  fx: {},
  end: END, endScene: EndCard,
};
