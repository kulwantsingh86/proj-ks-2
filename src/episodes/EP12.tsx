import React from 'react';
import {AbsoluteFill, Series} from 'remotion';
import {Background} from '../components/Background';
import {BrandFrame} from '../components/BrandFrame';
import {CtaEndScene, StatHookScene, TermScene, TermVisual} from '../components/terms';
import {AudioMeta, makeTiming, sec} from '../timing';
import type {Lang} from './EP01';
import hiAudio from './ep12.hi.audio.json';
import paAudio from './ep12.pa.audio.json';
import hrAudio from './ep12.hr.audio.json';
import upAudio from './ep12.up.audio.json';
import brAudio from './ep12.br.audio.json';
import rjAudio from './ep12.rj.audio.json';
import hpAudio from './ep12.hp.audio.json';
import ukAudio from './ep12.uk.audio.json';
import mpAudio from './ep12.mp.audio.json';
import gjAudio from './ep12.gj.audio.json';
import mhAudio from './ep12.mh.audio.json';
import kaAudio from './ep12.ka.audio.json';
import nlAudio from './ep12.nl.audio.json';
import mzAudio from './ep12.mz.audio.json';
import mgAudio from './ep12.mg.audio.json';
import arAudio from './ep12.ar.audio.json';
import skAudio from './ep12.sk.audio.json';
import miAudio from './ep12.mi.audio.json';
import asAudio from './ep12.as.audio.json';
import odAudio from './ep12.od.audio.json';
import trAudio from './ep12.tr.audio.json';
import gaAudio from './ep12.ga.audio.json';
import cgAudio from './ep12.cg.audio.json';
import jhAudio from './ep12.jh.audio.json';
import klAudio from './ep12.kl.audio.json';
import wbAudio from './ep12.wb.audio.json';
import tsAudio from './ep12.ts.audio.json';
import apAudio from './ep12.ap.audio.json';
import tnAudio from './ep12.tn.audio.json';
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

/* ---------- EP 12: कलेक्टर रेट और स्टांप ड्यूटी (short format, series finale) ----------
   Facts: Punjab Stamp (Dealing of Under-valued Instruments) Rules 1983, rule 3-A — the district Collector fixes the
   minimum market value of land by area; duty is charged on the deed value or the Collector's rate, whichever is
   higher (CAG audit reports, Punjab). Women get a lower stamp-duty rate in Punjab (consistent across sources; no
   percentage is stated because no official current schedule was found). The ₹10 lakh / ₹15 lakh deal is an example. */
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
    hook: {kicker: 'ज़मीन की जानकारी', top: 'सौदा ₹10 लाख', big: '₹15 लाख?', chips: ['कलेक्टर रेट', 'स्टांप ड्यूटी'], sub: 'ड्यूटी इतने पर क्यों?'},
    terms: [
      {
        term: 'कलेक्टर रेट',
        badge: '1',
        meaning: '= *सरकारी न्यूनतम कीमत*',
        visual: {kind: 'flow', steps: [{icon: '🏛️', label: 'ज़िले के कलेक्टर'}, {icon: '📍', label: 'इलाके के हिसाब से'}, {icon: '₹', label: 'न्यूनतम रेट तय'}]},
      },
      {
        term: 'नियम',
        badge: '2',
        meaning: 'जो *ज़्यादा* हो, उस पर',
        visual: {kind: 'compare', bars: [{label: 'सौदे की कीमत', value: '₹10 लाख', frac: 0.62}, {label: 'कलेक्टर रेट', value: '₹15 लाख', frac: 0.94}], pick: 'ड्यूटी इस पर'},
      },
      {term: 'महिलाएँ', badge: '3', meaning: 'महिला के नाम = *कम दर*', visual: {kind: 'icons', items: [{icon: '👨', label: 'पुरुष', sub: 'पूरी दर'}, {icon: '👩', label: 'महिला', sub: 'कम दर ✅'}]}},
      {
        term: 'पहले पता करें',
        badge: 'ध्यान दें',
        meaning: 'रेट *बदलते* रहते हैं',
        visual: {kind: 'icons', items: [{icon: '🏢', label: 'सब-रजिस्ट्रार'}], footer: 'रजिस्ट्री से पहले पूछें'},
      },
    ],
    end: {save: 'सेव करें', comment: 'अगली सीरीज़ किस पर?', follow: 'फ़ॉलो करें', next: 'सीरीज़ पूरी · नई सीरीज़ जल्द'},
  },
  pa: {
    hook: {kicker: 'ਜ਼ਮੀਨ ਦੀ ਜਾਣਕਾਰੀ', top: 'ਸੌਦਾ ₹10 ਲੱਖ', big: '₹15 ਲੱਖ?', chips: ['ਕੁਲੈਕਟਰ ਰੇਟ', 'ਸਟੈਂਪ ਡਿਊਟੀ'], sub: 'ਡਿਊਟੀ ਇੰਨੇ ਉੱਤੇ ਕਿਉਂ?'},
    terms: [
      {
        term: 'ਕੁਲੈਕਟਰ ਰੇਟ',
        badge: '1',
        meaning: '= *ਸਰਕਾਰੀ ਘੱਟੋ-ਘੱਟ ਕੀਮਤ*',
        visual: {kind: 'flow', steps: [{icon: '🏛️', label: 'ਜ਼ਿਲ੍ਹੇ ਦੇ ਕੁਲੈਕਟਰ'}, {icon: '📍', label: 'ਇਲਾਕੇ ਦੇ ਹਿਸਾਬ ਨਾਲ'}, {icon: '₹', label: 'ਘੱਟੋ-ਘੱਟ ਰੇਟ ਤੈਅ'}]},
      },
      {
        term: 'ਨਿਯਮ',
        badge: '2',
        meaning: 'ਜਿਹੜਾ *ਵੱਧ* ਹੋਵੇ, ਉਸ ਉੱਤੇ',
        visual: {kind: 'compare', bars: [{label: 'ਸੌਦੇ ਦੀ ਕੀਮਤ', value: '₹10 ਲੱਖ', frac: 0.62}, {label: 'ਕੁਲੈਕਟਰ ਰੇਟ', value: '₹15 ਲੱਖ', frac: 0.94}], pick: 'ਡਿਊਟੀ ਇਸ ਉੱਤੇ'},
      },
      {term: 'ਔਰਤਾਂ', badge: '3', meaning: 'ਔਰਤ ਦੇ ਨਾਮ = *ਘੱਟ ਦਰ*', visual: {kind: 'icons', items: [{icon: '👨', label: 'ਮਰਦ', sub: 'ਪੂਰੀ ਦਰ'}, {icon: '👩', label: 'ਔਰਤ', sub: 'ਘੱਟ ਦਰ ✅'}]}},
      {
        term: 'ਪਹਿਲਾਂ ਪਤਾ ਕਰੋ',
        badge: 'ਧਿਆਨ ਦਿਓ',
        meaning: 'ਰੇਟ *ਬਦਲਦੇ* ਰਹਿੰਦੇ ਹਨ',
        visual: {kind: 'icons', items: [{icon: '🏢', label: 'ਸਬ-ਰਜਿਸਟਰਾਰ'}], footer: 'ਰਜਿਸਟਰੀ ਤੋਂ ਪਹਿਲਾਂ ਪੁੱਛੋ'},
      },
    ],
    end: {save: 'ਸੇਵ ਕਰੋ', comment: 'ਅਗਲੀ ਸੀਰੀਜ਼ ਕਿਸ ਉੱਤੇ?', follow: 'ਫ਼ਾਲੋ ਕਰੋ', next: 'ਸੀਰੀਜ਼ ਪੂਰੀ · ਨਵੀਂ ਸੀਰੀਜ਼ ਜਲਦ'},
  },
};

const UP_TEXT = toUP(BASE.hi, (t) => {
    t.hook.chips = ['सर्किल रेट', 'स्टांप ड्यूटी'];
    t.terms = [
      {
        term: 'सर्किल रेट',
        badge: '1',
        meaning: '= *सरकारी न्यूनतम कीमत*',
        visual: {kind: 'flow', steps: [{icon: '🏛️', label: 'ज़िले के कलेक्टर'}, {icon: '📍', label: 'इलाके के हिसाब से'}, {icon: '₹', label: 'न्यूनतम रेट तय'}]},
      },
      {
        term: 'नियम',
        badge: '2',
        meaning: 'जो *ज़्यादा* हो, उस पर',
        visual: {kind: 'compare', bars: [{label: 'सौदे की कीमत', value: '₹10 लाख', frac: 0.62}, {label: 'सर्किल रेट', value: '₹15 लाख', frac: 0.94}], pick: 'ड्यूटी इस पर'},
      },
      {term: 'महिलाएँ', badge: '3', meaning: 'महिला के नाम = *1%* कम', visual: {kind: 'icons', items: [{icon: '👨', label: 'पुरुष', sub: '7% ड्यूटी'}, {icon: '👩', label: 'महिला', sub: '6% · ₹1 करोड़ तक'}], footer: '+ 1% रजिस्ट्रेशन फ़ीस'}},
      {
        term: 'पहले पता करें',
        badge: 'ध्यान दें',
        meaning: 'रेट *बदलते* रहते हैं',
        visual: {kind: 'icons', items: [{icon: '💻', label: 'IGRS UP', sub: 'igrsup.gov.in'}, {icon: '🏢', label: 'सब-रजिस्ट्रार'}], footer: 'रजिस्ट्री से पहले जाँचें'},
      },
    ];
  });

const BR_TEXT = toBihar(BASE.hi, (t) => {
    t.hook.chips = ['MVR', 'स्टांप ड्यूटी'];
    t.terms = [
      {
        term: 'MVR',
        badge: '1',
        meaning: '= *न्यूनतम मूल्य रजिस्टर*',
        visual: {kind: 'flow', steps: [{icon: '🏛️', label: 'सरकार तय करती है'}, {icon: '📍', label: 'इलाके के हिसाब से'}, {icon: '₹', label: 'न्यूनतम मूल्य'}]},
      },
      {
        term: 'नियम',
        badge: '2',
        meaning: 'जो *ज़्यादा* हो, उस पर',
        visual: {kind: 'compare', bars: [{label: 'सौदे की कीमत', value: '₹10 लाख', frac: 0.62}, {label: 'MVR', value: '₹15 लाख', frac: 0.94}], pick: 'ड्यूटी इस पर'},
      },
      {term: 'महिलाएँ', badge: '3', meaning: 'पुरुष → महिला = *कम दर*', visual: {kind: 'icons', items: [{icon: '👨', label: 'सामान्य', sub: '7% ड्यूटी'}, {icon: '👩', label: 'महिला ख़रीदार', sub: '6.6% · पुरुष से'}], footer: '+ 2% निबंधन शुल्क'}},
      {
        term: 'पहले पता करें',
        badge: 'ध्यान दें',
        meaning: 'रेट *बदलते* रहते हैं',
        visual: {kind: 'icons', items: [{icon: '💻', label: 'भूमि जानकारी', sub: 'पोर्टल पर MVR'}, {icon: '🏢', label: 'निबंधन कार्यालय'}], footer: 'रजिस्ट्री से पहले जाँचें'},
      },
    ];
  });

const RJ_TEXT = toRajasthan(BASE.hi, (t) => {
    t.hook.chips = ['DLC रेट', 'स्टांप ड्यूटी'];
    t.terms = [
      {
        term: 'DLC रेट',
        badge: '1',
        meaning: '= *ज़िला स्तरीय समिति* की दर',
        visual: {kind: 'flow', steps: [{icon: '🏛️', label: 'ज़िला समिति'}, {icon: '📍', label: 'इलाके के हिसाब से'}, {icon: '₹', label: 'न्यूनतम कीमत'}]},
      },
      {
        term: 'नियम',
        badge: '2',
        meaning: 'जो *ज़्यादा* हो, उस पर',
        visual: {kind: 'compare', bars: [{label: 'सौदे की कीमत', value: '₹10 लाख', frac: 0.62}, {label: 'DLC रेट', value: '₹15 लाख', frac: 0.94}], pick: 'ड्यूटी इस पर'},
      },
      {term: 'महिलाएँ', badge: '3', meaning: 'अकेली महिला = *1% कम*', visual: {kind: 'icons', items: [{icon: '👨', label: 'पुरुष / संयुक्त', sub: '6% ड्यूटी'}, {icon: '👩', label: 'महिला', sub: '5% ड्यूटी'}], footer: '+ 1% रजिस्ट्रेशन फ़ीस'}},
      {
        term: 'पहले पता करें',
        badge: 'ध्यान दें',
        meaning: 'रेट *बदलते* रहते हैं',
        visual: {kind: 'icons', items: [{icon: '💻', label: 'ई-पंजियन', sub: 'DLC रेट देखें'}, {icon: '🏢', label: 'उप-पंजीयक', sub: 'कार्यालय'}], footer: 'रजिस्ट्री से पहले जाँचें'},
      },
    ];
  });

const HP_TEXT = toHimachal(BASE.hi, (t) => {
    t.hook.chips = ['सर्किल रेट', 'स्टांप ड्यूटी'];
    t.terms[0] = {term: 'सर्किल रेट', badge: '1', meaning: '= *सरकारी न्यूनतम कीमत*', visual: {kind: 'flow', steps: [{icon: '📍', label: 'गाँव के हिसाब से'}, {icon: '📱', label: 'HP Circle Rates ऐप'}, {icon: '₹', label: 'न्यूनतम कीमत'}]}};
    t.terms[1].visual = {kind: 'compare', bars: [{label: 'सौदे की कीमत', value: '₹10 लाख', frac: 0.62}, {label: 'सर्किल रेट', value: '₹15 लाख', frac: 0.94}], pick: 'ड्यूटी इस पर'};
    t.terms[2] = {term: 'महिलाएँ', badge: '3', meaning: 'महिला के नाम = *कम दर*', visual: {kind: 'icons', items: [{icon: '👨', label: 'पुरुष', sub: 'आम तौर पर 6%'}, {icon: '👩', label: 'महिला', sub: 'आम तौर पर 4%'}], footer: 'तय कीमत तक · + रजिस्ट्रेशन फ़ीस'}};
    t.terms[3] = {term: 'पहले पता करें', badge: 'ध्यान दें', meaning: 'नई दरों का *प्रस्ताव*', visual: {kind: 'icons', items: [{icon: '🏢', label: 'सब-रजिस्ट्रार', sub: 'तहसील'}], footer: 'रजिस्ट्री से पहले ताज़ा दर पूछें'}};
  });

const UK_TEXT = toUttarakhand(UP_TEXT, (t) => {
    t.terms[2] = {term: 'महिलाएँ', badge: '3', meaning: 'महिला = *3.75%* (₹25 लाख तक)', visual: {kind: 'icons', items: [{icon: '👨', label: 'पुरुष', sub: '5% ड्यूटी'}, {icon: '👩', label: 'महिला', sub: '3.75% · ₹25 लाख तक'}], footer: '+ 2% फ़ीस (अधिकतम ₹25,000)'}};
    t.terms[3] = {...t.terms[3], visual: {kind: 'icons', items: [{icon: '💻', label: 'स्टांप व निबंधन', sub: 'विभाग की वेबसाइट'}, {icon: '🏢', label: 'सब-रजिस्ट्रार'}], footer: 'रजिस्ट्री से पहले जाँचें'}};
  });

const MP_TEXT = toMadhyaPradesh(RJ_TEXT, (t) => {
    t.hook.chips = ['गाइडलाइन दर', 'स्टांप ड्यूटी'];
    t.terms = [
      {term: 'गाइडलाइन दर', badge: '1', meaning: '= *सरकारी न्यूनतम कीमत*', visual: {kind: 'flow', steps: [{icon: '📍', label: 'इलाके के हिसाब से'}, {icon: '💻', label: 'संपदा 2.0'}, {icon: '₹', label: 'न्यूनतम कीमत'}]}},
      {term: 'नियम', badge: '2', meaning: 'जो *ज़्यादा* हो, उस पर', visual: {kind: 'compare', bars: [{label: 'सौदे की कीमत', value: '₹10 लाख', frac: 0.62}, {label: 'गाइडलाइन दर', value: '₹15 लाख', frac: 0.94}], pick: 'ड्यूटी इस पर'}},
      {term: 'दर', badge: '3', meaning: 'कुल करीब *10.5%*', visual: {kind: 'icons', items: [{icon: '📜', label: 'स्टांप ड्यूटी', sub: '7.5%'}, {icon: '🏢', label: 'रजिस्ट्रेशन फ़ीस', sub: '3%'}], footer: 'पुरुष-महिला: आम तौर पर एक दर'}},
      {term: 'पहले पता करें', badge: 'ध्यान दें', meaning: 'रेट *बदलते* रहते हैं', visual: {kind: 'icons', items: [{icon: '💻', label: 'संपदा 2.0', sub: 'दर देखें'}, {icon: '🏢', label: 'उप-पंजीयक', sub: 'कार्यालय'}], footer: 'रजिस्ट्री से पहले जाँचें'}},
    ];
  });

const GJ_TEXT = toGujarat(MP_TEXT, 'EP12');

const MH_TEXT = toMaharashtra(MP_TEXT, 'EP12');

const KA_TEXT = toKarnataka(MP_TEXT, 'EP12');
const NL_TEXT = toNagaland(MP_TEXT, 'EP12');
const MZ_TEXT = toMizoram(MP_TEXT, 'EP12');
const MG_TEXT = toMeghalaya(MP_TEXT, 'EP12');
const AR_TEXT = toArunachal(MP_TEXT, 'EP12');
const SK_TEXT = toSikkim(MP_TEXT, 'EP12');
const MI_TEXT = toManipur(MP_TEXT, 'EP12');
const AS_TEXT = toAssam(MP_TEXT, 'EP12');
const OD_TEXT = toOdisha(MP_TEXT, 'EP12');
const TR_TEXT = toTripura(MP_TEXT, 'EP12');
const GA_TEXT = toGoa(MP_TEXT, 'EP12');
const CG_TEXT = toChhattisgarh(MP_TEXT, 'EP12');
const JH_TEXT = toJharkhand(MP_TEXT, 'EP12');
const KL_TEXT = toKerala(MP_TEXT, 'EP12');
const WB_TEXT = toWestBengal(MP_TEXT, 'EP12');
const TS_TEXT = toTelangana(MP_TEXT, 'EP12');
const AP_TEXT = toAndhraPradesh(MP_TEXT, 'EP12');
const TN_TEXT = toTamilNadu(MP_TEXT, 'EP12');

const TEXT = {...BASE, up: UP_TEXT, br: BR_TEXT, rj: RJ_TEXT, hp: HP_TEXT, uk: UK_TEXT, mp: MP_TEXT, gj: GJ_TEXT, mh: MH_TEXT, ka: KA_TEXT, nl: NL_TEXT, mz: MZ_TEXT, mg: MG_TEXT, ar: AR_TEXT, sk: SK_TEXT, mi: MI_TEXT, as: AS_TEXT, od: OD_TEXT, tr: TR_TEXT, ga: GA_TEXT, cg: CG_TEXT, jh: JH_TEXT, kl: KL_TEXT, wb: WB_TEXT, ts: TS_TEXT, ap: AP_TEXT, tn: TN_TEXT, hr: toHaryana(BASE.hi)};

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
export const ep12Duration = (lang: Lang) => TIMING[lang].total;

const URL = 'My-patwari.com';
const IDS = ['collector', 'rule', 'women', 'check'] as const;

export const EP12: React.FC<{lang: Lang}> = ({lang}) => {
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
      <BrandFrame episode={12} total={12} url={URL} />
    </AbsoluteFill>
  );
};
