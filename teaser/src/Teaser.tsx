import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont as loadInter} from '@remotion/google-fonts/Inter';
import {loadFont as loadPlayfair} from '@remotion/google-fonts/PlayfairDisplay';
import {loadFont as loadAnton} from '@remotion/google-fonts/Anton';
import type {Props} from './schema';
import {Cam, EXPO, EXPO_IO, Grain, Halftone, Typewriter, Vignette, Wipe, clamp, useEase} from './Fx';
import {LogoMark, SealMark} from './Graphics';
import {NewsCard, TweetCard} from './Cards';
import faces from '../public/people/faces.json';
import cuts from './cuts.json';

loadInter('normal', {weights: ['500', '600', '800'], subsets: ['latin']});
loadPlayfair('normal', {weights: ['800'], subsets: ['latin']});
const ANTON = loadAnton().fontFamily;

type Cut = {t: string; d: number; [k: string]: any};
type FB = {w: number; h: number; fx: number; fy: number; fw: number; fh: number};
const F = faces as Record<string, FB>;
const src = (id: string, look: string) => staticFile(`people/${id}_${look}.jpg`);

/** Place a photo so a point on the face lands at (tx,ty) with face width tw. ay = vertical face anchor (0 brow .. 1 chin). */
const Photo: React.FC<{id: string; look: string; tw: number; tx: number; ty: number; ay?: number; dx?: number}> = ({id, look, tw, tx, ty, ay = 0.45, dx = 0}) => {
  const b = F[id]; const s = tw / b.fw;
  return <Img src={src(id, look)} style={{position: 'absolute', width: b.w * s, height: b.h * s, left: tx - (b.fx + b.fw / 2) * s + dx, top: ty - (b.fy + ay * b.fh) * s, maxWidth: 'none'}} />;
};

export const Teaser: React.FC<Props> = (p) => {
  const C = {cream: p.cream, red: p.red, blue: p.blue, ink: p.ink} as Record<string, string>;
  const person = (id: string) => p.people.find((x) => x.id === id) ?? {id, name: id.toUpperCase(), role: ''};
  let at = 0;
  const wipeCols = [p.red, p.blue, p.ink];
  return (
    <AbsoluteFill style={{background: p.cream, fontFamily: 'Inter, Helvetica, Arial, sans-serif'}}>
      {p.audioSrc && <Audio src={staticFile(p.audioSrc)} />}
      {(cuts as Cut[]).map((c, i) => {
        const from = at; at += c.d;
        const body = (() => {
          switch (c.t) {
            case 'typo': return <Typo c={c} p={p} C={C} />;
            case 'portrait': return <Portrait c={c} p={p} C={C} who={person(c.who)} />;
            case 'close': return <Close c={c} C={C} />;
            case 'slices': return <Slices c={c} C={C} />;
            case 'card': return <CardScene c={c} p={p} C={C} who={person(c.who)} />;
            case 'split': return <Split c={c} p={p} C={C} />;
            case 'seal': return <SealScene p={p} C={C} />;
            case 'flash': return <Flash c={c} />;
            case 'brand': return <Brand p={p} C={C} />;
            default: return <End p={p} C={C} />;
          }
        })();
        return <Sequence key={i} from={from} durationInFrames={c.d} layout="none">
          {c.t === 'end' ? body : <Cam push={c.t === 'flash' ? 0 : 0.05}>{body}</Cam>}
          {c.t !== 'end' && c.t !== 'flash' && <Wipe color={wipeCols[i % 3]} />}
        </Sequence>;
      })}
      <Grain /><Vignette color={p.ink} />
    </AbsoluteFill>
  );
};

const Stage: React.FC<{bg: string; children?: React.ReactNode}> = ({bg, children}) => {
  const f = useCurrentFrame(); const x = 50 + Math.sin(f / 26) * 16;
  return <AbsoluteFill style={{background: bg}}>
    <AbsoluteFill style={{background: `radial-gradient(55% 70% at ${x}% 38%, rgba(255,255,255,.55), transparent 70%)`}} />{children}</AbsoluteFill>;
};

const Marquee: React.FC<{text: string; y: number; size: number; color: string; dir?: number; stroke?: boolean}> = ({text, y, size, color, dir = 1, stroke = true}) => {
  const f = useCurrentFrame(); const t = (text + '  •  ').repeat(8);
  return <div style={{position: 'absolute', top: y, left: 0, whiteSpace: 'nowrap', fontFamily: ANTON, fontSize: size, lineHeight: 1, letterSpacing: '.02em',
    color: stroke ? 'transparent' : color, WebkitTextStroke: stroke ? `3px ${color}` : undefined, transform: `translateX(${-300 - dir * f * 34}px)`}}>{t}</div>;
};

const Typo: React.FC<{c: Cut; p: Props; C: Record<string, string>}> = ({c, p, C}) => {
  const lines = (p.copy[c.text] ?? '').split('|'); const f = useCurrentFrame();
  const dark = c.bg !== 'cream'; const txt = dark ? p.cream : p.ink; const acc = c.bg === 'red' ? p.ink : c.bg === 'blue' ? p.cream : p.red;
  const size = lines.length === 1 ? (lines[0].length < 9 ? 380 : 300) : lines.length === 2 ? 300 : 250;
  const gap = Math.max(3, Math.min(8, Math.floor((c.d - 10) / lines.length / 1.6)));
  return <Stage bg={C[c.bg]}>
    <Marquee text={p.copy.kicker} y={30} size={120} color={dark ? 'rgba(249,246,238,.22)' : 'rgba(15,23,42,.14)'} />
    <Marquee text={p.copy.kicker} y={930} size={120} color={dark ? 'rgba(249,246,238,.22)' : 'rgba(15,23,42,.14)'} dir={-1} />
    <AbsoluteFill style={{justifyContent: 'center', padding: '0 120px'}}>
      {lines.map((l, i) => {
        const e = interpolate(f, [i * gap, i * gap + 10], [0, 1], {easing: EXPO, ...clamp});
        return <div key={i} style={{overflow: 'hidden', lineHeight: 0.98, paddingTop: 6}}>
          <div style={{fontFamily: ANTON, fontSize: size, color: i === lines.length - 1 ? acc : txt, letterSpacing: '.005em', transform: `translateY(${(1 - e) * 112}%) skewY(${(1 - e) * 6}deg)`}}>{l}</div></div>;
      })}
    </AbsoluteFill>
    <Bars p={p} dark={dark} />
  </Stage>;
};
const Bars: React.FC<{p: Props; dark: boolean}> = ({p, dark}) => {
  const e = useEase(2, 16, EXPO_IO);
  return <div style={{position: 'absolute', left: 120, bottom: 70, width: 520 * e, height: 12, display: 'flex'}}>
    <div style={{flex: 3, background: dark ? p.cream : p.red}} /><div style={{flex: 1, background: dark ? p.red : p.blue}} /></div>;
};

const Portrait: React.FC<{c: Cut; p: Props; C: Record<string, string>; who: {id: string; name: string; role: string}}> = ({c, p, C, who}) => {
  const f = useCurrentFrame(); const right = c.side === 'right'; const e = useEase(0, 12);
  const m = interpolate(f, [0, c.d], [0.9, 1.12], {easing: EXPO, ...clamp});
  const W = 1040;
  return <Stage bg={p.cream}>
    <Marquee text={who.role + ' ' + who.role} y={420} size={420} color="rgba(15,23,42,.08)" dir={right ? 1 : -1} />
    <div style={{position: 'absolute', top: 0, bottom: 0, [right ? 'right' : 'left']: 0, width: W, transform: `translateX(${(1 - e) * (right ? 260 : -260)}px)`}}>
      <div style={{position: 'absolute', inset: 0, background: C[c.accent], transform: `translate(${right ? -34 : 34}px, 0)`}} />
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden', background: p.ink}}>
        <Photo id={c.who} look={c.look} tw={560 * m} tx={W / 2} ty={440} ay={0.5} />
        <Halftone color={p.ink} op={0.18} /></div>
    </div>
    <div style={{position: 'absolute', top: 0, bottom: 0, [right ? 'left' : 'right']: 90, width: 700, display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
      <Mask delay={3}><div style={{fontFamily: ANTON, fontSize: 210, lineHeight: .95, color: p.ink}}>{who.role.split(' ')[0]}</div></Mask>
      <Mask delay={5}><div style={{fontFamily: ANTON, fontSize: 210, lineHeight: .95, color: p.red}}>{who.role.split(' ').slice(1).join(' ')}</div></Mask>
      <Plate name={who.name} p={p} />
    </div>
  </Stage>;
};
const Mask: React.FC<{delay: number; children: React.ReactNode}> = ({delay, children}) => {
  const e = useEase(delay, 11); return <div style={{overflow: 'hidden'}}><div style={{transform: `translateY(${(1 - e) * 110}%)`}}>{children}</div></div>;
};
const Plate: React.FC<{name: string; p: Props}> = ({name, p}) => {
  const e = useEase(8, 12);
  return <div style={{marginTop: 26, clipPath: `inset(0 ${(1 - e) * 100}% 0 0)`, display: 'inline-flex', alignSelf: 'flex-start'}}>
    <div style={{width: 18, background: p.red}} /><div style={{background: p.ink, color: p.cream, fontWeight: 800, fontSize: 30, letterSpacing: '.1em', padding: '14px 22px', whiteSpace: 'nowrap'}}>{name}</div></div>;
};

const Close: React.FC<{c: Cut; C: Record<string, string>}> = ({c}) => {
  const f = useCurrentFrame(); const eyes = c.focus === 'eyes'; const big = c.who === 'buchanan';
  const m = interpolate(f, [0, c.d], [0.86, 1.1], {easing: EXPO, ...clamp});
  const tw = (eyes ? (big ? 1250 : 1750) : (big ? 1150 : 1250)) * m;
  return <AbsoluteFill style={{background: '#05070d', overflow: 'hidden'}}>
    <Photo id={c.who} look={c.look} tw={tw} tx={960 + (f - c.d / 2) * 5} ty={540} ay={eyes ? 0.38 : 0.52} />
    <Halftone color="#05070d" op={0.3} size={8} />
    <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(5,7,13,.55), transparent 40%, transparent 70%, rgba(5,7,13,.5))'}} />
  </AbsoluteFill>;
};

const Slices: React.FC<{c: Cut; C: Record<string, string>}> = ({c}) => {
  const f = useCurrentFrame(); const n = c.who.length; const v = c.dir === 'v';
  return <AbsoluteFill style={{background: '#F9F6EE'}}>
    {c.who.map((id: string, i: number) => {
      const e = interpolate(f, [i * 2, i * 2 + 11], [0, 1], {easing: EXPO, ...clamp});
      const dir = i % 2 ? 1 : -1;
      return v ? <div key={i} style={{position: 'absolute', left: i * (1920 / n) + 4, width: 1920 / n - 8, top: 0, bottom: 0, overflow: 'hidden', background: '#05070d', transform: `translateY(${(1 - e) * dir * 1100}px)`}}>
          <Photo id={id} look={c.look} tw={430} tx={(1920 / n) / 2 - 4} ty={430} ay={0.5} dx={(f - c.d / 2) * dir * 1.5} /><Halftone color="#05070d" op={0.2} /></div>
        : <div key={i} style={{position: 'absolute', top: i * (1080 / n) + 4, height: 1080 / n - 8, left: 0, right: 0, overflow: 'hidden', background: '#05070d', transform: `translateX(${(1 - e) * dir * 1960}px)`}}>
          <Img src={staticFile(`people/${id}_eyes_${c.look}.jpg`)} style={{position: 'absolute', width: 2000, left: -40 + (f - c.d / 2) * dir * 3, top: '50%', transform: 'translateY(-50%)', maxWidth: 'none'}} /><Halftone color="#05070d" op={0.22} /></div>;
    })}
  </AbsoluteFill>;
};

const CardScene: React.FC<{c: Cut; p: Props; C: Record<string, string>; who: {id: string; name: string; role: string}}> = ({c, p, C, who}) => {
  const f = useCurrentFrame(); const e = useEase(0, 12); const m = interpolate(f, [0, c.d], [0.95, 1.1], {easing: EXPO, ...clamp});
  return <Stage bg={p.parchment}>
    <Marquee text={p.copy.kicker} y={60} size={150} color="rgba(15,23,42,.1)" />
    <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 820, transform: `translateX(${(1 - e) * -260}px)`}}>
      <div style={{position: 'absolute', inset: 0, background: p.red, transform: 'translate(30px,0)'}} />
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden', background: p.ink}}>
        <Photo id={c.who} look={c.look} tw={480 * m} tx={410} ty={430} ay={0.5} /><Halftone color={p.ink} op={0.18} /></div></div>
    <div style={{position: 'absolute', left: 940, top: 0, bottom: 0, width: 800, display: 'flex', alignItems: 'center'}}>
      {c.card === 'news1'
        ? <NewsCard kicker={p.copy.news1k} text={p.copy.news1} card={p.card} ink={p.ink} red={p.red} delay={6} />
        : <TweetCard name={p.copy.tweetName} handle={p.copy.tweetHandle} text={p.copy.tweet1} card={p.card} ink={p.ink} blue={p.blue} red={p.red} delay={6} />}</div>
  </Stage>;
};

const Split: React.FC<{c: Cut; p: Props; C: Record<string, string>}> = ({c, p}) => {
  const f = useCurrentFrame(); const n = c.who.length;
  return <AbsoluteFill style={{background: p.cream}}>
    {c.who.map((id: string, i: number) => {
      const e = interpolate(f, [i * 3, i * 3 + 12], [0, 1], {easing: EXPO, ...clamp}); const m = interpolate(f, [0, c.d], [0.9, 1.1], {easing: EXPO, ...clamp});
      return <div key={i} style={{position: 'absolute', left: i * (1920 / n) + 5, width: 1920 / n - 10, top: 0, bottom: 0, overflow: 'hidden', background: '#05070d', transform: `translateY(${(1 - e) * (i % 2 ? -1100 : 1100)}px)`}}>
        <Photo id={id} look={['ink', 'red', 'blue'][i % 3]} tw={470 * m} tx={(1920 / n) / 2} ty={450} ay={0.5} />
        <Halftone color="#05070d" op={0.2} />
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 160, background: 'linear-gradient(transparent, rgba(5,7,13,.85))'}} />
        <div style={{position: 'absolute', left: 32, bottom: 34, fontFamily: ANTON, fontSize: 56, color: p.cream, letterSpacing: '.03em'}}>{(p.people.find((x) => x.id === id)?.name ?? id).toUpperCase()}</div></div>;
    })}
  </AbsoluteFill>;
};

const SealScene: React.FC<{p: Props; C: Record<string, string>}> = ({p}) => {
  const e = useEase(0, 14); const e2 = useEase(5, 14);
  return <Stage bg={p.cream}>
    <Marquee text={p.copy.kicker} y={40} size={110} color="rgba(15,23,42,.12)" />
    <div style={{position: 'absolute', left: 190, top: 270, transform: `scale(${0.6 + 0.4 * e}) rotate(${(1 - e) * -40}deg)`, opacity: e}}>
      <SealMark text={p.copy.seal} main={p.blue} accent={p.red} paper={p.card} id="s" size={560} /></div>
    <div style={{position: 'absolute', left: 900, top: 420, opacity: e2, transform: `translateX(${(1 - e2) * 160}px)`}}><LogoMark name={p.copy.logo} color={p.ink} accent={p.red} size={170} /></div>
    <Bars p={p} dark={false} />
  </Stage>;
};

const Flash: React.FC<{c: Cut}> = ({c}) => {
  const f = useCurrentFrame(); const each = 3; const k = Math.min(c.seq.length - 1, Math.floor(f / each)); const [id, look] = c.seq[k]; const lf = f - k * each;
  return <AbsoluteFill style={{background: '#05070d', overflow: 'hidden'}}>
    <Photo id={id} look={look} tw={(id === 'buchanan' ? 1150 : 1300) * (1 + lf * 0.05)} tx={960} ty={540} ay={0.45} />
    <Halftone color="#05070d" op={0.28} size={8} />
    <AbsoluteFill style={{background: '#fff', opacity: lf === 0 ? 0.55 : 0}} />
  </AbsoluteFill>;
};

const Brand: React.FC<{p: Props; C: Record<string, string>}> = ({p}) => {
  const cut = p.copy.brand.toLowerCase().indexOf('majority'); const a = cut > 0 ? p.copy.brand.slice(0, cut) : p.copy.brand; const b = cut > 0 ? p.copy.brand.slice(cut) : '';
  const e1 = useEase(0, 14), e2 = useEase(4, 14), e3 = useEase(14, 18, EXPO_IO);
  const sty = (e: number, c: string): React.CSSProperties => ({display: 'inline-block', color: c, transform: `translateY(${(1 - e) * 120}%)`});
  return <Stage bg={p.cream}>
    <Marquee text="AMERICA FIRST" y={70} size={180} color="rgba(15,23,42,.09)" />
    <Marquee text="AMERICA FIRST" y={800} size={180} color="rgba(178,34,52,.12)" dir={-1} />
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
      <div style={{overflow: 'hidden', fontSize: 230, fontWeight: 800, letterSpacing: '-.055em', whiteSpace: 'nowrap', padding: '0 10px 18px'}}>
        <span style={sty(e1, p.ink)}>{a}</span><span style={sty(e2, p.red)}>{b}</span></div>
      <div style={{width: 1180 * e3, height: 12, display: 'flex', marginTop: 6}}><div style={{flex: 3, background: p.red}} /><div style={{flex: 1, background: p.blue}} /></div>
      <div style={{marginTop: 46}}><Typewriter text={p.copy.tagline} start={30} size={58} color={p.blue} caret={p.red} /></div>
    </AbsoluteFill>
  </Stage>;
};

const End: React.FC<{p: Props; C: Record<string, string>}> = ({p}) => {
  const e = useEase(2, 16); const w = useEase(10, 22, EXPO_IO);
  return <AbsoluteFill style={{background: p.ink, justifyContent: 'center', alignItems: 'center'}}>
    <div style={{overflow: 'hidden'}}><div style={{fontFamily: ANTON, fontSize: 130, color: p.cream, letterSpacing: '.03em', textTransform: 'uppercase', transform: `translateY(${(1 - e) * 110}%)`}}>
      {p.copy.tagline.replace('.', '')}<span style={{color: p.red}}>.</span></div></div>
    <div style={{width: 260 * w, height: 10, marginTop: 26, display: 'flex'}}><div style={{flex: 3, background: p.red}} /><div style={{flex: 1, background: p.blue}} /></div>
  </AbsoluteFill>;
};
