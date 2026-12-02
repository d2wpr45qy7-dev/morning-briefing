import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {loadFont as loadInter} from '@remotion/google-fonts/Inter';
import {loadFont as loadPlayfair} from '@remotion/google-fonts/PlayfairDisplay';
import type {Props} from './schema';
import {Grain, Punch, Reveal, Stage, Typewriter, Vignette, clamp, useSpring} from './Fx';
import {Bust, CloseUp, Eye, Look, LogoMark, SealMark} from './Graphics';
import {NewsCard, TweetCard} from './Cards';

loadInter('normal', {weights: ['500', '600', '800'], subsets: ['latin']});
loadPlayfair('normal', {weights: ['800'], subsets: ['latin']});

const mix = (hex: string, w: number) => { // blend toward white for rim-light colours
  const n = parseInt(hex.slice(1), 16); const c = [n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.round(v + (255 - v) * w));
  return `rgb(${c.join(',')})`;
};

// Cut map, frames @24fps from ref/meta.txt + scene detection (see ref/transcript.txt for VO beats)
const C = {open: [0, 22], a: [22, 48], b: [48, 72], c: [72, 101], d: [101, 120], e: [120, 144], f: [144, 168], g: [168, 180],
  h: [180, 216], i: [216, 240], j: [240, 269], k: [269, 290], l: [290, 341], m: [341, 361], n: [361, 408], o: [408, 432], p: [432, 449],
  q: [449, 528], end: [528, 584]} as const;
type K = keyof typeof C;
const S: React.FC<{k: K; children: React.ReactNode}> = ({k, children}) => (
  <Sequence from={C[k][0]} durationInFrames={C[k][1] - C[k][0]} layout="none">{children}</Sequence>);

export const Teaser: React.FC<Props> = (p) => {
  const blue: Look = {main: p.blue, rim: mix(p.blue, 0.55), ink: p.ink, cream: p.cream};
  const red: Look = {main: p.red, rim: mix(p.red, 0.5), ink: p.ink, cream: p.cream};
  const dark: Look = {main: p.ink, rim: mix(p.blue, 0.4), ink: '#050810', cream: p.cream};
  const Cream: React.FC<{children?: React.ReactNode; tint?: string}> = ({children, tint = p.blue}) => <Stage bg={p.cream} tint={tint}>{children}</Stage>;
  const Red: React.FC<{children?: React.ReactNode}> = ({children}) => <Stage bg={p.red} tint={p.ink}>{children}</Stage>;
  const Place: React.FC<{x: string; y?: string; children: React.ReactNode}> = ({x, y = '50%', children}) =>
    <div style={{position: 'absolute', left: x, top: y, transform: 'translate(-50%,-50%)'}}>{children}</div>;
  const slices = (fromSides: number[], look: Look, bg: string, glasses = false) => (
    <AbsoluteFill style={{background: bg}}>
      {fromSides.map((dir, i) => <Strip key={i} i={i} dir={dir} look={look} glasses={glasses && i === 2} cream={p.cream} red={p.red} blue={p.blue} />)}
    </AbsoluteFill>);

  return (
    <AbsoluteFill style={{background: p.cream, fontFamily: 'Inter, Helvetica, Arial, sans-serif'}}>
      {p.audioSrc && <Audio src={staticFile(p.audioSrc)} />}

      <S k="open"><Punch shake={0}><Cream>
        <Place x="50%"><Reveal text={p.opener} size={38} color={p.red} weight={800} align="center" stagger={3} /></Place></Cream></Punch></S>

      <S k="a"><Punch flash={p.ink}><Cream><Place x="50%" y="58%"><Bust look={blue} id="a" size={1000} /></Place></Cream></Punch></S>
      <S k="b"><Punch><Cream tint={p.red}><Place x="50%" y="60%"><Bust look={dark} kind="open" flip id="b" size={1000} /></Place></Cream></Punch></S>
      <S k="c"><Punch flash={p.red}><Red><CloseUp look={dark} id="c" /></Red></Punch></S>

      <S k="d"><Punch><Cream><Place x="50%" y="53%"><Bust look={blue} pedestal id="d" size={880} /></Place></Cream></Punch></S>
      <S k="e"><Punch><Cream>
        <Place x="32%" y="53%"><Bust look={blue} pedestal id="e" size={880} /></Place>
        <Place x="66%"><LogoIn><LogoMark name={p.logo1} color={p.ink} accent={p.red} size={150} /></LogoIn></Place>
      </Cream></Punch></S>

      <S k="f"><Punch shake={10}>{slices([-1, 1, -1], blue, p.cream)}</Punch></S>
      <S k="g"><Punch shake={10}><AbsoluteFill>{slices([1, -1, 1], dark, p.cream, true)}
        <Place x="28%" y="64%"><Bust look={red} id="g" size={900} /></Place></AbsoluteFill></Punch></S>

      <S k="h"><Punch><Cream>
        <Place x="30%" y="64%"><Bust look={dark} kind="profile" id="h" size={920} /></Place>
        <Place x="68%"><TweetCard name={p.tweet1.name} handle={p.tweet1.handle} text={p.tweet1.body} card={p.card} ink={p.ink} blue={p.blue} red={p.red} delay={8} /></Place>
      </Cream></Punch></S>
      <S k="i"><Punch flash={p.cream}><Cream tint={p.red}><div style={{position: 'absolute', inset: 0}}><CloseUp look={blue} id="i" /></div></Cream></Punch></S>
      <S k="j"><Punch><Red><CloseUp look={dark} id="j" /></Red></Punch></S>
      <S k="k"><Punch shake={10}>{slices([1, -1], red, p.parchment, true)}</Punch></S>

      <S k="l"><Punch><Cream>
        <Place x="30%" y="53%"><Bust look={dark} pedestal id="l" size={860} /></Place>
        <Place x="68%"><NewsCard kicker="Developing" text={p.headline1} card={p.card} ink={p.ink} red={p.red} delay={22} /></Place>
      </Cream></Punch></S>
      <S k="m"><Punch flash={p.ink}><Red><CloseUp look={dark} id="m" /></Red></Punch></S>

      <S k="n"><Punch><Cream tint={p.red}>
        <Place x="30%" y="53%"><Bust look={blue} kind="open" pedestal id="n" size={860} /></Place>
        <Place x="68%"><TweetCard name={p.tweet2.name} handle={p.tweet2.handle} text={p.tweet2.body} card={p.card} ink={p.ink} blue={p.blue} red={p.red} delay={23} /></Place>
      </Cream></Punch></S>
      <S k="o"><Punch shake={8}><Cream>
        <Place x="25%" y="64%"><Bust look={blue} id="o" size={860} /></Place>
        <div style={{position: 'absolute', right: 0, top: 0, width: '46%', height: '100%', overflow: 'hidden', background: p.red}}><CloseUp look={dark} id="o2" /></div>
        <Place x="62%"><SealMark text={p.seal} main={p.blue} accent={p.red} paper={p.card} id="o" size={560} /></Place>
      </Cream></Punch></S>
      <S k="p"><Punch shake={12}><AbsoluteFill style={{background: p.cream, flexDirection: 'row'}}>
        {[0, 1, 2, 3].map((i) => <VStrip key={i} i={i} look={i % 2 ? red : blue} cream={p.cream} bg={i % 2 ? p.blue : p.red} />)}</AbsoluteFill></Punch></S>

      <S k="q"><Punch drift={0.03}><Cream>
        <Place x="50%" y="44%"><Brand text={p.brand} ink={p.ink} red={p.red} /></Place>
        <Place x="50%" y="62%"><Typewriter text={p.tagline} start={24} size={44} color={p.blue} caret={p.red} /></Place>
        <Bar y="50%" red={p.red} blue={p.blue} />
      </Cream></Punch></S>

      <S k="end"><AbsoluteFill style={{background: p.ink}}>
        <Place x="50%"><EndCard text={p.tagline} red={p.red} cream={p.cream} blue={p.blue} /></Place></AbsoluteFill></S>

      <Grain /><GlobalVignette ink={p.ink} />
    </AbsoluteFill>
  );
};

const GlobalVignette: React.FC<{ink: string}> = ({ink}) => <Vignette color={ink} strength={0.28} />;
const LogoIn: React.FC<{children: React.ReactNode}> = ({children}) => { const s = useSpring(6, {damping: 16, stiffness: 170, mass: 0.7}); return <div style={{transform: `translateX(${(1 - s) * 80}px)`, opacity: s}}>{children}</div>; };

const Bar: React.FC<{y: string; red: string; blue: string}> = ({red, blue}) => {
  const s = useSpring(10, {damping: 18, stiffness: 140, mass: 0.9});
  return <div style={{position: 'absolute', left: '50%', top: '53.5%', width: 760 * s, height: 8, transform: 'translateX(-50%)', display: 'flex'}}>
    <div style={{flex: 3, background: red}} /><div style={{flex: 1, background: blue}} /></div>;
};

const EndCard: React.FC<{text: string; red: string; cream: string; blue: string}> = ({text, red, cream, blue}) => {
  const f = useCurrentFrame(); const s = useSpring(2, {damping: 20, stiffness: 120, mass: 1});
  return <div style={{textAlign: 'center', opacity: s, transform: `scale(${0.96 + s * 0.04})`}}>
    <div style={{fontSize: 62, fontWeight: 800, color: cream, letterSpacing: '-0.03em'}}>{text.replace('.', '')}<span style={{color: red}}>.</span></div>
    <div style={{width: 120, height: 6, background: `linear-gradient(90deg, ${red} 70%, ${blue} 70%)`, margin: '22px auto 0', transform: `scaleX(${interpolate(f, [8, 26], [0, 1], clamp)})`}} />
  </div>;
};

const Strip: React.FC<{i: number; dir: number; look: Look; glasses: boolean; cream: string; red: string; blue: string}> = ({i, dir, look, glasses, cream, red, blue}) => {
  const s = useSpring(i * 2, {damping: 15, stiffness: 210, mass: 0.6});
  const h = 1080 / 3;
  return <div style={{position: 'absolute', left: 0, right: 0, top: i * h + 24, height: h - 24, overflow: 'hidden', background: i === 1 ? red : i === 0 ? blue : '#0F172A',
    transform: `translateX(${(1 - s) * dir * 1920}px)`}}>
    <div style={{position: 'absolute', left: '50%', top: '50%', transform: `translate(-50%,-50%) scale(${1.15 + i * 0.05})`}}><Eye look={{...look, cream}} w={1500} glasses={glasses} mirror={i % 2 === 1} /></div></div>;
};
const VStrip: React.FC<{i: number; look: Look; cream: string; bg: string}> = ({i, look, cream, bg}) => {
  const s = useSpring(i * 2, {damping: 15, stiffness: 210, mass: 0.6});
  return <div style={{width: '25%', height: '100%', overflow: 'hidden', background: bg, transform: `translateY(${(1 - s) * (i % 2 ? -1080 : 1080)}px)`, position: 'relative'}}>
    <div style={{position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%) rotate(90deg) scale(.95)'}}><Eye look={{...look, cream}} w={1000} mirror={i % 2 === 1} /></div></div>;
};

const Brand: React.FC<{text: string; ink: string; red: string}> = ({text, ink, red}) => {
  const cut = text.toLowerCase().indexOf('majority'); const a = cut > 0 ? text.slice(0, cut) : text; const b = cut > 0 ? text.slice(cut) : '';
  const s1 = useSpring(0, {damping: 15, stiffness: 200, mass: 0.6}); const s2 = useSpring(4, {damping: 15, stiffness: 200, mass: 0.6});
  const st = (s: number, c: string): React.CSSProperties => ({display: 'inline-block', color: c, transform: `translateY(${(1 - s) * 70}px)`, opacity: Math.min(1, s * 2)});
  return <div style={{fontSize: 150, fontWeight: 800, letterSpacing: '-0.05em', whiteSpace: 'nowrap'}}><span style={st(s1, ink)}>{a}</span><span style={st(s2, red)}>{b}</span></div>;
};
