import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const EXPO = Easing.bezier(0.16, 1, 0.3, 1);        // fast out, long smooth settle
export const EXPO_IN = Easing.bezier(0.7, 0, 0.84, 0);
export const EXPO_IO = Easing.bezier(0.87, 0, 0.13, 1);
/** 0→1 progress, eased, no overshoot (broadcast motion: fast and smooth, never bouncy). */
export const useEase = (delay = 0, dur = 14, easing: (t: number) => number = EXPO) => {
  const f = useCurrentFrame(); return interpolate(f, [delay, delay + dur], [0, 1], {easing, ...clamp});
};

export const Grain: React.FC<{opacity?: number}> = ({opacity = 0.2}) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{mixBlendMode: 'multiply', opacity, pointerEvents: 'none'}}>
    <svg width="100%" height="100%"><filter id="g"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={f % 11} />
      <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1.1 -0.28" /></filter><rect width="100%" height="100%" filter="url(#g)" /></svg></AbsoluteFill>;
};
export const Vignette: React.FC<{color: string; a?: number}> = ({color, a = 0.34}) =>
  <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 48%, transparent 52%, ${color}${Math.round(a * 255).toString(16).padStart(2, '0')} 100%)`}} />;

/** Colour sweep band that rips across at each cut; skewed, expo in/out. */
export const Wipe: React.FC<{color: string; dur?: number}> = ({color, dur = 8}) => {
  const f = useCurrentFrame(); const t = interpolate(f, [0, dur], [0, 1], {easing: EXPO_IO, ...clamp});
  if (f > dur) return null;
  const x = -900 + t * 3300;
  return <AbsoluteFill style={{pointerEvents: 'none'}}><div style={{position: 'absolute', top: -50, bottom: -50, width: 760, left: x, background: color, transform: 'skewX(-14deg)', boxShadow: `-80px 0 120px ${color}55`}} /></AbsoluteFill>;
};

/** Per-scene camera: hard punch-in settle + continuous push, so nothing is ever static. */
export const Cam: React.FC<{children: React.ReactNode; push?: number; punch?: number}> = ({children, push = 0.05, punch = 0.08}) => {
  const f = useCurrentFrame(); const {durationInFrames: d} = useVideoConfig();
  const s = 1 + punch * (1 - interpolate(f, [0, 7], [0, 1], {easing: EXPO, ...clamp})) + push * (f / d);
  return <AbsoluteFill style={{transform: `scale(${s})`}}>{children}</AbsoluteFill>;
};

export const Halftone: React.FC<{color: string; op?: number; size?: number}> = ({color, op = 0.22, size = 9}) =>
  <AbsoluteFill style={{mixBlendMode: 'multiply', opacity: op, pointerEvents: 'none',
    backgroundImage: `radial-gradient(${color} 28%, transparent 30%)`, backgroundSize: `${size}px ${size}px`}} />;

export const Typewriter: React.FC<{text: string; start: number; cps?: number; size: number; color: string; caret: string; font?: string}> = ({text, start, cps = 24, size, color, caret, font}) => {
  const f = useCurrentFrame(); const n = Math.max(0, Math.min(text.length, Math.floor(((f - start) / 24) * cps)));
  const on = Math.floor(f / 6) % 2 === 0 || n < text.length;
  return <div style={{fontFamily: font, fontSize: size, fontWeight: 700, color}}>{text.slice(0, n)}<span style={{display: 'inline-block', width: size * 0.07, height: size * 0.85, marginLeft: 5, verticalAlign: '-0.08em', background: on ? caret : 'transparent'}} /></div>;
};
