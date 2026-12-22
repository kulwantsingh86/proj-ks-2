// Pilot for "ज़मीन का इतिहास" Episode 1 (Sher Shah Suri): Scene 3 (the tiger) + Scene 8 (the wheat sum).
// Facts and sources: plan doc (EP1 facts sheet). Dramatised lines are marked by speaker in voice/hist/ep1pilot.json.
import React from 'react';
import {AbsoluteFill, Html5Audio, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import * as A from './art';
import meta from './ep1pilot.audio.json';
import {Art, BAR, BrandIntro, CHALK, CREAM, DramaCard, GOLD, Letterbox, SANS, ShotFade, Subtitle, TitleCard, Watermark, parchmentBg} from './ui';

export const FPS = 30;
const fr = (s: number) => Math.round(s * FPS);
type Meta = {dir: string; durations: Record<string, number>; cues: Record<string, number[]>; speakers: Record<string, string>; texts: Record<string, string>};
const M = meta as unknown as Meta;
const d = M.durations;

// ---------- timeline (frames) ----------
const leapAt = 0.3 + d.n3a - 0.45; // seconds into the wide shot
const W8 = {gap: 0.4, lead: 0.6};
const n8Start: Record<string, number> = {};
{
  let s = W8.lead;
  for (const id of ['n8a', 'n8b', 'n8c', 'n8d']) {
    n8Start[id] = s;
    s += d[id] + W8.gap;
  }
  n8Start.end = s;
}
const SEGS: [string, number][] = [
  ['intro', fr(d.intro + 0.5)],
  ['card', fr(4.2)],
  ['title', fr(3.4)],
  ['wide', fr(leapAt + 2.1)],
  ['rear', fr(0.25 + d.d3a + 0.7)],
  ['after', fr(0.2 + d.d3b + 0.9)],
  ['dawn', fr(0.3 + d.n3b + 1.4)],
  ['bridge', fr(0.4 + d.nb + 0.8)],
  ['wheat', fr(n8Start.end + 1.8)],
  ['end', fr(3.6)],
];
const START: Record<string, number> = {};
const LEN: Record<string, number> = {};
let acc = 0;
for (const [k, l] of SEGS) {
  START[k] = acc;
  LEN[k] = l;
  acc += l;
}
export const ep1PilotDuration = acc;

// Absolute frame where each voice line starts.
const VOICE: Record<string, number> = {
  intro: START.intro + fr(0.15),
  n3a: START.wide + fr(0.3),
  d3a: START.rear + fr(0.25),
  d3b: START.after + fr(0.2),
  n3b: START.dawn + fr(0.3),
  nb: START.bridge + fr(0.4),
  n8a: START.wheat + fr(n8Start.n8a),
  n8b: START.wheat + fr(n8Start.n8b),
  n8c: START.wheat + fr(n8Start.n8c),
  n8d: START.wheat + fr(n8Start.n8d),
};

// ---------- subtitles ----------
const sentences = (id: string) => {
  const parts = M.texts[id].split(/(?<=[।!?])\s+/).filter(Boolean);
  const cues = M.cues[id] ?? [];
  const total = d[id];
  if (cues.length === parts.length) return parts.map((p, i) => ({text: p, from: cues[i], to: i + 1 < cues.length ? cues[i + 1] : total}));
  const chars = parts.reduce((a, p) => a + p.length, 0);
  let t = 0;
  return parts.map((p) => {
    const from = t;
    t += (total * p.length) / chars;
    return {text: p, from, to: t};
  });
};

const Subs: React.FC = () => {
  const f = useCurrentFrame();
  for (const id of Object.keys(VOICE)) {
    if (id === 'intro') continue;
    const s0 = VOICE[id];
    const t = (f - s0) / FPS;
    if (t < 0 || t > d[id] + 0.25) continue;
    const sp = M.speakers[id];
    for (const s of sentences(id)) {
      if (t >= s.from - 0.05 && t < s.to + 0.25) {
        const o = interpolate(t, [s.from - 0.05, s.from + 0.1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        return <Subtitle speaker={sp !== 'narrator' ? sp : undefined} text={s.text.replace(/[।]$/, '')} opacity={o} />;
      }
    }
  }
  return null;
};

// ---------- shots ----------
const useT = () => useCurrentFrame() / FPS;

const Wide: React.FC = () => {
  const t = useT();
  const len = LEN.wide / FPS;
  const flash = interpolate(t, [len - 0.28, len], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill>
      <Art svg={A.huntWide(t, {len, leapAt})} />
      <AbsoluteFill style={{background: '#fff', opacity: flash}} />
      <ShotFade len={LEN.wide} fadeOut={0} fadeIn={14} />
    </AbsoluteFill>
  );
};
const Rear: React.FC = () => (
  <AbsoluteFill>
    <Art svg={A.huntRear(useT())} />
    <ShotFade len={LEN.rear} inColor="#fff" fadeIn={10} fadeOut={0} />
  </AbsoluteFill>
);
const After: React.FC = () => (
  <AbsoluteFill>
    <Art svg={A.huntAfter(useT())} />
    <ShotFade len={LEN.after} fadeIn={4} fadeOut={8} />
  </AbsoluteFill>
);
const Dawn: React.FC = () => {
  const t = useT();
  const reveal = 0.3 + (M.cues.n3b?.[1] ?? d.n3b * 0.5) - 1.0;
  const p = interpolate(t, [reveal, reveal + 0.9], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill>
      <Art svg={A.dawnRidge(t)} />
      <div
        style={{
          position: 'absolute',
          left: 150,
          top: 300,
          fontFamily: SANS,
          fontWeight: 800,
          fontSize: 210,
          letterSpacing: interpolate(p, [0, 1], [40, 4]),
          background: 'linear-gradient(180deg, #fff6d0 0%, #f2c35b 50%, #b07a22 100%)',
          WebkitBackgroundClip: 'text',
          color: 'transparent',
          opacity: p,
          filter: `blur(${(1 - p) * 12}px) drop-shadow(0 8px 24px rgba(60,10,0,0.7))`,
        }}
      >
        शेर ख़ाँ
      </div>
      <ShotFade len={LEN.dawn} fadeIn={12} fadeOut={10} />
    </AbsoluteFill>
  );
};

const Bridge: React.FC = () => {
  const f = useCurrentFrame();
  const o = (a: number) => interpolate(f, [a, a + 16], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{background: parchmentBg, alignItems: 'center', justifyContent: 'center', fontFamily: SANS}}>
      <div style={{position: 'absolute', inset: 60, border: '4px solid rgba(90,55,20,0.55)', borderRadius: 8}} />
      <div style={{fontSize: 70, fontWeight: 600, color: '#6b4220', opacity: o(4)}}>शेर ख़ाँ</div>
      <div style={{fontSize: 70, color: '#8a5a22', opacity: o(14), margin: '4px 0'}}>↓</div>
      <div style={{fontSize: 150, fontWeight: 800, color: '#4a2508', opacity: o(24), lineHeight: 1.1}}>बादशाह शेरशाह</div>
      <div style={{fontSize: 54, fontWeight: 600, color: '#6b4220', opacity: o(40), marginTop: 18}}>1540 · दिल्ली का तख़्त</div>
      <ShotFade len={LEN.bridge} fadeIn={10} fadeOut={10} />
    </AbsoluteFill>
  );
};

// ---------- the wheat sum ----------
const ROWS: {at: [string, number]; left: string; right: string; kind?: 'head' | 'sub' | 'line' | 'gold' | 'note'}[] = [
  {at: ['n8a', 0.55], left: 'रै = फ़सल की दर-सूची', right: '', kind: 'head'},
  {at: ['n8a', 0.82], left: 'गेहूँ · एक बीघा', right: '', kind: 'sub'},
  {at: ['n8b', 0.36], left: 'अच्छी ज़मीन', right: '18 मन'},
  {at: ['n8b', 0.6], left: 'मध्यम ज़मीन', right: '12 मन'},
  {at: ['n8b', 0.8], left: 'कमज़ोर ज़मीन', right: '8 मन 35 सेर', kind: 'line'},
  {at: ['n8c', 0.05], left: 'जोड़', right: '38 मन 35 सेर'},
  {at: ['n8c', 0.55], left: '÷ 3  औसत', right: '≈ 12 मन 38 सेर'},
  {at: ['n8d', 0.12], left: '÷ 3  लगान', right: '≈ 4 मन 13 सेर', kind: 'gold'},
  {at: ['n8d', 0.7], left: 'यानी औसत पैदावार का एक-तिहाई', right: '', kind: 'note'},
];
const atSec = ([id, p]: [string, number]) => n8Start[id] + d[id] * p;
const HEAP_X = [250, 540, 800];
const HEAP_LABEL = ['अच्छी', 'मध्यम', 'कमज़ोर'];
const YIELDS = [18, 12, 8 + 35 / 40];
const AVG = (YIELDS[0] + YIELDS[1] + YIELDS[2]) / 3;

const Sign: React.FC<{x: number; y: number; text: string; o: number; gold?: boolean}> = ({x, y, text, o, gold}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      transform: 'translate(-50%, -100%)',
      background: gold ? '#7a4a0c' : '#5b3a1e',
      border: `3px solid ${gold ? GOLD : '#c9a061'}`,
      color: gold ? '#ffe7a6' : CREAM,
      fontFamily: SANS,
      fontWeight: 800,
      fontSize: 36,
      padding: '4px 20px',
      borderRadius: 8,
      opacity: o,
      whiteSpace: 'nowrap',
      boxShadow: '0 4px 10px rgba(0,0,0,0.35)',
    }}
  >
    {text}
  </div>
);

const Wheat: React.FC = () => {
  const t = useT();
  const grow = (i: number) => interpolate(t, [atSec(ROWS[2 + i].at) - 0.2, atSec(ROWS[2 + i].at) + 0.5], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const g: [number, number, number] = [grow(0), grow(1), grow(2)];
  const merge = interpolate(t, [n8Start.n8c + d.n8c * 0.3, n8Start.n8c + d.n8c * 0.7], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const tax = interpolate(t, [n8Start.n8d + d.n8d * 0.15, n8Start.n8d + d.n8d * 0.55], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const hOf = (v: number) => v * 11.5;
  const slateIn = interpolate(t, [0.1, 0.9], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const ease = A.easeOut(slateIn);
  const k = A.easeInOut(tax);
  return (
    <AbsoluteFill>
      <Art svg={A.wheatField(t, {g, merge, tax})} />
      {merge < 1
        ? HEAP_LABEL.map((l, i) => (
            <Sign key={l} x={A.lerp(HEAP_X[i], 520, A.easeInOut(merge))} y={860 - hOf(YIELDS[i]) * A.easeOut(g[i]) - 24} text={l} o={g[i] * (1 - merge)} />
          ))
        : null}
      <Sign x={520} y={860 - hOf(AVG) * (merge >= 1 ? A.lerp(1, 0.82, k) : 1) - 24} text="औसत" o={merge >= 1 ? 1 : 0} />
      <Sign x={A.lerp(520, 820, k)} y={860 - hOf(AVG) * A.lerp(0.15, 0.62, k) - 24} text="लगान" o={tax > 0.05 ? k : 0} gold />
      {/* chalk slate */}
      <div
        style={{
          position: 'absolute',
          left: 1000,
          top: 150,
          width: 840,
          height: 740,
          transform: `translateX(${(1 - ease) * 950}px) rotate(${(1 - ease) * 4}deg)`,
          background: 'radial-gradient(ellipse at 40% 30%, #2f4d3c 0%, #1d3328 70%, #15261d 100%)',
          border: '20px solid #6b4423',
          borderRadius: 10,
          boxShadow: '0 18px 40px rgba(0,0,0,0.45), inset 0 0 40px rgba(0,0,0,0.5)',
          padding: '26px 40px',
          boxSizing: 'border-box',
          fontFamily: CHALK,
          color: '#f1eee4',
        }}
      >
        {ROWS.map((r, i) => {
          const at = atSec(r.at);
          const p = interpolate(t, [at, at + 0.45], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
          const size = r.kind === 'head' ? 52 : r.kind === 'sub' ? 40 : r.kind === 'note' ? 38 : 44;
          const color = r.kind === 'head' ? '#ffe08a' : r.kind === 'sub' ? '#cfe3d4' : r.kind === 'gold' ? '#ffd45e' : '#f1eee4';
          return (
            <div
              key={i}
              style={{
                display: 'flex',
                justifyContent: r.right ? 'space-between' : 'flex-start',
                alignItems: 'baseline',
                fontSize: size,
                fontWeight: r.kind === 'head' || r.kind === 'gold' ? 700 : 400,
                color,
                lineHeight: 1.32,
                clipPath: `inset(0 ${(1 - p) * 100}% 0 0)`,
                opacity: p > 0 ? 1 : 0,
                borderBottom: r.kind === 'line' ? '3px solid rgba(241,238,228,0.75)' : r.kind === 'sub' ? '2px dashed rgba(207,227,212,0.5)' : 'none',
                border: r.kind === 'gold' ? '3px solid #ffd45e' : undefined,
                borderRadius: r.kind === 'gold' ? 10 : 0,
                padding: r.kind === 'gold' ? '0 14px' : '0',
                marginBottom: r.kind === 'line' || r.kind === 'sub' ? 10 : 0,
                textShadow: '0 0 2px rgba(255,255,255,0.35)',
              }}
            >
              <span>{r.left}</span>
              {r.right ? <span>{r.right}</span> : null}
            </div>
          );
        })}
        <div
          style={{
            position: 'absolute',
            left: 40,
            right: 40,
            bottom: 18,
            fontFamily: SANS,
            fontSize: 26,
            color: 'rgba(241,238,228,0.75)',
            opacity: interpolate(t, [atSec(ROWS[2].at), atSec(ROWS[2].at) + 0.5], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          }}
        >
          * उस दौर के मन-सेर; आज के माप से अलग हो सकते हैं। 1 मन = 40 सेर
        </div>
      </div>
      <ShotFade len={LEN.wheat} fadeIn={12} fadeOut={10} />
    </AbsoluteFill>
  );
};

const End: React.FC = () => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, 16], [0, 1], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, #2a120a 0%, #000 80%)', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, opacity: o}}>
      <div style={{fontSize: 44, color: GOLD, fontWeight: 600, letterSpacing: 4}}>ज़मीन का इतिहास · एपिसोड 1</div>
      <div style={{fontSize: 110, color: CREAM, fontWeight: 800, marginTop: 10}}>पूरी कहानी जल्द ही</div>
      <div style={{fontSize: 54, color: GOLD, fontWeight: 800, marginTop: 30}}>My-patwari.com</div>
    </AbsoluteFill>
  );
};

const VoiceLine: React.FC<{id: string}> = ({id}) => (
  <Sequence from={VOICE[id]} layout="none">
    <Html5Audio src={staticFile(`${M.dir}/${id}.mp3`)} />
  </Sequence>
);

const Bed: React.FC<{src: string; from: number; len: number; vol: number}> = ({src, from, len, vol}) => (
  <Sequence from={from} durationInFrames={len} layout="none">
    <Html5Audio
      src={staticFile(src)}
      volume={(f) => vol * interpolate(f, [0, 20, len - 30, len], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}
    />
  </Sequence>
);

export const EP1Pilot: React.FC = () => {
  const shot = (k: string, el: React.ReactNode) => (
    <Sequence key={k} from={START[k]} durationInFrames={LEN[k]}>
      {el}
    </Sequence>
  );
  const night0 = START.wide;
  const night1 = START.dawn + fr(1.0);
  const day0 = START.dawn;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {shot('intro', <BrandIntro />)}
      {shot('card', <><DramaCard /><ShotFade len={LEN.card} fadeIn={8} fadeOut={8} /></>)}
      {shot('title', <><TitleCard kicker="ज़मीन का इतिहास · एपिसोड 1" title="शेरशाह सूरी" sub="ज़मीन नापने वाला बादशाह" len={LEN.title} /><ShotFade len={LEN.title} fadeIn={6} fadeOut={8} /></>)}
      {shot('wide', <Wide />)}
      {shot('rear', <Rear />)}
      {shot('after', <After />)}
      {shot('dawn', <Dawn />)}
      {shot('bridge', <Bridge />)}
      {shot('wheat', <Wheat />)}
      {shot('end', <End />)}
      {/* letterbox, watermark, subtitles over the story (not over the brand intro) */}
      <Sequence from={START.card} layout="none">
        <Letterbox kicker="ज़मीन का इतिहास" />
      </Sequence>
      <Watermark />
      <Subs />
      {Object.keys(VOICE).map((id) => (
        <VoiceLine key={id} id={id} />
      ))}
      <Bed src="history/sfx/tanpura.wav" from={START.card} len={START.wide - START.card + 15} vol={0.22} />
      <Bed src="history/sfx/night.wav" from={night0} len={night1 - night0} vol={0.3} />
      <Sequence from={START.wide + fr(leapAt - 0.15)} layout="none">
        <Html5Audio src={staticFile('history/sfx/whoosh.wav')} volume={0.55} />
      </Sequence>
      <Sequence from={START.rear - fr(0.12)} layout="none">
        <Html5Audio src={staticFile('history/sfx/hit.wav')} volume={0.6} />
      </Sequence>
      <Bed src="history/sfx/tanpura.wav" from={day0} len={ep1PilotDuration - day0} vol={0.2} />
    </AbsoluteFill>
  );
};
