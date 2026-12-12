import React from 'react';
import {AbsoluteFill, Series, useCurrentFrame} from 'remotion';
import {Background} from '../components/Background';
import {BrandFrame} from '../components/BrandFrame';
import {PopWords, Scene, ease} from '../components/anim';
import {IconDoc, IconCrop, IconOffice, IconRuler, IconSwap} from '../components/icons';
import {CalloutScene, EndCard, HookScene, IconListScene, LadderScene, TitleScene} from '../components/scenes';
import {C} from '../theme';
import {AudioMeta, makeTiming, sec} from '../timing';
import hiAudio from './ep01.hi.audio.json';
import paAudio from './ep01.pa.audio.json';
import hrAudio from './ep01.hr.audio.json';
import upAudio from './ep01.up.audio.json';
import brAudio from './ep01.br.audio.json';
import rjAudio from './ep01.rj.audio.json';
import hpAudio from './ep01.hp.audio.json';
import ukAudio from './ep01.uk.audio.json';
import mpAudio from './ep01.mp.audio.json';
import gjAudio from './ep01.gj.audio.json';
import mhAudio from './ep01.mh.audio.json';
import kaAudio from './ep01.ka.audio.json';
import nlAudio from './ep01.nl.audio.json';
import mzAudio from './ep01.mz.audio.json';
import mgAudio from './ep01.mg.audio.json';
import arAudio from './ep01.ar.audio.json';
import skAudio from './ep01.sk.audio.json';
import miAudio from './ep01.mi.audio.json';
import asAudio from './ep01.as.audio.json';
import odAudio from './ep01.od.audio.json';
import trAudio from './ep01.tr.audio.json';
import gaAudio from './ep01.ga.audio.json';
import cgAudio from './ep01.cg.audio.json';
import jhAudio from './ep01.jh.audio.json';
import klAudio from './ep01.kl.audio.json';
import wbAudio from './ep01.wb.audio.json';
import tsAudio from './ep01.ts.audio.json';
import apAudio from './ep01.ap.audio.json';
import tnAudio from './ep01.tn.audio.json';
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

export type Lang = 'hi' | 'pa' | 'hr' | 'up' | 'br' | 'rj' | 'hp' | 'uk' | 'mp' | 'gj' | 'mh' | 'ka' | 'tn' | 'ap' | 'ts' | 'wb' | 'kl' | 'jh' | 'cg' | 'ga' | 'tr' | 'od' | 'as' | 'mi' | 'sk' | 'ar' | 'mg' | 'mz' | 'nl';

/* ---------- On-screen text, one block per language ---------- */
const BASE = {
  hi: {
    hook: {kicker: 'ज़मीन की जानकारी · पंजाब', text: 'ज़मीन का पूरा *रिकॉर्ड* किसके पास होता है?'},
    title: {pre: 'मिलिए', title: 'पटवारी', subtitle: 'आपके गाँव की ज़मीन का *रिकॉर्ड-कीपर*', tag: 'रेवेन्यू विभाग, पंजाब'},
    halka: {
      heading: 'हर पटवारी का एक *हल्का*',
      sub: '(पटवार सर्कल) — कुछ गाँवों का इलाका',
      village: 'गाँव',
      office: 'पटवारखाना',
      officeSub: 'पटवारी का दफ़्तर',
    },
    duties: {
      heading: 'पटवारी के *4* मुख्य काम',
      items: [
        ['जमाबंदी (फ़र्द)', 'मालिकाना हक़ का रिकॉर्ड · हर 5 साल में नई'],
        ['गिरदावरी', 'फ़सल का रिकॉर्ड · साल में 2 बार (रबी व खरीफ़)'],
        ['इंतकाल (Mutation)', 'ख़रीद-बिक्री या विरासत के बाद नया नाम दर्ज'],
        ['निशानदेही', 'ज़मीन की हद (boundary) तय करने में मदद'],
      ],
    },
    ladder: {
      heading: 'रेवेन्यू विभाग की *सीढ़ी*',
      bottom: 'गाँव स्तर',
      top: 'ज़िला स्तर',
      steps: [
        ['पटवारी', 'हल्का'],
        ['कानूनगो', 'सर्कल'],
        ['नायब तहसीलदार', 'सब-तहसील'],
        ['तहसीलदार', 'तहसील'],
        ['SDM', 'सब-डिवीज़न'],
        ['DC', 'ज़िला'],
      ],
    },
    callout: {
      title: 'ध्यान दें!',
      lines: ['इंतकाल पटवारी *दर्ज* करते हैं,', 'पर *मंज़ूरी* रेवेन्यू अफ़सर देते हैं'],
      chips: [
        ['दर्ज', 'पटवारी'],
        ['मंज़ूरी', 'तहसीलदार / नायब तहसीलदार'],
      ],
    },
    end: {label: 'अगला एपिसोड', next: 'मरला · कनाल · किल्ला', sub: 'आसान भाषा में', follow: 'फ़ॉलो करें'},
  },
  pa: {
    hook: {kicker: 'ਜ਼ਮੀਨ ਦੀ ਜਾਣਕਾਰੀ · ਪੰਜਾਬ', text: 'ਜ਼ਮੀਨ ਦਾ ਪੂਰਾ *ਰਿਕਾਰਡ* ਕਿਸ ਕੋਲ ਹੁੰਦਾ ਹੈ?'},
    title: {pre: 'ਮਿਲੋ', title: 'ਪਟਵਾਰੀ', subtitle: 'ਤੁਹਾਡੇ ਪਿੰਡ ਦੀ ਜ਼ਮੀਨ ਦਾ *ਰਿਕਾਰਡ-ਕੀਪਰ*', tag: 'ਮਾਲ ਵਿਭਾਗ, ਪੰਜਾਬ'},
    halka: {
      heading: 'ਹਰ ਪਟਵਾਰੀ ਦਾ ਇੱਕ *ਹਲਕਾ*',
      sub: '(ਪਟਵਾਰ ਸਰਕਲ) — ਕੁਝ ਪਿੰਡਾਂ ਦਾ ਇਲਾਕਾ',
      village: 'ਪਿੰਡ',
      office: 'ਪਟਵਾਰਖ਼ਾਨਾ',
      officeSub: 'ਪਟਵਾਰੀ ਦਾ ਦਫ਼ਤਰ',
    },
    duties: {
      heading: 'ਪਟਵਾਰੀ ਦੇ *4* ਮੁੱਖ ਕੰਮ',
      items: [
        ['ਜਮ੍ਹਾਂਬੰਦੀ (ਫ਼ਰਦ)', 'ਮਾਲਕੀ ਹੱਕ ਦਾ ਰਿਕਾਰਡ · ਹਰ 5 ਸਾਲ ਬਾਅਦ ਨਵੀਂ'],
        ['ਗਿਰਦਾਵਰੀ', 'ਫ਼ਸਲ ਦਾ ਰਿਕਾਰਡ · ਸਾਲ ਵਿੱਚ 2 ਵਾਰ (ਹਾੜ੍ਹੀ ਤੇ ਸਾਉਣੀ)'],
        ['ਇੰਤਕਾਲ (Mutation)', 'ਖ਼ਰੀਦ-ਵੇਚ ਜਾਂ ਵਿਰਾਸਤ ਤੋਂ ਬਾਅਦ ਨਵਾਂ ਨਾਂ ਦਰਜ'],
        ['ਨਿਸ਼ਾਨਦੇਹੀ', 'ਜ਼ਮੀਨ ਦੀ ਹੱਦ (boundary) ਤੈਅ ਕਰਨ ਵਿੱਚ ਮਦਦ'],
      ],
    },
    ladder: {
      heading: 'ਮਾਲ ਵਿਭਾਗ ਦੀ *ਪੌੜੀ*',
      bottom: 'ਪਿੰਡ ਪੱਧਰ',
      top: 'ਜ਼ਿਲ੍ਹਾ ਪੱਧਰ',
      steps: [
        ['ਪਟਵਾਰੀ', 'ਹਲਕਾ'],
        ['ਕਾਨੂੰਗੋ', 'ਸਰਕਲ'],
        ['ਨਾਇਬ ਤਹਿਸੀਲਦਾਰ', 'ਸਬ-ਤਹਿਸੀਲ'],
        ['ਤਹਿਸੀਲਦਾਰ', 'ਤਹਿਸੀਲ'],
        ['SDM', 'ਸਬ-ਡਿਵੀਜ਼ਨ'],
        ['DC', 'ਜ਼ਿਲ੍ਹਾ'],
      ],
    },
    callout: {
      title: 'ਧਿਆਨ ਦਿਓ!',
      lines: ['ਇੰਤਕਾਲ ਪਟਵਾਰੀ *ਦਰਜ* ਕਰਦੇ ਹਨ,', 'ਪਰ *ਮਨਜ਼ੂਰੀ* ਮਾਲ ਅਫ਼ਸਰ ਦਿੰਦੇ ਹਨ'],
      chips: [
        ['ਦਰਜ', 'ਪਟਵਾਰੀ'],
        ['ਮਨਜ਼ੂਰੀ', 'ਤਹਿਸੀਲਦਾਰ / ਨਾਇਬ ਤਹਿਸੀਲਦਾਰ'],
      ],
    },
    end: {label: 'ਅਗਲਾ ਐਪੀਸੋਡ', next: 'ਮਰਲਾ · ਕਨਾਲ · ਕਿੱਲਾ', sub: 'ਸੌਖੀ ਭਾਸ਼ਾ ਵਿੱਚ', follow: 'ਫ਼ਾਲੋ ਕਰੋ'},
  },
} as const;

const UP_TEXT = toUP(BASE.hi, (t) => {
    t.title.title = 'लेखपाल';
    t.title.tag = 'राजस्व विभाग, उत्तर प्रदेश';
    t.halka = {
      heading: 'हर लेखपाल का एक *सर्कल*',
      sub: '(लेखपाल सर्कल) — कुछ गाँवों का इलाका',
      village: 'गाँव',
      office: 'तहसील',
      officeSub: 'राजस्व दफ़्तर',
    };
    t.duties.heading = 'लेखपाल के *4* मुख्य काम';
    t.duties.items = [
      ['खतौनी व खसरा', 'गाँव के रिकॉर्ड बनाना और सही रखना'],
      ['खसरा पड़ताल', 'फ़सल का रिकॉर्ड · साल में 3 बार'],
      ['वरासत / दाखिल-ख़ारिज', 'नया नाम दर्ज करने के लिए रिपोर्ट'],
      ['प्रमाणपत्रों पर रिपोर्ट', 'जाँच करके संस्तुति'],
    ];
    t.ladder.heading = 'राजस्व विभाग की *सीढ़ी*';
    t.ladder.steps = [
      ['लेखपाल', 'लेखपाल सर्कल'],
      ['राजस्व निरीक्षक', 'कानूनगो सर्कल'],
      ['नायब तहसीलदार', 'तहसील'],
      ['तहसीलदार', 'तहसील'],
      ['SDM', 'सब-डिवीज़न'],
      ['DM (कलेक्टर)', 'ज़िला'],
    ];
    t.callout.lines = ['लेखपाल *रिपोर्ट* देते हैं,', 'पर दाखिल-ख़ारिज का *आदेश*', 'तहसीलदार देते हैं'];
    t.callout.chips = [
      ['रिपोर्ट', 'लेखपाल'],
      ['आदेश', 'तहसीलदार'],
    ];
    t.end.next = 'बिस्वांसी · बिस्वा · बीघा';
  });

const BR_TEXT = toBihar(BASE.hi, (t) => {
    t.title.pre = 'मिलिए राजस्व';
    t.title.title = 'कर्मचारी';
    t.title.tag = 'राजस्व विभाग, बिहार';
    t.halka = {
      heading: 'हर कर्मचारी का एक *हल्का*',
      sub: '(राजस्व हल्का) — कुछ गाँवों का इलाका',
      village: 'गाँव',
      office: 'अंचल',
      officeSub: 'अंचल कार्यालय',
    };
    t.duties.heading = 'कर्मचारी के *4* मुख्य काम';
    t.duties.items = [
      ['जमाबंदी पंजी', 'रैयतों का रिकॉर्ड सही रखना'],
      ['लगान वसूली', 'ज़मीन का सालाना कर'],
      ['दाखिल-ख़ारिज', 'जाँच करके रिपोर्ट देना'],
      ['LPC पर रिपोर्ट', 'भूमि स्वामित्व प्रमाण पत्र'],
    ];
    t.ladder.heading = 'राजस्व विभाग की *सीढ़ी*';
    t.ladder.steps = [
      ['राजस्व कर्मचारी', 'हल्का'],
      ['अंचल निरीक्षक', 'अंचल'],
      ['राजस्व अधिकारी', 'अंचल'],
      ['अंचल अधिकारी (CO)', 'अंचल'],
      ['DCLR', 'अनुमंडल'],
      ['DM (समाहर्ता)', 'ज़िला'],
    ];
    t.callout.lines = ['कर्मचारी *रिपोर्ट* देते हैं,', 'पर दाखिल-ख़ारिज का *आदेश*', 'अंचल अधिकारी देते हैं'];
    t.callout.chips = [
      ['रिपोर्ट', 'कर्मचारी'],
      ['आदेश', 'अंचल अधिकारी'],
    ];
    t.end.next = 'धुर · कट्ठा · बीघा';
  });

const RJ_TEXT = toRajasthan(BASE.hi, (t) => {
    t.title.tag = 'राजस्व विभाग, राजस्थान';
    t.halka = {
      heading: 'हर पटवारी का एक *पटवार मंडल*',
      sub: '(पटवार सर्कल) — कुछ गाँवों का इलाका',
      village: 'गाँव',
      office: 'तहसील',
      officeSub: 'तहसील कार्यालय',
    };
    t.duties.heading = 'पटवारी के *4* मुख्य काम';
    t.duties.items = [
      ['जमाबंदी', 'खातेदारों का सालाना रजिस्टर'],
      ['गिरदावरी', 'हर मौसम का फ़सल रिकॉर्ड'],
      ['नामांतरण', 'रिपोर्ट और इंद्राज'],
      ['सीमाज्ञान', 'खेत की हद नापने में मदद'],
    ];
    t.ladder.heading = 'राजस्व विभाग की *सीढ़ी*';
    t.ladder.steps = [
      ['पटवारी', 'पटवार मंडल'],
      ['गिरदावर (ILR)', 'ILR सर्कल'],
      ['नायब तहसीलदार', 'तहसील'],
      ['तहसीलदार', 'तहसील'],
      ['SDO', 'उपखंड'],
      ['कलेक्टर', 'ज़िला'],
    ];
    t.callout.lines = ['पटवारी *रिपोर्ट* और इंद्राज करते हैं,', 'पर नामांतरण का *फ़ैसला*', 'तहसीलदार करते हैं'];
    t.callout.chips = [
      ['रिपोर्ट', 'पटवारी'],
      ['फ़ैसला', 'तहसीलदार'],
    ];
    t.end.next = 'बिस्वांसी · बिस्वा · बीघा';
  });

const HP_TEXT = toHimachal(BASE.hi, (t) => {
    t.title.tag = 'राजस्व विभाग, हिमाचल प्रदेश';
    t.halka.heading = 'हर पटवारी का एक *पटवार सर्कल*';
    t.halka.sub = 'कुछ गाँवों का इलाका';
    t.duties.items[0] = ['जमाबंदी', 'ज़मीन का अधिकार-अभिलेख'];
    t.ladder.steps[0] = ['पटवारी', 'पटवार सर्कल'];
    t.callout.lines = ['इंतकाल पटवारी *दर्ज* करते हैं,', 'पर *तस्दीक* रेवेन्यू अफ़सर करते हैं'];
    t.callout.chips = [['दर्ज', 'पटवारी'], ['तस्दीक', 'रेवेन्यू अफ़सर']];
    t.end.next = 'बिस्वांसी · बिस्वा · बीघा';
  });

const UK_TEXT = toUttarakhand(UP_TEXT, (t) => {
    t.title.title = 'पटवारी';
    t.title.tag = 'राजस्व विभाग, उत्तराखंड';
    t.halka.heading = 'पहाड़ में *पटवारी*, मैदान में *लेखपाल*';
    t.halka.sub = 'राजस्व उप निरीक्षक — कुछ गाँवों का इलाका';
    t.duties.heading = 'इनके *4* मुख्य काम';
    t.duties.items = [
      ['खतौनी व खसरा', 'गाँव के रिकॉर्ड सही रखना'],
      ['खसरा पड़ताल', 'फ़सल का रिकॉर्ड'],
      ['दाखिल-ख़ारिज / वरासत', 'नया नाम दर्ज करने के लिए रिपोर्ट'],
      ['सीमांकन', 'ज़मीन की हद नापने में मदद'],
    ];
    t.ladder.steps[0] = ['पटवारी / लेखपाल', 'सर्कल'];
    t.ladder.steps[5] = ['DM', 'ज़िला'];
    t.callout.lines = ['पहाड़ में पटवारी *राजस्व पुलिस*', 'का काम भी करते थे', 'अब *नियमित पुलिस* को सौंपा'];
    t.callout.chips = [['राजस्व पुलिस', 'पुराना सिस्टम'], ['नियमित पुलिस', 'चरणों में']];
    t.end.next = 'मुट्ठी · नाली · एकड़';
  });

const MP_TEXT = toMadhyaPradesh(RJ_TEXT, (t) => {
    t.title.tag = 'राजस्व विभाग, मध्यप्रदेश';
    t.halka = {heading: 'हर पटवारी का एक *हल्का*', sub: '(पटवारी हल्का) — कुछ गाँवों का इलाका', village: 'गाँव', office: 'तहसील', officeSub: 'तहसील कार्यालय'};
    t.duties.items = [
      ['खसरा व बी-1', 'ज़मीन के रिकॉर्ड सही रखना'],
      ['गिरदावरी', 'हर मौसम का फ़सल रिकॉर्ड'],
      ['नामांतरण', 'के लिए रिपोर्ट'],
      ['सीमांकन', 'खेत की हद नापने में मदद'],
    ];
    t.ladder.steps = [
      ['पटवारी', 'हल्का'],
      ['राजस्व निरीक्षक', 'RI मंडल'],
      ['नायब तहसीलदार', 'तहसील'],
      ['तहसीलदार', 'तहसील'],
      ['SDO', 'अनुभाग'],
      ['कलेक्टर', 'ज़िला'],
    ];
    t.callout.lines = ['पटवारी *रिपोर्ट* देते हैं,', 'पर नामांतरण का *आदेश*', 'तहसीलदार देते हैं'];
    t.callout.chips = [['रिपोर्ट', 'पटवारी'], ['आदेश', 'तहसीलदार']];
    t.end.next = 'हेक्टेयर · एकड़ · बीघा';
  });

const GJ_TEXT = toGujarat(MP_TEXT, 'EP01');

const MH_TEXT = toMaharashtra(MP_TEXT, 'EP01');

const KA_TEXT = toKarnataka(MP_TEXT, 'EP01');
const NL_TEXT = toNagaland(MP_TEXT, 'EP01');
const MZ_TEXT = toMizoram(MP_TEXT, 'EP01');
const MG_TEXT = toMeghalaya(MP_TEXT, 'EP01');
const AR_TEXT = toArunachal(MP_TEXT, 'EP01');
const SK_TEXT = toSikkim(MP_TEXT, 'EP01');
const MI_TEXT = toManipur(MP_TEXT, 'EP01');
const AS_TEXT = toAssam(MP_TEXT, 'EP01');
const OD_TEXT = toOdisha(MP_TEXT, 'EP01');
const TR_TEXT = toTripura(MP_TEXT, 'EP01');
const GA_TEXT = toGoa(MP_TEXT, 'EP01');
const CG_TEXT = toChhattisgarh(MP_TEXT, 'EP01');
const JH_TEXT = toJharkhand(MP_TEXT, 'EP01');
const KL_TEXT = toKerala(MP_TEXT, 'EP01');
const WB_TEXT = toWestBengal(MP_TEXT, 'EP01');
const TS_TEXT = toTelangana(MP_TEXT, 'EP01');
const AP_TEXT = toAndhraPradesh(MP_TEXT, 'EP01');
const TN_TEXT = toTamilNadu(MP_TEXT, 'EP01');

const TEXT = {...BASE, up: UP_TEXT, br: BR_TEXT, rj: RJ_TEXT, hp: HP_TEXT, uk: UK_TEXT, mp: MP_TEXT, gj: GJ_TEXT, mh: MH_TEXT, ka: KA_TEXT, nl: NL_TEXT, mz: MZ_TEXT, mg: MG_TEXT, ar: AR_TEXT, sk: SK_TEXT, mi: MI_TEXT, as: AS_TEXT, od: OD_TEXT, tr: TR_TEXT, ga: GA_TEXT, cg: CG_TEXT, jh: JH_TEXT, kl: KL_TEXT, wb: WB_TEXT, ts: TS_TEXT, ap: AP_TEXT, tn: TN_TEXT, hr: toHaryana(BASE.hi, (t) => {
    t.title.tag = 'रेवेन्यू विभाग, हरियाणा';
  })};

const TIMING = {
  hi: makeTiming(hiAudio as AudioMeta, {end: sec(4)}),
  hr: makeTiming(hrAudio as AudioMeta, {end: sec(4)}),
  up: makeTiming(upAudio as AudioMeta, {end: sec(4)}),
  br: makeTiming(brAudio as AudioMeta, {end: sec(4)}),
  rj: makeTiming(rjAudio as AudioMeta, {end: sec(4)}),
  hp: makeTiming(hpAudio as AudioMeta, {end: sec(4)}),
  uk: makeTiming(ukAudio as AudioMeta, {end: sec(4)}),
  mp: makeTiming(mpAudio as AudioMeta, {end: sec(4)}),
  gj: makeTiming(gjAudio as AudioMeta, {end: sec(4)}),
  mh: makeTiming(mhAudio as AudioMeta, {end: sec(4)}),
  ka: makeTiming(kaAudio as AudioMeta, {end: sec(4)}),
  nl: makeTiming(nlAudio as AudioMeta, {end: sec(4)}),
  mz: makeTiming(mzAudio as AudioMeta, {end: sec(4)}),
  mg: makeTiming(mgAudio as AudioMeta, {end: sec(4)}),
  ar: makeTiming(arAudio as AudioMeta, {end: sec(4)}),
  sk: makeTiming(skAudio as AudioMeta, {end: sec(4)}),
  mi: makeTiming(miAudio as AudioMeta, {end: sec(4)}),
  as: makeTiming(asAudio as AudioMeta, {end: sec(4)}),
  od: makeTiming(odAudio as AudioMeta, {end: sec(4)}),
  tr: makeTiming(trAudio as AudioMeta, {end: sec(4)}),
  ga: makeTiming(gaAudio as AudioMeta, {end: sec(4)}),
  cg: makeTiming(cgAudio as AudioMeta, {end: sec(4)}),
  jh: makeTiming(jhAudio as AudioMeta, {end: sec(4)}),
  kl: makeTiming(klAudio as AudioMeta, {end: sec(4)}),
  wb: makeTiming(wbAudio as AudioMeta, {end: sec(4)}),
  ts: makeTiming(tsAudio as AudioMeta, {end: sec(4)}),
  ap: makeTiming(apAudio as AudioMeta, {end: sec(4)}),
  tn: makeTiming(tnAudio as AudioMeta, {end: sec(4)}),
  pa: makeTiming(paAudio as AudioMeta, {end: sec(4)}),
};
export const ep01Duration = (lang: Lang) => TIMING[lang].total;

const ICONS = [IconDoc, IconCrop, IconSwap, IconRuler];
const URL = 'My-patwari.com';

/* ---------- EP1-specific: a Patwar circle (halka) on a map ---------- */
const HalkaScene: React.FC<{duration: number; officeAt: number; t: (typeof TEXT)[Lang]['halka']}> = ({duration, officeAt, t}) => {
  const frame = useCurrentFrame();
  const inside = [
    {x: 250, y: 260},
    {x: 640, y: 220},
    {x: 720, y: 520},
    {x: 300, y: 600},
    {x: 520, y: 690},
  ];
  const outside = [
    {x: 60, y: 90}, {x: 880, y: 60}, {x: 900, y: 820}, {x: 50, y: 860}, {x: 470, y: 40},
  ];
  const circle = ease(frame, 60, 100);
  const circ = 2 * Math.PI * 400;
  const office = ease(frame, officeAt, officeAt + 20);

  return (
    <Scene duration={duration}>
      <PopWords text={t.heading} size={84} />
      <PopWords text={t.sub} size={48} weight={600} color={C.muted} delay={10} />
      <div style={{display: 'flex', justifyContent: 'center', marginTop: 40}}>
        <svg width={920} height={900} viewBox="0 0 920 900">
          {[...Array(7)].map((_, r) =>
            [...Array(7)].map((__, c) => (
              <rect
                key={`${r}-${c}`}
                x={c * 132 + 4}
                y={r * 129 + 4}
                width={124}
                height={121}
                rx={6}
                fill={(r + c) % 3 === 0 ? 'rgba(79,155,232,0.10)' : 'rgba(255,255,255,0.04)'}
                stroke="rgba(255,255,255,0.08)"
                strokeWidth={2}
                opacity={ease(frame, 4 + (r + c) * 1.5, 18 + (r + c) * 1.5)}
              />
            )),
          )}
          {outside.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r={14} fill="rgba(255,255,255,0.25)" opacity={ease(frame, 20, 35)} />
          ))}
          <circle
            cx={470}
            cy={450}
            r={400}
            fill={`rgba(242,184,75,${0.08 * circle})`}
            stroke={C.gold}
            strokeWidth={6}
            strokeDasharray={`${circ}`}
            strokeDashoffset={circ * (1 - circle)}
            transform="rotate(-90 470 450)"
          />
          {inside.map((p, i) => {
            const a = ease(frame, 18 + i * 8, 32 + i * 8);
            const ring = (frame / 30 + i * 0.3) % 1;
            return (
              <g key={i} opacity={a} transform={`translate(${p.x} ${p.y}) scale(${0.5 + a * 0.5})`}>
                <circle r={34} fill={C.amber} stroke={C.cream} strokeWidth={5} />
                <circle r={34 + 16 * ring} fill="none" stroke={C.gold} strokeWidth={3} opacity={1 - ring} />
                <text y={88} textAnchor="middle" fill={C.cream} fontSize={40} fontWeight={800}>
                  {t.village} {i + 1}
                </text>
              </g>
            );
          })}
          <g opacity={office} transform={`translate(470 430) scale(${0.6 + office * 0.4})`}>
            <rect x={-150} y={-70} width={300} height={140} rx={24} fill={C.deep} stroke={C.gold} strokeWidth={4} />
            <g transform="translate(-122 -42) scale(1.3)">
              <IconOffice size={64} color={C.gold} />
            </g>
            <text x={40} y={-6} textAnchor="middle" fill={C.cream} fontSize={36} fontWeight={800}>{t.office}</text>
            <text x={40} y={38} textAnchor="middle" fill={C.muted} fontSize={28} fontWeight={600}>{t.officeSub}</text>
          </g>
        </svg>
      </div>
    </Scene>
  );
};

export const EP01: React.FC<{lang: Lang}> = ({lang}) => {
  const t = TEXT[lang];
  const {d, cue, spoken, Voice} = TIMING[lang];
  return (
    <AbsoluteFill>
      <Background />
      <Series>
        <Series.Sequence durationInFrames={d.hook}>
          <HookScene duration={d.hook} kicker={t.hook.kicker} text={t.hook.text} />
          <Voice id="hook" />
        </Series.Sequence>
        <Series.Sequence durationInFrames={d.title}>
          <TitleScene duration={d.title} pre={t.title.pre} title={t.title.title} subtitle={t.title.subtitle} tag={t.title.tag} />
          <Voice id="title" />
        </Series.Sequence>
        <Series.Sequence durationInFrames={d.halka}>
          <HalkaScene duration={d.halka} officeAt={cue('halka', 1)} t={t.halka} />
          <Voice id="halka" />
        </Series.Sequence>
        <Series.Sequence durationInFrames={d.duties}>
          <IconListScene
            duration={d.duties}
            heading={t.duties.heading}
            starts={[1, 2, 3, 4].map((i) => cue('duties', i))}
            items={t.duties.items.map(([title, sub], i) => ({icon: ICONS[i], title, sub}))}
          />
          <Voice id="duties" />
        </Series.Sequence>
        <Series.Sequence durationInFrames={d.ladder}>
          <LadderScene
            duration={d.ladder}
            heading={t.ladder.heading}
            bottomTag={t.ladder.bottom}
            topTag={t.ladder.top}
            stagger={Math.round((spoken('ladder') - 20) / 6)}
            steps={t.ladder.steps.map(([label, note]) => ({label, note}))}
          />
          <Voice id="ladder" />
        </Series.Sequence>
        <Series.Sequence durationInFrames={d.callout}>
          <CalloutScene
            duration={d.callout}
            title={t.callout.title}
            lines={[...t.callout.lines]}
            chips={t.callout.chips.map(([a, b]) => [a, b] as [string, string])}
          />
          <Voice id="callout" />
        </Series.Sequence>
        <Series.Sequence durationInFrames={d.end}>
          <EndCard duration={d.end} nextLabel={t.end.label} next={t.end.next} nextSub={t.end.sub} follow={t.end.follow} url={URL} />
          <Voice id="end" />
        </Series.Sequence>
      </Series>
      <BrandFrame episode={1} total={12} url={URL} />
    </AbsoluteFill>
  );
};
