import React from 'react';
import sVp from '../../videos/vivahpanchami/script.json';
import tVp from '../../videos/vivahpanchami/timings.json';
import sGs from '../../videos/gitashrota/script.json';
import tGs from '../../videos/gitashrota/timings.json';
import sDt from '../../videos/dattatreya/script.json';
import tDt from '../../videos/dattatreya/timings.json';
import {A, BattleBG, blink, CosmicBG, EndCard, FireAltar, Flash, ForestBG, Glow, Hills, lerp, p, PalaceBG, Place, Rays, Sky, Stars, Svg} from '../kit';
import {Cow, Dog, Pushpak} from '../people';
import {Diya, Vanar} from '../chars';
import {Chariot, CloseUp, DEVF, Leaves, Moon, Q, Scroll, Versus} from './batch5';
import type {SP} from '../scenes';
import type {Cfg} from '../engine';

// ---------- shared props ----------
const T: React.FC<{x: number; y: number; s?: number; c?: string; o?: number; children: React.ReactNode}> = ({x, y, s = 90, c = '#F4EFE4', o = 1, children}) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={DEVF} fontSize={s} fill={c} opacity={o}>{children}</text>
);
const END = {pill: 'कालचित्र', title: 'ऐसी ही\nअनसुनी कथाएँ', sub: 'फॉलो करें @kaalchitra.verse'};

// Shiva's great bow (horizontal), optionally snapping in two at the middle.
const ShivDhanush: React.FC<{x: number; y: number; s?: number; brk?: number; rot?: number; glow?: boolean}> = ({x, y, s = 1, brk = 0, rot = 0, glow}) => {
  const half = (side: 1 | -1) => (
    <g transform={`rotate(${side * brk * 35}) translate(${side * brk * 60} ${brk * 30})`}>
      <path d={side < 0 ? 'M0 0 Q-180 -10 -330 -90' : 'M0 0 Q180 -10 330 -90'} stroke="#7A4A1A" strokeWidth={26} fill="none" strokeLinecap="round" />
      <path d={side < 0 ? 'M0 -6 Q-180 -16 -330 -96' : 'M0 -6 Q180 -16 330 -96'} stroke="#C9A24A" strokeWidth={6} fill="none" strokeLinecap="round" />
      {brk === 0 && side < 0 && <path d="M-330 -90 L330 -90" stroke="#EDE6DA" strokeWidth={3} />}
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {glow && <Glow cx={0} cy={-40} r={360} c="#9AD0FF" o={0.35} />}
      {half(-1)}{half(1)}
      {brk === 0 && <circle cx={0} cy={-2} r={18} fill="#EBB43C" />}
    </g>
  );
};
const BowStand: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g><rect x={x - 380} y={y} width={760} height={50} rx={12} fill="#8A5A1C" /><rect x={x - 340} y={y + 50} width={30} height={120} fill="#5A3A1A" /><rect x={x + 310} y={y + 50} width={30} height={120} fill="#5A3A1A" /></g>
);
const Garland: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    {Array.from({length: 13}).map((_, i) => { const a = Math.PI * (i / 12); return <circle key={i} cx={Math.cos(a) * 60} cy={Math.sin(a) * 80} r={13} fill={i % 2 ? '#F29A2A' : '#E2413A'} />; })}
  </g>
);
const Mandap: React.FC<{x: number; y: number; s?: number; empty?: boolean}> = ({x, y, s = 1, empty}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-200, 200].map((dx) => <rect key={dx} x={dx - 14} y={-420} width={28} height={420} fill="#C98A3A" />)}
    <path d="M-250 -420 L0 -560 L250 -420Z" fill="#C2262E" /><rect x={-250} y={-432} width={500} height={20} fill="#EBB43C" />
    {[0, 1, 2, 3, 4, 5, 6].map((i) => <circle key={i} cx={-180 + i * 60} cy={-395 + (i % 2) * 14} r={12} fill="#F29A2A" />)}
    <rect x={-240} y={-10} width={480} height={30} rx={6} fill="#8A5A1C" />
    {empty && <g opacity={0.95}><circle cx={0} cy={-210} r={130} fill="none" stroke="#E2413A" strokeWidth={22} /><path d="M-92 -302 L92 -118" stroke="#E2413A" strokeWidth={22} strokeLinecap="round" /></g>}
  </g>
);
const Hut: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-160} width={300} height={160} fill="#B8864A" />
    <path d="M-200 -150 L0 -320 L200 -150Z" fill="#8A6A2A" /><path d="M-200 -150 L0 -320 L200 -150" stroke="#5A4A1A" strokeWidth={8} fill="none" />
    <path d="M-40 0 v-100 h80 v100Z" fill="#3A2410" />
  </g>
);
const Ashram: React.FC<{f: number; night?: boolean}> = ({f, night}) => (
  <g>
    <Sky id={night ? 'ashn' : 'ashd'} c={night ? ['#05060f', '#1A1A3A', '#2A2A50'] : ['#3A6A9A', '#9AC8E8', '#F2E2B0']} />
    {night && <Stars n={50} f={f} seed="ash" h={1000} />}
    <Hills c={night ? '#141A30' : '#5A8A5A'} y={1300} />
    <Hut x={820} y={1560} s={1.1} />
    <rect y={1540} width={1080} height={380} fill={night ? '#1A2018' : '#7A9A4A'} />
    <Place x={120} y={1520} s={2}><Leaves x={0} y={0} s={1} /></Place>
  </g>
);
// A divine baby with its own skin colour and a small symbol above.
const DevBaby: React.FC<{x: number; y: number; s?: number; skin: string; sym?: 'lotus' | 'chakra' | 'trishul'; eyes?: 'open' | 'closed'}> = ({x, y, s = 1, skin, sym, eyes = 'closed'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={30} rx={66} ry={46} fill="#F4EFE4" /><path d="M-60 20 Q0 60 60 20" stroke="#E2B04A" strokeWidth={6} fill="none" />
    <circle cx={0} cy={-36} r={46} fill={skin} /><path d="M-30 -66 Q0 -88 30 -66" stroke="#1d1410" strokeWidth={10} fill="none" />
    {eyes === 'closed' ? [-15, 15].map((dx) => <path key={dx} d={`M${dx - 7} -40 q7 6 14 0`} stroke="#1d1410" strokeWidth={4} fill="none" strokeLinecap="round" />) : [-15, 15].map((dx) => <circle key={dx} cx={dx} cy={-40} r={6} fill="#1d1410" />)}
    <path d="M-9 -18 q9 8 18 0" stroke="#5a2410" strokeWidth={4} fill="none" strokeLinecap="round" />
    {sym === 'lotus' && <g transform="translate(0 -120)">{[-20, 0, 20].map((dx, i) => <path key={i} d={`M${dx * 0.5} 0 Q${dx} -26 ${dx * 1.1} -40 Q${dx * 1.6} -20 ${dx} 0Z`} fill="#F29AC0" />)}</g>}
    {sym === 'chakra' && <g transform="translate(0 -140)"><circle r={22} fill="none" stroke="#F2C24A" strokeWidth={7} />{[0, 45, 90, 135].map((a) => <path key={a} d="M-22 0 H22" stroke="#F2C24A" strokeWidth={4} transform={`rotate(${a})`} />)}</g>}
    {sym === 'trishul' && <g transform="translate(0 -125)"><rect x={-3} y={-10} width={6} height={30} fill="#D9E1E8" /><path d="M0 -40 L6 -10 L-6 -10Z M-22 -32 Q-22 -8 0 -6 Q22 -8 22 -32 L16 -14 Q0 -10 -16 -14Z" fill="#D9E1E8" /></g>}
  </g>
);
const Cradle: React.FC<{x: number; y: number; f: number; s?: number; awake?: boolean}> = ({x, y, f, s = 1, awake}) => {
  const sw = Math.sin(f / 14) * 7;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-330 -520 h660" stroke="#8A5A1C" strokeWidth={16} />
      <g transform={`rotate(${sw} 0 -520)`}>
        <path d="M-260 -520 L-280 -80 M260 -520 L280 -80" stroke="#C9A24A" strokeWidth={6} />
        <path d="M-300 -80 Q0 80 300 -80Z" fill="#B8642E" stroke="#EBB43C" strokeWidth={8} />
        <DevBaby x={-170} y={-120} s={0.95} skin="#E2B04A" sym="lotus" eyes={awake ? 'open' : 'closed'} />
        <DevBaby x={0} y={-108} s={0.95} skin="#3A63C8" sym="chakra" eyes={awake ? 'open' : 'closed'} />
        <DevBaby x={170} y={-120} s={0.95} skin="#8FB3D6" sym="trishul" eyes={awake ? 'open' : 'closed'} />
      </g>
    </g>
  );
};
const Drops: React.FC<{f: number; x0: number; y0: number; x1: number; y1: number; k: number}> = ({f, x0, y0, x1, y1, k}) => (
  <g>{k > 0 && Array.from({length: 7}).map((_, i) => { const t = ((f * 0.03 + i / 7) % 1) * k; const x = lerp(t, x0, x1); const y = lerp(t, y0, y1) - Math.sin(t * Math.PI) * 220; return <circle key={i} cx={x} cy={y} r={11} fill="#BFE6F2" opacity={0.9} />; })}</g>
);
const FlagHanu: React.FC<{x: number; y: number; s?: number; f: number}> = ({x, y, s = 1, f}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 0 v-420" stroke="#5A3A1A" strokeWidth={10} />
    <path d={`M0 -420 L${200 + Math.sin(f / 5) * 10} -380 L0 -330Z`} fill="#E0453A" />
    <Place x={70} y={-372} s={0.62}><Vanar kind="hanuman" prop="gada" pose={{eyes: 'open', mouth: 'smile'} as any} /></Place>
  </g>
);
const DivineEye: React.FC<{x: number; y: number; f: number; s?: number}> = ({x, y, f, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Glow cx={0} cy={0} r={200} c="#9AD0FF" o={0.4 + Math.sin(f / 6) * 0.1} />
    <path d="M-150 0 Q0 -110 150 0 Q0 110 -150 0Z" fill="#F4EFE4" stroke="#F0C25A" strokeWidth={8} />
    <circle r={52} fill="#3A63C8" /><circle r={22} fill="#0a0c18" /><circle cx={14} cy={-14} r={8} fill="#fff" />
  </g>
);
const Portal: React.FC<{x: number; y: number; r?: number; children: React.ReactNode; id: string}> = ({x, y, r = 170, children, id}) => (
  <g>
    <defs><clipPath id={id}><circle cx={x} cy={y} r={r} /></clipPath></defs>
    <circle cx={x} cy={y} r={r} fill="#1A1438" />
    <g clipPath={`url(#${id})`}>{children}</g>
    <circle cx={x} cy={y} r={r} fill="none" stroke="#F0C25A" strokeWidth={8} />
    <Glow cx={x} cy={y} r={r * 1.3} c="#7A6AFF" o={0.2} />
  </g>
);
const Flames: React.FC<{f: number; x: number; y: number; w?: number; h?: number}> = ({f, x, y, w = 420, h = 260}) => (
  <g>{Array.from({length: 9}).map((_, i) => { const dx = -w / 2 + (i / 8) * w; const hh = h * (0.6 + 0.4 * Math.abs(Math.sin(f / 4 + i))); return <path key={i} d={`M${x + dx - 34} ${y} Q${x + dx} ${y - hh} ${x + dx + 34} ${y}Z`} fill={i % 2 ? '#F2A02A' : '#E2413A'} opacity={0.9} />; })}</g>
);

// ================= VIVAH PANCHAMI =================
const VP1: React.FC<SP> = ({f}) => (
  <Svg zoom={1.22 - p(f, 0, 40) * 0.18} oy={1350}>
    <PalaceBG tint="#5A1A08" />
    <Glow cx={300} cy={1300} r={420} c="#FFD27A" o={0.45} />
    <Rays f={f} cx={300} cy={1250} op={0.18} />
    <A who="ram" x={220} y={1700} s={1.9} pose={{eyes: 'open', mouth: 'smile', blink: blink(f)}} />
    <A who="sita" x={390} y={1700} s={1.8} flip pose={{eyes: 'open', mouth: 'smile', blink: blink(f, 30)}} />
    <Garland x={220} y={1420} s={0.75} />
    <Mandap x={800} y={1720} s={0.95} empty />
    <A who="urmila" x={800} y={1720} s={1.5} o={0.55} pose={{eyes: 'down', mouth: 'flat'}} />
  </Svg>
);
const VP2: React.FC<SP> = ({f}) => (
  <Svg>
    <PalaceBG tint="#3A1A08" />
    <Glow cx={540} cy={1450} r={420} c="#9AD0FF" o={0.25} />
    <BowStand x={540} y={1200} />
    <ShivDhanush x={540} y={1190} s={1.05} glow />
    <A who="janak" x={260} y={1720} s={2.1} pose={{eyes: 'open', mouth: 'flat', armR: -120, blink: blink(f)}} />
    <A who="sita" x={830} y={1720} s={2} flip pose={{eyes: 'down', mouth: 'smile'}} />
  </Svg>
);
const VP3: React.FC<SP> = ({f}) => {
  const strain = Math.sin(f / 3) * 3;
  return (
    <Svg shake={f % 20 < 3 ? f : 0}>
      <PalaceBG tint="#2A1408" />
      <BowStand x={540} y={1480} />
      <ShivDhanush x={540} y={1470} s={1.05} />
      <A who="jarasandh" x={540} y={1700} s={2} pose={{eyes: 'shock', mouth: 'grit', armL: -170 + strain, armR: 170 - strain}} />
      <A who="duryodhan" x={180} y={1760} s={1.7} pose={{eyes: 'angry', mouth: 'flat'}} />
      <A who="soldier" x={910} y={1760} s={1.7} flip pose={{eyes: 'sad', mouth: 'o'}} />
    </Svg>
  );
};
const VP4: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.2, dur * 0.7);
  return (
    <Svg>
      <PalaceBG tint="#3A1A08" />
      <Glow cx={700} cy={1350} r={380 * (0.4 + k)} c="#FFD27A" o={0.45} />
      <A who="vishwamitra" x={300} y={1700} s={2.1} pose={{eyes: 'open', mouth: 'smile', armR: -110, blink: blink(f)}} />
      <A who="ram" x={720} y={lerp(k, 1780, 1700)} s={2.2} flip prop="bow" pose={{eyes: 'open', mouth: 'flat'}} />
    </Svg>
  );
};
const VP5: React.FC<SP> = ({f, dur}) => {
  const lift = p(f, 0, dur * 0.4);
  const brk = p(f, dur * 0.5, dur * 0.75);
  return (
    <Svg shake={brk > 0 && brk < 0.3 ? f : 0}>
      <PalaceBG tint="#3A1A08" />
      <Rays f={f} cx={540} cy={1150} op={0.25} />
      <Glow cx={540} cy={1150} r={520} c="#9AD0FF" o={0.35 + brk * 0.3} />
      <ShivDhanush x={540} y={lerp(lift, 1480, 1080)} s={1.05} brk={brk} glow />
      <A who="ram" x={540} y={1720} s={2.3} pose={{eyes: brk > 0 ? 'closed' : 'open', mouth: 'flat', armL: lerp(lift, 0, -165), armR: lerp(lift, 0, 165)}} />
      <Flash t={p(f, dur * 0.48, dur * 0.62)} c="#E8F6FF" />
    </Svg>
  );
};
const VP6: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.15, dur * 0.65);
  return (
    <Svg>
      <PalaceBG tint="#5A1A08" />
      <Glow cx={540} cy={1300} r={480} c="#FFD27A" o={0.45} />
      {Array.from({length: 14}).map((_, i) => <circle key={i} cx={(i * 83 + 40) % 1080} cy={(f * 6 + i * 140) % 1300 + 600} r={10} fill={i % 2 ? '#F29A2A' : '#E2413A'} opacity={0.85} />)}
      <A who="ram" x={380} y={1700} s={2.2} pose={{eyes: 'open', mouth: 'smile', blink: blink(f)}} />
      <A who="sita" x={720} y={1700} s={2.1} flip pose={{eyes: 'open', mouth: 'smile', armL: lerp(k, 0, -120), armR: lerp(k, 0, 120)}} />
      <Garland x={lerp(k, 640, 380)} y={lerp(k, 1430, 1420)} s={0.85} />
    </Svg>
  );
};
const VP7: React.FC<SP> = ({f, dur}) => {
  const k = p(f, 0, dur * 0.7);
  return (
    <Svg zoom={1 + f * 0.0012} oy={1250}>
      <CosmicBG f={f} c="#5A2A1A" />
      {Array.from({length: 5}).map((_, i) => { const x = 220 + i * 160; const lit = (i + 1) / 5 <= k + 0.01; return <g key={i}><circle cx={x} cy={1380} r={i === 4 ? 56 : 40} fill="#1A1A2A" stroke={i === 4 ? '#F0C25A' : '#8A8AA0'} strokeWidth={i === 4 ? 6 : 2} /><circle cx={x + (1 - (i + 1) / 5) * 28} cy={1380} r={i === 4 ? 50 : 36} fill="#F3EAD0" opacity={lit ? 0.95 : 0.2} /></g>; })}
      <T x={540} y={1080} s={170} c="#F0C25A">५</T>
      <T x={540} y={1210} s={70} c="#F4EFE4">विवाह पंचमी</T>
    </Svg>
  );
};
const VPclose: React.FC<SP> = ({f}) => (
  <CloseUp who="sita" f={f} id="vpclose" c={['#3A0A1A', '#B2304A', '#F28A6A']} pose={{eyes: 'sad', mouth: 'sad'}}>
    <Glow cx={540} cy={1050} r={600} c="#FF9A8A" o={0.3} />
  </CloseUp>
);
const VP9: React.FC<SP> = ({f, dur}) => {
  const t = p(f, dur * 0.3, dur);
  return (
    <Svg>
      <ForestBG f={f} night />
      <A who="ram" x={200} y={1720} s={1.8} prop="bow" pose={{eyes: 'shock', mouth: 'o', armR: -100}} />
      <Place x={lerp(t, 600, 820)} y={1300} s={1.3}><Pushpak /></Place>
      <A who="ravan" x={lerp(t, 540, 760)} y={1260} s={1.3} pose={{eyes: 'angry', mouth: 'laugh'}} />
      <A who="sita" x={lerp(t, 680, 900)} y={1260} s={1.2} flip pose={{eyes: 'shock', mouth: 'o', armL: -160, armR: 160}} />
    </Svg>
  );
};
const VP10: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="vp10" c={['#1A0604', '#5A1A08', '#C2502A']} />
    <Glow cx={540} cy={1500} r={560} c="#FF7A2A" o={0.45} />
    <A who="sita" x={540} y={1680} s={2.3} pose={{eyes: 'closed', mouth: 'flat', armL: -30, armR: 30}} />
    <Flames f={f} x={540} y={1760} w={700} h={340} />
    <A who="ram" x={150} y={1760} s={1.6} pose={{eyes: 'sad', mouth: 'flat'}} />
  </Svg>
);
const VP11: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.25, dur * 0.85);
  return (
    <Svg>
      <Sky id="vp11" c={['#1A1408', '#5A3A14', '#C2903A']} />
      <Rays f={f} cx={540} cy={1500} op={0.25} />
      <defs><clipPath id="vp11c"><rect x={0} y={0} width={1080} height={1640} /></clipPath></defs>
      <g clipPath="url(#vp11c)"><A who="sita" x={540} y={lerp(k, 1640, 2000)} s={2.2} pose={{eyes: 'closed', mouth: 'smile', armL: -20, armR: 20}} /></g>
      <path d={`M0 1640 H${540 - 220 * Math.min(1, k * 3)} L540 ${1640 + 120 * Math.min(1, k * 3)} L${540 + 220 * Math.min(1, k * 3)} 1640 H1080 V1920 H0Z`} fill="#6A4A2A" />
      <Glow cx={540} cy={1660} r={260} c="#FFD27A" o={0.5} />
      <A who="ganga" x={540} y={1840} s={1.4} o={Math.min(1, k * 2)} pose={{eyes: 'closed', mouth: 'smile', armL: -140, armR: 140}} />
    </Svg>
  );
};
const VP12: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="vp12" c={['#2A3A5A', '#C2805A', '#F2C27A']} />
    <Hills c="#5A6A3A" y={1350} />
    {[180, 900].map((x, i) => <g key={x}><rect x={x - 110} y={1260} width={220} height={260} fill={i ? '#C98A5A' : '#B8764A'} /><path d={`M${x - 140} 1270 L${x} 1140 L${x + 140} 1270Z`} fill="#7A4A2A" />{[0, 1, 2].map((j) => <circle key={j} cx={x - 60 + j * 60} cy={1340} r={14} fill="#E2413A" />)}</g>)}
    <rect y={1520} width={1080} height={400} fill="#8A6A3A" />
    <A who="mother" x={420} y={1720} s={2.2} pose={{eyes: 'sad', mouth: 'flat', armR: 40}} />
    <A who="urmila" x={660} y={1730} s={1.6} flip pose={{eyes: 'open', mouth: 'smile', blink: blink(f)}} />
  </Svg>
);
const VP13: React.FC<SP> = ({f}) => (
  <Svg zoom={1 + f * 0.0012} oy={1450}>
    <Sky id="vp13" c={['#1A0E06', '#5A3A14', '#C2903A']} />
    <Glow cx={540} cy={1350} r={460} c="#FFD27A" o={0.4} />
    <rect x={240} y={1600} width={600} height={40} rx={10} fill="#8A5A1C" />
    <A who="ram" x={430} y={1600} s={1.6} pose={{eyes: 'closed', mouth: 'smile'}} />
    <A who="sita" x={650} y={1600} s={1.5} flip pose={{eyes: 'closed', mouth: 'smile'}} />
    {Array.from({length: 10}).map((_, i) => <circle key={i} cx={300 + i * 52} cy={1050 + ((f * 5 + i * 70) % 520)} r={11} fill={i % 2 ? '#F29A2A' : '#E2413A'} />)}
    {[200, 880].map((x, i) => <g key={x} transform={`translate(${x} 1700) scale(1.3)`}><Diya flame={1} t={f + i * 9} /></g>)}
  </Svg>
);
const VP14: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="vp14" c={['#0a0608', '#2A1438', '#0a0608']} />
    <Versus a="शुभ" b="अशुभ" f={f} />
    <A who="ram" x={300} y={1700} s={2} pose={{eyes: 'open', mouth: 'smile', blink: blink(f)}} />
    <A who="sita" x={780} y={1700} s={1.9} flip pose={{eyes: 'open', mouth: 'smile', blink: blink(f, 30)}} />
  </Svg>
);
export const vivahpanchami: Cfg = {
  id: 'VivahPanchami', voice: 'vivahpanchami.wav', script: sVp, timings: tVp, pushIn: true,
  hook: 'राम-सीता के विवाह के दिन बेटियों की शादी नहीं होती',
  scenes: [[VP1, [0]], [VP2, [1]], [VP3, [2]], [VP4, [3]], [VP5, [4]], [VP6, [5]], [VP7, [6]], [VPclose, [7]], [VP9, [8]], [VP10, [9]], [VP11, [10]], [VP12, [11]], [VP13, [12]], [VP14, [13]], [VP1, [14]]],
  titles: [
    null,
    {pill: 'जनक की', title: 'शर्त'},
    {pill: 'हिला तक नहीं', title: 'शिव धनुष', red: 'धनुष'},
    {pill: 'गुरु की आज्ञा', title: 'राम उठे'},
    {pill: 'एक झटके में', title: 'धनुष टूटा', red: 'टूटा'},
    {pill: 'सीता ने डाली', title: 'वरमाला'},
    {pill: 'मार्गशीर्ष शुक्ल', title: 'पंचमी'},
    {pill: 'विवाह के बाद', title: 'दुख ही दुख', red: 'दुख'},
    {pill: 'वनवास और', title: 'सीता हरण'},
    {pill: 'फिर भी', title: 'अग्नि परीक्षा', red: 'अग्नि'},
    {pill: 'आख़िर में', title: 'धरती में समाईं'},
    {pill: 'मिथिला की', title: 'लोक मान्यता'},
    {pill: 'इस बार', title: 'विवाह पंचमी'},
    {pill: 'आपकी राय', title: 'शुभ या अशुभ?'},
    {pill: 'कालचित्र', title: 'फॉलो करें'},
  ],
  fx: {1: {quote: 'जो धनुष चढ़ाएगा, सीता उसी की'}, 4: {label: 'वाल्मीकि रामायण • बालकांड'}, 6: {label: 'मार्गशीर्ष शुक्ल पंचमी'}, 8: {num: '14 साल'}, 11: {label: 'मिथिला • नेपाल'}},
  end: END, endScene: EndCard,
};

// ================= GITA KE 4 SHROTA =================
const GS1: React.FC<SP> = ({f}) => (
  <Svg zoom={1.22 - p(f, 0, 40) * 0.18} oy={1350}>
    <BattleBG f={f} />
    <Rays f={f} cx={460} cy={1300} op={0.2} />
    <Glow cx={460} cy={1350} r={420} c="#FFD27A" o={0.4} />
    <Chariot x={400} y={1600} f={0} s={1.35} />
    <FlagHanu x={576} y={1384} s={1} f={f} />
    <A who="krishna" x={290} y={1546} s={1.7} pose={{eyes: 'open', mouth: 'smile', armR: -110, blink: blink(f)}} />
    <A who="arjun" x={460} y={1546} s={1.7} flip pose={{eyes: 'open', mouth: 'flat', armL: 20}} />
    <Portal x={830} y={1180} r={160} id="gs1p">
      <rect x={670} y={1020} width={320} height={320} fill="#3A1A08" />
      <A who="dhritarashtra" x={780} y={1380} s={1.1} pose={{eyes: 'closed', mouth: 'o'}} />
      <A who="sanjay" x={900} y={1380} s={1.05} flip pose={{eyes: 'open', mouth: 'o', armL: -100}} />
    </Portal>
  </Svg>
);
const GS2: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.2, dur * 0.6);
  return (
    <Svg>
      <BattleBG f={f} />
      <A who="arjun" x={540} y={1700} s={2.4} pose={{eyes: 'sad', mouth: 'sad', armL: lerp(k, -60, 10), armR: lerp(k, -60, 10), head: k * 10}} />
      <g transform={`translate(${lerp(k, 470, 380)} ${lerp(k, 1450, 1760)}) rotate(${lerp(k, 0, 80)}) scale(2)`}><path d="M-4 -95 Q-60 0 -4 95" stroke="#8A5A1C" strokeWidth={7} fill="none" /><path d="M-4 -95 L-4 95" stroke="#EDE6DA" strokeWidth={1.5} /></g>
    </Svg>
  );
};
const GS3: React.FC<SP> = ({f}) => (
  <Svg>
    <BattleBG f={f} />
    <Glow cx={540} cy={1350} r={520} c="#6B7BB8" o={0.25} />
    <A who="bhishma" x={240} y={1700} s={1.9} prop="bow" pose={{eyes: 'sad', mouth: 'flat'}} />
    <A who="drona" x={540} y={1690} s={2} pose={{eyes: 'open', mouth: 'flat', blink: blink(f)}} />
    <A who="duryodhan" x={840} y={1700} s={1.9} flip prop="mace" pose={{eyes: 'angry', mouth: 'grit'}} />
  </Svg>
);
const GS4: React.FC<SP> = ({f}) => (
  <Svg>
    <BattleBG f={f} />
    <Rays f={f} cx={420} cy={1250} op={0.3} />
    <Glow cx={420} cy={1300} r={520} c="#FFD27A" o={0.5} />
    <Chariot x={560} f={0} s={1.2} />
    <A who="krishna" x={430} y={1652} s={1.6} pose={{eyes: 'open', mouth: 'smile', armR: -140, armL: 40, blink: blink(f)}} />
    <A who="arjun" x={640} y={1652} s={1.5} flip pose={{eyes: 'down', mouth: 'flat', armL: -60, armR: 60}} />
    <T x={420} y={1020} s={110} c="#F0C25A" o={0.6 + Math.sin(f / 8) * 0.3}>ॐ</T>
  </Svg>
);
const GS5: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="gs5" c={['#2A1A3A', '#C2603A', '#F7B05A']} />
    <Glow cx={540} cy={1300} r={460} c="#FFD27A" o={0.35} />
    <A who="arjun" x={540} y={1700} s={2.5} pose={{eyes: 'open', mouth: 'o', armL: -50, armR: 50, blink: blink(f)}} />
    <T x={850} y={1150} s={200} c="#F0C25A">१</T>
  </Svg>
);
const GS6: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.2, dur * 0.7);
  return (
    <Svg>
      <PalaceBG tint="#2A1A3A" />
      <A who="vyas" x={290} y={1700} s={2.1} pose={{eyes: 'closed', mouth: 'smile', armR: -110}} />
      <A who="sanjay" x={780} y={1700} s={2.1} flip pose={{eyes: k > 0.5 ? 'glow' : 'closed', mouth: 'o'}} />
      <path d={`M380 1420 Q560 ${1250 - k * 60} 720 1400`} stroke="#9AD0FF" strokeWidth={10} fill="none" strokeDasharray={`${k * 420} 600`} opacity={0.85} />
      <DivineEye x={540} y={1100} f={f} s={0.7 * k + 0.01} />
      <T x={1000} y={1150} s={140} c="#F0C25A">२</T>
    </Svg>
  );
};
const GS7: React.FC<SP> = ({f}) => (
  <Svg>
    <PalaceBG tint="#3A1408" />
    <rect x={150} y={1560} width={400} height={30} rx={8} fill="#C9A24A" />
    <A who="dhritarashtra" x={330} y={1700} s={2.2} pose={{eyes: 'closed', mouth: 'o', armR: 20}} />
    <A who="sanjay" x={790} y={1700} s={2.1} flip pose={{eyes: 'glow', mouth: Math.floor(f / 6) % 2 ? 'o' : 'flat', armL: -110}} />
    <Portal x={560} y={1080} r={140} id="gs7p">
      <BattleBG f={f} />
    </Portal>
    <T x={140} y={1150} s={140} c="#F0C25A">३</T>
  </Svg>
);
const GS8: React.FC<SP> = ({f, dur}) => {
  const k = p(f, 0, dur * 0.6);
  return (
    <Svg zoom={lerp(k, 1, 1.5)} oy={lerp(k, 1300, 1080)} ox={lerp(k, 540, 700)}>
      <BattleBG f={f} />
      <Glow cx={700} cy={1100} r={360} c="#FFD27A" o={0.45} />
      <Chariot x={560} f={0} s={1.2} />
      <FlagHanu x={716} y={1508} s={1.15} f={f} />
      <A who="krishna" x={440} y={1652} s={1.5} pose={{eyes: 'open', mouth: 'smile'}} />
      <A who="arjun" x={620} y={1652} s={1.45} flip pose={{eyes: 'open', mouth: 'flat'}} />
      <T x={300} y={1150} s={140} c="#F0C25A" o={1 - k}>४</T>
    </Svg>
  );
};
const GSclose: React.FC<SP> = ({f}) => (
  <CloseUp who="krishna" f={f} id="gsclose" c={['#5A2A06', '#E2903A', '#FFE2A0']} pose={{eyes: 'open', mouth: 'smile'}}>
    <Glow cx={540} cy={1050} r={650} c="#FFD27A" o={0.45} />
  </CloseUp>
);
const GSsrc: React.FC<SP> = ({f}) => <Scroll f={f} id="gssrc" />;
const GS11: React.FC<SP> = ({f, dur}) => {
  const jump = p(f, 0, dur * 0.3);
  const burn = p(f, dur * 0.35, dur * 0.7);
  return (
    <Svg shake={burn > 0 && burn < 0.2 ? f : 0}>
      <Sky id="gs11" c={['#1A0604', '#4A1A0A', '#8A3A1A']} />
      <Hills c="#2A140A" y={1500} />
      <rect y={1700} width={1080} height={220} fill="#3A2010" />
      <g opacity={1 - burn * 0.6}><Chariot x={540} f={0} s={1.2} /></g>
      {burn > 0 && <Flames f={f} x={540} y={1720} w={500 * burn} h={420 * burn} />}
      <Glow cx={540} cy={1550} r={460 * burn} c="#FF5A1A" o={0.5} />
      <Place x={lerp(jump, 700, 900)} y={lerp(jump, 1100, 1720) - Math.sin(jump * Math.PI) * 200} s={1.6} flip><Vanar kind="hanuman" prop="gada" pose={{eyes: burn > 0 ? 'shock' : 'open', mouth: 'o'} as any} /></Place>
      <A who="arjun" x={170} y={1740} s={1.8} pose={{eyes: 'shock', mouth: 'o', armR: -120}} />
      <A who="krishna" x={330} y={1740} s={1.8} flip pose={{eyes: 'open', mouth: 'smile', blink: blink(f)}} />
      <Flash t={p(f, dur * 0.33, dur * 0.45)} c="#FFE0C0" />
    </Svg>
  );
};
const GS12: React.FC<SP> = ({f}) => (
  <Svg zoom={1 + f * 0.0012} oy={1450}>
    <Sky id="gs12" c={['#1A0E06', '#5A3A14', '#C2903A']} />
    <Glow cx={540} cy={1350} r={460} c="#FFD27A" o={0.35} />
    <A who="brahmin" x={540} y={1720} s={2.2} pose={{eyes: 'down', mouth: 'smile', armL: -60, armR: 60}} />
    <g transform="translate(540 1650)"><path d="M-150 0 L0 30 L150 0 L150 -110 L0 -80 L-150 -110Z" fill="#C2262E" /><path d="M0 30 V-80" stroke="#EBB43C" strokeWidth={6} /><T x={-75} y={-25} s={44} c="#F7D27A">गीता</T></g>
    {[200, 880].map((x, i) => <g key={x} transform={`translate(${x} 1700) scale(1.3)`}><Diya flame={1} t={f + i * 9} /></g>)}
  </Svg>
);
const GS13: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="gs13" c={['#0a0608', '#2A1438', '#0a0608']} />
    <Versus a="कर्म" b="भक्ति" f={f} />
    <A who="arjun" x={270} y={1700} s={2} prop="bow" pose={{eyes: 'open', mouth: 'flat', blink: blink(f)}} />
    <A who="krishna" x={810} y={1700} s={2} flip prop="flute" pose={{eyes: 'closed', mouth: 'smile', armL: -60}} />
  </Svg>
);
export const gitashrota: Cfg = {
  id: 'GitaShrota', voice: 'gitashrota.wav', script: sGs, timings: tGs, pushIn: true,
  hook: 'गीता अर्जुन के अलावा तीन और ने सुनी थी',
  scenes: [[GS1, [0]], [GS2, [1]], [GS3, [2]], [GS4, [3]], [GS5, [4]], [GS6, [5]], [GS7, [6]], [GS8, [7]], [GSclose, [8]], [GSsrc, [9]], [GS11, [10]], [GS12, [11]], [GS13, [12]], [GS1, [13]]],
  titles: [
    null,
    {pill: 'युद्ध से पहले', title: 'धनुष नीचे'},
    {pill: 'सामने थे', title: 'अपने ही', red: 'अपने'},
    {pill: 'रथ पर', title: 'गीता का ज्ञान'},
    {pill: 'पहले श्रोता', title: 'अर्जुन'},
    {pill: 'दूसरे श्रोता', title: 'संजय'},
    {pill: 'तीसरे श्रोता', title: 'धृतराष्ट्र'},
    {pill: 'चौथे श्रोता', title: 'हनुमान', red: 'हनुमान'},
    {pill: 'गीता का सार', title: 'मेरी शरण'},
    {pill: 'स्रोत', title: 'भीष्म पर्व'},
    {pill: 'हनुमान उतरे', title: 'रथ राख', red: 'राख'},
    {pill: 'इस बार', title: 'गीता जयंती'},
    {pill: 'आपकी राय', title: 'कर्म या भक्ति?'},
    {pill: 'कालचित्र', title: 'फॉलो करें'},
  ],
  fx: {1: {label: 'कुरुक्षेत्र'}, 5: {label: 'दिव्य दृष्टि'}, 6: {label: 'हस्तिनापुर'}, 8: {quote: 'मामेकं शरणं व्रज'}, 9: {num: '700'}, 10: {label: 'महाभारत • शल्य पर्व'}},
  end: END, endScene: EndCard,
};

// ================= DATTATREYA =================
const DT1: React.FC<SP> = ({f}) => (
  <Svg zoom={1.2 - p(f, 0, 40) * 0.16} oy={1350}>
    <Ashram f={f} night />
    <Glow cx={540} cy={1400} r={560} c="#FFD27A" o={0.45} />
    <Rays f={f} cx={540} cy={1350} op={0.2} />
    <Cradle x={610} y={1440} f={f} s={1.15} />
    <A who="anasuya" x={190} y={1720} s={2.1} pose={{eyes: 'open', mouth: 'smile', armR: -70, blink: blink(f)}} />
  </Svg>
);
const DT2: React.FC<SP> = ({f}) => (
  <Svg>
    <Ashram f={f} />
    <A who="atri" x={330} y={1720} s={2.2} pose={{eyes: 'closed', mouth: 'smile', armL: -40, armR: 40}} />
    <A who="anasuya" x={620} y={1720} s={2.1} flip pose={{eyes: 'open', mouth: 'smile', blink: blink(f)}} />
  </Svg>
);
const DT3: React.FC<SP> = ({f}) => (
  <Svg>
    <CosmicBG f={f} c="#3A2A6A" />
    <Rays f={f} cx={540} cy={1300} op={0.25} />
    <Glow cx={540} cy={1350} r={480} c="#FFD27A" o={0.4} />
    <A who="anasuya" x={540} y={1720} s={2.4} pose={{eyes: 'closed', mouth: 'smile', armL: -150, armR: 150}} />
    {['स्वर्ग', 'पृथ्वी', 'पाताल'].map((w, i) => <T key={w} x={180 + i * 360} y={1080 + (i % 2) * 80} s={64} c="#F0C25A" o={0.5 + Math.sin(f / 7 + i) * 0.4}>{w}</T>)}
  </Svg>
);
const DT4: React.FC<SP> = ({f}) => (
  <Svg>
    <CosmicBG f={f} c="#5A2A4A" />
    <Glow cx={540} cy={1350} r={520} c="#FF9AC0" o={0.25} />
    <A who="saraswati" x={200} y={1720} s={1.8} pose={{eyes: 'angry', mouth: 'flat'}} />
    <A who="lakshmi" x={420} y={1720} s={1.8} pose={{eyes: 'open', mouth: 'o', armR: -120}} />
    <A who="parvati" x={640} y={1720} s={1.8} pose={{eyes: 'angry', mouth: 'flat', blink: blink(f)}} />
    <A who="vishnu" x={880} y={1720} s={1.8} flip pose={{eyes: 'open', mouth: 'flat'}} />
    <Q y={1080} />
  </Svg>
);
const DT5: React.FC<SP> = ({f, dur}) => {
  const t = p(f, 0, dur * 0.7);
  const walk = (o: number) => ({legL: Math.sin(f / 5 + o) * 12, legR: -Math.sin(f / 5 + o) * 12});
  return (
    <Svg>
      <Ashram f={f} />
      {[0, 1, 2].map((i) => <A key={i} who={{...{skin: '#D9B08A', torso: '#D9B08A', dhoti: ['#E2B04A', '#3A63C8', '#8FB3D6'][i], sash: '#F2B632', crown: 'jata' as const, hair: '#3a2a20', beard: '#3a2a20', tilak: '#F4EFE4'}}} x={lerp(t, -100 + i * 170, 140 + i * 170)} y={1720} s={1.8} pose={{eyes: 'open', mouth: 'flat', ...walk(i)}} />)}
      <A who="anasuya" x={780} y={1720} s={2} flip pose={{eyes: 'open', mouth: 'smile', armL: -60, armR: 60}} />
      <g transform="translate(700 1500)"><path d="M-40 0 Q0 40 40 0Z" fill="#B8862E" /></g>
    </Svg>
  );
};
const DT6: React.FC<SP> = ({f}) => (
  <Svg>
    <Ashram f={f} />
    <Glow cx={300} cy={1350} r={420} c="#4A5AA8" o={0.35} />
    <A who="sadhu" x={180} y={1720} s={1.8} pose={{eyes: 'open', mouth: 'flat'}} />
    <A who="sadhu" x={330} y={1720} s={1.85} pose={{eyes: 'angry', mouth: 'flat', armR: -110}} />
    <A who="sadhu" x={480} y={1720} s={1.8} pose={{eyes: 'open', mouth: 'flat'}} />
    <A who="anasuya" x={800} y={1720} s={2.1} flip pose={{eyes: 'shock', mouth: 'o'}} />
    <Q y={1080} />
  </Svg>
);
const DT7: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.2, dur * 0.7);
  return (
    <Svg>
      <Ashram f={f} />
      <Glow cx={760} cy={1350} r={420} c="#FFD27A" o={0.4} />
      <A who="sadhu" x={170} y={1720} s={1.8} pose={{eyes: k > 0.6 ? 'shock' : 'open', mouth: 'o'}} />
      <A who="sadhu" x={320} y={1720} s={1.85} pose={{eyes: k > 0.6 ? 'shock' : 'open', mouth: 'o'}} />
      <A who="sadhu" x={470} y={1720} s={1.8} pose={{eyes: k > 0.6 ? 'shock' : 'open', mouth: 'o'}} />
      <A who="anasuya" x={790} y={1720} s={2.1} flip pose={{eyes: 'closed', mouth: 'smile', armL: lerp(k, 0, -120)}} />
      <g transform="translate(700 1430)"><path d="M-36 0 Q0 36 36 0Z" fill="#B8862E" /></g>
      <Drops f={f} x0={700} y0={1420} x1={330} y1={1330} k={k} />
      <Flash t={p(f, dur * 0.75, dur * 0.9)} c="#FFF3C8" />
    </Svg>
  );
};
const DT8: React.FC<SP> = ({f, dur}) => {
  const k = p(f, 0, dur * 0.35);
  return (
    <Svg>
      <Ashram f={f} night />
      <Glow cx={540} cy={1400} r={520} c="#FFD27A" o={0.4} />
      <Rays f={f} cx={540} cy={1350} op={0.2 * k} />
      {k < 1 && [180, 330, 480].map((x) => <A key={x} who="sadhu" x={x} y={1720} s={1.8} o={1 - k} pose={{eyes: 'shock', mouth: 'o'}} />)}
      <g opacity={k}><Cradle x={540} y={1450} f={f} s={1.15} /></g>
    </Svg>
  );
};
const DT9: React.FC<SP> = ({f, dur}) => {
  const t = p(f, 0, dur * 0.6);
  return (
    <Svg>
      <Ashram f={f} />
      <Glow cx={300} cy={1300} r={420} c="#FF9AC0" o={0.3} />
      {(['saraswati', 'lakshmi', 'parvati'] as const).map((w, i) => <A key={w} who={w} x={lerp(t, -80 + i * 170, 150 + i * 170)} y={1720} s={1.75} pose={{eyes: 'shock', mouth: 'o', armL: -150, armR: 150}} />)}
      <Cradle x={830} y={1380} f={f} s={0.62} />
    </Svg>
  );
};
const DTclose: React.FC<SP> = ({f}) => (
  <CloseUp who="anasuya" f={f} id="dtclose" c={['#5A2A06', '#E2903A', '#FFE2A0']} pose={{eyes: 'open', mouth: 'smile'}}>
    {[160, 920].map((x, i) => <g key={x} transform={`translate(${x} 1700) scale(1.3)`}><Diya flame={1} t={f + i * 9} /></g>)}
  </CloseUp>
);
const DT11: React.FC<SP> = ({f, dur}) => {
  const k = p(f, dur * 0.1, dur * 0.6);
  return (
    <Svg>
      <CosmicBG f={f} c="#5A3A1A" />
      <Rays f={f} cx={540} cy={1300} op={0.3 * k} />
      <Glow cx={540} cy={1350} r={600 * k} c="#FFD27A" o={0.6} />
      <A who="dattatreya" x={540} y={1720} s={lerp(k, 1.4, 2.4)} o={k} pose={{eyes: 'open', mouth: 'smile', armR: -120, blink: blink(f)}} />
      <A who="anasuya" x={180} y={1760} s={1.6} pose={{eyes: 'closed', mouth: 'smile', armL: -50, armR: 50}} />
      <A who="atri" x={900} y={1760} s={1.6} flip pose={{eyes: 'closed', mouth: 'smile', armL: -50, armR: 50}} />
    </Svg>
  );
};
const DT12: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="dt12" c={['#3A1A06', '#C2703A', '#F7C27A']} />
    <Rays f={f} cx={540} cy={1300} op={0.22} />
    <Glow cx={540} cy={1300} r={480} c="#FFD27A" o={0.4} />
    <A who="dattatreya" x={540} y={1720} s={2.6} pose={{eyes: 'open', mouth: 'smile', blink: blink(f)}} />
    <Place x={870} y={1730} s={1.4} flip><Cow /></Place>
    <Place x={200} y={1760} s={1.3}><Dog /></Place>
    <T x={250} y={1180} s={64} c="#F7D27A">ब्रह्मा</T>
    <T x={540} y={930} s={64} c="#F7D27A">विष्णु</T>
    <T x={830} y={1180} s={64} c="#F7D27A">महेश</T>
  </Svg>
);
const DT13: React.FC<SP> = ({f}) => (
  <Svg zoom={1 + f * 0.0012} oy={1450}>
    <Sky id="dt13" c={['#1A0E06', '#5A3A14', '#C2903A']} />
    <Glow cx={540} cy={1350} r={460} c="#FFD27A" o={0.4} />
    <A who="dattatreya" x={540} y={1600} s={1.8} o={0.9} pose={{eyes: 'closed', mouth: 'smile'}} />
    <rect x={240} y={1600} width={600} height={40} rx={10} fill="#8A5A1C" />
    <T x={540} y={1020} s={80} c="#F0C25A" o={0.7 + Math.sin(f / 8) * 0.3}>श्री गुरुदेव दत्त</T>
    {[200, 880].map((x, i) => <g key={x} transform={`translate(${x} 1720) scale(1.3)`}><Diya flame={1} t={f + i * 9} /></g>)}
  </Svg>
);
const DT14: React.FC<SP> = ({f}) => (
  <Svg>
    <Sky id="dt14" c={['#0a0608', '#2A1438', '#0a0608']} />
    <Versus a="ममता" b="तप" f={f} />
    <A who="anasuya" x={280} y={1700} s={2} pose={{eyes: 'open', mouth: 'smile', blink: blink(f)}} />
    <A who="sadhu" x={800} y={1700} s={2} flip pose={{eyes: 'closed', mouth: 'flat'}} />
  </Svg>
);
export const dattatreya: Cfg = {
  id: 'Dattatreya', voice: 'dattatreya.wav', script: sDt, timings: tDt, pushIn: true,
  hook: 'एक स्त्री ने त्रिदेव को बच्चा बना दिया था',
  scenes: [[DT1, [0]], [DT2, [1]], [DT3, [2]], [DT4, [3]], [DT5, [4]], [DT6, [5]], [DT7, [6]], [DT8, [7]], [DT9, [8]], [DTclose, [9]], [DT11, [10]], [DT12, [11]], [DT13, [12]], [DT14, [13]], [DT1, [14]]],
  titles: [
    null,
    {pill: 'ऋषि अत्रि की पत्नी', title: 'अनसूया'},
    {pill: 'तीनों लोकों में', title: 'पतिव्रत'},
    {pill: 'देवियों ने कहा', title: 'परीक्षा लो', red: 'परीक्षा'},
    {pill: 'त्रिदेव बने', title: 'साधु'},
    {pill: 'असंभव', title: 'शर्त', red: 'शर्त'},
    {pill: 'चरणों का', title: 'जल'},
    {pill: 'त्रिदेव बने', title: 'बच्चे', red: 'बच्चे'},
    {pill: 'घबराईं', title: 'त्रिदेवियाँ'},
    {pill: 'अनसूया की', title: 'शर्त'},
    {pill: 'जन्म हुआ', title: 'दत्तात्रेय'},
    {pill: 'तीन सिर', title: 'त्रिदेव'},
    {pill: 'इस बार', title: 'दत्त जयंती'},
    {pill: 'आपकी राय', title: 'ममता या तप?'},
    {pill: 'कालचित्र', title: 'फॉलो करें'},
  ],
  fx: {1: {label: 'भागवत पुराण'}, 2: {label: 'अत्रि आश्रम'}, 9: {quote: 'मेरे पुत्र बनकर जन्म लें'}, 12: {label: 'मार्गशीर्ष पूर्णिमा'}},
  end: END, endScene: EndCard,
};
