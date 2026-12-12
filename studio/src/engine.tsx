import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig, interpolate} from 'remotion';
import type {SP} from './scenes';
import {Captions, Fx, Grain, TitleSpec, p} from './ui';

export const FPS = 30;
export const END_HOLD = 2.8;
export type Cfg = {
  id: string; voice: string; script: {cap: string; hi?: string}[]; timings: {s: number; e: number}[];
  scenes: [React.FC<SP>, number[]][]; titles: (TitleSpec | null)[]; end: TitleSpec; endScene: React.FC<SP>;
  hook?: string; fx?: Record<number, Fx>; pushIn?: boolean;
};
const fr = (sec: number) => Math.round(sec * FPS);
export const totalFrames = (c: Cfg) => fr(c.timings[c.timings.length - 1].e + END_HOLD);

// Camera: every shot keeps moving. Shots cycle through push-in, pull-out, pan left, pan right,
// with a slow drift and a little rotation, so no frame is ever static.
const SceneWrap: React.FC<{from: number; dur: number; L: number[]; C: React.FC<SP>; push?: boolean; idx?: number}> = ({from, dur, L, C, push, idx = 0}) => {
  const f = useCurrentFrame();
  const a = from === 0 ? 1 : p(f, 0, 12);
  const k = f / Math.max(dur, 1);
  const mode = idx % 4;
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
  const endStart = fr(T[T.length - 1].e + 0.3);
  let li = -1;
  T.forEach((t, i) => { if (frame >= fr(t.s) - 3) li = i; });
  const inEnd = frame >= endStart;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {cfg.scenes.map(([C, ls], i) => {
        const from = starts[i];
        const to = i < cfg.scenes.length - 1 ? starts[i + 1] + 12 : endStart + 12;
        return (
          <Sequence key={i} from={from} durationInFrames={to - from} layout="none">
            <SceneWrap from={from} dur={to - from} L={ls.map((l) => fr(T[l].s) - from)} C={C} push={cfg.pushIn} idx={i} />
          </Sequence>
        );
      })}
      <Sequence from={endStart} layout="none"><SceneWrap from={endStart} dur={durationInFrames - endStart} L={[0]} C={cfg.endScene} /></Sequence>
      {/* No title / hook / fx text: subtitles only (titles, hook, fx stay in Cfg for covers and older configs). */}
      <Motes f={frame} />
      {!inEnd && li >= 0 && frame < fr(T[li].e) + 8 && (
        <Captions key={'c' + li} cap={cfg.script[li].cap} f={frame - fr(T[li].s)} dur={fr(T[li].e - T[li].s)} />
      )}
      <Grain f={frame} />
      <Audio src={staticFile(cfg.voice)} />
      <AbsoluteFill style={{background: '#000', opacity: interpolate(frame, [durationInFrames - 15, durationInFrames], [0, 1], {extrapolateLeft: 'clamp'})}} />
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
