import React from 'react';
import {AbsoluteFill, Series} from 'remotion';
import {Background} from '../components/Background';
import {BrandFrame} from '../components/BrandFrame';
import {CtaEndScene, StatHookScene, TermScene, TermVisual} from '../components/terms';
import {AudioMeta, makeTiming, sec} from '../timing';
import type {Lang} from './EP01';
import hiAudio from './ep11.hi.audio.json';
import paAudio from './ep11.pa.audio.json';
import hrAudio from './ep11.hr.audio.json';
import upAudio from './ep11.up.audio.json';
import {toHaryana} from '../haryana';
import {toUP} from '../up';

/* ---------- EP 11: ज़मीन की किस्में (short format) ----------
   Facts (PLRS revenue terms glossary, Punjab rules, revenue.punjab.gov.in): nehri = canal-irrigated, chahi = well-
   irrigated, barani = dependent on rainfall; banjar jadid = not cultivated for four continuous harvests; it becomes
   banjar qadim in the eighth harvest; ghair mumkin = uncultivable (roads, buildings, canals, tanks...); land is
   classified in the khasra girdawari and the record of rights. Values are made-up examples. */
type Term = {term: string; meaning: string; visual: TermVisual; badge?: string};
const BASE: Record<
  'hi' | 'pa',
  {
    hook: {kicker: string; top: string; big: string; chips: string[]; sub: string};
    terms: Term[];
    end: {save: string; comment: string; follow: string; next: string};
  }
> = {
  hi: {
    hook: {kicker: 'ज़मीन की जानकारी', top: 'ज़मीन की', big: '6 किस्में', chips: ['सिंचाई वाली', 'बंजर', 'गैर मुमकिन'], sub: 'फ़र्द में क्या लिखा है?'},
    terms: [
      {
        term: 'पानी से पहचान',
        badge: '1',
        meaning: '*नहरी* · *चाही* · *बारानी*',
        visual: {kind: 'icons', items: [{icon: '🌊', label: 'नहरी', sub: 'नहर से'}, {icon: '🪣', label: 'चाही', sub: 'कुएँ से'}, {icon: '🌧️', label: 'बारानी', sub: 'बारिश से'}]},
      },
      {term: 'बंजर', badge: '2', meaning: '*जदीद* और *कदीम*', visual: {kind: 'harvest', harvest: 'फ़सलें बोई नहीं गईं', first: 'बंजर जदीद', second: 'बंजर कदीम'}},
      {
        term: 'गैर मुमकिन',
        badge: '3',
        meaning: 'खेती *मुमकिन नहीं*',
        visual: {kind: 'icons', items: [{icon: '🛣️', label: 'सड़क'}, {icon: '🏠', label: 'इमारत'}, {icon: '💧', label: 'तालाब'}], footer: '❌ खेती नहीं'},
      },
      {
        term: 'कहाँ दर्ज?',
        badge: 'ध्यान दें',
        meaning: '*जमाबंदी* और *गिरदावरी*',
        visual: {kind: 'ledger', title: 'फ़र्द', sample: 'नमूना', rows: [{label: 'खसरा नं.', value: '237'}, {label: 'रकबा', value: '8 कनाल'}, {label: 'किस्म', value: 'नहरी 🌊'}]},
      },
    ],
    end: {save: 'सेव करें', comment: 'नहरी या चाही?', follow: 'फ़ॉलो करें', next: 'अगला एपिसोड: कलेक्टर रेट और स्टांप ड्यूटी'},
  },
  pa: {
    hook: {kicker: 'ਜ਼ਮੀਨ ਦੀ ਜਾਣਕਾਰੀ', top: 'ਜ਼ਮੀਨ ਦੀਆਂ', big: '6 ਕਿਸਮਾਂ', chips: ['ਸਿੰਚਾਈ ਵਾਲੀ', 'ਬੰਜਰ', 'ਗ਼ੈਰ ਮੁਮਕਿਨ'], sub: 'ਫ਼ਰਦ ਵਿੱਚ ਕੀ ਲਿਖਿਆ ਹੈ?'},
    terms: [
      {
        term: 'ਪਾਣੀ ਤੋਂ ਪਛਾਣ',
        badge: '1',
        meaning: '*ਨਹਿਰੀ* · *ਚਾਹੀ* · *ਬਾਰਾਨੀ*',
        visual: {kind: 'icons', items: [{icon: '🌊', label: 'ਨਹਿਰੀ', sub: 'ਨਹਿਰ ਨਾਲ'}, {icon: '🪣', label: 'ਚਾਹੀ', sub: 'ਖੂਹ ਨਾਲ'}, {icon: '🌧️', label: 'ਬਾਰਾਨੀ', sub: 'ਮੀਂਹ ਨਾਲ'}]},
      },
      {term: 'ਬੰਜਰ', badge: '2', meaning: '*ਜਦੀਦ* ਅਤੇ *ਕਦੀਮ*', visual: {kind: 'harvest', harvest: 'ਫ਼ਸਲਾਂ ਬੀਜੀਆਂ ਨਹੀਂ ਗਈਆਂ', first: 'ਬੰਜਰ ਜਦੀਦ', second: 'ਬੰਜਰ ਕਦੀਮ'}},
      {
        term: 'ਗ਼ੈਰ ਮੁਮਕਿਨ',
        badge: '3',
        meaning: 'ਖੇਤੀ *ਮੁਮਕਿਨ ਨਹੀਂ*',
        visual: {kind: 'icons', items: [{icon: '🛣️', label: 'ਸੜਕ'}, {icon: '🏠', label: 'ਇਮਾਰਤ'}, {icon: '💧', label: 'ਛੱਪੜ'}], footer: '❌ ਖੇਤੀ ਨਹੀਂ'},
      },
      {
        term: 'ਕਿੱਥੇ ਦਰਜ?',
        badge: 'ਧਿਆਨ ਦਿਓ',
        meaning: '*ਜਮ੍ਹਾਂਬੰਦੀ* ਅਤੇ *ਗਿਰਦਾਵਰੀ*',
        visual: {kind: 'ledger', title: 'ਫ਼ਰਦ', sample: 'ਨਮੂਨਾ', rows: [{label: 'ਖਸਰਾ ਨੰ:', value: '237'}, {label: 'ਰਕਬਾ', value: '8 ਕਨਾਲ'}, {label: 'ਕਿਸਮ', value: 'ਨਹਿਰੀ 🌊'}]},
      },
    ],
    end: {save: 'ਸੇਵ ਕਰੋ', comment: 'ਨਹਿਰੀ ਜਾਂ ਚਾਹੀ?', follow: 'ਫ਼ਾਲੋ ਕਰੋ', next: 'ਅਗਲਾ ਐਪੀਸੋਡ: ਕੁਲੈਕਟਰ ਰੇਟ ਅਤੇ ਸਟੈਂਪ ਡਿਊਟੀ'},
  },
};

const UP_TEXT = toUP(BASE.hi, (t) => {
    t.hook.top = 'खतौनी की';
    t.hook.big = 'श्रेणियाँ';
    t.hook.chips = ['1-क', '2', '5', '6'];
    t.hook.sub = 'आपकी ज़मीन किस श्रेणी में?';
    t.terms = [
      {term: 'श्रेणी 1-क', badge: '1', meaning: '*संक्रमणीय* भूमिधर', visual: {kind: 'icons', items: [{icon: '🧑‍🌾', label: 'भूमिधर'}, {icon: '✅', label: 'हस्तांतरण', sub: 'का अधिकार'}]}},
      {term: 'श्रेणी 2', badge: '2', meaning: '*असंक्रमणीय* भूमिधर', visual: {kind: 'icons', items: [{icon: '🧑‍🌾', label: 'भूमिधर'}, {icon: '⛔', label: 'हस्तांतरण', sub: 'पर पाबंदी'}]}},
      {term: 'श्रेणी 5', badge: '3', meaning: '*नई* और *पुरानी* परती', visual: {kind: 'icons', items: [{icon: '🌱', label: 'परती जदीद', sub: '5-1 · नई'}, {icon: '🏜️', label: 'परती कदीम', sub: '5-2 · पुरानी'}], footer: 'खेती लायक, पर ख़ाली'}},
      {term: 'श्रेणी 6', badge: 'ध्यान दें', meaning: '*अकृषिक* भूमि', visual: {kind: 'icons', items: [{icon: '💧', label: 'जलमग्न', sub: '6-1'}, {icon: '🏗️', label: 'अन्य अकृषिक'}], footer: '❌ खेती नहीं'}},
    ];
    t.end.comment = 'आपकी श्रेणी कौन-सी?';
    t.end.next = 'अगला एपिसोड: सर्किल रेट और स्टांप ड्यूटी';
  });

const TEXT = {...BASE, up: UP_TEXT, hr: toHaryana(BASE.hi)};

const TIMING = {
  hi: makeTiming(hiAudio as AudioMeta, {end: sec(3.5)}),
  hr: makeTiming(hrAudio as AudioMeta, {end: sec(3.5)}),
  up: makeTiming(upAudio as AudioMeta, {end: sec(3.5)}),
  pa: makeTiming(paAudio as AudioMeta, {end: sec(3.5)}),
};
export const ep11Duration = (lang: Lang) => TIMING[lang].total;

const URL = 'My-patwari.com';
const IDS = ['water', 'banjar', 'ghair', 'record'] as const;

export const EP11: React.FC<{lang: Lang}> = ({lang}) => {
  const t = TEXT[lang];
  const {d, cue, Voice} = TIMING[lang];
  // A line with a single sentence has no second cue: start its visual early instead.
  const visAt = (id: (typeof IDS)[number]) => {
    const v = cue(id, 1);
    return Number.isFinite(v) ? v : 20;
  };
  return (
    <AbsoluteFill>
      <Background />
      <Series>
        <Series.Sequence durationInFrames={d.hook}>
          <StatHookScene duration={d.hook} {...t.hook} eq="" subAt={cue('hook', 1)} />
          <Voice id="hook" />
        </Series.Sequence>
        {IDS.map((id, i) => (
          <Series.Sequence key={id} durationInFrames={d[id]}>
            <TermScene duration={d[id]} index={i + 1} total={4} {...t.terms[i]} visualAt={visAt(id)} />
            <Voice id={id} />
          </Series.Sequence>
        ))}
        <Series.Sequence durationInFrames={d.end}>
          <CtaEndScene duration={d.end} {...t.end} url={URL} commentAt={Math.round(cue('end', 0) + 30)} />
          <Voice id="end" />
        </Series.Sequence>
      </Series>
      <BrandFrame episode={11} total={12} url={URL} />
    </AbsoluteFill>
  );
};
