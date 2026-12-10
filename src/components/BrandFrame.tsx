import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, FONT} from '../theme';

// Persistent overlay (visible on every frame): logo, website, EP badge, progress bar.
export const BrandFrame: React.FC<{episode?: number; total?: number; url: string; badge?: string}> = ({episode, total, url, badge}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const progress = frame / (durationInFrames - 1);

  return (
    <AbsoluteFill style={{fontFamily: FONT, color: C.cream}}>
      {/* Watermark: faint diagonal site name across the middle of every frame. */}
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', pointerEvents: 'none'}}>
        <div
          style={{
            transform: 'rotate(-30deg)',
            fontSize: 120,
            fontWeight: 900,
            letterSpacing: 4,
            whiteSpace: 'nowrap',
            color: 'rgba(255,255,255,0.09)',
            textShadow: '0 0 2px rgba(0,0,0,0.08)',
          }}
        >
          My-Patwari.com
        </div>
      </AbsoluteFill>
      <div
        style={{
          position: 'absolute',
          top: 120,
          left: 70,
          right: 70,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
          <div
            style={{
              width: 84,
              height: 84,
              borderRadius: '50%',
              background: C.cream,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 8px 24px rgba(0,0,0,0.35)',
            }}
          >
            <Img src={staticFile('logo-mark.svg')} style={{width: 80, height: 80}} />
          </div>
          <div style={{lineHeight: 1.05}}>
            <div style={{fontSize: 40, fontWeight: 800}}>My Patwari</div>
            <div style={{fontSize: 32, fontWeight: 800, color: C.gold, letterSpacing: 0.5}}>{url}</div>
          </div>
        </div>
        <div
          style={{
            fontSize: 32,
            fontWeight: 800,
            padding: '10px 24px',
            borderRadius: 16,
            background: C.amber,
            boxShadow: '0 8px 24px rgba(180,83,9,0.45)',
          }}
        >
          {badge ?? `EP ${episode}/${total}`}
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          top: 236,
          left: 70,
          right: 70,
          height: 8,
          borderRadius: 8,
          background: C.faint,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: `${progress * 100}%`,
            height: '100%',
            borderRadius: 8,
            background: `linear-gradient(90deg, ${C.amber}, ${C.gold})`,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
