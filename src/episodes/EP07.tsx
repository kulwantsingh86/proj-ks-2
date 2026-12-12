import React from 'react';
import {AbsoluteFill, Series} from 'remotion';
import {Background} from '../components/Background';
import {BrandFrame} from '../components/BrandFrame';
import {CtaEndScene, StatHookScene, TermScene, TermVisual} from '../components/terms';
import {AudioMeta, makeTiming, sec} from '../timing';
import type {Lang} from './EP01';
import hiAudio from './ep07.hi.audio.json';
import paAudio from './ep07.pa.audio.json';
import hrAudio from './ep07.hr.audio.json';
import upAudio from './ep07.up.audio.json';
import brAudio from './ep07.br.audio.json';
import rjAudio from './ep07.rj.audio.json';
import hpAudio from './ep07.hp.audio.json';
import ukAudio from './ep07.uk.audio.json';
import mpAudio from './ep07.mp.audio.json';
import gjAudio from './ep07.gj.audio.json';
import mhAudio from './ep07.mh.audio.json';
import kaAudio from './ep07.ka.audio.json';
import nlAudio from './ep07.nl.audio.json';
import mzAudio from './ep07.mz.audio.json';
import mgAudio from './ep07.mg.audio.json';
import arAudio from './ep07.ar.audio.json';
import skAudio from './ep07.sk.audio.json';
import miAudio from './ep07.mi.audio.json';
import asAudio from './ep07.as.audio.json';
import odAudio from './ep07.od.audio.json';
import trAudio from './ep07.tr.audio.json';
import gaAudio from './ep07.ga.audio.json';
import cgAudio from './ep07.cg.audio.json';
import jhAudio from './ep07.jh.audio.json';
import klAudio from './ep07.kl.audio.json';
import wbAudio from './ep07.wb.audio.json';
import tsAudio from './ep07.ts.audio.json';
import apAudio from './ep07.ap.audio.json';
import tnAudio from './ep07.tn.audio.json';
import {toHaryana} from '../haryana';
import {toUP} from '../up';
import {toBihar} from '../bihar';
import {toRajasthan} from '../rajasthan';
import {toHimachal} from '../himachal';
import {toUttarakhand} from '../uttarakhand';
import {toMadhyaPradesh} from '../madhyapradesh';
import {toGujarat} from '../gujarat';
import {toMaharashtra} from '../maharashtra';
import {toKarnataka} from '../karnataka';
import {toNagaland} from '../nagaland';
import {toMizoram} from '../mizoram';
import {toMeghalaya} from '../meghalaya';
import {toArunachal} from '../arunachal';
import {toSikkim} from '../sikkim';
import {toManipur} from '../manipur';
import {toAssam} from '../assam';
import {toOdisha} from '../odisha';
import {toTripura} from '../tripura';
import {toGoa} from '../goa';
import {toChhattisgarh} from '../chhattisgarh';
import {toJharkhand} from '../jharkhand';
import {toKerala} from '../kerala';
import {toWestBengal} from '../westbengal';
import {toTelangana} from '../telangana';
import {toAndhraPradesh} from '../andhrapradesh';
import {toTamilNadu} from '../tamilnadu';

/* ---------- EP 7: गिरदावरी (short format) ----------
   Facts (revenue.punjab.gov.in, land records manual): girdawari = patwari's harvest inspection, field by field,
   before the crop is cut; Kharif starts 1 October, Rabi 1 March (unless specially ordered); recorded in the
   khasra girdawari (owner, cultivator, area, crop); special girdawari assesses crop loss after floods/rain.
   Register values are made-up examples. */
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
    hook: {kicker: 'ज़मीन की जानकारी', top: 'साल में', big: '2 बार', chips: ['खरीफ़', 'रबी'], sub: 'पटवारी हर खेत में — क्यों?'},
    terms: [
      {term: 'गिरदावरी', badge: 'क्या?', meaning: '= *फ़सल का निरीक्षण*', visual: {kind: 'farm', label: 'खेत-खेत जाँच'}},
      {
        term: 'साल में 2 बार',
        badge: 'कब?',
        meaning: '*खरीफ़* और *रबी*',
        visual: {kind: 'calendar', items: [{season: 'खरीफ़', date: '1 अक्टूबर', icon: '🌾'}, {season: 'रबी', date: '1 मार्च', icon: '🌿'}]},
      },
      {
        term: 'खसरा गिरदावरी',
        badge: 'कहाँ?',
        meaning: 'यहाँ *दर्ज* होता है',
        visual: {
          kind: 'ledger',
          title: 'खसरा गिरदावरी',
          sample: 'नमूना',
          rows: [
            {label: 'खसरा नं.', value: '237'},
            {label: 'मालिक', value: 'क.ख.'},
            {label: 'काश्तकार', value: 'ग.घ.'},
            {label: 'रकबा', value: '8 कनाल'},
            {label: 'फ़सल', value: 'गेहूँ 🌾'},
          ],
        },
      },
      {
        term: 'स्पेशल गिरदावरी',
        badge: 'ध्यान दें',
        meaning: '= *नुकसान* का आकलन',
        visual: {kind: 'flow', steps: [{icon: '🌧️', label: 'बाढ़ / बारिश'}, {icon: '📋', label: 'स्पेशल गिरदावरी'}, {icon: '💰', label: 'मुआवज़ा'}]},
      },
    ],
    end: {save: 'सेव करें', comment: 'कौन सी फ़सल है?', follow: 'फ़ॉलो करें', next: 'अगला एपिसोड: रजिस्ट्री बनाम इंतकाल'},
  },
  pa: {
    hook: {kicker: 'ਜ਼ਮੀਨ ਦੀ ਜਾਣਕਾਰੀ', top: 'ਸਾਲ ਵਿੱਚ', big: '2 ਵਾਰ', chips: ['ਸਾਉਣੀ', 'ਹਾੜ੍ਹੀ'], sub: 'ਪਟਵਾਰੀ ਹਰ ਖੇਤ ਵਿੱਚ — ਕਿਉਂ?'},
    terms: [
      {term: 'ਗਿਰਦਾਵਰੀ', badge: 'ਕੀ?', meaning: '= *ਫ਼ਸਲ ਦੀ ਜਾਂਚ*', visual: {kind: 'farm', label: 'ਖੇਤ-ਖੇਤ ਜਾਂਚ'}},
      {
        term: 'ਸਾਲ ਵਿੱਚ 2 ਵਾਰ',
        badge: 'ਕਦੋਂ?',
        meaning: '*ਸਾਉਣੀ* ਅਤੇ *ਹਾੜ੍ਹੀ*',
        visual: {kind: 'calendar', items: [{season: 'ਸਾਉਣੀ', date: '1 ਅਕਤੂਬਰ', icon: '🌾'}, {season: 'ਹਾੜ੍ਹੀ', date: '1 ਮਾਰਚ', icon: '🌿'}]},
      },
      {
        term: 'ਖਸਰਾ ਗਿਰਦਾਵਰੀ',
        badge: 'ਕਿੱਥੇ?',
        meaning: 'ਇੱਥੇ *ਦਰਜ* ਹੁੰਦਾ ਹੈ',
        visual: {
          kind: 'ledger',
          title: 'ਖਸਰਾ ਗਿਰਦਾਵਰੀ',
          sample: 'ਨਮੂਨਾ',
          rows: [
            {label: 'ਖਸਰਾ ਨੰ:', value: '237'},
            {label: 'ਮਾਲਕ', value: 'ੳ.ਅ.'},
            {label: 'ਕਾਸ਼ਤਕਾਰ', value: 'ੲ.ਸ.'},
            {label: 'ਰਕਬਾ', value: '8 ਕਨਾਲ'},
            {label: 'ਫ਼ਸਲ', value: 'ਕਣਕ 🌾'},
          ],
        },
      },
      {
        term: 'ਸਪੈਸ਼ਲ ਗਿਰਦਾਵਰੀ',
        badge: 'ਧਿਆਨ ਦਿਓ',
        meaning: '= *ਨੁਕਸਾਨ* ਦਾ ਅੰਦਾਜ਼ਾ',
        visual: {kind: 'flow', steps: [{icon: '🌧️', label: 'ਹੜ੍ਹ / ਮੀਂਹ'}, {icon: '📋', label: 'ਸਪੈਸ਼ਲ ਗਿਰਦਾਵਰੀ'}, {icon: '💰', label: 'ਮੁਆਵਜ਼ਾ'}]},
      },
    ],
    end: {save: 'ਸੇਵ ਕਰੋ', comment: 'ਕਿਹੜੀ ਫ਼ਸਲ ਹੈ?', follow: 'ਫ਼ਾਲੋ ਕਰੋ', next: 'ਅਗਲਾ ਐਪੀਸੋਡ: ਰਜਿਸਟਰੀ ਬਨਾਮ ਇੰਤਕਾਲ'},
  },
};

const UP_TEXT = toUP(BASE.hi, (t) => {
    t.hook.big = '3 बार';
    t.hook.chips = ['खरीफ़', 'रबी', 'जायद'];
    t.hook.sub = 'लेखपाल हर खेत में — क्यों?';
    t.terms = [
      {term: 'खसरा पड़ताल', badge: 'क्या?', meaning: '= *फ़सल की जाँच*', visual: {kind: 'farm', label: 'खेत-खेत जाँच'}},
      {
        term: 'साल में 3 बार',
        badge: 'कब?',
        meaning: '*खरीफ़*, *रबी* और *जायद*',
        visual: {kind: 'calendar', items: [{season: 'खरीफ़', date: '10 अगस्त', icon: '🌾'}, {season: 'रबी', date: '1 जनवरी', icon: '🌿'}, {season: 'जायद', date: '1 मई', icon: '🍉'}]},
      },
      {
        term: 'खसरा',
        badge: 'कहाँ?',
        meaning: 'यहाँ *दर्ज* होता है',
        visual: {
          kind: 'ledger',
          title: 'खसरा',
          sample: 'नमूना',
          rows: [
            {label: 'गाटा सं.', value: '237'},
            {label: 'खातेदार', value: 'क.ख.'},
            {label: 'सिंचाई', value: 'नलकूप'},
            {label: 'रकबा', value: '0.4050 हे.'},
            {label: 'फ़सल', value: 'गेहूँ 🌾'},
          ],
        },
      },
      {
        term: 'ई-पड़ताल',
        badge: 'ध्यान दें',
        meaning: 'अब *मोबाइल ऐप* से',
        visual: {kind: 'flow', steps: [{icon: '📱', label: 'लेखपाल का ऐप'}, {icon: '📍', label: 'खेत की फ़ोटो'}, {icon: '💻', label: 'ऑनलाइन दर्ज'}]},
      },
    ];
    t.end.next = 'अगला एपिसोड: रजिस्ट्री बनाम दाखिल-ख़ारिज';
  });

const BR_TEXT = toBihar(BASE.hi, (t) => {
    t.hook.top = 'हर साल';
    t.hook.big = 'लगान';
    t.hook.chips = ['रसीद', 'ऑनलाइन'];
    t.hook.sub = 'ज़मीन का कर — क्यों ज़रूरी?';
    t.terms = [
      {term: 'लगान', badge: 'क्या?', meaning: '= *ज़मीन का सालाना कर*', visual: {kind: 'farm', label: 'रैयत → सरकार'}},
      {
        term: 'लगान रसीद',
        badge: 'सबूत',
        meaning: 'अब सिर्फ़ *ऑनलाइन*',
        visual: {kind: 'ledger', title: 'लगान रसीद', sample: 'नमूना', rows: [{label: 'मौजा', value: 'रामपुर'}, {label: 'जमाबंदी सं.', value: '120'}, {label: 'रैयत', value: 'क.ख.'}, {label: 'भुगतान', value: 'ऑनलाइन ✅'}]},
      },
      {
        term: 'ऑनलाइन भुगतान',
        badge: 'कैसे?',
        meaning: '*भू-लगान* पोर्टल पर',
        visual: {kind: 'flow', steps: [{icon: '💻', label: 'भू-लगान पोर्टल'}, {icon: '🔎', label: 'जमाबंदी खोजें'}, {icon: '🧾', label: 'रसीद प्रिंट'}]},
      },
      {
        term: 'ताज़ा रसीद',
        badge: 'ध्यान दें',
        meaning: '*दाखिल-ख़ारिज* में ज़रूरी',
        visual: {kind: 'icons', items: [{icon: '🧾', label: 'ताज़ा रसीद'}, {icon: '🔄', label: 'दाखिल-ख़ारिज', sub: 'के आवेदन में'}], footer: 'सौदे से पहले भी देखें'},
      },
    ];
    t.end.comment = 'लगान ऑनलाइन भरा है?';
    t.end.next = 'अगला एपिसोड: रजिस्ट्री बनाम दाखिल-ख़ारिज';
  });

const RJ_TEXT = toRajasthan(BASE.hi, (t) => {
    t.hook.big = '2 बार';
    t.hook.chips = ['खरीफ़', 'रबी'];
    t.hook.sub = 'पटवारी हर खेत में — क्यों?';
    t.terms = [
      {term: 'गिरदावरी', badge: 'क्या?', meaning: '= *फ़सल का रिकॉर्ड*', visual: {kind: 'farm', label: 'खेत-खेत जाँच'}},
      {
        term: 'साल में 2 बार',
        badge: 'कब?',
        meaning: '*खरीफ़* और *रबी*',
        visual: {kind: 'calendar', items: [{season: 'खरीफ़', date: '15 सित.–15 अक्टू.', icon: '🌾'}, {season: 'रबी', date: 'रबी सीज़न', icon: '🌿'}]},
      },
      {
        term: 'फ़ॉर्म 13',
        badge: 'कहाँ?',
        meaning: 'यहाँ *दर्ज* होता है',
        visual: {kind: 'ledger', title: 'गिरदावरी', sample: 'नमूना', rows: [{label: 'खसरा सं.', value: '237'}, {label: 'खातेदार', value: 'क.ख.'}, {label: 'रकबा', value: '0.4500 हे.'}, {label: 'फ़सल', value: 'बाजरा 🌾'}]},
      },
      {
        term: 'किसान गिरदावरी',
        badge: 'ध्यान दें',
        meaning: 'किसान *ख़ुद* दर्ज करें',
        visual: {kind: 'icons', items: [{icon: '📱', label: 'ऐप से', sub: 'फ़सल दर्ज'}, {icon: '🛡️', label: 'बीमा', sub: 'और मुआवज़ा'}], footer: 'गिरदावरी = फ़सल का सबूत'},
      },
    ];
    t.end.comment = 'इस बार कौन-सी फ़सल?';
    t.end.next = 'अगला एपिसोड: रजिस्ट्री बनाम नामांतरण';
  });

const HP_TEXT = toHimachal(BASE.hi, (t) => {
    t.terms[1].visual = {kind: 'calendar', items: [{season: 'रबी', date: '1–31 मार्च', icon: '🌿'}, {season: 'खरीफ़', date: '1 अक्टू.–15 नवं.', icon: '🌾'}]};
    t.terms[1].meaning = '*रबी* और *खरीफ़* · तारीख़ ज़िले से';
  });

const UK_TEXT = toUttarakhand(UP_TEXT, (t) => {
    t.hook.big = 'हर मौसम';
    t.hook.chips = ['खरीफ़', 'रबी'];
    t.hook.sub = 'पटवारी हर खेत में — क्यों?';
    t.terms[1] = {term: 'कब?', badge: 'कब?', meaning: '*खरीफ़* और *रबी* में', visual: {kind: 'icons', items: [{icon: '🌾', label: 'खरीफ़'}, {icon: '🌿', label: 'रबी'}], footer: 'हर फ़सल का मौसम'}};
    t.terms[2].visual.rows = [
      {label: 'खसरा सं.', value: '237'},
      {label: 'खातेदार', value: 'क.ख.'},
      {label: 'सिंचाई', value: 'गूल'},
      {label: 'रकबा', value: '0.0400 हे.'},
      {label: 'फ़सल', value: 'मंडुआ 🌾'},
    ];
    t.terms[3] = {term: 'डिजिटल सर्वे', badge: 'ध्यान दें', meaning: '*एग्री स्टैक* के तहत', visual: {kind: 'flow', steps: [{icon: '📱', label: 'फ़सल सर्वे'}, {icon: '🗺️', label: 'गाँव का नक्शा'}, {icon: '🛡️', label: 'बीमा · KCC'}]}};
  });

const MP_TEXT = toMadhyaPradesh(RJ_TEXT, (t) => {
    t.hook.sub = 'हर खेत की फ़सल — कैसे?';
    t.terms[1] = {term: 'हर मौसम', badge: 'कब?', meaning: '*खरीफ़* और *रबी*', visual: {kind: 'icons', items: [{icon: '🌾', label: 'खरीफ़'}, {icon: '🌿', label: 'रबी'}], footer: '📱 डिजिटल फ़सल सर्वे'}};
    t.terms[2] = {term: 'जाँच', badge: 'फिर?', meaning: 'तहसीलदार की *जाँच*', visual: {kind: 'flow', steps: [{icon: '📱', label: 'सारा ऐप'}, {icon: '🔍', label: 'तहसीलदार की जाँच'}, {icon: '💻', label: 'MP भूलेख पर'}]}};
    t.terms[3] = {term: 'MP किसान ऐप', badge: 'ध्यान दें', meaning: 'किसान *ख़ुद* दर्ज करें', visual: {kind: 'icons', items: [{icon: '📱', label: 'ऐप से', sub: 'फ़सल दर्ज'}, {icon: '🛡️', label: 'बीमा', sub: 'और MSP'}], footer: 'आपत्ति भी ऐप से'}};
  });

const GJ_TEXT = toGujarat(MP_TEXT, 'EP07');

const MH_TEXT = toMaharashtra(MP_TEXT, 'EP07');

const KA_TEXT = toKarnataka(MP_TEXT, 'EP07');
const NL_TEXT = toNagaland(MP_TEXT, 'EP07');
const MZ_TEXT = toMizoram(MP_TEXT, 'EP07');
const MG_TEXT = toMeghalaya(MP_TEXT, 'EP07');
const AR_TEXT = toArunachal(MP_TEXT, 'EP07');
const SK_TEXT = toSikkim(MP_TEXT, 'EP07');
const MI_TEXT = toManipur(MP_TEXT, 'EP07');
const AS_TEXT = toAssam(MP_TEXT, 'EP07');
const OD_TEXT = toOdisha(MP_TEXT, 'EP07');
const TR_TEXT = toTripura(MP_TEXT, 'EP07');
const GA_TEXT = toGoa(MP_TEXT, 'EP07');
const CG_TEXT = toChhattisgarh(MP_TEXT, 'EP07');
const JH_TEXT = toJharkhand(MP_TEXT, 'EP07');
const KL_TEXT = toKerala(MP_TEXT, 'EP07');
const WB_TEXT = toWestBengal(MP_TEXT, 'EP07');
const TS_TEXT = toTelangana(MP_TEXT, 'EP07');
const AP_TEXT = toAndhraPradesh(MP_TEXT, 'EP07');
const TN_TEXT = toTamilNadu(MP_TEXT, 'EP07');

const TEXT = {...BASE, up: UP_TEXT, br: BR_TEXT, rj: RJ_TEXT, hp: HP_TEXT, uk: UK_TEXT, mp: MP_TEXT, gj: GJ_TEXT, mh: MH_TEXT, ka: KA_TEXT, nl: NL_TEXT, mz: MZ_TEXT, mg: MG_TEXT, ar: AR_TEXT, sk: SK_TEXT, mi: MI_TEXT, as: AS_TEXT, od: OD_TEXT, tr: TR_TEXT, ga: GA_TEXT, cg: CG_TEXT, jh: JH_TEXT, kl: KL_TEXT, wb: WB_TEXT, ts: TS_TEXT, ap: AP_TEXT, tn: TN_TEXT, hr: toHaryana(BASE.hi, (t) => {
    t.terms[1].visual = {kind: 'icons', items: [{icon: '🌾', label: 'खरीफ़'}, {icon: '🌿', label: 'रबी'}], footer: '📱 ई-गिरदावरी'};
  })};

const TIMING = {
  hi: makeTiming(hiAudio as AudioMeta, {end: sec(3.5)}),
  hr: makeTiming(hrAudio as AudioMeta, {end: sec(3.5)}),
  up: makeTiming(upAudio as AudioMeta, {end: sec(3.5)}),
  br: makeTiming(brAudio as AudioMeta, {end: sec(3.5)}),
  rj: makeTiming(rjAudio as AudioMeta, {end: sec(3.5)}),
  hp: makeTiming(hpAudio as AudioMeta, {end: sec(3.5)}),
  uk: makeTiming(ukAudio as AudioMeta, {end: sec(3.5)}),
  mp: makeTiming(mpAudio as AudioMeta, {end: sec(3.5)}),
  gj: makeTiming(gjAudio as AudioMeta, {end: sec(3.5)}),
  mh: makeTiming(mhAudio as AudioMeta, {end: sec(3.5)}),
  ka: makeTiming(kaAudio as AudioMeta, {end: sec(3.5)}),
  nl: makeTiming(nlAudio as AudioMeta, {end: sec(3.5)}),
  mz: makeTiming(mzAudio as AudioMeta, {end: sec(3.5)}),
  mg: makeTiming(mgAudio as AudioMeta, {end: sec(3.5)}),
  ar: makeTiming(arAudio as AudioMeta, {end: sec(3.5)}),
  sk: makeTiming(skAudio as AudioMeta, {end: sec(3.5)}),
  mi: makeTiming(miAudio as AudioMeta, {end: sec(3.5)}),
  as: makeTiming(asAudio as AudioMeta, {end: sec(3.5)}),
  od: makeTiming(odAudio as AudioMeta, {end: sec(3.5)}),
  tr: makeTiming(trAudio as AudioMeta, {end: sec(3.5)}),
  ga: makeTiming(gaAudio as AudioMeta, {end: sec(3.5)}),
  cg: makeTiming(cgAudio as AudioMeta, {end: sec(3.5)}),
  jh: makeTiming(jhAudio as AudioMeta, {end: sec(3.5)}),
  kl: makeTiming(klAudio as AudioMeta, {end: sec(3.5)}),
  wb: makeTiming(wbAudio as AudioMeta, {end: sec(3.5)}),
  ts: makeTiming(tsAudio as AudioMeta, {end: sec(3.5)}),
  ap: makeTiming(apAudio as AudioMeta, {end: sec(3.5)}),
  tn: makeTiming(tnAudio as AudioMeta, {end: sec(3.5)}),
  pa: makeTiming(paAudio as AudioMeta, {end: sec(3.5)}),
};
export const ep07Duration = (lang: Lang) => TIMING[lang].total;

const URL = 'My-patwari.com';
const IDS = ['what', 'when', 'register', 'special'] as const;

export const EP07: React.FC<{lang: Lang}> = ({lang}) => {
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
      <BrandFrame episode={7} total={12} url={URL} />
    </AbsoluteFill>
  );
};
