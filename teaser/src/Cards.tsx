import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {EXPO, clamp} from './Fx';
const shadow = '0 2px 4px rgba(15,23,42,.10), 0 22px 46px rgba(15,23,42,.30), 0 0 0 1px rgba(15,23,42,.06)';
const sans = 'Inter, "Helvetica Neue", Arial, sans-serif';
const useIn = (delay: number) => interpolate(useCurrentFrame(), [delay, delay + 10], [0, 1], {easing: EXPO, ...clamp});

export const TweetCard: React.FC<{name: string; handle: string; text: string; card: string; ink: string; blue: string; red: string; delay?: number; width?: number}> = ({name, handle, text, card, ink, blue, red, delay = 0, width = 760}) => {
  const s = useIn(delay);
  return <div style={{width, background: card, borderRadius: 24, padding: '32px 36px', boxShadow: shadow, fontFamily: sans, color: ink, opacity: s,
    transform: `translateX(${(1 - s) * 220}px) rotate(${(1 - s) * 3}deg)`}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 16, marginBottom: 18}}>
      <div style={{width: 64, height: 64, borderRadius: 32, background: `linear-gradient(135deg, ${blue}, ${red})`}} />
      <div style={{lineHeight: 1.2}}><div style={{fontWeight: 800, fontSize: 29}}>{name} <span style={{color: blue}}>✔</span></div><div style={{fontSize: 22, opacity: .55}}>{handle}</div></div></div>
    <div style={{fontSize: 36, lineHeight: 1.28, fontWeight: 500, letterSpacing: '-0.01em'}}>{text}</div>
    <div style={{height: 1, background: 'rgba(15,23,42,.1)', margin: '22px 0 14px'}} />
    <div style={{display: 'flex', gap: 34, fontSize: 21, opacity: .55, fontWeight: 600}}><span>↩ 2.1K</span><span>⟲ 14K</span><span>♥ 61K</span><span>▮ 4.2M</span></div></div>;
};
export const NewsCard: React.FC<{kicker: string; text: string; card: string; ink: string; red: string; delay?: number; width?: number}> = ({kicker, text, card, ink, red, delay = 0, width = 780}) => {
  const s = useIn(delay);
  return <div style={{width, background: card, padding: '28px 36px 32px 48px', boxShadow: shadow, fontFamily: sans, color: ink, position: 'relative', clipPath: `inset(0 ${(1 - s) * 100}% 0 0)`}}>
    <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 16, background: red}} />
    <div style={{fontSize: 22, fontWeight: 800, letterSpacing: '.18em', color: red, textTransform: 'uppercase', marginBottom: 10}}>{kicker}</div>
    <div style={{fontFamily: '"Playfair Display", Georgia, serif', fontWeight: 800, fontSize: 52, lineHeight: 1.08, letterSpacing: '-.015em'}}>{text}</div></div>;
};
