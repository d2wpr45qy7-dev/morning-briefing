import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const useSpring = (delay = 0, cfg = {damping: 16, stiffness: 180, mass: 0.7}) => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig();
  return spring({frame: frame - delay, fps, config: cfg});
};

/** Animated film grain (SVG turbulence, reseeded every frame so it boils like real stock). */
export const Grain: React.FC<{opacity?: number}> = ({opacity = 0.16}) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{mixBlendMode: 'multiply', opacity, pointerEvents: 'none'}}>
      <svg width="100%" height="100%">
        <filter id="g"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={frame % 9} />
          <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1.1 -0.25" /></filter>
        <rect width="100%" height="100%" filter="url(#g)" />
      </svg>
    </AbsoluteFill>
  );
};

export const Vignette: React.FC<{color: string; strength?: number}> = ({color, strength = 0.35}) => (
  <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 45%, transparent 50%, ${color}${Math.round(strength * 255).toString(16).padStart(2, '0')} 100%)`}} />
);

/** Cream paper stage: soft light blob that drifts so the frame is never static. */
export const Stage: React.FC<{bg: string; tint: string; drift?: number; children?: React.ReactNode}> = ({bg, tint, drift = 1, children}) => {
  const f = useCurrentFrame();
  const x = 50 + Math.sin(f / 70) * 14 * drift, y = 40 + Math.cos(f / 90) * 10 * drift;
  return (
    <AbsoluteFill style={{background: bg}}>
      <AbsoluteFill style={{background: `radial-gradient(60% 70% at ${x}% ${y}%, #ffffff 0%, transparent 70%)`, opacity: 0.85}} />
      <AbsoluteFill style={{background: `radial-gradient(90% 90% at 50% 120%, ${tint}22, transparent 60%)`}} />
      {children}
    </AbsoluteFill>
  );
};

/** Hard-cut "punch": scale-settle + 2-frame ink flash + micro shake on entry. */
export const Punch: React.FC<{children: React.ReactNode; flash?: string; drift?: number; shake?: number}> = ({children, flash, drift = 0.06, shake = 6}) => {
  const f = useCurrentFrame(); const {fps, durationInFrames} = useVideoConfig();
  const s = spring({frame: f, fps, config: {damping: 14, stiffness: 260, mass: 0.5}});
  const settle = interpolate(s, [0, 1], [1.07, 1]);
  const slow = 1 + (f / durationInFrames) * drift;               // continuous camera push
  const sx = f < 5 ? Math.sin(f * 9.1) * shake * (1 - f / 5) : 0;
  const sy = f < 5 ? Math.cos(f * 7.3) * shake * (1 - f / 5) : 0;
  const fl = flash ? interpolate(f, [0, 3], [0.9, 0], clamp) : 0;
  return (
    <AbsoluteFill style={{transform: `translate(${sx}px,${sy}px) scale(${settle * slow})`}}>
      {children}
      {flash && <AbsoluteFill style={{background: flash, opacity: fl}} />}
    </AbsoluteFill>
  );
};

/** Word-by-word mask reveal (text rises out of a clipped line). */
export const Reveal: React.FC<{text: string; size: number; color: string; weight?: number; delay?: number; stagger?: number; font?: string; align?: 'left' | 'center'; tracking?: string; hi?: {word: string; color: string}[]}> =
  ({text, size, color, weight = 800, delay = 0, stagger = 2, font, align = 'left', tracking = '-0.02em', hi = []}) => {
    const words = text.split(' ');
    return (
      <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: align === 'center' ? 'center' : 'flex-start', columnGap: size * 0.28, fontFamily: font, fontSize: size, fontWeight: weight, letterSpacing: tracking, lineHeight: 1.04}}>
        {words.map((w, i) => <RevealWord key={i} w={w} i={i} delay={delay + i * stagger} color={hi.find((h) => w.toLowerCase().includes(h.word.toLowerCase()))?.color ?? color} />)}
      </div>
    );
  };
const RevealWord: React.FC<{w: string; i: number; delay: number; color: string}> = ({w, delay, color}) => {
  const s = useSpring(delay, {damping: 15, stiffness: 200, mass: 0.6});
  return <span style={{display: 'inline-block', overflow: 'hidden', paddingBottom: '0.12em'}}>
    <span style={{display: 'inline-block', color, transform: `translateY(${(1 - s) * 110}%) rotate(${(1 - s) * 4}deg)`, opacity: Math.min(1, s * 2)}}>{w}</span></span>;
};

export const Typewriter: React.FC<{text: string; start: number; cps?: number; size: number; color: string; caret: string; font?: string; weight?: number}> =
  ({text, start, cps = 22, size, color, caret, font, weight = 700}) => {
    const f = useCurrentFrame(); const {fps} = useVideoConfig();
    const n = Math.max(0, Math.min(text.length, Math.floor(((f - start) / fps) * cps)));
    const blink = Math.floor(f / 8) % 2 === 0 || n < text.length;
    return <div style={{fontFamily: font, fontSize: size, fontWeight: weight, color, letterSpacing: '-0.01em'}}>
      {text.slice(0, n)}<span style={{display: 'inline-block', width: size * 0.08, height: size * 0.9, marginLeft: 4, verticalAlign: '-0.1em', background: blink ? caret : 'transparent'}} /></div>;
  };
