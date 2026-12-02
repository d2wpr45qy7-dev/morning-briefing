import React from 'react';
import {useSpring} from './Fx';

const shadow = '0 2px 4px rgba(15,23,42,.10), 0 18px 40px rgba(15,23,42,.18), 0 0 0 1px rgba(15,23,42,.06)';
const body = 'Inter, "Helvetica Neue", Arial, sans-serif';

export const TweetCard: React.FC<{name: string; handle: string; text: string; card: string; ink: string; blue: string; red: string; delay?: number; width?: number}> =
  ({name, handle, text, card, ink, blue, red, delay = 0, width = 700}) => {
    const s = useSpring(delay, {damping: 17, stiffness: 150, mass: 0.8});
    return (
      <div style={{width, background: card, borderRadius: 22, padding: '30px 34px', boxShadow: shadow, fontFamily: body, color: ink,
        transform: `translateY(${(1 - s) * 60}px) scale(${0.94 + s * 0.06}) rotate(${(1 - s) * -2}deg)`, opacity: Math.min(1, s * 1.6)}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, marginBottom: 18}}>
          <div style={{width: 62, height: 62, borderRadius: 31, background: `linear-gradient(135deg, ${blue}, ${red})`}} />
          <div style={{lineHeight: 1.2}}>
            <div style={{fontWeight: 800, fontSize: 28, display: 'flex', alignItems: 'center', gap: 8}}>{name}
              <svg width="26" height="26" viewBox="0 0 24 24"><path d="M12 1l3 2.2 3.7-.2 1.2 3.5 3 2.3-1.1 3.5 1.1 3.5-3 2.3-1.2 3.5-3.7-.2L12 23l-3-2.2-3.7.2-1.2-3.5-3-2.3L2.2 12 1.1 8.5l3-2.3 1.2-3.5L9 2.9z" fill={blue} /><path d="M7.5 12.3l3 3 6-6.3" stroke="#fff" strokeWidth="2.4" fill="none" /></svg></div>
            <div style={{fontSize: 22, opacity: 0.55}}>{handle}</div>
          </div>
        </div>
        <div style={{fontSize: 33, lineHeight: 1.32, fontWeight: 500, letterSpacing: '-0.01em'}}>{text}</div>
        <div style={{height: 1, background: 'rgba(15,23,42,.1)', margin: '22px 0 14px'}} />
        <div style={{display: 'flex', gap: 34, fontSize: 21, opacity: 0.55, fontWeight: 600}}><span>↩ 2.1K</span><span>⟲ 14K</span><span>♥ 61K</span><span>▮ 4.2M</span></div>
      </div>
    );
  };

export const NewsCard: React.FC<{kicker: string; text: string; card: string; ink: string; red: string; delay?: number; width?: number}> = ({kicker, text, card, ink, red, delay = 0, width = 720}) => {
  const s = useSpring(delay, {damping: 18, stiffness: 170, mass: 0.7});
  return (
    <div style={{width, background: card, borderRadius: 6, padding: '26px 34px 30px 44px', boxShadow: shadow, fontFamily: body, color: ink, position: 'relative',
      clipPath: `inset(0 ${(1 - s) * 100}% 0 0)`, transform: `translateX(${(1 - s) * -30}px)`}}>
      <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 14, background: red}} />
      <div style={{fontSize: 21, fontWeight: 800, letterSpacing: '0.16em', color: red, textTransform: 'uppercase', marginBottom: 10}}>{kicker}</div>
      <div style={{fontFamily: '"Playfair Display", Georgia, serif', fontWeight: 800, fontSize: 46, lineHeight: 1.1, letterSpacing: '-0.015em'}}>{text}</div>
    </div>
  );
};
