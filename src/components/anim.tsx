import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {C, FONT} from '../theme';

export const usePop = (delay = 0, damping = 14) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: frame - delay, fps, config: {damping, stiffness: 130, mass: 0.8}});
};

export const ease = (frame: number, from: number, to: number, out: [number, number] = [0, 1]) =>
  interpolate(frame, [from, to], out, {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

// Fades / lifts a whole scene in and out. Content lives in the Reels safe zone.
export const Scene: React.FC<{duration: number; children: React.ReactNode}> = ({duration, children}) => {
  const frame = useCurrentFrame();
  const inP = ease(frame, 0, 14);
  const outP = ease(frame, duration - 12, duration);
  const opacity = inP * (1 - outP);
  const y = (1 - inP) * 50 - outP * 40;
  const scale = 1 - outP * 0.04;
  return (
    <AbsoluteFill
      style={{
        opacity,
        transform: `translateY(${y}px) scale(${scale})`,
        fontFamily: FONT,
        color: C.cream,
        padding: '300px 80px 380px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

// Words that spring in one after another. Wrap a word in *stars* to highlight it.
export const PopWords: React.FC<{
  text: string;
  delay?: number;
  stagger?: number;
  size: number;
  weight?: number;
  align?: 'left' | 'center';
  color?: string;
  highlight?: string;
}> = ({text, delay = 0, stagger = 4, size, weight = 800, align = 'center', color = C.cream, highlight = C.gold}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  // A highlight may span several words: "*सबसे ज़रूरी*" marks both.
  let open = false;
  const words = text.split(' ').map((w) => {
    const starts = w.startsWith('*');
    // The closing star may be followed by punctuation: "*रजिस्ट्री*,".
    const ends = w.length > 1 && /\*[,.!?।:;]*$/.test(w);
    const hl = open || starts;
    open = (open || starts) && !ends;
    return {hl, word: w.replace(/^\*/, '').replace(/\*([,.!?।:;]*)$/, '$1')};
  });
  return (
    <div
      style={{
        fontSize: size,
        fontWeight: weight,
        lineHeight: 1.25,
        textAlign: align,
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: align === 'center' ? 'center' : 'flex-start',
        columnGap: size * 0.28,
      }}
    >
      {words.map(({hl, word}, i) => {
        const p = spring({frame: frame - delay - i * stagger, fps, config: {damping: 13, stiffness: 140}});
        return (
          <span
            key={i}
            style={{
              display: 'inline-block',
              opacity: Math.min(1, p * 1.4),
              transform: `translateY(${(1 - p) * 40}px) scale(${0.7 + p * 0.3})`,
              color: hl ? highlight : color,
              textShadow: hl ? `0 0 40px ${highlight}66` : '0 6px 24px rgba(0,0,0,0.35)',
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};

export const Kicker: React.FC<{text: string; delay?: number}> = ({text, delay = 0}) => {
  const p = usePop(delay);
  return (
    <div style={{display: 'flex', justifyContent: 'center', marginBottom: 36}}>
      <div
        style={{
          opacity: p,
          transform: `scale(${0.8 + p * 0.2})`,
          fontSize: 38,
          fontWeight: 600,
          letterSpacing: 1,
          padding: '10px 30px',
          borderRadius: 999,
          border: `2px solid ${C.gold}88`,
          background: 'rgba(242,184,75,0.10)',
          color: C.gold,
        }}
      >
        {text}
      </div>
    </div>
  );
};

export const GlassCard: React.FC<{style?: React.CSSProperties; children: React.ReactNode}> = ({style, children}) => (
  <div
    style={{
      background: 'linear-gradient(145deg, rgba(255,255,255,0.12), rgba(255,255,255,0.04))',
      border: '2px solid rgba(255,255,255,0.16)',
      borderRadius: 32,
      boxShadow: '0 24px 60px rgba(0,0,0,0.35)',
      backdropFilter: 'blur(8px)',
      ...style,
    }}
  >
    {children}
  </div>
);
