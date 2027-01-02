import React from 'react';
import sAg from '../../videos/anugita/script.json';
import tAg from '../../videos/anugita/timings.json';
import sTs from '../../videos/tulsishiv/script.json';
import tTs from '../../videos/tulsishiv/timings.json';
import sHr from '../../videos/hanumadramayan/script.json';
import tHr from '../../videos/hanumadramayan/timings.json';
import {A, BattleBG, blink, CosmicBG, EndCard, FireAltar, Flash, Glow, Hills, lerp, p, PalaceBG, Peaks, Place, Rays, Sky, Stars, Svg} from '../kit';
import {Diya, Vanar} from '../chars';
import type {Look} from '../people';
import {Chariot, CloseUp, Moon, Scroll} from './batch5';
import type {SP} from '../scenes';
import type {Cfg} from '../engine';

const END = {pill: 'कालचित्र', title: 'ऐसी ही\nअनसुनी कथाएँ', sub: 'फॉलो करें @kaalchitra.verse'};
const YUDHI: Look = {skin: '#D9A877', dhoti: '#F4EFE4', armor: '#E2B04A', crown: 'tall', hair: '#1d1410', beard: '#1d1410', mustache: true, kundal: true, tilak: '#D2322F'};
const TULSIDAS: Look = {skin: '#D9B08A', torso: '#F4EFE4', dhoti: '#F4EFE4', sash: '#E57A2B', crown: 'shikha', hair: '#DDD8CE', beard: '#DDD8CE', tilak: '#D2322F'};
export const Diyas: React.FC<{f: number; y?: number; xs?: number[]}> = ({f, y = 1700, xs = [200, 880]}) => (
  <g>{xs.map((x, i) => <g key={x} transform={`translate(${x} ${y}) scale(1.3)`}><Diya flame={1} t={f + i * 9} /></g>)}</g>
);

// ---------- shared props ----------
// Open book / palm-leaf pages; k = how much of the writing is still there.
export const Book: React.FC<{x: number; y: number; s?: number; k?: number; c?: string}> = ({x, y, s = 1, k = 1, c = '#C2262E'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-150 0 L0 30 L150 0 L150 -110 L0 -80 L-150 -110Z" fill={c} />
    <path d="M-140 -6 L0 22 L140 -6 L140 -100 L0 -72 L-140 -100Z" fill="#F2DDA8" />
    <path d="M0 30 V-80" stroke="#EBB43C" strokeWidth={6} />
    {[0, 1, 2, 3].map((i) => <g key={i} opacity={k}><path d={`M-125 ${-82 + i * 18} L-20 ${-60 + i * 18}`} stroke="#8A5A1C" strokeWidth={6} strokeLinecap="round" /><path d={`M20 ${-60 + i * 18} L125 ${-82 + i * 18}`} stroke="#8A5A1C" strokeWidth={6} strokeLinecap="round" /></g>)}
  </g>
);
// Golden specks drifting up and away (forgotten words).
const Drift: React.FC<{f: number; x: number; y: number; k: number; n?: number}> = ({f, x, y, k, n = 16}) => (
  <g>{k > 0 && Array.from({length: n}).map((_, i) => { const t = ((f * 0.02 + i / n) % 1); return <rect key={i} x={x - 120 + ((i * 53) % 240) + Math.sin(f / 9 + i) * 30} y={y - t * 520} width={22} height={7} rx={3} fill="#F7D27A" opacity={(1 - t) * k} />; })}</g>
);
const Throne: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-150 0 V-380 Q0 -480 150 -380 V0Z" fill="#B8862E" /><path d="M-120 -20 V-360 Q0 -440 120 -360 V-20Z" fill="#7A1626" />
    <rect x={-180} y={-150} width={360} height={60} rx={14} fill="#EBB43C" /><rect x={-170} y={-10} width={340} height={40} rx={8} fill="#8A5A1C" />
  </g>
);
export const Shivling: React.FC<{x: number; y: number; s?: number; bel?: boolean}> = ({x, y, s = 1, bel = true}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={210} ry={60} fill="#3A3A4A" /><path d="M180 -10 L330 10 L330 40 L180 40Z" fill="#3A3A4A" />
    <ellipse cx={0} cy={-14} rx={190} ry={50} fill="#5A5A6E" />
    <path d="M-95 -20 V-230 Q0 -330 95 -230 V-20Z" fill="#2A2A38" />
    <path d="M-70 -200 Q0 -230 70 -200 M-74 -175 Q0 -205 74 -175 M-74 -150 Q0 -180 74 -150" stroke="#F4EFE4" strokeWidth={9} fill="none" strokeLinecap="round" />
    <circle cx={0} cy={-192} r={10} fill="#D2322F" />
    {bel && <g transform="translate(0 -40)">{[-40, 0, 40].map((a) => <path key={a} d="M0 0 Q-24 -40 0 -86 Q24 -40 0 0Z" fill="#3E9A3A" stroke="#2A6A26" strokeWidth={3} transform={`rotate(${a})`} />)}</g>}
  </g>
);
export const TulsiPlant: React.FC<{x: number; y: number; s?: number; g?: number; pot?: boolean; f?: number}> = ({x, y, s = 1, g = 1, pot = true, f = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {pot && <g><path d="M-120 0 L-100 -170 H100 L120 0Z" fill="#C2602A" /><rect x={-130} y={-200} width={260} height={40} rx={8} fill="#E2903A" /><path d="M-60 -110 h120" stroke="#F4EFE4" strokeWidth={8} /></g>}
    <g transform={`translate(0 ${pot ? -200 : 0}) scale(${g})`}>
      {[-50, 0, 50].map((dx, j) => <g key={j} transform={`rotate(${Math.sin(f / 20 + j) * 3})`}><path d={`M0 0 Q${dx * 0.6} -120 ${dx} -240`} stroke="#3A6A2A" strokeWidth={8} fill="none" />{Array.from({length: 6}).map((_, i) => <ellipse key={i} cx={dx * (0.2 + i * 0.15) + (i % 2 ? 22 : -22)} cy={-50 - i * 36} rx={22} ry={12} fill={i % 2 ? '#3E9A3A' : '#5AB84A'} transform={`rotate(${i % 2 ? 30 : -30} ${dx * (0.2 + i * 0.15) + (i % 2 ? 22 : -22)} ${-50 - i * 36})`} />)}<circle cx={dx} cy={-250} r={10} fill="#8A3A8A" /></g>)}
    </g>
  </g>
);
const Shaligram: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <Glow cx={0} cy={-60} r={200} c="#9AD0FF" o={0.35} />
    <ellipse cx={0} cy={-60} rx={110} ry={80} fill="#15161E" /><path d="M-40 -90 Q0 -40 40 -90 Q10 -60 -40 -90Z" fill="#3A3E52" />
    <path d="M-60 -40 Q0 -10 60 -40" stroke="#F0C25A" strokeWidth={6} fill="none" />
  </g>
);
const Aura: React.FC<{x: number; y: number; r: number; f: number; o?: number; c?: string}> = ({x, y, r, f, o = 1, c = '#7AE0FF'}) => (
  <g opacity={o}>
    <circle cx={x} cy={y} r={r} fill={c} opacity={0.1} />
    <circle cx={x} cy={y} r={r} fill="none" stroke={c} strokeWidth={8} strokeDasharray="30 16" transform={`rotate(${f * 1.5} ${x} ${y})`} opacity={0.8} />
  </g>
);
export const Waves: React.FC<{f: number; y: number; c?: string}> = ({f, y, c = '#2A4A8A'}) => (
  <g>
    <rect y={y} width={1080} height={1920 - y} fill={c} />
    {[0, 1, 2].map((j) => <path key={j} d={`M0 ${y + j * 70} ${Array.from({length: 9}).map((_, i) => `Q${i * 135 + 67} ${y + j * 70 - 24 + Math.sin(f / 8 + i + j) * 10} ${i * 135 + 135} ${y + j * 70}`).join(' ')}`} stroke="#9AC8F2" strokeWidth={5} fill="none" opacity={0.5 - j * 0.12} />)}
  </g>
);
// Rock slab with scratched lines (no letters).
const Slab: React.FC<{x: number; y: number; s?: number; rot?: number; k?: number}> = ({x, y, s = 1, rot = 0, k = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-110 -150 L100 -160 L120 140 L-120 150Z" fill="#8A8494" stroke="#5A5664" strokeWidth={6} />
    {Array.from({length: 7}).map((_, i) => <path key={i} d={`M-80 ${-115 + i * 38} L${-80 + 160 * Math.max(0, Math.min(1, k * 7 - i))} ${-118 + i * 38}`} stroke="#3A3644" strokeWidth={7} strokeLinecap="round" />)}
  </g>
);
const Hanu: React.FC<{x: number; y: number; s?: number; flip?: boolean; rot?: number; o?: number; pose?: object; prop?: 'gada' | 'none'}> = ({x, y, s = 2, flip, rot, o, pose, prop = 'none'}) => (
  <Place x={x} y={y} s={s} flip={flip} rot={rot} o={o}><Vanar kind="hanuman" prop={prop} pose={pose as any} /></Place>
);
const HanuClose: React.FC<{f: number; id: string; c: [string, string, string]; pose?: object; children?: React.ReactNode}> = ({f, id, c, pose, children}) => {
  const s = 5.2 + f * 0.002;
  return (
    <Svg voff={220}>
      <Sky id={id} c={c} />
      <Rays f={f} cx={540} cy={1050} op={0.18} />
      {children}
      <defs><clipPath id={id + 'c'}><circle cx={540} cy={1050} r={330} /></clipPath></defs>
      <circle cx={540} cy={1050} r={330} fill="#1A0E0A" />
      <g clipPath={`url(#${id}c)`}><Hanu x={540} y={1050 + 150 * s} s={s} pose={pose} /></g>
      <circle cx={540} cy={1050} r={330} fill="none" stroke="#F0C25A" strokeWidth={14} />
      <circle cx={540} cy={1050} r={352} fill="none" stroke="#F0C25A" strokeWidth={3} opacity={0.6} />
    </Svg>
  );
};
const Splash: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => (
  <g opacity={t > 0 && t < 1 ? 1 - t : 0}>{Array.from({length: 10}).map((_, i) => { const a = Math.PI * (0.1 + 0.8 * (i / 9)); return <circle key={i} cx={x - Math.cos(a) * 200 * t} cy={y - Math.sin(a) * 260 * t + 300 * t * t} r={16} fill="#BFE6F2" />; })}</g>
);

// ================= ANUGITA =================
const AG1: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.1, dur * 0.8);
  return (
    <Svg zoom={1.2 - p(f, 0, 40) * 0.16} oy={1350}>
      <PalaceBG tint="#2A1A3A" />
      <Glow cx={600} cy={1350} r={460} c="#FFD27A" o={0.35} />
      <A who="krishna" x={250} y={1720} s={2} pose={{eyes: 'sad', mouth: 'flat', head: -6}} />
      <A who="arjun" x={720} y={1720} s={2.2} flip pose={{eyes: 'shock', mouth: 'o', armL: -40, armR: 40}} />
      <Book x={720} y={1640} s={0.8} k={1 - k} />
      <Drift f={f} x={720} y={1560} k={1 - k * 0.3} />
    </Svg>
  );
};
const AG2: React.FC<SP> = ({f}) => (
  <Svg>
    <PalaceBG tint="#5A2A08" />
    <Rays f={f} cx={540} cy={1200} op={0.22} />
    <Throne x={540} y={1700} s={1.2} />
    <A who={YUDHI} x={540} y={1640} s={1.9} pose={{eyes: 'open', mouth: 'smile', blink: blink(f)}} />
    <A who="krishna" x={170} y={1760} s={1.7} pose={{eyes: 'open', mouth: 'smile'}} />
    <A who="arjun" x={910} y={1760} s={1.7} flip pose={{eyes: 'open', mouth: 'smile', blink: blink(f, 30)}} />
  </Svg>
);
const AG3: React.FC<SP> = ({f, dur}) => {
  const t = p(f, 0, dur * 0.7);
  const walk = (o: number) => (t < 1 ? {legL: Math.sin(f / 5 + o) * 12, legR: -Math.sin(f / 5 + o) * 12} : {});
  return (
    <Svg>
      <PalaceBG tint="#3A1A2A" />
      <Moon x={860} y={760} r={70} />
      <A who="krishna" x={lerp(t, 120, 380)} y={1720} s={2.1} pose={{eyes: 'open', mouth: 'smile', ...walk(0)}} />
      <A who="arjun" x={lerp(t, 360, 640)} y={1720} s={2.1} flip pose={{eyes: 'open', mouth: 'flat', armL: -60, ...walk(2)}} />
    </Svg>
  );
};
const AG4: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.2, dur * 0.9);
  return (
    <Svg>
      <PalaceBG tint="#2A1A3A" />
      <A who="arjun" x={540} y={1720} s={2.4} pose={{eyes: 'sad', mouth: 'sad', armR: -150, head: 6}} />
      <g opacity={1 - k * 0.85}>
        <circle cx={540} cy={860} r={170} fill="#1A1438" stroke="#F0C25A" strokeWidth={6} />
        <defs><clipPath id="ag4c"><circle cx={540} cy={860} r={170} /></clipPath></defs>
        <g clipPath="url(#ag4c)"><g transform="translate(540 860) scale(0.45) translate(-540 -1450)"><BattleBG f={f} /><Chariot x={560} y={1650} f={0} s={1.2} /><A who="krishna" x={440} y={1600} s={1.5} pose={{eyes: 'open', mouth: 'smile', armR: -140}} /></g></g>
      </g>
      <Drift f={f} x={540} y={860} k={k} n={12} />
    </Svg>
  );
};
const AG5: React.FC<SP> = ({f}) => (
  <Svg>
    <PalaceBG tint="#3A1A2A" />
    <Glow cx={300} cy={1350} r={420} c="#FFD27A" o={0.35} />
    <A who="krishna" x={300} y={1720} s={2.2} pose={{eyes: 'open', mouth: 'flat', blink: blink(f)}} />
    <A who="arjun" x={760} y={1740} s={2.1} flip pose={{eyes: 'sad', mouth: 'o', armL: -70, armR: 70, head: 8}} />
  </Svg>
);
const AGclose: React.FC<SP> = ({f}) => (
  <CloseUp who="krishna" f={f} id="agclose" c={['#5A2A06', '#E2903A', '#FFE2A0']} pose={{eyes: 'sad', mouth: 'flat'}}>
    <Glow cx={540} cy={1050} r={600} c="#FFD27A" o={0.4} />
  </CloseUp>
);
const AG7: React.FC<SP> = ({f}) => (
  <Svg zoom={1 + f * 0.0012} oy={1350}>
    <CosmicBG f={f} c="#3A2A7A" />
    <Rays f={f} cx={540} cy={1250} op={0.3} />
    <Glow cx={540} cy={1300} r={560} c="#FFD27A" o={0.5} />
    {[300, 380, 460].map((r, i) => <circle key={r} cx={540} cy={1300} r={r} fill="none" stroke="#F0C25A" strokeWidth={4} strokeDasharray="20 18" opacity={0.5 - i * 0.12} transform={`rotate(${f * (i % 2 ? -1 : 1)} 540 1300)`} />)}
    <A who="krishna" x={540} y={1720} s={2.6} pose={{eyes: 'closed', mouth: 'smile', armL: -30, armR: 30}} />
  </Svg>
);
const AG8: React.FC<SP> = ({f, dur}) => {
  const k = p(f, 0, dur * 0.6);
  return (
    <Svg>
      <BattleBG f={f} night />
      <g opacity={0.5 - k * 0.4}><Chariot x={560} y={1650} f={0} s={1.2} /></g>
      <A who="krishna" x={330} y={1740} s={2.1} pose={{eyes: 'down', mouth: 'flat', head: Math.sin(f / 6) * 8}} />
      <A who="arjun" x={800} y={1740} s={2} flip pose={{eyes: 'sad', mouth: 'flat'}} />
    </Svg>
  );
};
const AGsrc: React.FC<SP> = ({f}) => <Scroll f={f} id="agsrc" />;
const AG10: React.FC<SP> = ({f}) => (
  <Svg>
    <PalaceBG tint="#5A2A08" />
    <A who="krishna" x={240} y={1720} s={2.1} pose={{eyes: 'open', mouth: 'smile', armR: -110, blink: blink(f)}} />
    <A who="arjun" x={880} y={1740} s={1.9} flip pose={{eyes: 'open', mouth: 'o'}} />
    <circle cx={580} cy={1150} r={200} fill="#1A1438" stroke="#F0C25A" strokeWidth={8} />
    <defs><clipPath id="ag10c"><circle cx={580} cy={1150} r={200} /></clipPath></defs>
    <g clipPath="url(#ag10c)">
      <Sky id="ag10s" c={['#3A6A9A', '#9AC8E8', '#F2E2B0']} />
      <A who="brahmin" x={500} y={1360} s={1.3} pose={{eyes: 'closed', mouth: 'smile', armR: -100}} />
      <A who="sadhu" x={660} y={1360} s={1.25} flip pose={{eyes: 'open', mouth: 'o'}} />
    </g>
    <Glow cx={580} cy={1150} r={260} c="#7A6AFF" o={0.2} />
  </Svg>
);
const AG11: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.25, dur * 0.7);
  return (
    <Svg>
      <Sky id="ag11" c={['#3A1A06', '#C2703A', '#F7C27A']} />
      <Rays f={f} cx={540} cy={1250} op={0.25} />
      <Glow cx={260} cy={1000} r={300} c="#FFD27A" o={0.4} />
      <Glow cx={820} cy={1000} r={300 * k} c="#FFD27A" o={0.4} />
      <Book x={260} y={1060} s={1.1} />
      <g opacity={k}><Book x={820} y={1060} s={1.1} c="#3A63C8" /></g>
      <A who="krishna" x={540} y={1760} s={2.4} pose={{eyes: 'open', mouth: 'smile', armL: -120, armR: 120, blink: blink(f)}} />
    </Svg>
  );
};
const AG12: React.FC<SP> = ({f}) => {
  const wind = Math.sin(f / 7);
  return (
    <Svg>
      <Sky id="ag12" c={['#05060f', '#1A1A3A', '#2A2A50']} />
      <Stars n={50} f={f} seed="ag12" h={1000} />
      {Array.from({length: 8}).map((_, i) => <path key={i} d={`M${((f * 9 + i * 160) % 1300) - 200} ${1000 + i * 70} q60 -20 120 0`} stroke="#9AA6D8" strokeWidth={4} fill="none" opacity={0.35} />)}
      <A who="arjun" x={540} y={1760} s={2.4} pose={{eyes: 'down', mouth: 'flat', armL: -60, armR: 60}} />
      <g transform="translate(540 1660) scale(2.6)"><Diya flame={0.8 + wind * 0.2} t={f} /></g>
      <Glow cx={540} cy={1600} r={320} c="#FFB02E" o={0.4} />
    </Svg>
  );
};
const AG13: React.FC<SP> = ({f}) => (
  <Svg zoom={1 + f * 0.0012} oy={1450}>
    <Sky id="ag13" c={['#1A0E06', '#5A3A14', '#C2903A']} />
    <Glow cx={540} cy={1350} r={460} c="#FFD27A" o={0.35} />
    <A who="brahmin" x={540} y={1720} s={2.2} pose={{eyes: 'down', mouth: 'smile', armL: -60, armR: 60}} />
    <Book x={540} y={1650} />
    <Diyas f={f} />
  </Svg>
);
const AG14: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="ag14" c={['#0a0608', '#2A1438', '#0a0608']} />
    <Glow cx={280} cy={1350} r={340} c="#FF9AC0" o={0.3} />
    <Glow cx={800} cy={1350} r={340} c="#9AD0FF" o={0.3} />
    <A who="arjun" x={280} y={1700} s={2} pose={{eyes: 'closed', mouth: 'smile', armL: -70, armR: 70}} />
    <A who="vyas" x={800} y={1700} s={2} flip pose={{eyes: 'open', mouth: 'flat', blink: blink(f)}} />
    <Book x={800} y={1640} s={0.6} />
  </Svg>
);
export const anugita: Cfg = {
  id: 'AnuGita', voice: 'anugita.wav', script: sAg, timings: tAg, pushIn: true,
  hook: 'अर्जुन गीता भूल गए थे',
  scenes: [[AG1, [0]], [AG2, [1]], [AG3, [2]], [AG4, [3]], [AG5, [4]], [AGclose, [5]], [AG7, [6]], [AG8, [7]], [AGsrc, [8]], [AG10, [9]], [AG11, [10]], [AG12, [11]], [AG13, [12]], [AG14, [13]], [AG1, [14]]],
  titles: Array.from({length: 15}, () => null),
  fx: {},
  end: END, endScene: EndCard,
};

// ================= TULSI AUR SHIV =================
const TS1: React.FC<SP> = ({f, dur}) => {
  const t = p(f, dur * 0.1, dur * 0.6);
  return (
    <Svg zoom={1.2 - p(f, 0, 40) * 0.16} oy={1350}>
      <Sky id="ts1" c={['#05060f', '#1A1A3A', '#2A2A50']} />
      <Stars n={40} f={f} seed="ts1" h={900} />
      <Glow cx={360} cy={1400} r={420} c="#9AD0FF" o={0.35} />
      <Glow cx={820} cy={1400} r={360} c="#7AE07A" o={0.25} />
      <rect y={1720} width={1080} height={200} fill="#141428" />
      <Shivling x={330} y={1740} s={1.5} />
      <TulsiPlant x={830} y={1740} s={1.35} f={f} />
      <g transform={`translate(${lerp(t, 800, 380)} ${lerp(t, 1150, 1330) - Math.sin(t * Math.PI) * 120}) rotate(${f * 4})`}><ellipse rx={24} ry={13} fill="#5AB84A" /></g>
      <circle cx={380} cy={1350} r={80} fill="none" stroke="#E2413A" strokeWidth={10} opacity={t > 0.85 ? 0.9 : 0} />
    </Svg>
  );
};
const TS2: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="ts2" c={['#0a0408', '#2A0A1A', '#4A1020']} />
    <Glow cx={540} cy={1300} r={520} c="#FF3A3A" o={0.25} />
    <Hills c="#140810" y={1500} />
    <A who="jalandhar" x={540} y={1720} s={2.6} pose={{eyes: 'angry', mouth: 'laugh', armL: -120, armR: 30}} prop="sword" />
  </Svg>
);
const TS3: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.15, dur * 0.5);
  const rise = p(f, dur * 0.5, dur * 0.95);
  return (
    <Svg>
      <Sky id="ts3" c={['#05060f', '#1A1A3A', '#2A2A50']} />
      <A who="shiv" x={240} y={1300} s={1.7} pose={{eyes: 'angry', mouth: 'flat'}} prop="trishul" />
      <path d={`M240 1050 L${lerp(k, 240, 760)} ${lerp(k, 1050, 1560)}`} stroke="#FF8A2A" strokeWidth={16} strokeLinecap="round" opacity={k > 0 && rise < 1 ? 0.9 : 0} />
      <Glow cx={760} cy={1560} r={300 * k} c="#FF7A1A" o={0.6} />
      <Waves f={f} y={1560} />
      <defs><clipPath id="ts3c"><rect x={0} y={0} width={1080} height={1580} /></clipPath></defs>
      <g clipPath="url(#ts3c)"><A who="jalandhar" x={760} y={lerp(rise, 1950, 1600)} s={1.6} o={rise} pose={{eyes: 'glow', mouth: 'flat'}} /></g>
    </Svg>
  );
};
const TS4: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="ts4" c={['#3A1A06', '#C2703A', '#F7C27A']} />
    <Rays f={f} cx={760} cy={1250} op={0.25} />
    <Glow cx={760} cy={1300} r={420} c="#9AD0FF" o={0.4} />
    <A who="vishnu" x={780} y={1600} s={1.9} o={0.85} pose={{eyes: 'closed', mouth: 'smile', armR: -110}} />
    <A who="vrinda" x={320} y={1740} s={2.2} pose={{eyes: 'closed', mouth: 'smile', armL: -70, armR: 70}} />
    <Diyas f={f} xs={[130, 520]} y={1760} />
  </Svg>
);
const TS5: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="ts5" c={['#05060f', '#1A1A3A', '#2A2A50']} />
    <Aura x={600} y={1400} r={360} f={f} />
    <A who="jalandhar" x={600} y={1720} s={2.4} pose={{eyes: 'angry', mouth: 'grit', blink: blink(f)}} />
    <A who="vrinda" x={170} y={1760} s={1.5} pose={{eyes: 'closed', mouth: 'smile', armL: -70, armR: 70}} />
    <path d="M230 1500 Q400 1250 520 1300" stroke="#7AE0FF" strokeWidth={6} strokeDasharray="14 12" fill="none" opacity={0.7} />
  </Svg>
);
const TS6: React.FC<SP> = ({f}) => (
  <Svg>
    <BattleBG f={f} night />
    <Aura x={680} y={1400} r={330} f={f} />
    <A who="jalandhar" x={680} y={1720} s={2.2} pose={{eyes: 'angry', mouth: 'laugh'}} />
    <A who="indra" x={180} y={1740} s={1.9} prop="bow" pose={{eyes: 'shock', mouth: 'o', armR: -90, armL: -80}} />
    {[0, 1, 2].map((i) => { const t = ((f * 0.04 + i / 3) % 1); const hit = t > 0.6; const x = hit ? lerp((t - 0.6) / 0.4, 380, 300) : lerp(t / 0.6, 260, 380); const y = 1400 - i * 60 + (hit ? -(t - 0.6) * 500 : 0); return <g key={i} transform={`translate(${x} ${y}) rotate(${hit ? -140 : 0})`}><rect x={-60} y={-3} width={90} height={6} fill="#8A5A1C" /><path d="M30 -9 L50 0 L30 9Z" fill="#D9E1E8" /></g>; })}
  </Svg>
);
const TS7: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="ts7" c={['#0a0608', '#2A1438', '#3A1A2A']} />
    <Peaks y={1500} />
    <A who="jalandhar" x={600} y={1720} s={2.4} pose={{eyes: 'angry', mouth: 'laugh', armR: -150}} prop="sword" />
    <A who="indra" x={230} y={1800} s={1.8} rot={-75} pose={{eyes: 'closed', mouth: 'o'}} />
    <Glow cx={540} cy={900} r={260} c="#9AD0FF" o={0.3} />
  </Svg>
);
const TS8: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.2, dur * 0.65);
  return (
    <Svg>
      <Sky id="ts8" c={['#05060f', '#1A1A3A', '#2A2A50']} />
      <Moon x={860} y={760} r={60} />
      <Glow cx={360} cy={1350} r={380} c="#9AD0FF" o={0.35 * (1 - k)} />
      <A who="vishnu" x={360} y={1720} s={2.2} o={1 - k} pose={{eyes: 'down', mouth: 'flat'}} />
      <A who="jalandhar" x={360} y={1720} s={2.2} o={k} pose={{eyes: 'open', mouth: 'smile'}} />
      <A who="vrinda" x={790} y={1740} s={2.1} flip pose={{eyes: 'open', mouth: 'smile', blink: blink(f)}} />
    </Svg>
  );
};
const TS9: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.3, dur * 0.55);
  return (
    <Svg shake={k > 0 && k < 1 ? f : 0}>
      <Sky id="ts9" c={['#0a0408', '#2A0A1A', '#4A1020']} />
      <Peaks y={1550} />
      <Glow cx={300} cy={1300} r={460} c="#9AD0FF" o={0.4} />
      <Aura x={760} y={1400} r={320} f={f} o={1 - k} />
      <A who="shiv" x={300} y={1720} s={2.3} prop="trishul" pose={{eyes: 'angry', mouth: 'grit', armR: lerp(k, -160, -60)}} />
      <A who="jalandhar" x={760} y={1720} s={2.2} rot={k * 70} pose={{eyes: k > 0.5 ? 'closed' : 'shock', mouth: 'o'}} />
      <Flash t={p(f, dur * 0.42, dur * 0.6)} c="#E8F6FF" />
    </Svg>
  );
};
const TSclose: React.FC<SP> = ({f}) => (
  <CloseUp who="vrinda" f={f} id="tsclose" c={['#1A0606', '#7A1E10', '#F2703A']} pose={{eyes: 'angry', mouth: 'grit'}}>
    <Glow cx={540} cy={1050} r={620} c="#FF5A1A" o={0.4 + Math.sin(f / 3) * 0.08} />
  </CloseUp>
);
const TS11: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.1, dur * 0.45);
  const g = p(f, dur * 0.45, dur * 0.9);
  return (
    <Svg>
      <Sky id="ts11" c={['#3A1A06', '#C2703A', '#F7C27A']} />
      <Rays f={f} cx={780} cy={1300} op={0.25 * g} />
      <A who="vishnu" x={300} y={1720} s={2.1} o={1 - k} pose={{eyes: 'sad', mouth: 'flat'}} />
      <Shaligram x={300} y={1730} s={1.7} o={k} />
      <ellipse cx={780} cy={1730} rx={180} ry={30} fill="#5A5050" />
      <Glow cx={780} cy={1600} r={300 * g} c="#7AE07A" o={0.4} />
      <TulsiPlant x={780} y={1730} s={2} g={g + 0.01} pot={false} f={f} />
    </Svg>
  );
};
const TS12: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="ts12" c={['#3A1A06', '#C2703A', '#F7C27A']} />
    <Glow cx={280} cy={1350} r={380} c="#9AD0FF" o={0.35} />
    <A who="vishnu" x={280} y={1720} s={2.1} pose={{eyes: 'open', mouth: 'smile', blink: blink(f)}} />
    <TulsiPlant x={530} y={1780} s={0.9} f={f} />
    <Shivling x={820} y={1760} s={1.15} />
  </Svg>
);
const TS13: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.2, dur * 0.6);
  return (
    <Svg zoom={1 + f * 0.0012} oy={1450}>
      <Sky id="ts13" c={['#1A0E06', '#5A3A14', '#C2903A']} />
      <Glow cx={600} cy={1450} r={460} c="#FFD27A" o={0.35} />
      <Shivling x={640} y={1740} s={1.05} bel={k > 0.95} />
      <A who="brahmin" x={260} y={1740} s={2.1} pose={{eyes: 'down', mouth: 'smile', armR: lerp(k, -60, -100)}} />
      {k < 0.95 && <g transform={`translate(${lerp(k, 380, 640)} ${lerp(k, 1450, 1690)})`}>{[-40, 0, 40].map((a) => <path key={a} d="M0 0 Q-20 -34 0 -72 Q20 -34 0 0Z" fill="#3E9A3A" transform={`rotate(${a})`} />)}</g>}
      <Diyas f={f} xs={[140, 960]} y={1760} />
    </Svg>
  );
};
const TS14: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="ts14" c={['#0a0608', '#2A1438', '#0a0608']} />
    <Glow cx={280} cy={1350} r={340} c="#9AD0FF" o={0.3} />
    <Glow cx={800} cy={1350} r={340} c="#FF5A5A" o={0.3} />
    <A who="vishnu" x={280} y={1700} s={2} pose={{eyes: 'down', mouth: 'flat', blink: blink(f)}} />
    <A who="jalandhar" x={800} y={1700} s={2} flip pose={{eyes: 'angry', mouth: 'grit'}} />
  </Svg>
);
export const tulsishiv: Cfg = {
  id: 'TulsiShiv', voice: 'tulsishiv.wav', script: sTs, timings: tTs, pushIn: true,
  hook: 'शिवलिंग पर तुलसी क्यों नहीं चढ़ती',
  scenes: [[TS1, [0]], [TS2, [1]], [TS3, [2]], [TS4, [3]], [TS5, [4]], [TS6, [5]], [TS7, [6]], [TS8, [7]], [TS9, [8]], [TSclose, [9]], [TS11, [10]], [TS12, [11]], [TS13, [12]], [TS14, [13]], [TS1, [14]]],
  titles: Array.from({length: 15}, () => null),
  fx: {},
  end: END, endScene: EndCard,
};

// ================= HANUMAD RAMAYAN =================
const HR1: React.FC<SP> = ({f, dur}) => {
  const t = p(f, dur * 0.15, dur * 0.6);
  return (
    <Svg zoom={1.2 - p(f, 0, 40) * 0.16} oy={1350}>
      <Sky id="hr1" c={['#3A1A06', '#C2703A', '#F7C27A']} />
      <Glow cx={540} cy={1300} r={520} c="#FFD27A" o={0.35} />
      <Waves f={f} y={1560} />
      <rect x={0} y={1520} width={330} height={400} fill="#6A5A4A" />
      <Hanu x={190} y={1530} s={2.3} pose={{eyes: 'open', mouth: 'smile', armL: -150, armR: 150}} />
      {t < 1 && <Slab x={lerp(t, 220, 760)} y={lerp(t, 1150, 1560) - Math.sin(t * Math.PI) * 260} s={0.9} rot={t * 120} />}
      <Splash x={760} y={1560} t={p(f, dur * 0.6, dur * 0.95)} />
    </Svg>
  );
};
const HR2: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="hr2" c={['#05060f', '#1A1A3A', '#2A2A50']} />
    <Stars n={50} f={f} seed="hr2" h={1000} />
    <rect y={1700} width={1080} height={220} fill="#141428" />
    <FireAltar f={f} x={540} y={1720} s={0.9} />
    <A who="oldman" x={220} y={1740} s={2} pose={{eyes: 'open', mouth: Math.floor(f / 7) % 2 ? 'o' : 'smile', armR: -100}} />
    <A who="shravan" x={800} y={1780} s={1.4} flip pose={{eyes: 'open', mouth: 'o'}} />
    <A who="uttara" x={950} y={1790} s={1.3} flip pose={{eyes: 'open', mouth: 'smile', blink: blink(f)}} />
  </Svg>
);
const HR3: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="hr3" c={['#3A6A9A', '#9AC8E8', '#F2E2B0']} />
    <Peaks y={1500} />
    <Rays f={f} cx={540} cy={1250} op={0.25} />
    <Glow cx={540} cy={1350} r={420} c="#FFD27A" o={0.4} />
    <Hanu x={540} y={1700} s={2.6} pose={{eyes: 'closed', mouth: 'smile', armL: -40, armR: 40}} />
  </Svg>
);
const HR4: React.FC<SP> = ({f, dur}) => {
  const k = p(f, 0, dur * 0.9);
  return (
    <Svg>
      <Sky id="hr4" c={['#3A6A9A', '#9AC8E8', '#F2E2B0']} />
      <Peaks y={1450} />
      <Slab x={250} y={1560} s={1.1} k={1} />
      <Slab x={620} y={1540} s={1.25} k={k} />
      <Hanu x={880} y={1740} s={2.2} flip pose={{eyes: 'down', mouth: 'smile', armL: -90 + Math.sin(f / 2) * 12}} />
    </Svg>
  );
};
const HR5: React.FC<SP> = ({f, dur}) => {
  const t = p(f, 0, dur * 0.7);
  return (
    <Svg>
      <Sky id="hr5" c={['#3A6A9A', '#9AC8E8', '#F2E2B0']} />
      <Peaks y={1450} />
      <A who="valmiki" x={lerp(t, 80, 380)} y={1740} s={2.1} pose={{eyes: 'open', mouth: 'smile', armR: -80, legL: t < 1 ? Math.sin(f / 5) * 12 : 0, legR: t < 1 ? -Math.sin(f / 5) * 12 : 0}} />
      <g transform={`translate(${lerp(t, 80, 380) + 70} 1520) rotate(-20)`}><rect x={-20} y={-60} width={40} height={120} rx={10} fill="#F2DDA8" stroke="#8A5A1C" strokeWidth={5} /></g>
      <Hanu x={820} y={1740} s={2.1} flip pose={{eyes: 'open', mouth: 'smile', blink: blink(f)}} />
    </Svg>
  );
};
const HR6: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="hr6" c={['#2A3A5A', '#7A8AA8', '#C2B8A0']} />
    <Peaks y={1450} />
    {[190, 540, 890].map((x, i) => <Slab key={x} x={x} y={1180 + (i % 2) * 40} s={0.9} rot={(i - 1) * 6} />)}
    <A who="valmiki" x={540} y={1800} s={1.9} pose={{eyes: 'sad', mouth: 'o', armR: -120}} />
  </Svg>
);
const HR7: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="hr7" c={['#0a0608', '#2A1438', '#1A0E1A']} />
    <Glow cx={540} cy={1350} r={420} c="#7A6AD8" o={0.3} />
    <A who="valmiki" x={540} y={1720} s={2.6} pose={{eyes: 'sad', mouth: 'sad', armL: 10, head: 8}} />
    <g transform="translate(400 1560) rotate(70)"><rect x={-20} y={-60} width={40} height={120} rx={10} fill="#F2DDA8" stroke="#8A5A1C" strokeWidth={5} /></g>
  </Svg>
);
const HRclose: React.FC<SP> = ({f}) => (
  <HanuClose f={f} id="hrclose" c={['#5A2A06', '#E2903A', '#FFE2A0']} pose={{eyes: 'open', mouth: 'smile'}}>
    <Glow cx={540} cy={1050} r={650} c="#FFD27A" o={0.45} />
  </HanuClose>
);
const HR9: React.FC<SP> = ({f, dur}) => {
  const t = p(f, dur * 0.1, dur * 0.55);
  const th = p(f, dur * 0.55, dur * 0.8);
  return (
    <Svg>
      <Sky id="hr9" c={['#3A1A06', '#C2703A', '#F7C27A']} />
      <Waves f={f} y={1600} />
      <Hanu x={lerp(t, 200, 560)} y={lerp(t, 1600, 1200)} s={2.1} rot={t * 10} pose={{eyes: 'open', mouth: 'grit', armL: -170, armR: 170}} />
      {th < 1 && [0, 1, 2].map((i) => <Slab key={i} x={lerp(t, 200, 560) - 70 + i * 70 + th * 300} y={lerp(t, 1600, 1200) - 420 + th * 520 + i * 10} s={0.55} rot={-10 + i * 10 + th * 90} />)}
      <Splash x={860} y={1600} t={p(f, dur * 0.75, dur)} />
    </Svg>
  );
};
const HR10: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="hr10" c={['#3A1A06', '#C2703A', '#F7C27A']} />
    <Rays f={f} cx={540} cy={1150} op={0.3} />
    <Glow cx={540} cy={1150} r={420} c="#FFD27A" o={0.5} />
    <A who="ram" x={540} y={1250} s={1.6} o={0.6} pose={{eyes: 'open', mouth: 'smile'}} prop="bow" />
    <Hanu x={540} y={1760} s={2.5} pose={{eyes: 'closed', mouth: 'smile', armL: -60, armR: 60}} />
  </Svg>
);
const HR11: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="hr11" c={['#3A6A9A', '#9AC8E8', '#F2E2B0']} />
    <Peaks y={1450} />
    <Rays f={f} cx={300} cy={1250} op={0.25} />
    <A who="valmiki" x={300} y={1740} s={2.2} pose={{eyes: 'open', mouth: 'smile', armR: -140, blink: blink(f)}} />
    <Hanu x={790} y={1760} s={2.1} flip pose={{eyes: 'down', mouth: 'smile', armL: -60, armR: 60}} />
  </Svg>
);
const HR12: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="hr12" c={['#05060f', '#1A1A3A', '#2A2A50']} />
    <Moon x={860} y={760} r={60} />
    <Hanu x={760} y={1450} s={1.6} o={0.45} pose={{eyes: 'open', mouth: 'smile', armR: -100}} />
    <Glow cx={760} cy={1250} r={320} c="#FFB02E" o={0.25} />
    <A who={TULSIDAS} x={380} y={1740} s={2.2} pose={{eyes: 'down', mouth: 'smile', armR: -60 + Math.sin(f / 3) * 6}} />
    <rect x={220} y={1600} width={360} height={30} rx={8} fill="#8A5A1C" />
    <Book x={420} y={1590} s={0.8} />
    <g transform="translate(180 1590) scale(1.2)"><Diya flame={1} t={f} /></g>
  </Svg>
);
const HR13: React.FC<SP> = ({f}) => (
  <Svg zoom={1 + f * 0.0012} oy={1450}>
    <Sky id="hr13" c={['#1A0E06', '#5A3A14', '#C2903A']} />
    <Glow cx={540} cy={1200} r={420} c="#FFD27A" o={0.35} />
    <Hanu x={540} y={1240} s={1.3} o={0.55} prop="gada" pose={{eyes: 'open', mouth: 'smile'}} />
    <A who="brahmin" x={540} y={1760} s={2.1} pose={{eyes: 'down', mouth: 'smile', armL: -60, armR: 60}} />
    <Book x={540} y={1690} s={0.9} c="#E2603A" />
    <Diyas f={f} xs={[160, 920]} y={1760} />
  </Svg>
);
const HR14: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="hr14" c={['#0a0608', '#2A1438', '#0a0608']} />
    <Glow cx={280} cy={1350} r={340} c="#FFB02E" o={0.3} />
    <Glow cx={800} cy={1350} r={340} c="#9AD0FF" o={0.3} />
    <Hanu x={280} y={1720} s={2.1} pose={{eyes: 'open', mouth: 'smile', blink: blink(f)}} prop="gada" />
    <A who="valmiki" x={800} y={1720} s={2} flip pose={{eyes: 'open', mouth: 'flat'}} />
  </Svg>
);
export const hanumadramayan: Cfg = {
  id: 'HanumanRamayan', voice: 'hanumadramayan.wav', script: sHr, timings: tHr, pushIn: true,
  hook: 'हनुमान जी ने रामायण समुद्र में फेंक दी',
  scenes: [[HR1, [0]], [HR2, [1]], [HR3, [2]], [HR4, [3]], [HR5, [4]], [HR6, [5]], [HR7, [6]], [HRclose, [7]], [HR9, [8]], [HR10, [9]], [HR11, [10]], [HR12, [11]], [HR13, [12]], [HR14, [13]], [HR1, [14]]],
  titles: Array.from({length: 15}, () => null),
  fx: {},
  end: END, endScene: EndCard,
};
