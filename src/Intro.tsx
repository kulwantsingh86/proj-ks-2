import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {Background} from './components/Background';
import {ease, usePop} from './components/anim';
import {C, FONT} from './theme';
import {makeTiming, AudioMeta} from './timing';
import introAudio from './episodes/intro.en.audio.json';

// Brand intro placed in front of every social-media copy (not the master render):
// "My-patwari.com for property Sale, Purchase and Rent" in an English female voice.
const T = makeTiming(introAudio as AudioMeta, {intro: 120});
export const introDuration = T.total;

const Chip: React.FC<{icon: string; label: string; delay: number}> = ({icon, label, delay}) => {
  const p = usePop(delay);
  return (
    <div
      style={{
        transform: `scale(${0.6 + 0.4 * p})`,
        opacity: p,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 14,
        width: 270,
        padding: '34px 0 30px',
        borderRadius: 34,
        background: 'rgba(0,38,77,0.78)',
        border: `3px solid ${C.gold}`,
        boxShadow: '0 18px 40px rgba(0,0,0,0.35)',
      }}
    >
      <div style={{fontSize: 92, lineHeight: 1}}>{icon}</div>
      <div style={{fontSize: 52, fontWeight: 800, color: C.cream}}>{label}</div>
    </div>
  );
};

export const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const total = T.total;
  const logo = usePop(0, 12);
  const site = usePop(8);
  const sub = ease(frame, 14, 30);
  const out = ease(frame, total - 10, total);
  return (
    <AbsoluteFill style={{fontFamily: FONT, color: C.cream}}>
      <Background />
      <AbsoluteFill
        style={{
          alignItems: 'center',
          justifyContent: 'center',
          opacity: 1 - out,
          transform: `scale(${1 - out * 0.04})`,
        }}
      >
        <div
          style={{
            width: 260,
            height: 260,
            borderRadius: '50%',
            background: C.cream,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 20px 60px rgba(0,0,0,0.45)',
            transform: `scale(${logo})`,
          }}
        >
          <Img src={staticFile('logo-mark.svg')} style={{width: 240, height: 240}} />
        </div>
        <div
          style={{
            marginTop: 60,
            fontSize: 124,
            fontWeight: 900,
            color: C.gold,
            letterSpacing: 1,
            textShadow: '0 8px 30px rgba(0,0,0,0.45)',
            transform: `translateY(${(1 - site) * 40}px)`,
            opacity: site,
          }}
        >
          My-patwari.com
        </div>
        <div style={{marginTop: 22, fontSize: 56, fontWeight: 700, color: C.cream, opacity: sub}}>
          for property Sale, Purchase and Rent
        </div>
        <div style={{marginTop: 80, display: 'flex', gap: 34}}>
          <Chip icon="🏷️" label="Sale" delay={22} />
          <Chip icon="🔑" label="Purchase" delay={30} />
          <Chip icon="🏠" label="Rent" delay={38} />
        </div>
      </AbsoluteFill>
      <T.Voice id="intro" />
    </AbsoluteFill>
  );
};
