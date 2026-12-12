import React from 'react';
import {AbsoluteFill, Series} from 'remotion';
import {Background} from '../components/Background';
import {BrandFrame} from '../components/BrandFrame';
import {CtaEndScene, StatHookScene, TermScene, TermVisual} from '../components/terms';
import {AudioMeta, makeTiming, sec} from '../timing';
import type {Lang} from './EP01';
import hiAudio from './ep09.hi.audio.json';
import paAudio from './ep09.pa.audio.json';
import hrAudio from './ep09.hr.audio.json';
import upAudio from './ep09.up.audio.json';
import brAudio from './ep09.br.audio.json';
import rjAudio from './ep09.rj.audio.json';
import hpAudio from './ep09.hp.audio.json';
import ukAudio from './ep09.uk.audio.json';
import mpAudio from './ep09.mp.audio.json';
import gjAudio from './ep09.gj.audio.json';
import mhAudio from './ep09.mh.audio.json';
import kaAudio from './ep09.ka.audio.json';
import nlAudio from './ep09.nl.audio.json';
import mzAudio from './ep09.mz.audio.json';
import mgAudio from './ep09.mg.audio.json';
import arAudio from './ep09.ar.audio.json';
import skAudio from './ep09.sk.audio.json';
import miAudio from './ep09.mi.audio.json';
import asAudio from './ep09.as.audio.json';
import odAudio from './ep09.od.audio.json';
import trAudio from './ep09.tr.audio.json';
import gaAudio from './ep09.ga.audio.json';
import cgAudio from './ep09.cg.audio.json';
import jhAudio from './ep09.jh.audio.json';
import klAudio from './ep09.kl.audio.json';
import wbAudio from './ep09.wb.audio.json';
import tsAudio from './ep09.ts.audio.json';
import apAudio from './ep09.ap.audio.json';
import tnAudio from './ep09.tn.audio.json';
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

/* ---------- EP 9: इंतकाल कैसे होता है (short format) ----------
   Facts: Punjab Land Revenue Act 1887 — s.34: a person acquiring a right by inheritance, purchase, mortgage or
   otherwise must report it to the patwari; s.33(3): the patwari enters every report in the register of mutations;
   s.39: not reporting within three months makes the person liable to a fine. Land records manual
   (revenue.punjab.gov.in): patwari's report, field kanungo's attestation, revenue officer's order; no mutation goes
   into the jamabandi until sanctioned. Register values are made-up examples. */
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
    hook: {kicker: 'ज़मीन की जानकारी', top: 'इंतकाल', big: '3 कदम', chips: ['रिपोर्ट', 'दर्ज', 'मंज़ूरी'], sub: '+ 3 महीने का नियम'},
    terms: [
      {term: 'रिपोर्ट', badge: '1', meaning: 'हक़ मिला? *पटवारी* को बताएँ', visual: {kind: 'icons', items: [{icon: '🤝', label: 'ख़रीद'}, {icon: '👪', label: 'विरासत'}, {icon: '🏦', label: 'रहन'}]}},
      {
        term: 'दर्ज',
        badge: '2',
        meaning: '*इंतकाल रजिस्टर* में',
        visual: {kind: 'ledger', title: 'इंतकाल रजिस्टर', sample: 'नमूना', rows: [{label: 'इंतकाल नं.', value: '1520'}, {label: 'किस्म', value: 'ख़रीद'}, {label: 'खसरा नं.', value: '237'}, {label: 'पुराना मालिक', value: 'क.ख.'}, {label: 'नया मालिक', value: 'ग.घ.'}]},
      },
      {
        term: 'मंज़ूरी',
        badge: '3',
        meaning: '*जाँच* और *मंज़ूरी*',
        visual: {kind: 'flow', steps: [{icon: '🔍', label: 'कानूनगो की जाँच'}, {icon: '✅', label: 'अफ़सर की मंज़ूरी'}, {icon: '📄', label: 'जमाबंदी में नाम'}]},
      },
      {
        term: '3 महीने',
        badge: 'ध्यान दें',
        meaning: 'देर = *जुर्माना*',
        visual: {kind: 'calendar', items: [{season: 'हक़ मिला', date: 'दिन 1', icon: '📜'}, {season: 'रिपोर्ट', date: '3 महीने में', icon: '⏰'}]},
      },
    ],
    end: {save: 'सेव करें', comment: 'ख़रीद या विरासत?', follow: 'फ़ॉलो करें', next: 'अगला एपिसोड: निशानदेही'},
  },
  pa: {
    hook: {kicker: 'ਜ਼ਮੀਨ ਦੀ ਜਾਣਕਾਰੀ', top: 'ਇੰਤਕਾਲ', big: '3 ਕਦਮ', chips: ['ਰਿਪੋਰਟ', 'ਦਰਜ', 'ਮਨਜ਼ੂਰੀ'], sub: '+ 3 ਮਹੀਨਿਆਂ ਦਾ ਨਿਯਮ'},
    terms: [
      {term: 'ਰਿਪੋਰਟ', badge: '1', meaning: 'ਹੱਕ ਮਿਲਿਆ? *ਪਟਵਾਰੀ* ਨੂੰ ਦੱਸੋ', visual: {kind: 'icons', items: [{icon: '🤝', label: 'ਖ਼ਰੀਦ'}, {icon: '👪', label: 'ਵਿਰਾਸਤ'}, {icon: '🏦', label: 'ਰਹਿਨ'}]}},
      {
        term: 'ਦਰਜ',
        badge: '2',
        meaning: '*ਇੰਤਕਾਲ ਰਜਿਸਟਰ* ਵਿੱਚ',
        visual: {kind: 'ledger', title: 'ਇੰਤਕਾਲ ਰਜਿਸਟਰ', sample: 'ਨਮੂਨਾ', rows: [{label: 'ਇੰਤਕਾਲ ਨੰ:', value: '1520'}, {label: 'ਕਿਸਮ', value: 'ਖ਼ਰੀਦ'}, {label: 'ਖਸਰਾ ਨੰ:', value: '237'}, {label: 'ਪੁਰਾਣਾ ਮਾਲਕ', value: 'ੳ.ਅ.'}, {label: 'ਨਵਾਂ ਮਾਲਕ', value: 'ੲ.ਸ.'}]},
      },
      {
        term: 'ਮਨਜ਼ੂਰੀ',
        badge: '3',
        meaning: '*ਜਾਂਚ* ਅਤੇ *ਮਨਜ਼ੂਰੀ*',
        visual: {kind: 'flow', steps: [{icon: '🔍', label: 'ਕਾਨੂੰਗੋ ਦੀ ਜਾਂਚ'}, {icon: '✅', label: 'ਅਫ਼ਸਰ ਦੀ ਮਨਜ਼ੂਰੀ'}, {icon: '📄', label: 'ਜਮ੍ਹਾਂਬੰਦੀ ਵਿੱਚ ਨਾਮ'}]},
      },
      {
        term: '3 ਮਹੀਨੇ',
        badge: 'ਧਿਆਨ ਦਿਓ',
        meaning: 'ਦੇਰੀ = *ਜੁਰਮਾਨਾ*',
        visual: {kind: 'calendar', items: [{season: 'ਹੱਕ ਮਿਲਿਆ', date: 'ਦਿਨ 1', icon: '📜'}, {season: 'ਰਿਪੋਰਟ', date: '3 ਮਹੀਨਿਆਂ ਵਿੱਚ', icon: '⏰'}]},
      },
    ],
    end: {save: 'ਸੇਵ ਕਰੋ', comment: 'ਖ਼ਰੀਦ ਜਾਂ ਵਿਰਾਸਤ?', follow: 'ਫ਼ਾਲੋ ਕਰੋ', next: 'ਅਗਲਾ ਐਪੀਸੋਡ: ਨਿਸ਼ਾਨਦੇਹੀ'},
  },
};

const UP_TEXT = toUP(BASE.hi, (t) => {
    t.hook.top = 'दाखिल-ख़ारिज';
    t.hook.chips = ['आवेदन', 'उद्घोषणा', 'आदेश'];
    t.hook.sub = '+ 45 दिन का नियम';
    t.terms = [
      {
        term: 'आवेदन',
        badge: '1',
        meaning: '*तहसीलदार* के यहाँ',
        visual: {kind: 'flow', steps: [{icon: '📜', label: 'बैनामा / वरासत'}, {icon: '💻', label: 'vaad.up.nic.in'}, {icon: '🏛️', label: 'तहसील'}]},
      },
      {
        term: 'उद्घोषणा',
        badge: '2',
        meaning: 'सबको *सूचना*, आपत्ति का मौका',
        visual: {kind: 'ledger', title: 'उद्घोषणा', sample: 'नमूना', rows: [{label: 'वाद सं.', value: '1520'}, {label: 'धारा', value: '34'}, {label: 'गाटा सं.', value: '237'}, {label: 'पुराना नाम', value: 'क.ख.'}, {label: 'नया नाम', value: 'ग.घ.'}]},
      },
      {
        term: 'आदेश',
        badge: '3',
        meaning: '*जाँच* के बाद *आदेश*',
        visual: {kind: 'flow', steps: [{icon: '🔍', label: 'लेखपाल की रिपोर्ट'}, {icon: '✅', label: 'तहसीलदार का आदेश'}, {icon: '📄', label: 'खतौनी में नाम'}]},
      },
      {
        term: '45 दिन',
        badge: 'ध्यान दें',
        meaning: 'निर्विवाद केस का *लक्ष्य*',
        visual: {kind: 'calendar', items: [{season: 'निर्विवाद', date: '45 दिन', icon: '✅'}, {season: 'विवादित', date: '90 दिन', icon: '⚖️'}]},
      },
    ];
    t.end.next = 'अगला एपिसोड: पैमाइश';
  });

const BR_TEXT = toBihar(BASE.hi, (t) => {
    t.hook.top = 'दाखिल-ख़ारिज';
    t.hook.chips = ['आवेदन', 'जाँच', 'आदेश'];
    t.hook.sub = '+ 35 दिन का नियम';
    t.terms = [
      {
        term: 'आवेदन',
        badge: '1',
        meaning: '*अंचल अधिकारी* को ऑनलाइन',
        visual: {kind: 'flow', steps: [{icon: '📜', label: 'केवाला / विरासत'}, {icon: '💻', label: 'बिहार भूमि पोर्टल'}, {icon: '🏛️', label: 'अंचल'}]},
      },
      {
        term: 'जाँच',
        badge: '2',
        meaning: 'कर्मचारी की *रिपोर्ट*',
        visual: {kind: 'ledger', title: 'दाखिल-ख़ारिज वाद', sample: 'नमूना', rows: [{label: 'वाद सं.', value: '1520'}, {label: 'मौजा', value: 'रामपुर'}, {label: 'खेसरा सं.', value: '237'}, {label: 'पुराना नाम', value: 'क.ख.'}, {label: 'नया नाम', value: 'ग.घ.'}]},
      },
      {
        term: 'आदेश',
        badge: '3',
        meaning: '*अंचल अधिकारी* का आदेश',
        visual: {kind: 'flow', steps: [{icon: '🔍', label: 'कर्मचारी की रिपोर्ट'}, {icon: '✅', label: 'CO का आदेश'}, {icon: '📄', label: 'नई जमाबंदी'}]},
      },
      {
        term: '35 दिन',
        badge: 'ध्यान दें',
        meaning: 'बिना आपत्ति का *लक्ष्य*',
        visual: {kind: 'calendar', items: [{season: 'बिना आपत्ति', date: '35 दिन', icon: '✅'}, {season: 'आपत्ति हो', date: '75 दिन', icon: '⚖️'}]},
      },
    ];
    t.end.next = 'अगला एपिसोड: ज़मीन की मापी';
  });

const RJ_TEXT = toRajasthan(BASE.hi, (t) => {
    t.hook.top = 'नामांतरण';
    t.hook.chips = ['रिपोर्ट', 'इंद्राज', 'फ़ैसला'];
    t.hook.sub = '+ 3 महीने का नियम';
    t.terms = [
      {
        term: 'रिपोर्ट',
        badge: '1',
        meaning: '*पटवारी* को सूचना',
        visual: {kind: 'flow', steps: [{icon: '📜', label: 'विरासत / ख़रीद'}, {icon: '👤', label: 'पटवारी को सूचना'}, {icon: '💻', label: 'अपना खाता'}]},
      },
      {
        term: 'इंद्राज',
        badge: '2',
        meaning: '*नामांतरण रजिस्टर* में',
        visual: {kind: 'ledger', title: 'नामांतरण रजिस्टर', sample: 'नमूना', rows: [{label: 'नामांतरण सं.', value: '1520'}, {label: 'खसरा सं.', value: '237'}, {label: 'पुराना नाम', value: 'क.ख.'}, {label: 'नया नाम', value: 'ग.घ.'}]},
      },
      {
        term: 'फ़ैसला',
        badge: '3',
        meaning: '*तहसीलदार* का',
        visual: {kind: 'flow', steps: [{icon: '🔍', label: 'जाँच'}, {icon: '✅', label: 'तहसीलदार'}, {icon: '📄', label: 'जमाबंदी में नाम'}]},
      },
      {
        term: '3 महीने',
        badge: 'ध्यान दें',
        meaning: 'हक़ मिलने के *बाद*',
        visual: {kind: 'calendar', items: [{season: 'रिपोर्ट', date: '3 महीने में', icon: '⏳'}, {season: 'देर करने पर', date: 'जुर्माना', icon: '⚠️'}]},
      },
    ];
    t.end.next = 'अगला एपिसोड: सीमाज्ञान';
  });

const HP_TEXT = toHimachal(BASE.hi, (t) => {
    t.terms[0].visual = {kind: 'flow', steps: [{icon: '📜', label: 'ख़रीद / विरासत'}, {icon: '👤', label: 'पटवारी को रिपोर्ट'}, {icon: '💻', label: 'ई-हिमभूमि'}]};
    t.terms[1].meaning = '*इंतकाल रजिस्टर* में · तहसील में भी';
    t.terms[2] = {...t.terms[2], term: 'तस्दीक', meaning: '*रेवेन्यू अफ़सर* की', visual: {kind: 'flow', steps: [{icon: '🔍', label: 'जाँच'}, {icon: '✅', label: 'रेवेन्यू अफ़सर'}, {icon: '📄', label: 'जमाबंदी में नाम'}]}};
    t.terms[3].visual = {kind: 'calendar', items: [{season: 'रिपोर्ट', date: '3 महीने में', icon: '⏳'}, {season: 'देर करने पर', date: 'जुर्माना', icon: '⚠️'}]};
    t.hook.chips = ['रिपोर्ट', 'दर्ज', 'तस्दीक'];
  });

const UK_TEXT = toUttarakhand(UP_TEXT, (t) => {
    t.hook.chips = ['रिपोर्ट', 'उद्घोषणा', 'आदेश'];
    t.hook.sub = '+ रिपोर्ट का ज़रूरी नियम';
    t.terms[0] = {...t.terms[0], term: 'रिपोर्ट', meaning: '*धारा 34* में तहसीलदार को', visual: {kind: 'flow', steps: [{icon: '📜', label: 'बैनामा / वरासत'}, {icon: '📝', label: 'धारा 34 रिपोर्ट'}, {icon: '🏛️', label: 'तहसीलदार'}]}};
    t.terms[2] = {...t.terms[2], visual: {kind: 'flow', steps: [{icon: '🔍', label: 'जाँच'}, {icon: '✅', label: 'धारा 35 आदेश'}, {icon: '📄', label: 'खतौनी में नाम'}]}};
    t.terms[3] = {term: 'ज़रूरी नियम', badge: 'ध्यान दें', meaning: 'रिपोर्ट नहीं = *सुनवाई नहीं*', visual: {kind: 'icons', items: [{icon: '📝', label: 'रिपोर्ट', sub: 'पहले ज़रूरी'}, {icon: '⚖️', label: 'राजस्व अदालत', sub: 'तभी सुनवाई'}], footer: 'धारा 34(5)'}};
    t.end.next = 'अगला एपिसोड: सीमांकन';
  });

const MP_TEXT = toMadhyaPradesh(RJ_TEXT, (t) => {
    t.hook.chips = ['सूचना', 'प्रकरण', 'आदेश'];
    t.hook.sub = '+ 2 महीने का नियम';
    t.terms = [
      {term: 'सूचना', badge: '1', meaning: '*धारा 109* में', visual: {kind: 'flow', steps: [{icon: '📜', label: 'ख़रीद / विरासत'}, {icon: '🏢', label: 'पंजीयक की सूचना'}, {icon: '🏛️', label: 'तहसीलदार'}]}},
      {term: 'प्रकरण', badge: '2', meaning: '*15 दिन* में दर्ज · इश्तिहार', visual: {kind: 'ledger', title: 'नामांतरण प्रकरण', sample: 'नमूना', rows: [{label: 'प्रकरण सं.', value: '1520'}, {label: 'धारा', value: '110'}, {label: 'खसरा सं.', value: '237'}, {label: 'नया नाम', value: 'ग.घ.'}]}},
      {term: 'आदेश', badge: '3', meaning: '*तहसीलदार* का', visual: {kind: 'flow', steps: [{icon: '🔍', label: 'जाँच'}, {icon: '✅', label: 'तहसीलदार का आदेश'}, {icon: '📄', label: 'खसरे में नाम'}]}},
      {term: '2 महीने', badge: 'ध्यान दें', meaning: 'देर हो तो *कलेक्टर* को रिपोर्ट', visual: {kind: 'calendar', items: [{season: 'निर्विवाद', date: '2 महीने', icon: '✅'}, {season: 'विवादित', date: '6 महीने', icon: '⚖️'}]}},
    ];
    t.end.next = 'अगला एपिसोड: सीमांकन';
  });

const GJ_TEXT = toGujarat(MP_TEXT, 'EP09');

const MH_TEXT = toMaharashtra(MP_TEXT, 'EP09');

const KA_TEXT = toKarnataka(MP_TEXT, 'EP09');
const NL_TEXT = toNagaland(MP_TEXT, 'EP09');
const MZ_TEXT = toMizoram(MP_TEXT, 'EP09');
const MG_TEXT = toMeghalaya(MP_TEXT, 'EP09');
const AR_TEXT = toArunachal(MP_TEXT, 'EP09');
const SK_TEXT = toSikkim(MP_TEXT, 'EP09');
const MI_TEXT = toManipur(MP_TEXT, 'EP09');
const AS_TEXT = toAssam(MP_TEXT, 'EP09');
const OD_TEXT = toOdisha(MP_TEXT, 'EP09');
const TR_TEXT = toTripura(MP_TEXT, 'EP09');
const GA_TEXT = toGoa(MP_TEXT, 'EP09');
const CG_TEXT = toChhattisgarh(MP_TEXT, 'EP09');
const JH_TEXT = toJharkhand(MP_TEXT, 'EP09');
const KL_TEXT = toKerala(MP_TEXT, 'EP09');
const WB_TEXT = toWestBengal(MP_TEXT, 'EP09');
const TS_TEXT = toTelangana(MP_TEXT, 'EP09');
const AP_TEXT = toAndhraPradesh(MP_TEXT, 'EP09');
const TN_TEXT = toTamilNadu(MP_TEXT, 'EP09');

const TEXT = {...BASE, up: UP_TEXT, br: BR_TEXT, rj: RJ_TEXT, hp: HP_TEXT, uk: UK_TEXT, mp: MP_TEXT, gj: GJ_TEXT, mh: MH_TEXT, ka: KA_TEXT, nl: NL_TEXT, mz: MZ_TEXT, mg: MG_TEXT, ar: AR_TEXT, sk: SK_TEXT, mi: MI_TEXT, as: AS_TEXT, od: OD_TEXT, tr: TR_TEXT, ga: GA_TEXT, cg: CG_TEXT, jh: JH_TEXT, kl: KL_TEXT, wb: WB_TEXT, ts: TS_TEXT, ap: AP_TEXT, tn: TN_TEXT, hr: toHaryana(BASE.hi, (t) => {
    t.hook.sub = '+ जुर्माने का नियम';
    t.terms[3] = {term: 'रिपोर्ट ज़रूरी', badge: 'ध्यान दें', meaning: 'रिपोर्ट नहीं = *जुर्माना*', visual: {kind: 'icons', items: [{icon: '📜', label: 'हक़ मिला'}, {icon: '🧑‍💼', label: 'पटवारी', sub: 'को रिपोर्ट'}], footer: 'वरना जुर्माना'}};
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
export const ep09Duration = (lang: Lang) => TIMING[lang].total;

const URL = 'My-patwari.com';
const IDS = ['report', 'entry', 'sanction', 'rule'] as const;

export const EP09: React.FC<{lang: Lang}> = ({lang}) => {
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
      <BrandFrame episode={9} total={12} url={URL} />
    </AbsoluteFill>
  );
};
