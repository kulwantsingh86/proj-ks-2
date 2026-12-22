// Shared screen pieces for the history series (16:9, 1920x1080).
import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont as loadMukta} from '@remotion/google-fonts/Mukta';
import {loadFont as loadKalam} from '@remotion/google-fonts/Kalam';

const mukta = loadMukta('normal', {weights: ['400', '600', '800'], subsets: ['devanagari', 'latin']});
const kalam = loadKalam('normal', {weights: ['400', '700'], subsets: ['devanagari', 'latin']});
export const SANS = mukta.fontFamily;
export const CHALK = kalam.fontFamily;

export const GOLD = '#f2c35b';
export const CREAM = '#fbf3e0';
export const BAR = 92; // letterbox bar height

export const Art: React.FC<{svg: string}> = ({svg}) => (
  <AbsoluteFill>
    <div style={{width: 1920, height: 1080}} dangerouslySetInnerHTML={{__html: svg}} />
  </AbsoluteFill>
);

// Fade from black (or white) at the start and to black at the end of a shot.
export const ShotFade: React.FC<{len: number; inColor?: string; fadeIn?: number; fadeOut?: number}> = ({
  len,
  inColor = '#000',
  fadeIn = 8,
  fadeOut = 6,
}) => {
  const f = useCurrentFrame();
  const a = fadeIn > 0 ? interpolate(f, [0, fadeIn], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 0;
  const b = fadeOut > 0 ? interpolate(f, [len - fadeOut, len], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 0;
  return (
    <>
      <AbsoluteFill style={{background: inColor, opacity: a}} />
      <AbsoluteFill style={{background: '#000', opacity: b}} />
    </>
  );
};

// Letterbox bars with the series name and the site name.
export const Letterbox: React.FC<{kicker: string}> = ({kicker}) => (
  <AbsoluteFill style={{pointerEvents: 'none'}}>
    <div style={{position: 'absolute', top: 0, left: 0, right: 0, height: BAR, background: '#000'}} />
    <div style={{position: 'absolute', bottom: 0, left: 0, right: 0, height: BAR, background: '#000'}} />
    <div style={{position: 'absolute', top: 26, left: 48, fontFamily: SANS, fontWeight: 600, fontSize: 30, color: GOLD, letterSpacing: 1}}>
      {kicker}
    </div>
    <div style={{position: 'absolute', top: 26, right: 48, fontFamily: SANS, fontWeight: 800, fontSize: 30, color: CREAM}}>My-patwari.com</div>
  </AbsoluteFill>
);

// Faint diagonal site name across the middle of every frame.
export const Watermark: React.FC = () => (
  <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', pointerEvents: 'none'}}>
    <div
      style={{
        transform: 'rotate(-30deg)',
        fontFamily: SANS,
        fontSize: 170,
        fontWeight: 800,
        letterSpacing: 6,
        whiteSpace: 'nowrap',
        color: 'rgba(255,255,255,0.085)',
        textShadow: '0 0 2px rgba(0,0,0,0.1)',
      }}
    >
      My-Patwari.com
    </div>
  </AbsoluteFill>
);

// One subtitle: optional speaker tag (dramatised lines) + text.
export const Subtitle: React.FC<{speaker?: string; text: string; opacity: number}> = ({speaker, text, opacity}) => (
  <div
    style={{
      position: 'absolute',
      left: 160,
      right: 160,
      bottom: 22,
      textAlign: 'center',
      fontFamily: SANS,
      fontSize: 44,
      fontWeight: 600,
      lineHeight: 1.25,
      color: CREAM,
      opacity,
      textShadow: '0 2px 6px #000, 0 0 18px rgba(0,0,0,0.9)',
    }}
  >
    {speaker ? <span style={{color: GOLD, fontWeight: 800}}>{speaker}: </span> : null}
    {text}
  </div>
);

// Brand intro (landscape): logo, site name, Sale / Purchase / Rent tiles.
export const BrandIntro: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const pop = (d: number) => spring({frame: f - d, fps, config: {damping: 13, mass: 0.7}});
  const tiles: [string, string][] = [
    ['Sale', '#00509e'],
    ['Purchase', '#b45309'],
    ['Rent', '#003366'],
  ];
  return (
    <AbsoluteFill style={{background: '#FBF8F2', alignItems: 'center', justifyContent: 'center', fontFamily: SANS}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 48, transform: `scale(${0.9 + 0.1 * pop(0)})`, opacity: pop(0)}}>
        <svg width="230" height="230" viewBox="0 0 200 200">
          <circle cx="100" cy="100" r="92" fill="none" stroke="#003366" strokeWidth="6" />
          <circle cx="100" cy="100" r="80" fill="none" stroke="#003366" strokeWidth="3" strokeDasharray="8 7" />
          <circle cx="100" cy="100" r="70" fill="#FBF8F2" />
          <g transform="translate(100,100) scale(0.62)">
            <polygon points="-58,-56 -4,-60 -6,-6 -60,-2" fill="#00509e" />
            <polygon points="2,-60 58,-58 60,0 4,-4" fill="#b45309" />
            <polygon points="-60,2 -6,4 -4,58 -58,60" fill="#003366" />
            <polygon points="4,4 60,2 58,60 2,58" fill="#00264d" />
          </g>
        </svg>
        <div>
          <div style={{fontSize: 128, fontWeight: 800, color: '#003366', lineHeight: 1}}>My-patwari.com</div>
          <div style={{fontSize: 50, fontWeight: 600, color: '#00264d', marginTop: 18}}>for property Sale, Purchase and Rent</div>
        </div>
      </div>
      <div style={{display: 'flex', gap: 36, marginTop: 70}}>
        {tiles.map(([t, c], i) => (
          <div
            key={t}
            style={{
              background: c,
              color: '#fff',
              fontSize: 46,
              fontWeight: 800,
              padding: '18px 54px',
              borderRadius: 18,
              transform: `translateY(${(1 - pop(10 + i * 6)) * 60}px)`,
              opacity: pop(10 + i * 6),
            }}
          >
            {t}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

const parchment = 'radial-gradient(ellipse at 50% 45%, #f6e7c4 0%, #e8cf9a 60%, #c9a666 100%)';

// "Dramatisation" notice card.
export const DramaCard: React.FC = () => {
  const f = useCurrentFrame();
  const o = interpolate(f, [6, 24], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const o2 = interpolate(f, [22, 40], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{background: parchment, alignItems: 'center', justifyContent: 'center', fontFamily: SANS}}>
      <div style={{position: 'absolute', inset: 60, border: '4px solid rgba(90,55,20,0.55)', borderRadius: 8}} />
      <div style={{position: 'absolute', inset: 76, border: '2px solid rgba(90,55,20,0.35)', borderRadius: 6}} />
      <div style={{fontSize: 96, fontWeight: 800, color: '#5a3412', opacity: o}}>नाट्य रूपांतरण</div>
      <div style={{width: 360, height: 4, background: '#8a5a22', margin: '26px 0 34px', opacity: o}} />
      <div style={{fontSize: 50, fontWeight: 600, color: '#4a2c10', opacity: o2, textAlign: 'center', lineHeight: 1.45}}>
        घटनाएँ और तथ्य ऐतिहासिक स्रोतों पर आधारित,
        <br />
        संवाद काल्पनिक।
      </div>
    </AbsoluteFill>
  );
};

// Series / episode title.
export const TitleCard: React.FC<{kicker: string; title: string; sub: string; len: number}> = ({kicker, title, sub, len}) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, 18], [0, 1], {extrapolateRight: 'clamp'});
  const s = interpolate(f, [0, len], [1.08, 1.0]);
  const blur = interpolate(f, [0, 20], [14, 0], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(ellipse at 50% 55%, #3a1a10 0%, #140806 70%, #000 100%)',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: SANS,
      }}
    >
      <div style={{transform: `scale(${s})`, textAlign: 'center'}}>
        <div style={{fontSize: 44, fontWeight: 600, color: GOLD, letterSpacing: 6, opacity: o}}>{kicker}</div>
        <div
          style={{
            fontSize: 190,
            fontWeight: 800,
            lineHeight: 1.15,
            background: 'linear-gradient(180deg, #fff1c4 0%, #f2c35b 45%, #b07a22 100%)',
            WebkitBackgroundClip: 'text',
            color: 'transparent',
            filter: `blur(${blur}px) drop-shadow(0 6px 18px rgba(0,0,0,0.6))`,
            opacity: o,
          }}
        >
          {title}
        </div>
        <div style={{fontSize: 52, fontWeight: 600, color: CREAM, opacity: interpolate(f, [16, 34], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
          {sub}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const parchmentBg = parchment;
