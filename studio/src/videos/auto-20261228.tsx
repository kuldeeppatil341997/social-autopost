import React from 'react';
import sRk from '../../videos/rukmini/script.json';
import tRk from '../../videos/rukmini/timings.json';
import sSh from '../../videos/shanta/script.json';
import tSh from '../../videos/shanta/timings.json';
import sGt from '../../videos/ganeshtulsi/script.json';
import tGt from '../../videos/ganeshtulsi/timings.json';
import {A, blink, EndCard, FireAltar, Flash, ForestBG, Glow, Hills, lerp, p, PalaceBG, Rays, Sky, Stars, Svg} from '../kit';
import {Baby, Chariot, Moon, Scroll} from './batch5';
import {Diyas, TulsiPlant, Waves} from './auto-20261204';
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
const sit = {legL: 80, legR: -80, armL: 110, armR: -110};
const Tears: React.FC<{f: number; x: number; y: number}> = ({f, x, y}) => (
  <g>{[0, 1].map((i) => { const t = ((f + i * 20) % 40) / 40; return <ellipse key={i} cx={x + i * 36} cy={y + t * 80} rx={6} ry={10} fill="#9AD0FF" opacity={1 - t} />; })}</g>
);
// Folded letter with a red seal.
const Letter: React.FC<{x: number; y: number; s?: number; rot?: number; open?: number}> = ({x, y, s = 1, rot = 0, open = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <Glow cx={0} cy={0} r={130} c="#FFE27A" o={0.5} />
    <rect x={-90} y={-60 - open * 60} width={180} height={120 + open * 120} rx={6} fill="#F7E6B8" stroke="#B8862E" strokeWidth={4} />
    {open > 0.2 ? [0, 1, 2, 3, 4].map((i) => <rect key={i} x={-70} y={-90 + i * 40} width={140 - (i % 2) * 40} height={8} rx={4} fill="#8A5A1C" opacity={0.6 * open} />) : <path d="M-90 -60 L0 10 L90 -60" stroke="#B8862E" strokeWidth={4} fill="none" />}
    {open < 0.2 && <circle cx={0} cy={10} r={18} fill="#C2262E" />}
  </g>
);
const Shrine: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-170 0 V-240 H170 V0Z" fill="#C9965A" /><path d="M-130 -240 L0 -470 L130 -240Z" fill="#B8864A" />
    {[0, 1, 2].map((i) => <rect key={i} x={-90 + i * 20} y={-300 - i * 50} width={180 - i * 40} height={12} fill="#8A5A2A" />)}
    <path d="M-40 0 V-140 Q0 -190 40 -140 V0Z" fill="#3A1A0A" /><path d="M-6 -470 L0 -530 L6 -470Z" fill="#EBB43C" />
    <path d="M0 -530 l50 16 -50 16Z" fill="#E0453A" />
  </g>
);
const Mandap: React.FC<{f: number}> = ({f}) => (
  <g>
    {[200, 880].map((x) => <g key={x}><rect x={x - 18} y={1100} width={36} height={620} fill="#C2602A" /><rect x={x - 30} y={1090} width={60} height={20} fill="#EBB43C" /></g>)}
    <path d="M160 1100 Q540 960 920 1100" stroke="#EBB43C" strokeWidth={16} fill="none" />
    {Array.from({length: 9}).map((_, i) => <circle key={i} cx={220 + i * 80} cy={1080 - Math.sin((i / 8) * Math.PI) * 100 + 20 + Math.sin(f / 10 + i) * 4} r={16} fill={i % 2 ? '#F2A03A' : '#F2D04A'} />)}
  </g>
);

// ================= RUKMINI HARAN =================
const RK1: React.FC<SP> = ({f, dur}) => {
  const t = p(f, dur * 0.2, dur * 0.85);
  return (
    <Svg zoom={1.1 - p(f, 0, 40) * 0.1} oy={1400}>
      <PalaceBG tint="#7A1A3A" /><Mandap f={f} /><Ground c="#7A3A2A" y={1740} />
      <Glow cx={540} cy={1300} r={440} c="#FFB0C0" o={0.4} />
      <A who="rukmini" x={540} y={1690} s={2.9} pose={{eyes: 'sad', mouth: 'flat', armR: lerp(t, -40, -150), armL: 30, blink: blink(f)}} />
      <Letter x={lerp(t, 640, 790)} y={lerp(t, 1300, 950)} s={lerp(t, 0.8, 0.65)} rot={t * 30} />
    </Svg>
  );
};
const RK2: React.FC<SP> = ({f}) => (
  <Svg>
    <PalaceBG tint="#7A4A08" /><Rays f={f} cx={540} cy={1000} op={0.25} /><Ground c="#8A5A2A" y={1740} />
    <Glow cx={540} cy={1300} r={440} c="#FFD27A" o={0.4} />
    <Sparkle f={f} cx={540} cy={1250} r={360} />
    <A who="rukmini" x={540} y={1690} s={3.0} pose={{eyes: 'open', mouth: 'smile', armL: 30, armR: -40 + Math.sin(f / 10) * 6, blink: blink(f)}} />
  </Svg>
);
const RK3: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="rk3" c={DUSK} /><Hills c="#4A3A5A" y={1560} /><Ground c="#5A4A3A" y={1720} />
    <circle cx={680} cy={900} r={190} fill="#1A1438" stroke="#F0C25A" strokeWidth={6} opacity={0.9} />
    <Glow cx={680} cy={900} r={240} c="#9AD0FF" o={0.35} />
    <A who="krishna" x={680} y={1010} s={0.9} prop="flute" pose={{eyes: 'closed', mouth: 'smile', armL: -60, armR: -70}} />
    <A who="rukmini" x={420} y={1700} s={2.8} pose={{eyes: 'closed', mouth: 'smile', head: -6, armL: 110, armR: -110, blink: false}} />
  </Svg>
);
const RK4: React.FC<SP> = ({f}) => (
  <Svg shake={f % 40 < 3 ? f : 0}>
    <PalaceBG tint="#3A0E14" /><Ground c="#2A1A1A" y={1740} />
    <Glow cx={540} cy={1250} r={480} c="#FF5A3A" o={0.35} />
    <A who="rukmi" x={540} y={1690} s={3.1} prop="sword" pose={{eyes: 'angry', mouth: 'grit', armR: -150 + Math.sin(f / 5) * 8, armL: 40, blink: blink(f)}} />
  </Svg>
);
const RK5: React.FC<SP> = ({f}) => (
  <Svg>
    <PalaceBG tint="#5A1A2A" /><Ground c="#3A1A1A" y={1740} />
    <Glow cx={390} cy={1300} r={340} c="#FF7A4A" o={0.3} /><Glow cx={690} cy={1300} r={340} c="#FF7A4A" o={0.3} />
    <A who="rukmi" x={350} y={1690} s={2.5} pose={{eyes: 'open', mouth: 'smile', armR: -90, armL: 20, blink: blink(f)}} />
    <A who="shishupal" x={740} y={1690} s={2.5} flip prop="mace" pose={{eyes: 'open', mouth: 'laugh', armR: -30, armL: 30, blink: blink(f, 30)}} />
  </Svg>
);
const RK6: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="rk6" c={NIGHT} /><Stars n={40} f={f} seed="rk6" h={900} /><Moon x={800} y={620} r={60} />
    <PalaceBG tint="#141030" /><Ground c="#1E1A38" y={1740} />
    <Glow cx={540} cy={1350} r={400} c="#9AA8FF" o={0.35} />
    <A who="rukmini" x={540} y={1700} s={3.0} pose={{eyes: 'sad', mouth: 'sad', head: 10, armL: 60, armR: -100, blink: blink(f)}} />
    <Tears f={f} x={520} y={1260} />
  </Svg>
);
const RK7: React.FC<SP> = ({f, dur}) => {
  const t = p(f, dur * 0.3, dur);
  return (
    <Svg>
      <PalaceBG tint="#3A1A5A" /><Ground c="#2A1A3A" y={1740} />
      <Glow cx={540} cy={1300} r={420} c="#FFD27A" o={0.3} />
      <A who="rukmini" x={380} y={1700} s={2.7} pose={{eyes: 'open', mouth: 'flat', armR: -90, armL: 20, blink: blink(f)}} />
      <A who="brahmin" x={lerp(t, 700, 760)} y={1700} s={2.6} flip pose={{eyes: 'open', mouth: 'flat', armR: -90, armL: 20, legL: Math.sin(f / 4) * 18 * t, legR: -Math.sin(f / 4) * 18 * t, blink: blink(f, 30)}} />
      <Letter x={lerp(p(f, 0, dur * 0.3), 470, 620)} y={1380} s={0.6} />
    </Svg>
  );
};
const RKclose: React.FC<SP> = ({f}) => (
  <Ring f={f} id="rkclose" c={BRIGHT} glow="#FFB0C0">
    <A who="rukmini" x={540} y={1050 + 150 * cs(f)} s={cs(f)} pose={{eyes: 'sad', mouth: 'flat', blink: blink(f)}} />
  </Ring>
);
const RK9: React.FC<SP> = ({f, dur}) => {
  const k = p(f, 0, dur * 0.4);
  const t = p(f, dur * 0.45, dur);
  return (
    <Svg>
      <Sky id="rk9" c={NIGHT} /><Stars n={40} f={f} seed="rk9" h={1000} /><Moon x={820} y={600} r={60} /><Hills c="#1A1A2A" y={1540} /><Ground c="#2A2438" y={1720} />
      <Glow cx={540} cy={1300} r={420} c="#9AD0FF" o={0.4} />
      {t === 0 && <Letter x={640} y={1250} s={0.9} open={k} />}
      <g transform={`translate(${lerp(t, 0, 120)} 0)`}>
        <Chariot x={600} y={1740} s={1.2} f={f} />
        <A who="krishna" x={480} y={1680} s={2.7} pose={{eyes: 'open', mouth: t > 0 ? 'grit' : 'flat', armR: -90, armL: 30, blink: blink(f)}} />
      </g>
    </Svg>
  );
};
const RK10: React.FC<SP> = ({f, dur}) => {
  const t = p(f, 0, dur * 0.7);
  return (
    <Svg>
      <Sky id="rk10" c={WARM} /><Rays f={f} cx={760} cy={1000} op={0.25} /><Hills c="#7A4A2A" y={1560} /><Ground c="#8A6A3A" y={1720} />
      <Shrine x={780} y={1720} s={1.1} />
      <A who="rukmini" x={lerp(t, 260, 450)} y={1700} s={2.7} pose={{eyes: 'open', mouth: 'flat', armL: 110, armR: -110, legL: Math.sin(f / 4) * 18 * (1 - t), legR: -Math.sin(f / 4) * 18 * (1 - t), blink: blink(f)}} />
      <Diyas f={f} xs={[160, 940]} y={1790} />
    </Svg>
  );
};
const RK11: React.FC<SP> = ({f, dur}) => {
  const t = p(f, dur * 0.35, dur);
  return (
    <Svg shake={t > 0 && t < 0.3 ? f : 0}>
      <Sky id="rk11" c={WARM} /><Rays f={f} cx={540} cy={1000} op={0.3} /><Hills c="#7A4A2A" y={1560} /><Ground c="#8A6A3A" y={1720} />
      <g transform={`translate(${lerp(t, 0, -120)} 0)`}>
        <Chariot x={620} y={1740} s={1.2} f={f} />
        <A who="krishna" x={370} y={1680} s={2.5} pose={{eyes: 'open', mouth: 'smile', armR: -100, armL: 30, blink: blink(f)}} />
        <A who="rukmini" x={lerp(p(f, 0, dur * 0.35), 860, 730)} y={lerp(p(f, 0, dur * 0.35), 1700, 1640)} s={2.3} flip pose={{eyes: 'open', mouth: 'smile', armL: 60, armR: -60, blink: blink(f, 30)}} />
      </g>
      <Sparkle f={f} cx={540} cy={1250} r={360} o={t} />
    </Svg>
  );
};
const RK12: React.FC<SP> = ({f}) => <Scroll f={f} id="rk12" />;
const RK13: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="rk13" c={NIGHT} /><Stars n={40} f={f} seed="rk13" h={900} /><Moon x={800} y={620} r={60} /><Ground c="#2A2438" y={1720} />
    <Glow cx={540} cy={1400} r={460} c="#FFB06A" o={0.45} />
    <A who="rukmini" x={390} y={1700} s={2.6} pose={{eyes: 'open', mouth: 'smile', armL: 110, armR: -110, blink: blink(f)}} />
    <A who="krishna" x={690} y={1700} s={2.6} flip pose={{eyes: 'open', mouth: 'smile', armR: -40, armL: 20, blink: blink(f, 30)}} />
    <Diyas f={f} xs={[200, 540, 880]} y={1800} />
  </Svg>
);
const RK14: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="rk14" c={NIGHT} /><Stars n={40} f={f} seed="rk14" h={1000} /><Ground c="#1E1A38" />
    <Glow cx={370} cy={1300} r={320} c="#FF7A4A" o={0.4} /><Glow cx={720} cy={1300} r={320} c="#FFB0C0" o={0.45} />
    <Chariot x={460} y={1740} s={1.0} f={f} />
    <A who="krishna" x={370} y={1690} s={2.3} pose={{eyes: 'open', mouth: 'grit', armR: -90, blink: blink(f)}} />
    <A who="rukmini" x={740} y={1700} s={2.6} flip pose={{eyes: 'open', mouth: 'smile', armL: 110, armR: -110, blink: blink(f, 30)}} />
  </Svg>
);
export const rukmini: Cfg = {
  id: 'RukminiHaran', voice: 'rukmini.wav', script: sRk, timings: tRk, pushIn: true,
  hook: 'दुल्हन ने शादी से पहले कृष्ण को चिट्ठी भेजी',
  scenes: [[RK1, [0]], [RK2, [1]], [RK3, [2]], [RK4, [3]], [RK5, [4]], [RK6, [5]], [RK7, [6]], [RKclose, [7]], [RK9, [8]], [RK10, [9]], [RK11, [10]], [RK12, [11]], [RK13, [12]], [RK14, [13]], [RK1, [14]]],
  titles: Array.from({length: 15}, () => null),
  fx: {},
  end: END, endScene: EndCard,
};

// ================= SHANTA, RAM KI BEHEN =================
const Rain: React.FC<{f: number; o?: number}> = ({f, o = 1}) => (
  <g opacity={o}>{Array.from({length: 50}).map((_, i) => { const x = (i * 83) % 1180 - 50; const y = ((f * 22 + i * 157) % 1500) + 400; return <line key={i} x1={x} y1={y} x2={x - 10} y2={y + 50} stroke="#BFE6FF" strokeWidth={4} opacity={0.7} />; })}</g>
);
const Cracks: React.FC<{o?: number}> = ({o = 1}) => (
  <g opacity={o} stroke="#4A2A14" strokeWidth={6} fill="none">
    <path d="M100 1800 l80 40 l60 -30 l90 50" /><path d="M560 1780 l-40 60 l70 40" /><path d="M780 1820 l90 -20 l40 60 l100 -10" />
  </g>
);
const DeadTree: React.FC<{x: number; y?: number; s?: number}> = ({x, y = 1720, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#4A3020" strokeLinecap="round" fill="none">
    <path d="M0 0 V-360" strokeWidth={30} /><path d="M0 -220 L-90 -320 M0 -280 L80 -380 M-90 -320 L-120 -400 M80 -380 L130 -420" strokeWidth={14} />
  </g>
);
const SH1: React.FC<SP> = ({f, dur}) => {
  const t = p(f, dur * 0.25, dur * 0.9);
  return (
    <Svg zoom={1.1 - p(f, 0, 40) * 0.1} oy={1400}>
      <PalaceBG tint="#5A1A3A" /><Ground c="#5A3A2A" y={1740} />
      <Glow cx={540} cy={1300} r={460} c="#FFB06A" o={0.35} />
      <A who="dashrath" x={330} y={1690} s={2.5} pose={{eyes: 'sad', mouth: 'flat', armR: lerp(t, -110, -60), armL: 30, blink: blink(f)}} />
      <A who="romapad" x={760} y={1690} s={2.5} flip pose={{eyes: 'open', mouth: 'smile', armR: -110, armL: 20, blink: blink(f, 30)}} />
      <Baby x={lerp(t, 470, 610)} y={1400} s={0.8} cry={t > 0.5} />
    </Svg>
  );
};
const SH2: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="sh2" c={DUSK} /><Rays f={f} cx={540} cy={1100} op={0.3} /><Hills c="#4A3A5A" y={1560} /><Ground c="#5A4A3A" y={1720} />
    <Glow cx={540} cy={1300} r={440} c="#FFD27A" o={0.4} />
    <Sparkle f={f} cx={540} cy={1250} r={360} />
    <A who="shanta" x={540} y={1690} s={3.0} pose={{eyes: 'open', mouth: 'smile', armL: 30, armR: -40 + Math.sin(f / 10) * 6, blink: blink(f)}} />
  </Svg>
);
const SH3: React.FC<SP> = ({f}) => (
  <Svg>
    <PalaceBG tint="#7A4A08" /><Rays f={f} cx={540} cy={1000} op={0.25} /><Ground c="#8A5A2A" y={1740} />
    <Glow cx={540} cy={1300} r={420} c="#FFD27A" o={0.4} />
    <A who="dashrath" x={540} y={1690} s={3.0} pose={{eyes: 'open', mouth: 'smile', armL: 70, armR: -70, blink: blink(f)}} />
    <Baby x={540} y={1500} s={1.0} />
  </Svg>
);
const SH4: React.FC<SP> = ({f}) => (
  <Svg>
    <PalaceBG tint="#2A2A5A" /><Ground c="#2A2438" y={1740} />
    <Moon x={820} y={620} r={60} />
    <Glow cx={540} cy={1300} r={420} c="#9AA8FF" o={0.35} />
    <A who="romapad" x={540} y={1700} s={3.0} pose={{eyes: 'down', mouth: 'sad', head: 10, armL: 40, armR: -40, blink: blink(f)}} />
  </Svg>
);
const SH5: React.FC<SP> = ({f, dur}) => {
  const t = p(f, dur * 0.2, dur * 0.8);
  return (
    <Svg>
      <PalaceBG tint="#7A4A08" /><Rays f={f} cx={540} cy={1000} op={0.25} /><Ground c="#8A5A2A" y={1740} />
      <A who="dashrath" x={330} y={1690} s={2.5} pose={{eyes: 'sad', mouth: 'flat', armR: lerp(t, -110, -40), armL: 20, blink: blink(f)}} />
      <A who="romapad" x={760} y={1690} s={2.5} flip pose={{eyes: 'open', mouth: 'smile', armR: lerp(t, -40, -110), armL: 20, blink: blink(f, 30)}} />
      <Baby x={lerp(t, 470, 610)} y={1400} s={0.8} />
      <Sparkle f={f} cx={540} cy={1400} r={140} o={t} />
    </Svg>
  );
};
const SHclose: React.FC<SP> = ({f}) => (
  <Ring f={f} id="shclose" c={BRIGHT} glow="#FFC28A">
    <A who="shanta" x={540} y={1050 + 150 * cs(f)} s={cs(f)} pose={{eyes: 'sad', mouth: 'sad', blink: blink(f)}} />
  </Ring>
);
const SH7: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="sh7" c={['#3A1A06', '#B2501E', '#F2A04A']} /><Glow cx={540} cy={800} r={300} c="#FFE27A" o={0.6} /><circle cx={540} cy={800} r={110} fill="#FFE29A" />
    <Hills c="#7A4A2A" y={1560} /><Ground c="#B88A4A" y={1720} /><Cracks />
    <DeadTree x={180} s={1.2} /><DeadTree x={920} s={1.1} />
    <A who="oldman" x={540} y={1700} s={2.8} pose={{eyes: 'sad', mouth: 'o', head: Math.sin(f / 12) * 6, armL: 140, armR: -140, blink: blink(f)}} />
  </Svg>
);
const SH8: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.35, dur * 0.7);
  return (
    <Svg>
      <ForestBG f={f} />
      <Glow cx={540} cy={1200} r={460} c="#9AD0FF" o={0.3 + k * 0.3} />
      <Rain f={f} o={k} />
      <A who="rishyashring" x={540} y={1700} s={3.0} pose={{eyes: k > 0 ? 'closed' : 'open', mouth: 'smile', armL: lerp(k, 30, 140), armR: lerp(k, -30, -140), blink: blink(f)}} />
    </Svg>
  );
};
const SH9: React.FC<SP> = ({f}) => (
  <Svg>
    <PalaceBG tint="#7A4A08" /><Rays f={f} cx={540} cy={1000} op={0.3} /><Mandap f={f} /><Ground c="#8A5A2A" y={1740} />
    <FireAltar f={f} x={540} y={1780} s={0.7} />
    <A who="shanta" x={330} y={1700} s={2.5} pose={{eyes: 'down', mouth: 'smile', armL: 110, armR: -110, blink: blink(f)}} />
    <A who="rishyashring" x={750} y={1700} s={2.5} flip pose={{eyes: 'open', mouth: 'smile', armL: 110, armR: -110, blink: blink(f, 30)}} />
  </Svg>
);
const SH10: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="sh10" c={NIGHT} /><Stars n={40} f={f} seed="sh10" h={900} /><Moon x={800} y={620} r={60} />
    <PalaceBG tint="#141030" /><Ground c="#1E1A38" y={1740} />
    <Glow cx={540} cy={1350} r={420} c="#9AA8FF" o={0.35} />
    <A who="dashrath" x={540} y={1700} s={3.0} pose={{eyes: 'sad', mouth: 'sad', head: 10, armL: 60, armR: -60, blink: blink(f)}} />
  </Svg>
);
const SH11: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.4, dur * 0.8);
  return (
    <Svg>
      <Sky id="sh11" c={WARM} /><Rays f={f} cx={540} cy={1100} op={0.3} /><Ground c="#8A5A2A" y={1740} />
      <FireAltar f={f} x={540} y={1800} s={0.85} />
      <A who="rishyashring" x={300} y={1720} s={2.4} pose={{eyes: 'closed', mouth: 'o', ...sit}} />
      <A who="dashrath" x={790} y={1720} s={2.4} flip pose={{eyes: 'open', mouth: 'flat', legL: 80, legR: -80, armL: 110, armR: -110, blink: blink(f)}} />
      <g opacity={k}><Glow cx={540} cy={1200} r={200} c="#FFE27A" o={0.7} /><circle cx={540} cy={1200} r={70} fill="#F2D27A" stroke="#B8862E" strokeWidth={8} /><ellipse cx={540} cy={1170} rx={50} ry={20} fill="#F7E6B8" /></g>
    </Svg>
  );
};
const SH12: React.FC<SP> = ({f}) => <Scroll f={f} id="sh12" />;
const SH13: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="sh13" c={DUSK} /><Rays f={f} cx={540} cy={1000} op={0.25} />
    <path d="M-100 1500 L200 1000 L420 1350 L640 900 L900 1300 L1180 1050 V1720 H-100Z" fill="#4A5A7A" />
    <path d="M150 1080 L200 1000 L250 1080Z M590 990 L640 900 L690 990Z" fill="#F4F4FA" />
    <Ground c="#3E6A3A" y={1720} />
    <Shrine x={540} y={1720} s={1.2} />
    <Diyas f={f} xs={[180, 900]} y={1790} />
  </Svg>
);
const SH14: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="sh14" c={NIGHT} /><Stars n={40} f={f} seed="sh14" h={1000} /><Ground c="#1E1A38" />
    <Glow cx={370} cy={1300} r={320} c="#9AD0FF" o={0.45} /><Glow cx={720} cy={1300} r={320} c="#FF7A4A" o={0.4} />
    <A who="dashrath" x={370} y={1690} s={2.6} pose={{eyes: 'open', mouth: 'flat', armR: -60, blink: blink(f)}} />
    <A who="shanta" x={720} y={1700} s={2.6} flip pose={{eyes: 'sad', mouth: 'flat', armL: 30, armR: -30, blink: blink(f, 30)}} />
  </Svg>
);
export const shanta: Cfg = {
  id: 'RamKiBehen', voice: 'shanta.wav', script: sSh, timings: tSh, pushIn: true,
  hook: 'राम की बड़ी बहन, जिन्हें पिता ने दे दिया',
  scenes: [[SH1, [0]], [SH2, [1]], [SH3, [2]], [SH4, [3]], [SH5, [4]], [SHclose, [5]], [SH7, [6]], [SH8, [7]], [SH9, [8]], [SH10, [9]], [SH11, [10]], [SH12, [11]], [SH13, [12]], [SH14, [13]], [SH1, [14]]],
  titles: Array.from({length: 15}, () => null),
  fx: {},
  end: END, endScene: EndCard,
};

// ================= GANESH & TULSI =================
const Curse: React.FC<{f: number; x0: number; x1: number; y: number; k: number; c?: string}> = ({f, x0, x1, y, k, c = '#FF5A1A'}) => {
  const x = lerp(k, x0, x1);
  return k > 0 && k < 1 ? (
    <g><path d={`M${x0} ${y} Q${(x0 + x) / 2} ${y - 120 + Math.sin(f) * 10} ${x} ${y}`} stroke={c} strokeWidth={22} fill="none" strokeLinecap="round" opacity={0.8} /><Glow cx={x} cy={y} r={140} c={c} o={0.8} /></g>
  ) : null;
};
const Modak: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-50 0 Q-60 -50 0 -100 Q60 -50 50 0Z" fill="#F7E6B8" stroke="#C9A050" strokeWidth={4} />{[-30, -10, 10, 30].map((dx) => <path key={dx} d={`M${dx} 0 Q${dx * 0.6} -50 0 -96`} stroke="#C9A050" strokeWidth={3} fill="none" />)}</g>
);
const Durva: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>{[-30, -15, 0, 15, 30].map((a, i) => <path key={i} d="M0 0 Q6 -60 0 -130" stroke={i % 2 ? '#3E9A3A' : '#5AB84A'} strokeWidth={8} fill="none" strokeLinecap="round" transform={`rotate(${a})`} />)}</g>
);
const River: React.FC<{f: number; id: string; c?: string[]}> = ({f, id, c = DUSK}) => (
  <g><Sky id={id} c={c} /><Hills c="#4A5A6A" y={1450} /><Waves f={f} y={1480} c="#3A6A9A" /><Ground c="#8A7A5A" y={1700} /></g>
);
const GT1: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.4, dur * 0.75);
  return (
    <Svg zoom={1.1 - p(f, 0, 40) * 0.1} oy={1400} shake={k > 0 && k < 1 ? f : 0}>
      <River f={f} id="gt1" c={['#1A0606', '#7A1E10', '#F2703A']} />
      <Glow cx={540} cy={1300} r={460} c="#FF7A3A" o={0.4} />
      <A who="tulsi" x={320} y={1700} s={2.5} pose={{eyes: k > 0 ? 'shock' : 'open', mouth: k > 0 ? 'o' : 'smile', armR: -110, armL: 30, blink: blink(f)}} />
      <A who="ganesh" x={740} y={1700} s={2.2} flip pose={{eyes: 'angry', mouth: 'grit', armR: lerp(k, -40, -130), armL: 30, blink: blink(f, 30)}} />
      <Curse f={f} x0={640} x1={400} y={1300} k={k} />
      <Flash t={p(f, dur * 0.7, dur * 0.85)} c="#FFE9C8" />
    </Svg>
  );
};
const GT2: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="gt2" c={WARM} /><Rays f={f} cx={540} cy={1000} op={0.3} /><Ground c="#8A5A2A" y={1740} />
    <Glow cx={540} cy={1300} r={460} c="#FFD27A" o={0.45} />
    <A who="ganesh" x={540} y={1740} s={2.5} pose={{eyes: 'open', mouth: 'smile', ...sit, armR: -110 + Math.sin(f / 10) * 6, blink: blink(f)}} />
    <Modak x={230} y={1500} s={1.3} /><Durva x={230} y={1800} s={1.0} />
    <g opacity={0.95}><TulsiPlant x={850} y={1760} s={0.6} f={f} /><path d="M770 1420 L930 1600 M930 1420 L770 1600" stroke="#C2262E" strokeWidth={18} strokeLinecap="round" /></g>
  </Svg>
);
const GT3: React.FC<SP> = ({f}) => (
  <Svg>
    <River f={f} id="gt3" />
    <Glow cx={540} cy={1300} r={460} c="#9AD0FF" o={0.4} />
    <A who="ganesh" x={540} y={1740} s={3.1} pose={{eyes: 'closed', mouth: 'smile', ...sit}} />
  </Svg>
);
const GT4: React.FC<SP> = ({f, dur}) => {
  const t = p(f, 0, dur * 0.6);
  return (
    <Svg>
      <River f={f} id="gt4" />
      <Glow cx={360} cy={1300} r={300} c="#9AD0FF" o={0.35} />
      <A who="ganesh" x={370} y={1740} s={2.1} pose={{eyes: 'closed', mouth: 'smile', ...sit}} />
      <A who="tulsi" x={lerp(t, 900, 740)} y={1700} s={2.5} flip pose={{eyes: 'open', mouth: t > 0.9 ? 'o' : 'smile', head: 6, armL: 30, armR: -30, legL: Math.sin(f / 4) * 18 * (1 - t), legR: -Math.sin(f / 4) * 18 * (1 - t), blink: blink(f)}} />
    </Svg>
  );
};
const GT5: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.3, dur * 0.5);
  return (
    <Svg>
      <River f={f} id="gt5" />
      <Glow cx={540} cy={1300} r={420} c="#FFB0C0" o={0.35} />
      <A who="ganesh" x={370} y={1740} s={2.1} pose={{eyes: k > 0.5 ? 'open' : 'closed', mouth: k > 0.5 ? 'o' : 'smile', ...sit, blink: blink(f)}} />
      <A who="tulsi" x={740} y={1700} s={2.5} flip pose={{eyes: 'open', mouth: 'smile', armL: 110, armR: -110, blink: blink(f, 30)}} />
    </Svg>
  );
};
const GT6: React.FC<SP> = ({f}) => (
  <Svg>
    <River f={f} id="gt6" />
    <Glow cx={540} cy={1300} r={460} c="#9AD0FF" o={0.4} />
    <A who="ganesh" x={540} y={1700} s={3.1} pose={{eyes: 'open', mouth: 'flat', armR: -80 + Math.sin(f / 8) * 8, armL: 30, head: Math.sin(f / 14) * 6, blink: blink(f)}} />
  </Svg>
);
const GT7: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.35, dur * 0.7);
  return (
    <Svg shake={k > 0 && k < 1 ? f : 0}>
      <River f={f} id="gt7" c={['#1A0606', '#5A1010', '#B23A1A']} />
      <Glow cx={540} cy={1300} r={460} c="#FF5A3A" o={0.4} />
      <A who="tulsi" x={320} y={1700} s={2.6} pose={{eyes: 'angry', mouth: 'grit', armR: lerp(k, -60, -120), armL: 30, blink: false}} />
      <A who="ganesh" x={740} y={1700} s={2.2} flip pose={{eyes: 'shock', mouth: 'o', armL: 30, armR: -30}} />
      <Curse f={f} x0={440} x1={700} y={1250} k={k} />
    </Svg>
  );
};
const GTclose: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.3, dur * 0.6);
  return (
    <Ring f={f} id="gtclose" c={['#3A0A06', '#B2321E', '#FF9A4A']} glow="#FF7A3A">
      <A who="ganesh" x={540} y={1050 + 150 * cs(f) * 0.92} s={cs(f) * 0.92} pose={{eyes: k > 0 ? 'angry' : 'open', mouth: 'grit', blink: false}} />
    </Ring>
  );
};
const GT9: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.2, dur * 0.8);
  return (
    <Svg>
      <River f={f} id="gt9" c={NIGHT} />
      <Glow cx={540} cy={1300} r={420} c="#7AE0A0" o={0.35} />
      {k < 1 && <A who="tulsi" x={540} y={1700} s={2.9} o={1 - k} pose={{eyes: 'shock', mouth: 'o', armL: 140, armR: -140}} />}
      {k > 0 && <TulsiPlant x={540} y={1720} s={lerp(k, 0.8, 1.6)} pot={false} f={f} />}
      <Sparkle f={f} cx={540} cy={1400} r={260} o={k} c="#BFF5C8" />
    </Svg>
  );
};
const GT10: React.FC<SP> = ({f}) => (
  <Svg>
    <River f={f} id="gt10" c={NIGHT} />
    <Moon x={820} y={620} r={60} />
    <Glow cx={540} cy={1300} r={420} c="#9AA8FF" o={0.35} />
    <A who="tulsi" x={330} y={1740} s={2.5} pose={{eyes: 'sad', mouth: 'sad', head: 10, armL: 60, armR: -100, legL: 80, legR: -80}} />
    <Tears f={f} x={310} y={1340} />
    <A who="ganesh" x={740} y={1700} s={2.2} flip pose={{eyes: 'sad', mouth: 'flat', armR: -60, armL: 20, blink: blink(f)}} />
  </Svg>
);
const GT11: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.3, dur * 0.8);
  return (
    <Svg>
      <Sky id="gt11" c={DUSK} /><Rays f={f} cx={760} cy={1000} op={0.3} /><Hills c="#4A3A5A" y={1560} /><Ground c="#5A4A3A" y={1720} />
      <Glow cx={760} cy={900} r={300} c="#9AD0FF" o={0.45 * k} />
      <A who="vishnu" x={760} y={1080} s={1.2} o={0.6 * k} pose={{eyes: 'closed', mouth: 'smile', armL: 40, armR: -40}} />
      <A who="ganesh" x={360} y={1700} s={2.3} pose={{eyes: 'open', mouth: 'smile', armR: -110, armL: 20, blink: blink(f)}} />
      <TulsiPlant x={760} y={1760} s={1.2} f={f} />
    </Svg>
  );
};
const GT12: React.FC<SP> = ({f}) => <Scroll f={f} id="gt12" />;
const GT13: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="gt13" c={WARM} /><Rays f={f} cx={540} cy={1000} op={0.3} /><Ground c="#8A5A2A" y={1740} />
    <Glow cx={540} cy={1300} r={460} c="#FFD27A" o={0.5} />
    <A who="ganesh" x={540} y={1740} s={3.0} pose={{eyes: 'open', mouth: 'smile', ...sit, blink: blink(f)}} />
    <Durva x={540} y={1840 - Math.abs(Math.sin(f / 15)) * 20} s={1.3} />
    <Diyas f={f} xs={[180, 900]} y={1800} />
  </Svg>
);
const GT14: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="gt14" c={NIGHT} /><Stars n={40} f={f} seed="gt14" h={1000} /><Ground c="#1E1A38" />
    <Glow cx={250} cy={1230} r={240} c="#7AE0A0" o={0.45} /><Glow cx={830} cy={1230} r={260} c="#FFD27A" o={0.5} />
    <Durva x={250} y={1300 + Math.sin(f / 10) * 10} s={1.6} />
    <Modak x={830} y={1300 + Math.sin(f / 10 + 1) * 10} s={1.8} />
    <A who="ganesh" x={540} y={1760} s={2.6} pose={{eyes: 'open', mouth: 'smile', ...sit, blink: blink(f)}} />
  </Svg>
);
export const ganeshtulsi: Cfg = {
  id: 'GaneshTulsi', voice: 'ganeshtulsi.wav', script: sGt, timings: tGt, pushIn: true,
  hook: 'तुलसी ने बप्पा से शादी माँगी, बदले में श्राप मिला',
  scenes: [[GT1, [0]], [GT2, [1]], [GT3, [2]], [GT4, [3]], [GT5, [4]], [GT6, [5]], [GT7, [6]], [GTclose, [7]], [GT9, [8]], [GT10, [9]], [GT11, [10]], [GT12, [11]], [GT13, [12]], [GT14, [13]], [GT1, [14]]],
  titles: Array.from({length: 15}, () => null),
  fx: {},
  end: END, endScene: EndCard,
};
