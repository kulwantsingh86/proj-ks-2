import React from 'react';
import {AbsoluteFill, Series} from 'remotion';
import {Background} from '../components/Background';
import {BrandFrame} from '../components/BrandFrame';
import {BarChartScene} from '../components/chart';
import {IconCrop, IconRuler, IconSwap} from '../components/icons';
import {CalloutScene, EndCard, HookScene, IconListScene, TitleScene} from '../components/scenes';
import {CountTableScene} from '../components/units';
import {AudioMeta, makeTiming, sec} from '../timing';
import type {Lang} from './EP01';
import hiAudio from './ep03.hi.audio.json';
import paAudio from './ep03.pa.audio.json';
import hrAudio from './ep03.hr.audio.json';
import upAudio from './ep03.up.audio.json';
import brAudio from './ep03.br.audio.json';
import rjAudio from './ep03.rj.audio.json';
import hpAudio from './ep03.hp.audio.json';
import ukAudio from './ep03.uk.audio.json';
import mpAudio from './ep03.mp.audio.json';
import gjAudio from './ep03.gj.audio.json';
import mhAudio from './ep03.mh.audio.json';
import kaAudio from './ep03.ka.audio.json';
import nlAudio from './ep03.nl.audio.json';
import mzAudio from './ep03.mz.audio.json';
import mgAudio from './ep03.mg.audio.json';
import arAudio from './ep03.ar.audio.json';
import skAudio from './ep03.sk.audio.json';
import miAudio from './ep03.mi.audio.json';
import asAudio from './ep03.as.audio.json';
import odAudio from './ep03.od.audio.json';
import trAudio from './ep03.tr.audio.json';
import gaAudio from './ep03.ga.audio.json';
import cgAudio from './ep03.cg.audio.json';
import jhAudio from './ep03.jh.audio.json';
import klAudio from './ep03.kl.audio.json';
import wbAudio from './ep03.wb.audio.json';
import tsAudio from './ep03.ts.audio.json';
import apAudio from './ep03.ap.audio.json';
import tnAudio from './ep03.tn.audio.json';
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

/* ---------- EP 3: बीघा हर राज्य में अलग ----------
   Figures: en.wikipedia.org/wiki/Bigha and /wiki/Measurement_of_land_in_Punjab */
const NB = ' ';
const BASE = {
  hi: {
    hook: {kicker: 'ज़मीन की जानकारी · पंजाब', text: '1 *बीघा* में कितने *वर्ग* *फ़ुट?*'},
    title: {pre: 'हर राज्य में अलग', title: 'बीघा', subtitle: 'साइज़ *अलग* क्यों?', tag: 'आसान भाषा में'},
    chart: {
      heading: '1 बीघा = कितने *वर्ग* *फ़ुट?*',
      bars: [
        {label: 'राजस्थान', sub: '(पक्का)', value: 27225},
        {label: 'पंजाब', value: 21780, hl: true},
        {label: 'बंगाल · असम', value: 14400},
        {label: 'हिमाचल', value: 8712},
        {label: 'पश्चिमी UP', sub: '(5 बिस्वा)', value: 6806},
      ],
      note: 'एक ही राज्य में भी इलाके के हिसाब से बदल सकता है',
    },
    why: {
      heading: 'फ़र्क *क्यों?*',
      items: [
        {icon: IconSwap, title: 'गिनती अलग', sub: '1 बीघा = कहीं 5, कहीं 20 बिस्वा/कट्ठे'},
        {icon: IconRuler, title: 'बिस्वा का साइज़ अलग', sub: 'इलाके के हिसाब से बदलता है'},
        {icon: IconCrop, title: 'एक राज्य, कई बीघे', sub: 'पक्का-कच्चा, पहाड़-मैदान'},
      ],
    },
    punjab: {
      heading: 'पंजाब का *हिसाब*',
      rows: [
        {unit: '1 बिस्वा', eq: '= 4 मरले', value: 1089, suffix: 'वर्ग फ़ुट'},
        {unit: '1 बीघा', eq: '= 20 बिस्वा = 4 कनाल', value: 21780, suffix: 'वर्ग फ़ुट'},
        {unit: '1 किल्ला', eq: '= 2 बीघा', value: 43560, suffix: 'वर्ग फ़ुट'},
      ],
      answer: '*2* बीघा = *1* किल्ला',
    },
    callout: {
      title: 'कौन-सा बीघा?',
      lines: ['सौदा बीघा में हो रहा है?', 'पहले पूछें — *कौन-सा* बीघा', `एरिया *sq${NB}ft* या *एकड़* में लिखवाएँ`],
      chips: [['टिप', 'बीघा का साइज़ इलाके से बदलता है']],
    },
    end: {label: 'अगला एपिसोड', next: 'जमाबंदी (फ़र्द)', sub: 'आपकी ज़मीन का रिपोर्ट कार्ड', follow: 'फ़ॉलो करें'},
  },
  pa: {
    hook: {kicker: 'ਜ਼ਮੀਨ ਦੀ ਜਾਣਕਾਰੀ · ਪੰਜਾਬ', text: '1 *ਬਿੱਘੇ* ਵਿੱਚ ਕਿੰਨੇ *ਵਰਗ* *ਫੁੱਟ?*'},
    title: {pre: 'ਹਰ ਸੂਬੇ ਵਿੱਚ ਵੱਖਰਾ', title: 'ਬਿੱਘਾ', subtitle: 'ਸਾਈਜ਼ *ਵੱਖਰਾ* ਕਿਉਂ?', tag: 'ਸੌਖੀ ਭਾਸ਼ਾ ਵਿੱਚ'},
    chart: {
      heading: '1 ਬਿੱਘਾ = ਕਿੰਨੇ *ਵਰਗ* *ਫੁੱਟ?*',
      bars: [
        {label: 'ਰਾਜਸਥਾਨ', sub: '(ਪੱਕਾ)', value: 27225},
        {label: 'ਪੰਜਾਬ', value: 21780, hl: true},
        {label: 'ਬੰਗਾਲ · ਅਸਾਮ', value: 14400},
        {label: 'ਹਿਮਾਚਲ', value: 8712},
        {label: 'ਪੱਛਮੀ UP', sub: '(5 ਬਿਸਵੇ)', value: 6806},
      ],
      note: 'ਇੱਕੋ ਸੂਬੇ ਵਿੱਚ ਵੀ ਇਲਾਕੇ ਮੁਤਾਬਕ ਬਦਲ ਸਕਦਾ ਹੈ',
    },
    why: {
      heading: 'ਫ਼ਰਕ *ਕਿਉਂ?*',
      items: [
        {icon: IconSwap, title: 'ਗਿਣਤੀ ਵੱਖਰੀ', sub: '1 ਬਿੱਘਾ = ਕਿਤੇ 5, ਕਿਤੇ 20 ਬਿਸਵੇ/ਕੱਠੇ'},
        {icon: IconRuler, title: 'ਬਿਸਵੇ ਦਾ ਸਾਈਜ਼ ਵੱਖਰਾ', sub: 'ਇਲਾਕੇ ਮੁਤਾਬਕ ਬਦਲਦਾ ਹੈ'},
        {icon: IconCrop, title: 'ਇੱਕ ਸੂਬਾ, ਕਈ ਬਿੱਘੇ', sub: 'ਪੱਕਾ-ਕੱਚਾ, ਪਹਾੜ-ਮੈਦਾਨ'},
      ],
    },
    punjab: {
      heading: 'ਪੰਜਾਬ ਦਾ *ਹਿਸਾਬ*',
      rows: [
        {unit: '1 ਬਿਸਵਾ', eq: '= 4 ਮਰਲੇ', value: 1089, suffix: 'ਵਰਗ ਫੁੱਟ'},
        {unit: '1 ਬਿੱਘਾ', eq: '= 20 ਬਿਸਵੇ = 4 ਕਨਾਲ', value: 21780, suffix: 'ਵਰਗ ਫੁੱਟ'},
        {unit: '1 ਕਿੱਲਾ', eq: '= 2 ਬਿੱਘੇ', value: 43560, suffix: 'ਵਰਗ ਫੁੱਟ'},
      ],
      answer: '*2* ਬਿੱਘੇ = *1* ਕਿੱਲਾ',
    },
    callout: {
      title: 'ਕਿਹੜਾ ਬਿੱਘਾ?',
      lines: ['ਸੌਦਾ ਬਿੱਘਿਆਂ ਵਿੱਚ ਹੋ ਰਿਹਾ ਹੈ?', 'ਪਹਿਲਾਂ ਪੁੱਛੋ — *ਕਿਹੜਾ* ਬਿੱਘਾ', 'ਰਕਬਾ *sq ft* ਜਾਂ *ਏਕੜ*', 'ਵਿੱਚ ਲਿਖਵਾਓ'],
      lineSize: 58,
      chips: [['ਟਿੱਪ', 'ਬਿੱਘੇ ਦਾ ਸਾਈਜ਼ ਇਲਾਕੇ ਨਾਲ ਬਦਲਦਾ ਹੈ']],
    },
    end: {label: 'ਅਗਲਾ ਐਪੀਸੋਡ', next: 'ਜਮ੍ਹਾਂਬੰਦੀ (ਫ਼ਰਦ)', sub: 'ਤੁਹਾਡੀ ਜ਼ਮੀਨ ਦਾ ਰਿਪੋਰਟ ਕਾਰਡ', follow: 'ਫ਼ਾਲੋ ਕਰੋ'},
  },
};

const UP_TEXT = toUP(BASE.hi, (t) => {
    t.chart.bars = [
      {label: 'राजस्थान', sub: '(पक्का)', value: 27225},
      {label: 'पूर्वी UP', sub: '(20 बिस्वा)', value: 27225, hl: true},
      {label: 'पंजाब', value: 21780},
      {label: 'बंगाल · असम', value: 14400},
      {label: 'पश्चिमी UP', sub: '(5 बिस्वा)', value: 6806, hl: true},
    ];
    t.punjab.heading = 'उत्तर प्रदेश का *हिसाब*';
    t.punjab.rows = [
      {unit: '1 बिस्वा', eq: '= 20 बिस्वांसी', value: 1361.25, decimals: 2, suffix: 'वर्ग फ़ुट'},
      {unit: 'पूर्वी UP बीघा', eq: '= 20 बिस्वा', value: 27225, suffix: 'वर्ग फ़ुट'},
      {unit: 'पश्चिमी UP बीघा', eq: '≈ 5 बिस्वा', value: 6806.25, decimals: 2, suffix: 'वर्ग फ़ुट'},
    ];
    t.punjab.answer = 'पश्चिम के *4* बीघे ≈ पूरब का *1*';
    t.why.items[2] = {...t.why.items[2], sub: 'जैसे पूर्वी और पश्चिमी UP'};
    t.callout.lines = ['सौदा बीघा में हो रहा है?', 'पहले पूछें — *कौन-सा* बीघा', 'एरिया *sq\u00a0ft* या *हेक्टेयर* में लिखवाएँ'];
    t.callout.chips = [['टिप', 'खतौनी में रकबा हेक्टेयर में देखें']];
    t.end.next = 'खतौनी';
    t.end.sub = 'आपकी ज़मीन का अधिकार-अभिलेख';
  });

const BR_TEXT = toBihar(BASE.hi, (t) => {
    t.chart.bars = [
      {label: 'राजस्थान', sub: '(पक्का)', value: 27225},
      {label: 'बिहार', sub: '(20 कट्ठा)', value: 27225, hl: true},
      {label: 'पंजाब', value: 21780},
      {label: 'बंगाल · असम', value: 14400},
      {label: 'हिमाचल', value: 8712},
    ];
    t.punjab.heading = 'बिहार का *हिसाब*';
    t.punjab.rows = [
      {unit: '1 कट्ठा', eq: '= 20 धुर', value: 1361.25, decimals: 2, suffix: 'वर्ग फ़ुट'},
      {unit: '1 बीघा', eq: '= 20 कट्ठा', value: 27225, suffix: 'वर्ग फ़ुट'},
      {unit: '1 एकड़', eq: '= 100 डिसमिल', value: 43560, suffix: 'वर्ग फ़ुट'},
    ];
    t.punjab.answer = '1 बीघा = *62.5* डिसमिल';
    t.why.items[0] = {...t.why.items[0], sub: '1 बीघा = कहीं 5, कहीं 20 कट्ठे/बिस्वा'};
    t.why.items[1] = {...t.why.items[1], title: 'कट्ठे का साइज़ अलग'};
    t.why.items[2] = {...t.why.items[2], sub: 'जैसे बिहार के अलग-अलग इलाके'};
    t.callout.lines = ['सौदा बीघा-कट्ठे में?', 'पहले पूछें — *कौन-सा* कट्ठा', 'एरिया *sq ft* या *डिसमिल* में लिखवाएँ'];
    t.callout.chips = [['टिप', 'जमाबंदी में रकबा एकड़-डिसमिल में']];
    t.end.next = 'जमाबंदी';
    t.end.sub = 'आपकी ज़मीन का रजिस्टर';
  });

const RJ_TEXT = toRajasthan(BASE.hi, (t) => {
    t.chart.bars = [
      {label: 'राजस्थान', sub: '(पक्का)', value: 27225, hl: true},
      {label: 'पंजाब', value: 21780},
      {label: 'राजस्थान', sub: '(कच्चा)', value: 17424, hl: true},
      {label: 'बंगाल · असम', value: 14400},
      {label: 'हिमाचल', value: 8712},
    ];
    t.punjab.heading = 'राजस्थान का *हिसाब*';
    t.punjab.rows = [
      {unit: '1 बिस्वा', eq: '= 20 बिस्वांसी', value: 1361.25, decimals: 2, suffix: 'वर्ग फ़ुट'},
      {unit: 'पक्का बीघा', eq: '= 20 बिस्वा', value: 27225, suffix: 'वर्ग फ़ुट'},
      {unit: 'कच्चा बीघा', eq: '≈ पक्के का 2/3', value: 17424, suffix: 'वर्ग फ़ुट'},
    ];
    t.punjab.answer = 'कच्चा ≈ पक्के का *2/3*';
    t.why.items[2] = {...t.why.items[2], sub: 'जैसे पूर्वी और पश्चिमी राजस्थान'};
    t.callout.lines = ['सौदा बीघा में हो रहा है?', 'पहले पूछें — *पक्का* या *कच्चा*', 'एरिया *sq ft* या *हेक्टेयर* में लिखवाएँ'];
    t.callout.chips = [['टिप', 'जमाबंदी में रकबा हेक्टेयर में देखें']];
    t.end.next = 'जमाबंदी';
    t.end.sub = 'आपकी ज़मीन का सालाना रजिस्टर';
  });

const HP_TEXT = toHimachal(BASE.hi, (t) => {
    t.chart.bars = [
      {label: 'राजस्थान', sub: '(पक्का)', value: 27225},
      {label: 'पंजाब', value: 21780},
      {label: 'राजस्थान', sub: '(कच्चा)', value: 17424},
      {label: 'बंगाल · असम', value: 14400},
      {label: 'हिमाचल', value: 8712, hl: true},
    ];
    t.punjab.heading = 'हिमाचल का *हिसाब*';
    t.punjab.rows = [
      {unit: '1 बिस्वा', eq: '= 20 बिस्वांसी', value: 435.6, decimals: 1, suffix: 'वर्ग फ़ुट'},
      {unit: '1 बीघा', eq: '= 20 बिस्वा', value: 8712, suffix: 'वर्ग फ़ुट'},
      {unit: '1 एकड़', eq: '= 5 बीघा', value: 43560, suffix: 'वर्ग फ़ुट'},
    ];
    t.punjab.answer = '1 हेक्टेयर ≈ *12.35* बीघा';
    t.why.items[2] = {...t.why.items[2], sub: 'हिमाचल में बीघा भी, कनाल-मरला भी'};
    t.callout.lines = ['सौदा बीघा में हो रहा है?', 'पहले पूछें — *किस राज्य* का बीघा', 'एरिया *sq ft* या *हेक्टेयर* में लिखवाएँ'];
    t.callout.chips = [['टिप', 'जमाबंदी का रकबा ज़रूर मिलाएँ']];
    t.end.next = 'जमाबंदी';
    t.end.sub = 'ज़मीन का अधिकार-अभिलेख';
  });

const UK_TEXT = toUttarakhand(UP_TEXT, (t) => {
    t.chart.bars = [
      {label: 'राजस्थान', sub: '(पक्का)', value: 27225},
      {label: 'पंजाब', value: 21780},
      {label: 'बंगाल · असम', value: 14400},
      {label: 'हिमाचल', value: 8712},
      {label: 'उत्तराखंड', sub: '(1 नाली)', value: 2160, hl: true},
    ];
    t.punjab.heading = 'उत्तराखंड का *हिसाब*';
    t.punjab.rows = [
      {unit: '1 मुट्ठी', eq: '= 1/16 नाली', value: 135, suffix: 'वर्ग फ़ुट'},
      {unit: '1 नाली', eq: '= 16 मुट्ठी', value: 2160, suffix: 'वर्ग फ़ुट'},
      {unit: '1 हेक्टेयर', eq: '≈ 50 नाली', value: 107639, suffix: 'वर्ग फ़ुट'},
    ];
    t.punjab.answer = '1 एकड़ ≈ *20* नाली';
    t.why.items[2] = {...t.why.items[2], sub: 'पहाड़ में नाली, मैदान में बीघा'};
    t.callout.lines = ['सौदा बीघा या नाली में?', 'पहले पूछें — *कौन-सा* हिसाब', 'एरिया *sq ft* या *हेक्टेयर* में लिखवाएँ'];
  });

const MP_TEXT = toMadhyaPradesh(RJ_TEXT, (t) => {
    t.chart.bars = [
      {label: 'राजस्थान', sub: '(पक्का)', value: 27225},
      {label: 'पंजाब', value: 21780},
      {label: 'बंगाल · असम', value: 14400},
      {label: 'मध्यप्रदेश', sub: '(कई जगह)', value: 12000, hl: true},
      {label: 'हिमाचल', value: 8712},
    ];
    t.punjab.heading = 'मध्यप्रदेश का *हिसाब*';
    t.punjab.rows = [
      {unit: '1 कट्ठा', eq: '≈ 1/20 बीघा', value: 600, suffix: 'वर्ग फ़ुट'},
      {unit: '1 बीघा', eq: '= 20 कट्ठा', value: 12000, suffix: 'वर्ग फ़ुट'},
      {unit: '1 हेक्टेयर', eq: '≈ 9 बीघा', value: 107639, suffix: 'वर्ग फ़ुट'},
    ];
    t.punjab.answer = '1 हेक्टेयर ≈ *9* बीघा';
    t.why.items[2] = {...t.why.items[2], sub: 'जैसे MP के अलग-अलग इलाके'};
    t.callout.lines = ['सौदा बीघा में हो रहा है?', 'पहले पूछें — *कितने sq ft* का', 'एरिया *sq ft* या *हेक्टेयर* में लिखवाएँ'];
    t.callout.chips = [['टिप', 'खसरे में रकबा हेक्टेयर में देखें']];
    t.end.next = 'खसरा · बी-1';
    t.end.sub = 'आपकी ज़मीन का रिकॉर्ड';
  });

const GJ_TEXT = toGujarat(MP_TEXT, 'EP03');

const MH_TEXT = toMaharashtra(MP_TEXT, 'EP03');

const KA_TEXT = toKarnataka(MP_TEXT, 'EP03');
const NL_TEXT = toNagaland(MP_TEXT, 'EP03');
const MZ_TEXT = toMizoram(MP_TEXT, 'EP03');
const MG_TEXT = toMeghalaya(MP_TEXT, 'EP03');
const AR_TEXT = toArunachal(MP_TEXT, 'EP03');
const SK_TEXT = toSikkim(MP_TEXT, 'EP03');
const MI_TEXT = toManipur(MP_TEXT, 'EP03');
const AS_TEXT = toAssam(MP_TEXT, 'EP03');
const OD_TEXT = toOdisha(MP_TEXT, 'EP03');
const TR_TEXT = toTripura(MP_TEXT, 'EP03');
const GA_TEXT = toGoa(MP_TEXT, 'EP03');
const CG_TEXT = toChhattisgarh(MP_TEXT, 'EP03');
const JH_TEXT = toJharkhand(MP_TEXT, 'EP03');
const KL_TEXT = toKerala(MP_TEXT, 'EP03');
const WB_TEXT = toWestBengal(MP_TEXT, 'EP03');
const TS_TEXT = toTelangana(MP_TEXT, 'EP03');
const AP_TEXT = toAndhraPradesh(MP_TEXT, 'EP03');
const TN_TEXT = toTamilNadu(MP_TEXT, 'EP03');

const TEXT = {...BASE, up: UP_TEXT, br: BR_TEXT, rj: RJ_TEXT, hp: HP_TEXT, uk: UK_TEXT, mp: MP_TEXT, gj: GJ_TEXT, mh: MH_TEXT, ka: KA_TEXT, nl: NL_TEXT, mz: MZ_TEXT, mg: MG_TEXT, ar: AR_TEXT, sk: SK_TEXT, mi: MI_TEXT, as: AS_TEXT, od: OD_TEXT, tr: TR_TEXT, ga: GA_TEXT, cg: CG_TEXT, jh: JH_TEXT, kl: KL_TEXT, wb: WB_TEXT, ts: TS_TEXT, ap: AP_TEXT, tn: TN_TEXT, hr: toHaryana(BASE.hi, (t) => {
    t.chart.bars = t.chart.bars.map((b: {label: string}) => (b.label === 'पंजाब' ? {...b, hl: false} : b));
    t.punjab.heading = 'हरियाणा का *हिसाब*';
    t.punjab.rows = [
      {unit: '1 मरला', eq: 'रिकॉर्ड की सबसे छोटी इकाई', value: 272.25, decimals: 2, suffix: 'वर्ग फ़ुट'},
      {unit: '1 कनाल', eq: '= 20 मरले', value: 5445, suffix: 'वर्ग फ़ुट'},
      {unit: '1 एकड़', eq: '= 8 कनाल', value: 43560, suffix: 'वर्ग फ़ुट'},
    ];
    t.punjab.answer = '*8* कनाल = *1* एकड़';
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
export const ep03Duration = (lang: Lang) => TIMING[lang].total;

const URL = 'My-patwari.com';

export const EP03: React.FC<{lang: Lang}> = ({lang}) => {
  const t = TEXT[lang];
  const {d, cue, spoken, Voice} = TIMING[lang];

  // chart: one sentence per bar. why: sentence 0 is the question, 1-3 the reasons.
  // punjab: sentence 0 is the intro, 1-3 the rows; "2 bigha = 1 killa" is the last sentence.
  const chartStarts = [0, 1, 2, 3, 4].map((i) => cue('chart', i) + (i === 0 ? 4 : 0));
  const whyStarts = [1, 2, 3].map((i) => cue('why', i));
  const pStarts = [1, 2, 3].map((i) => cue('punjab', i));
  const answerAt = Math.round(pStarts[2] + (8 + spoken('punjab') - pStarts[2]) * 0.4);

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
        <Series.Sequence durationInFrames={d.chart}>
          <BarChartScene duration={d.chart} heading={t.chart.heading} unit="sq ft" bars={t.chart.bars} starts={chartStarts} note={t.chart.note} />
          <Voice id="chart" />
        </Series.Sequence>
        <Series.Sequence durationInFrames={d.why}>
          <IconListScene duration={d.why} heading={t.why.heading} items={t.why.items} starts={whyStarts} />
          <Voice id="why" />
        </Series.Sequence>
        <Series.Sequence durationInFrames={d.punjab}>
          <CountTableScene
            duration={d.punjab}
            heading={t.punjab.heading}
            rows={t.punjab.rows}
            starts={pStarts}
            answer={t.punjab.answer}
            answerAt={answerAt}
          />
          <Voice id="punjab" />
        </Series.Sequence>
        <Series.Sequence durationInFrames={d.callout}>
          <CalloutScene
            duration={d.callout}
            title={t.callout.title}
            lines={t.callout.lines}
            chips={t.callout.chips.map(([a, b]) => [a, b] as [string, string])}
            lineSize={'lineSize' in t.callout ? t.callout.lineSize : 64}
          />
          <Voice id="callout" />
        </Series.Sequence>
        <Series.Sequence durationInFrames={d.end}>
          <EndCard duration={d.end} nextLabel={t.end.label} next={t.end.next} nextSub={t.end.sub} follow={t.end.follow} url={URL} />
          <Voice id="end" />
        </Series.Sequence>
      </Series>
      <BrandFrame episode={3} total={12} url={URL} />
    </AbsoluteFill>
  );
};
