import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C} from '../theme';

// Animated navy backdrop: drifting land-plot grid (like a shajra map),
// soft brand-colour glows, vignette and film grain.
export const Background: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / 30;

  const orb = (x: number, y: number, size: number, color: string, opacity: number) => (
    <div
      style={{
        position: 'absolute',
        left: x - size / 2,
        top: y - size / 2,
        width: size,
        height: size,
        borderRadius: '50%',
        background: `radial-gradient(circle, ${color} 0%, transparent 65%)`,
        opacity,
        filter: 'blur(20px)',
      }}
    />
  );

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(130% 75% at 50% 0%, #0b4a87 0%, ${C.navy} 42%, ${C.deep} 100%)`,
        overflow: 'hidden',
      }}
    >
      {orb(200 + Math.sin(t * 0.5) * 120, 520 + Math.cos(t * 0.4) * 80, 900, C.blue, 0.55)}
      {orb(900 + Math.cos(t * 0.35) * 100, 1450 + Math.sin(t * 0.45) * 120, 1000, C.amber, 0.32)}

      {/* Plot grid, tilted in perspective like fields seen from above */}
      <AbsoluteFill style={{perspective: 1400}}>
        <div
          style={{
            position: 'absolute',
            left: -600,
            right: -600,
            top: 700,
            height: 2200,
            transform: 'rotateX(62deg)',
            transformOrigin: '50% 0%',
            backgroundImage: `linear-gradient(${C.cream} 2px, transparent 2px), linear-gradient(90deg, ${C.cream} 2px, transparent 2px)`,
            backgroundSize: '140px 140px',
            backgroundPosition: `0px ${(frame * 1.2) % 140}px`,
            opacity: 0.09,
            maskImage: 'linear-gradient(to bottom, transparent 0%, black 30%, black 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 30%, black 100%)',
          }}
        />
      </AbsoluteFill>

      {/* Vignette */}
      <AbsoluteFill
        style={{
          background: 'radial-gradient(ellipse at center, transparent 45%, rgba(0,0,0,0.55) 100%)',
        }}
      />

      {/* Film grain */}
      <AbsoluteFill style={{opacity: 0.07, mixBlendMode: 'overlay'}}>
        <svg width="100%" height="100%">
          <filter id="grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={frame % 8} />
          </filter>
          <rect width="100%" height="100%" filter="url(#grain)" />
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
