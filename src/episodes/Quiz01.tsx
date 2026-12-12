import React from 'react';
import {AbsoluteFill, Img, Sequence, Series, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Background} from '../components/Background';
import {BrandFrame} from '../components/BrandFrame';
import {CtaEndScene, StatHookScene} from '../components/terms';
import {GlassCard, PopWords, Scene, ease, usePop} from '../components/anim';
import {AudioMeta, makeTiming, sec} from '../timing';
import {C, FONT} from '../theme';
import qzAudio from './qz01.qz.audio.json';

/* ---------- Patwari exam practice, EP 1: coding-decoding (Hindi, voice hi-IN-MadhurNeural) ----------
   All 5 questions are original, written for this channel; answers checked in code (letter shift +1,
   alternate +1/-1, reverse, A=1..Z=26 sum, opposite letter A<->Z).
   Syllabus facts in the voice: reasoning / mental ability is a section of the Patwari written exam in
   Punjab (PSSSB syllabus "Mental Ability"), Haryana (HSSC: reasoning in the 75% part) and Rajasthan
   (RSSB: "Mental ability and reasoning, Basic Numerical efficiency", 45 questions / 90 marks).
   Website demo: real screenshots of my-patwari.com > Land Records > Land Share Calculator, taken
   12 Dec 2026: 2 Kanal 5 Marla with share 1/3 -> 15 Marla (2 x 20 + 5 = 45 Marla, 45 / 3 = 15). */

type Q = {q: string; opts: string[]; ans: number; trick: string};
const QS: Q[] = [
  {q: 'अगर *CAT* को *DBU* लिखा जाता है, तो *DOG* को कैसे लिखेंगे?', opts: ['FQI', 'EPH', 'CNF', 'EPI'], ans: 1, trick: 'हर अक्षर +1 →  C→D, A→B, T→U'},
  {q: 'अगर *ROSE* को *SNTD* लिखा जाता है, तो *LAND* को कैसे लिखेंगे?', opts: ['MBOE', 'KZMC', 'MZOC', 'MZOE'], ans: 2, trick: 'बारी-बारी से +1, −1  →  A−1 = Z'},
  {q: 'अगर *FARM* को *MRAF* लिखा जाता है, तो *PLOT* को कैसे लिखेंगे?', opts: ['TOLP', 'TLOP', 'POLT', 'OTLP'], ans: 0, trick: 'पूरा शब्द उल्टा लिखें'},
  {q: 'अगर *BAD* = *7* है, तो *FEE* = ?', opts: ['15', '17', '18', '16'], ans: 3, trick: 'A=1, B=2 …  F+E+E = 6+5+5 = 16'},
  {q: 'अगर *GO* को *TL* लिखा जाता है, तो *MAP* को कैसे लिखेंगे?', opts: ['NAK', 'NZK', 'MZK', 'OZK'], ans: 1, trick: 'उल्टा अक्षर: A↔Z, B↔Y  (जोड़ = 27)'},
];
const LETTERS = ['A', 'B', 'C', 'D'];
const COUNT = sec(5);

const T = {
  hook: {kicker: 'पटवारी परीक्षा · रीज़निंग', top: 'कोडिंग-डिकोडिंग', big: '5 सवाल', chips: ['⏱ 5 सेकंड', '✅ जवाब', '💡 ट्रिक'], sub: 'कितने सही? कमेंट करें'},
  demo: {
    heading: 'My-patwari.com पर *ज़मीन का हिस्सा*',
    steps: [
      {img: 'demo/lsc-menu.jpg', cap: '1. Land Records → *Land Share Calculator*'},
      {img: 'demo/lsc-input.png', cap: '2. कुल ज़मीन: *2 कनाल 5 मरला*'},
      {img: 'demo/lsc-result.png', cap: '3. हिस्सा 1/3  →  *15 मरला*'},
    ],
  },
  end: {save: 'वीडियो सेव करें', comment: 'आपका स्कोर? 5 में से __', follow: 'फ़ॉलो करें', next: 'अगला: नंबर सीरीज़'},
};

const TIMING = makeTiming(qzAudio as AudioMeta, {end: sec(3.5)});
const {d, cue, Voice} = TIMING;
const qLen = (i: number) => d[`q${i + 1}`] + COUNT + d[`a${i + 1}`];
export const quiz01Duration = () => d.hook + QS.reduce((s, _, i) => s + qLen(i), 0) + d.demo + d.end;
const URL = 'My-patwari.com';

const Gold: React.FC<{text: string; size: number}> = ({text, size}) => (
  <span style={{fontSize: size}}>
    {text.split('*').map((p, i) => (
      <span key={i} style={{color: i % 2 ? C.gold : C.cream}}>{p}</span>
    ))}
  </span>
);

const QuestionScene: React.FC<{duration: number; idx: number; item: Q; reveal: number}> = ({duration, idx, item, reveal}) => {
  const frame = useCurrentFrame();
  const tag = usePop(0, 12);
  const countStart = reveal - COUNT;
  const counting = frame >= countStart && frame < reveal;
  const left = Math.ceil((reveal - frame) / 30);
  const ring = interpolate(frame, [countStart, reveal], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const shown = frame >= reveal;
  const trickIn = ease(frame, reveal + 10, reveal + 24);
  return (
    <Scene duration={duration}>
      <div style={{display: 'flex', justifyContent: 'center', marginBottom: 36, transform: `scale(${tag})`}}>
        <div style={{background: C.amber, color: '#fff', fontWeight: 800, fontSize: 40, padding: '10px 34px', borderRadius: 999}}>
          सवाल {idx + 1}/5
        </div>
      </div>
      <PopWords text={item.q} size={66} delay={4} stagger={3} />
      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 26, marginTop: 56}}>
        {item.opts.map((o, i) => {
          const p = usePop(14 + i * 5, 13);
          const correct = i === item.ans;
          const bg = shown ? (correct ? 'linear-gradient(145deg,#1f9d55,#137a3f)' : 'rgba(255,255,255,0.05)') : undefined;
          return (
            <GlassCard key={i} style={{padding: '26px 28px', display: 'flex', alignItems: 'center', gap: 22, transform: `scale(${p * (shown && correct ? 1.06 : 1)})`, opacity: shown && !correct ? 0.4 : 1, background: bg, border: shown && correct ? '3px solid #7ee2a8' : undefined}}>
              <div style={{width: 62, height: 62, borderRadius: 999, background: C.gold, color: C.deep, fontWeight: 800, fontSize: 36, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                {LETTERS[i]}
              </div>
              <div style={{fontSize: 58, fontWeight: 800, letterSpacing: 4}}>{o}</div>
              {shown && correct ? <div style={{marginLeft: 'auto', fontSize: 52}}>✅</div> : null}
            </GlassCard>
          );
        })}
      </div>
      <div style={{height: 230, marginTop: 48, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        {counting ? (
          <div style={{position: 'relative', width: 190, height: 190}}>
            <svg width={190} height={190} style={{position: 'absolute', inset: 0, transform: 'rotate(-90deg)'}}>
              <circle cx={95} cy={95} r={82} stroke="rgba(255,255,255,0.15)" strokeWidth={14} fill="none" />
              <circle cx={95} cy={95} r={82} stroke={C.gold} strokeWidth={14} fill="none" strokeLinecap="round" strokeDasharray={2 * Math.PI * 82} strokeDashoffset={2 * Math.PI * 82 * (1 - ring)} />
            </svg>
            <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 96, fontWeight: 800, color: C.gold}}>{left}</div>
          </div>
        ) : null}
        {shown ? (
          <GlassCard style={{padding: '24px 34px', opacity: trickIn, transform: `translateY(${(1 - trickIn) * 30}px)`, textAlign: 'center'}}>
            <div style={{fontSize: 34, color: C.muted, fontWeight: 600}}>💡 ट्रिक</div>
            <div style={{fontSize: 46, fontWeight: 800, marginTop: 6}}>{item.trick}</div>
          </GlassCard>
        ) : null}
      </div>
    </Scene>
  );
};

const DemoScene: React.FC<{duration: number; at: number[]}> = ({duration, at}) => {
  const frame = useCurrentFrame();
  const head = usePop(0, 12);
  return (
    <Scene duration={duration}>
      <div style={{textAlign: 'center', transform: `scale(${head})`}}>
        <div style={{display: 'inline-block', background: C.blue, color: '#fff', fontWeight: 800, fontSize: 34, padding: '8px 28px', borderRadius: 999, marginBottom: 22}}>
          🌐 काम की बात
        </div>
        <div style={{fontSize: 62, fontWeight: 800, lineHeight: 1.2}}><Gold text={T.demo.heading} size={62} /></div>
      </div>
      <div style={{position: 'relative', height: 900, marginTop: 40}}>
        {T.demo.steps.map((s, i) => {
          const inP = ease(frame, at[i], at[i] + 14);
          const outP = i < at.length - 1 ? ease(frame, at[i + 1], at[i + 1] + 10) : 0;
          return (
            <div key={i} style={{position: 'absolute', inset: 0, opacity: inP * (1 - outP), transform: `translateY(${(1 - inP) * 40}px)`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 30}}>
              <GlassCard style={{padding: '22px 30px', fontSize: 48, fontWeight: 800, textAlign: 'center'}}><Gold text={s.cap} size={48} /></GlassCard>
              <div style={{borderRadius: 28, overflow: 'hidden', border: `4px solid ${C.gold}`, boxShadow: '0 30px 70px rgba(0,0,0,0.45)', background: '#fff', width: 920}}>
                <Img src={staticFile(s.img)} style={{width: 920, display: 'block'}} />
              </div>
            </div>
          );
        })}
      </div>
    </Scene>
  );
};

export const Quiz01: React.FC = () => {
  const demoAt = [cue('demo', 1), cue('demo', 2), cue('demo', 3)].map((v, i) => (Number.isFinite(v) ? v : 60 + i * 120));
  return (
    <AbsoluteFill style={{fontFamily: FONT}}>
      <Background />
      <Series>
        <Series.Sequence durationInFrames={d.hook}>
          <StatHookScene duration={d.hook} {...T.hook} eq="" subAt={cue('hook', 1)} />
          <Voice id="hook" />
        </Series.Sequence>
        {QS.map((item, i) => {
          const qid = `q${i + 1}`;
          const reveal = d[qid] + COUNT;
          return (
            <Series.Sequence key={qid} durationInFrames={qLen(i)}>
              <QuestionScene duration={qLen(i)} idx={i} item={item} reveal={reveal} />
              <Voice id={qid} />
              <Sequence from={reveal - 8} layout="none">
                <Voice id={`a${i + 1}`} />
              </Sequence>
            </Series.Sequence>
          );
        })}
        <Series.Sequence durationInFrames={d.demo}>
          <DemoScene duration={d.demo} at={demoAt} />
          <Voice id="demo" />
        </Series.Sequence>
        <Series.Sequence durationInFrames={d.end}>
          <CtaEndScene duration={d.end} {...T.end} url={URL} commentAt={Math.round(cue('end', 0) + 20)} />
          <Voice id="end" />
        </Series.Sequence>
      </Series>
      <BrandFrame badge="क्विज़ 1" url={URL} />
    </AbsoluteFill>
  );
};
