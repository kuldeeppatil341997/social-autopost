import React from 'react';
import {AbsoluteFill, Audio, Freeze, Sequence, staticFile, useCurrentFrame, useVideoConfig, interpolate} from 'remotion';
import type {SP} from './scenes';
import {Captions, Fx, Grain, TitleSpec, p} from './ui';

export const FPS = 30;
export const END_HOLD = 0.6; // short hold after the CTA, then the reel loops (no blank end card, no fade to black)
const LOOP_BLEND = 10; // last frames blend into the opening frame so the loop is seamless
export type Cfg = {
  id: string; voice: string; script: {cap: string; hi?: string}[]; timings: {s: number; e: number}[];
  scenes: [React.FC<SP>, number[]][]; titles: (TitleSpec | null)[]; end: TitleSpec; endScene: React.FC<SP>;
  hook?: string; fx?: Record<number, Fx>; pushIn?: boolean;
  /** Opening move for the first shot. Left empty, one is picked from the reel id so reels don't all open the same way. */
  opening?: Opening;
};
const fr = (sec: number) => Math.round(sec * FPS);

// Per-reel variety, stable for a given reel id.
export type Opening = 'slam' | 'whip' | 'flash' | 'tilt' | 'drop' | 'pull';
const OPENINGS: Opening[] = ['slam', 'whip', 'flash', 'tilt', 'drop', 'pull'];
export const seedOf = (id: string) => { let h = 7; for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
export const openingOf = (c: Cfg): Opening => c.opening ?? OPENINGS[seedOf(c.id) % OPENINGS.length];
const OPEN_FR = 16;
// Transform for the first OPEN_FR frames of the reel.
const openStyle = (o: Opening, f: number): {transform: string; flash: number} => {
  const t = Math.min(1, f / OPEN_FR); const e = 1 - Math.pow(1 - t, 3);
  const jit = f < 8 ? Math.sin(f * 2.7) * (8 - f) * 1.5 : 0;
  switch (o) {
    case 'slam': return {transform: `scale(${1.35 - 0.35 * e}) translate(${jit}px, ${jit * 0.6}px)`, flash: 0};
    case 'whip': return {transform: `translateX(${(1 - e) * 420}px) skewX(${(1 - e) * -8}deg)`, flash: 0};
    case 'flash': return {transform: `scale(${1.08 - 0.08 * e})`, flash: Math.pow(1 - t, 2)};
    case 'tilt': return {transform: `rotate(${(1 - e) * -6}deg) scale(${1.18 - 0.18 * e})`, flash: 0};
    case 'drop': return {transform: `translateY(${-(1 - e) * 260 + (t >= 1 ? 0 : Math.sin(e * Math.PI) * 18)}px)`, flash: 0};
    default: return {transform: `scale(${0.88 + 0.12 * e})`, flash: 0};
  }
};
export const totalFrames = (c: Cfg) => fr(c.timings[c.timings.length - 1].e + END_HOLD);

// Camera: every shot keeps moving. Shots cycle through push-in, pull-out, pan left, pan right,
// with a slow drift and a little rotation, so no frame is ever static.
const SceneWrap: React.FC<{from: number; dur: number; L: number[]; C: React.FC<SP>; push?: boolean; idx?: number; seed?: number}> = ({from, dur, L, C, push, idx = 0, seed = 0}) => {
  const f = useCurrentFrame();
  const a = from === 0 ? 1 : p(f, 0, 12);
  const k = f / Math.max(dur, 1);
  const mode = (idx + seed) % 4; // each reel starts the camera cycle at a different move
  const z = push ? (mode === 0 ? 1.06 + k * 0.1 : mode === 1 ? 1.16 - k * 0.1 : 1.1 + k * 0.04) : 1;
  const px = push ? (mode === 2 ? 40 - k * 80 : mode === 3 ? -40 + k * 80 : Math.sin(f / 40) * 12) : 0;
  const py = push ? Math.sin(f / 33 + idx) * 10 : 0;
  const rot = push ? Math.sin(f / 50 + idx * 2) * 0.6 : 0;
  return (
    <AbsoluteFill style={{opacity: a, transform: `translate(${px}px, ${py}px) rotate(${rot}deg) scale(${(1.03 - a * 0.03) * z})`}}>
      <C f={f} L={L} dur={dur} />
    </AbsoluteFill>
  );
};

export const Video: React.FC<{cfg: Cfg}> = ({cfg}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const T = cfg.timings;
  const starts = cfg.scenes.map(([, ls], i) => (i === 0 ? 0 : fr(T[ls[0]].s) - 4));
  const seed = seedOf(cfg.id) >> 3;
  const endStart = durationInFrames; // no separate end card: the last shot (same as the first) runs to the end
  const op = openStyle(openingOf(cfg), frame);
  const blend = interpolate(frame, [durationInFrames - LOOP_BLEND, durationInFrames - 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const First = cfg.scenes[0][0];
  const op0 = openStyle(openingOf(cfg), 0);
  let li = -1;
  T.forEach((t, i) => { if (frame >= fr(t.s) - 3) li = i; });
  const inEnd = frame >= endStart;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{transform: frame < OPEN_FR ? op.transform : undefined}}>
      {cfg.scenes.map(([C, ls], i) => {
        const from = starts[i];
        const to = i < cfg.scenes.length - 1 ? starts[i + 1] + 12 : endStart + 12;
        return (
          <Sequence key={i} from={from} durationInFrames={to - from} layout="none">
            <SceneWrap from={from} dur={to - from} L={ls.map((l) => fr(T[l].s) - from)} C={C} push={cfg.pushIn} idx={i} seed={seed} />
          </Sequence>
        );
      })}
      </AbsoluteFill>
      {/* Loop: the last frames fade into the exact opening frame (first shot at frame 0, with the opening move's start pose). */}
      {blend > 0 && (
        <AbsoluteFill style={{opacity: blend, transform: op0.transform}}>
          <Freeze frame={0}><SceneWrap from={0} dur={Math.max(1, starts[1] ?? 1)} L={[0]} C={First} push={cfg.pushIn} idx={0} seed={seed} /></Freeze>
        </AbsoluteFill>
      )}
      {/* No title / hook / fx text: subtitles only (titles, hook, fx stay in Cfg for covers and older configs). */}
      <Motes f={frame} />
      {!inEnd && li >= 0 && frame < fr(T[li].e) + 8 && (
        <Captions key={'c' + li} cap={cfg.script[li].cap} f={frame - fr(T[li].s)} dur={fr(T[li].e - T[li].s)} />
      )}
      <Grain f={frame} />
      <Audio src={staticFile(cfg.voice)} />
      {(op.flash > 0 || (op0.flash > 0 && blend > 0)) && <AbsoluteFill style={{background: '#FFF6E0', opacity: Math.max(op.flash, op0.flash * blend) * 0.55}} />}
    </AbsoluteFill>
  );
};

// Floating golden dust over every shot (constant gentle motion).
const Motes: React.FC<{f: number}> = ({f}) => (
  <AbsoluteFill style={{pointerEvents: 'none'}}>
    <svg width={1080} height={1920}>
      {Array.from({length: 22}).map((_, i) => {
        const sp = 0.6 + ((i * 37) % 10) / 10;
        const y = 1700 - ((f * sp + i * 173) % 1500);
        const x = ((i * 211) % 1080) + Math.sin(f / 30 + i) * 30;
        const o = Math.sin(((1700 - y) / 1500) * Math.PI) * (0.25 + (i % 3) * 0.12);
        return <circle key={i} cx={x} cy={y} r={2 + (i % 4)} fill="#FFE2A0" opacity={o} />;
      })}
    </svg>
  </AbsoluteFill>
);
