import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {clamp} from './Fx';

export type Look = {main: string; rim: string; ink: string; cream: string};

const FRONT = 'M400 110C520 110 572 205 566 318C562 420 520 500 400 522C280 500 238 420 234 318C228 205 280 110 400 110Z';
const EARS = 'M236 330C206 322 198 372 232 392Z M564 330C594 322 602 372 568 392Z';
const NECK = 'M340 500L460 500L476 680L324 680Z';
const SUIT = 'M40 1000C50 800 190 700 324 664L400 760L476 664C610 700 750 800 760 1000Z';
const PROFILE = 'M300 560C268 420 296 238 438 198C540 172 622 214 652 300L676 352C680 362 670 368 660 370L678 402C682 414 668 418 660 420L666 452C668 472 650 482 634 482L630 522C628 562 592 602 562 622L562 700C700 730 782 800 800 1000L120 1000C130 820 220 740 332 700L332 642C312 622 302 592 300 560Z';

/** Lit bust silhouette: body gradient, rim light, collar detail, optional pedestal. */
export const Bust: React.FC<{look: Look; kind?: 'suit' | 'open' | 'profile'; pedestal?: boolean; size?: number; flip?: boolean; id: string}> =
  ({look, kind = 'suit', pedestal, size = 900, flip, id}) => {
    const f = useCurrentFrame();
    const sway = Math.sin(f / 38) * 4;                       // breathing / micro head drift
    const body = kind === 'profile' ? PROFILE : null;
    return (
      <svg viewBox="0 0 800 1000" width={size * 0.8} height={size} style={{transform: `${flip ? 'scaleX(-1)' : ''} translateY(${sway}px)`, overflow: 'visible'}}>
        <defs>
          <linearGradient id={`b${id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={look.rim} /><stop offset="0.22" stopColor={look.main} /><stop offset="1" stopColor={look.ink} />
          </linearGradient>
          <linearGradient id={`r${id}`} x1="1" y1="0" x2="0" y2="0.3">
            <stop offset="0" stopColor={look.rim} stopOpacity="0.95" /><stop offset="0.12" stopColor={look.rim} stopOpacity="0" />
          </linearGradient>
          <clipPath id={`c${id}`}>{body ? <path d={body} /> : <><path d={FRONT} /><path d={EARS} /><path d={NECK} /><path d={SUIT} /></>}</clipPath>
          <filter id={`bl${id}`}><feGaussianBlur stdDeviation="14" /></filter>
        </defs>
        <g clipPath={`url(#c${id})`}>
          <rect width="800" height="1000" fill={`url(#b${id})`} />
          <rect width="800" height="1000" fill={`url(#r${id})`} />
          {/* soft key-light bloom on the lit cheek / shoulder */}
          <ellipse cx={kind === 'profile' ? 640 : 560} cy="300" rx="160" ry="220" fill={look.rim} opacity="0.22" filter={`url(#bl${id})`} />
          {kind !== 'profile' && <>
            <path d="M324 664L400 760L476 664L440 640L400 700L360 640Z" fill={look.cream} opacity="0.16" />
            {kind === 'suit' && <path d="M385 700L415 700L430 860L400 900L370 860Z" fill={look.rim} opacity="0.5" />}
            <path d="M324 664C250 690 180 730 120 800" stroke={look.rim} strokeOpacity="0.4" strokeWidth="3" fill="none" />
          </>}
        </g>
        {pedestal && <g>
          <ellipse cx="400" cy="920" rx="360" ry="60" fill={look.ink} opacity="0.35" filter={`url(#bl${id})`} />
          <path d="M70 880L70 1000L730 1000L730 880C730 840 600 820 400 820C200 820 70 840 70 880Z" fill={look.ink} />
          <ellipse cx="400" cy="900" rx="330" ry="46" fill="none" stroke={look.rim} strokeOpacity="0.55" strokeWidth="3" />
        </g>}
      </svg>
    );
  };

/** Extreme close-up crop of a face contour (profile), huge, with halftone texture. */
export const CloseUp: React.FC<{look: Look; id: string; progress?: number}> = ({look, id}) => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, 60], [1, 1.12], clamp);
  return (
    <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: '8%', top: '-44%', transform: `scale(${z})`, transformOrigin: '60% 40%'}}>
        <Bust look={look} kind="profile" size={2300} id={`cu${id}`} />
      </div>
      <svg width="100%" height="100%" style={{position: 'absolute', inset: 0, mixBlendMode: 'multiply', opacity: 0.35}}>
        <pattern id={`ht${id}`} width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="7" cy="7" r="2.6" fill={look.ink} /></pattern>
        <rect width="100%" height="100%" fill={`url(#ht${id})`} />
      </svg>
    </div>
  );
};

/** Stylised eye vector used in the sliced-strip beats. */
export const Eye: React.FC<{look: Look; w?: number; glasses?: boolean; mirror?: boolean}> = ({look, w = 900, glasses, mirror}) => (
  <svg viewBox="0 0 900 260" width={w} style={{transform: mirror ? 'scaleX(-1)' : undefined}}>
    <defs><radialGradient id="iris" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor={look.ink} /><stop offset="0.35" stopColor={look.ink} /><stop offset="0.38" stopColor={look.rim} /><stop offset="1" stopColor={look.main} /></radialGradient></defs>
    <path d="M60 160C180 40 380 20 450 20C560 20 720 50 840 150C720 130 560 120 450 120C340 120 190 130 60 160Z" fill={look.ink} />
    <path d="M110 150C220 80 360 70 450 70C560 70 700 85 800 140C700 220 560 235 450 235C340 235 210 220 110 150Z" fill={look.cream} />
    <circle cx="450" cy="150" r="78" fill="url(#iris)" /><circle cx="450" cy="150" r="30" fill={look.ink} /><circle cx="425" cy="125" r="11" fill="#fff" opacity="0.9" />
    <path d="M110 150C220 80 360 70 450 70C560 70 700 85 800 140" stroke={look.ink} strokeWidth="6" fill="none" />
    {glasses && <g stroke={look.ink} strokeWidth="5" fill="none"><rect x="90" y="40" width="720" height="210" rx="70" /></g>}
  </svg>
);

/** Official-looking seal: ring text on a path, star, laurel ticks. */
export const SealMark: React.FC<{text: string; main: string; accent: string; paper: string; size?: number; id: string}> = ({text, main, accent, paper, size = 520, id}) => {
  const f = useCurrentFrame();
  return (
    <svg viewBox="0 0 400 400" width={size} height={size} style={{filter: 'drop-shadow(0 14px 26px rgba(15,23,42,.28))'}}>
      <defs><path id={`ring${id}`} d="M200 200m-148 0a148 148 0 1 1 296 0a148 148 0 1 1 -296 0" /></defs>
      <circle cx="200" cy="200" r="190" fill={paper} stroke={main} strokeWidth="10" />
      <circle cx="200" cy="200" r="178" fill="none" stroke={accent} strokeWidth="3" />
      <circle cx="200" cy="200" r="104" fill="none" stroke={main} strokeWidth="4" />
      <g style={{transformOrigin: '200px 200px', transform: `rotate(${f * 0.12}deg)`}}>
        <text fontFamily="Georgia, serif" fontWeight="700" fontSize="30" letterSpacing="5.5" fill={main}><textPath href={`#ring${id}`} startOffset="2%">{text.toUpperCase()}</textPath></text>
      </g>
      {Array.from({length: 24}).map((_, i) => <line key={i} x1="200" y1="104" x2="200" y2="116" stroke={accent} strokeWidth="3" transform={`rotate(${i * 15} 200 200)`} />)}
      <polygon points="200,128 214,176 264,176 224,204 238,252 200,224 162,252 176,204 136,176 186,176" fill={accent} />
      <rect x="150" y="262" width="100" height="6" fill={main} />
    </svg>
  );
};

/** Wordmark card with generated geometric mark (placeholder for any client logo). */
export const LogoMark: React.FC<{name: string; color: string; accent: string; size?: number}> = ({name, color, accent, size = 120}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: size * 0.28}}>
    <svg width={size} height={size} viewBox="0 0 100 100">
      <path d="M50 6A44 44 0 1 1 49.9 6Z" fill="none" stroke={color} strokeWidth="11" />
      <path d="M22 84L50 56L78 84Z" fill={accent} />
      <circle cx="50" cy="36" r="10" fill={color} />
    </svg>
    <span style={{fontFamily: 'Inter, Helvetica, Arial, sans-serif', fontWeight: 600, fontSize: size * 0.9, letterSpacing: '-0.035em', color}}>{name[0] + name.slice(1).toLowerCase()}</span>
  </div>
);
