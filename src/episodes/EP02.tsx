import React from 'react';
import {AbsoluteFill, Series} from 'remotion';
import {Background} from '../components/Background';
import {BrandFrame} from '../components/BrandFrame';
import {CalloutScene, EndCard, HookScene, TitleScene} from '../components/scenes';
import {CountTableScene, UnitBuildScene} from '../components/units';
import {AudioMeta, makeTiming, sec} from '../timing';
import type {Lang} from './EP01';
import hiAudio from './ep02.hi.audio.json';
import paAudio from './ep02.pa.audio.json';
import hrAudio from './ep02.hr.audio.json';
import upAudio from './ep02.up.audio.json';
import brAudio from './ep02.br.audio.json';
import rjAudio from './ep02.rj.audio.json';
import hpAudio from './ep02.hp.audio.json';
import ukAudio from './ep02.uk.audio.json';
import mpAudio from './ep02.mp.audio.json';
import gjAudio from './ep02.gj.audio.json';
import mhAudio from './ep02.mh.audio.json';
import kaAudio from './ep02.ka.audio.json';
import nlAudio from './ep02.nl.audio.json';
import mzAudio from './ep02.mz.audio.json';
import mgAudio from './ep02.mg.audio.json';
import arAudio from './ep02.ar.audio.json';
import skAudio from './ep02.sk.audio.json';
import miAudio from './ep02.mi.audio.json';
import asAudio from './ep02.as.audio.json';
import odAudio from './ep02.od.audio.json';
import trAudio from './ep02.tr.audio.json';
import gaAudio from './ep02.ga.audio.json';
import cgAudio from './ep02.cg.audio.json';
import jhAudio from './ep02.jh.audio.json';
import klAudio from './ep02.kl.audio.json';
import wbAudio from './ep02.wb.audio.json';
import tsAudio from './ep02.ts.audio.json';
import apAudio from './ep02.ap.audio.json';
import tnAudio from './ep02.tn.audio.json';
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

/* ---------- EP 2: मरला · कनाल · किल्ला ---------- */
const BASE = {
  hi: {
    hook: {kicker: 'ज़मीन की जानकारी · पंजाब', text: '1 *किल्ला* में कितने *मरले* होते हैं?'},
    title: {pre: 'ज़मीन नापने की', title: 'इकाइयाँ', subtitle: '*मरला* · *कनाल* · *किल्ला*', tag: 'आसान भाषा में'},
    build: {
      heading: 'करम से *किल्ला* तक',
      intro: {name: '1 करम', value: '= 5.5 फ़ुट (लंबाई)'},
      steps: [
        {name: '1 सरसाही', eq: '= करम × करम', value: '30.25 sq ft', cols: 1, rows: 1},
        {name: '1 मरला', eq: '= 9 सरसाही', value: '272.25 sq ft', cols: 3, rows: 3},
        {name: '1 कनाल', eq: '= 20 मरले', value: '5,445 sq ft', cols: 5, rows: 4},
        {name: '1 किल्ला', eq: '= 8 कनाल', value: '43,560 sq ft · 1 एकड़', cols: 4, rows: 2},
      ],
    },
    table: {
      heading: 'वर्ग फ़ुट में *हिसाब*',
      rows: [
        {unit: '1 मरला', eq: '9 सरसाही', value: 272.25, decimals: 2, suffix: 'वर्ग फ़ुट'},
        {unit: '1 कनाल', eq: '20 मरले', value: 5445, suffix: 'वर्ग फ़ुट'},
        {unit: '1 किल्ला', eq: '8 कनाल = 1 एकड़', value: 43560, suffix: 'वर्ग फ़ुट'},
      ],
      answer: '1 किल्ला = *160* मरले',
    },
    callout: {
      title: 'शहर का मरला अलग!',
      lines: ['रिकॉर्ड में 1 मरला = *272.25* sq ft', 'पर कई शहरों में डीलर गिनते हैं', '*225* या *250* sq ft'],
      chips: [['टिप', 'सौदे में साइज़ sq ft में लिखवाएँ']],
    },
    end: {label: 'अगला एपिसोड', next: 'बीघा हर राज्य में अलग?', sub: 'क्यों और कितना', follow: 'फ़ॉलो करें'},
  },
  pa: {
    hook: {kicker: 'ਜ਼ਮੀਨ ਦੀ ਜਾਣਕਾਰੀ · ਪੰਜਾਬ', text: '1 *ਕਿੱਲੇ* ਵਿੱਚ ਕਿੰਨੇ *ਮਰਲੇ* ਹੁੰਦੇ ਹਨ?'},
    title: {pre: 'ਜ਼ਮੀਨ ਮਿਣਨ ਦੀਆਂ', title: 'ਇਕਾਈਆਂ', subtitle: '*ਮਰਲਾ* · *ਕਨਾਲ* · *ਕਿੱਲਾ*', tag: 'ਸੌਖੀ ਭਾਸ਼ਾ ਵਿੱਚ'},
    build: {
      heading: 'ਕਰਮ ਤੋਂ *ਕਿੱਲੇ* ਤੱਕ',
      intro: {name: '1 ਕਰਮ', value: '= 5.5 ਫੁੱਟ (ਲੰਬਾਈ)'},
      steps: [
        {name: '1 ਸਰਸਾਹੀ', eq: '= ਕਰਮ × ਕਰਮ', value: '30.25 sq ft', cols: 1, rows: 1},
        {name: '1 ਮਰਲਾ', eq: '= 9 ਸਰਸਾਹੀਆਂ', value: '272.25 sq ft', cols: 3, rows: 3},
        {name: '1 ਕਨਾਲ', eq: '= 20 ਮਰਲੇ', value: '5,445 sq ft', cols: 5, rows: 4},
        {name: '1 ਕਿੱਲਾ', eq: '= 8 ਕਨਾਲ', value: '43,560 sq ft · 1 ਏਕੜ', cols: 4, rows: 2},
      ],
    },
    table: {
      heading: 'ਵਰਗ ਫੁੱਟ ਵਿੱਚ *ਹਿਸਾਬ*',
      rows: [
        {unit: '1 ਮਰਲਾ', eq: '9 ਸਰਸਾਹੀਆਂ', value: 272.25, decimals: 2, suffix: 'ਵਰਗ ਫੁੱਟ'},
        {unit: '1 ਕਨਾਲ', eq: '20 ਮਰਲੇ', value: 5445, suffix: 'ਵਰਗ ਫੁੱਟ'},
        {unit: '1 ਕਿੱਲਾ', eq: '8 ਕਨਾਲ = 1 ਏਕੜ', value: 43560, suffix: 'ਵਰਗ ਫੁੱਟ'},
      ],
      answer: '1 ਕਿੱਲਾ = *160* ਮਰਲੇ',
    },
    callout: {
      title: 'ਸ਼ਹਿਰ ਦਾ ਮਰਲਾ ਵੱਖਰਾ!',
      lines: ['ਰਿਕਾਰਡ ਵਿੱਚ 1 ਮਰਲਾ', '= *272.25* sq ft', 'ਪਰ ਕਈ ਸ਼ਹਿਰਾਂ ਵਿੱਚ ਡੀਲਰ', 'ਗਿਣਦੇ ਹਨ *225* ਜਾਂ *250* sq ft'],
      lineSize: 56,
      chips: [['ਟਿੱਪ', 'ਸੌਦੇ ਵਿੱਚ ਸਾਈਜ਼ sq ft ਵਿੱਚ ਲਿਖਵਾਓ']],
    },
    end: {label: 'ਅਗਲਾ ਐਪੀਸੋਡ', next: 'ਬਿੱਘਾ ਹਰ ਸੂਬੇ ਵਿੱਚ ਵੱਖਰਾ?', sub: 'ਕਿਉਂ ਤੇ ਕਿੰਨਾ', follow: 'ਫ਼ਾਲੋ ਕਰੋ'},
  },
};

const UP_TEXT = toUP(BASE.hi, (t) => {
    t.hook.text = '1 *बीघा* में कितने *बिस्वा* होते हैं?';
    t.title.subtitle = '*बिस्वांसी* · *बिस्वा* · *बीघा*';
    t.build = {
      heading: 'बिस्वांसी से *हेक्टेयर* तक',
      intro: {name: '1 पक्का बीघा', value: '= 165 ft × 165 ft'},
      ruler: '← 165 ft →',
      steps: [
        {name: '1 बिस्वांसी', eq: '= 1/20 बिस्वा', value: '≈ 68 sq ft', cols: 1, rows: 1},
        {name: '1 बिस्वा', eq: '= 20 बिस्वांसी', value: '1,361.25 sq ft', cols: 5, rows: 4},
        {name: '1 बीघा', eq: '= 20 बिस्वा', value: '27,225 sq ft · पक्का', cols: 5, rows: 4},
        {name: '1 हेक्टेयर', eq: '≈ 4 बीघा', value: '1,07,639 sq ft', cols: 4, rows: 1},
      ],
    };
    t.table = {
      heading: 'वर्ग फ़ुट में *हिसाब*',
      rows: [
        {unit: '1 बिस्वा', eq: '20 बिस्वांसी', value: 1361.25, decimals: 2, suffix: 'वर्ग फ़ुट'},
        {unit: '1 बीघा', eq: '20 बिस्वा · पक्का', value: 27225, suffix: 'वर्ग फ़ुट'},
        {unit: '1 हेक्टेयर', eq: '≈ 3.95 पक्का बीघा', value: 107639, suffix: 'वर्ग फ़ुट'},
      ],
      answer: '1 बीघा = *400* बिस्वांसी',
    };
    t.callout = {
      title: 'पश्चिमी UP में अलग!',
      lines: ['पूर्वी UP: 1 बीघा = *20* बिस्वा', 'पश्चिमी UP: कई जगह *5* बिस्वा', 'का बीघा ≈ *6,806* sq\u00a0ft'],
      chips: [['टिप', 'खतौनी में रकबा हेक्टेयर में होता है']],
    };
    t.end.next = 'बीघा हर राज्य में अलग?';
  });

const BR_TEXT = toBihar(BASE.hi, (t) => {
    t.hook.text = '1 *बीघा* में कितने *कट्ठे* होते हैं?';
    t.title.subtitle = '*धुर* · *कट्ठा* · *बीघा*';
    t.build = {
      heading: 'धुर से *एकड़* तक',
      intro: {name: '1 बीघा', value: '= 165 ft × 165 ft'},
      ruler: '← 165 ft →',
      steps: [
        {name: '1 धुर', eq: '= 1/20 कट्ठा', value: '≈ 68 sq ft', cols: 1, rows: 1},
        {name: '1 कट्ठा', eq: '= 20 धुर', value: '1,361.25 sq ft', cols: 5, rows: 4},
        {name: '1 बीघा', eq: '= 20 कट्ठा', value: '27,225 sq ft', cols: 5, rows: 4},
        {name: '1 एकड़', eq: '= 100 डिसमिल', value: '43,560 sq ft', cols: 10, rows: 10},
      ],
    };
    t.table = {
      heading: 'वर्ग फ़ुट में *हिसाब*',
      rows: [
        {unit: '1 कट्ठा', eq: '20 धुर', value: 1361.25, decimals: 2, suffix: 'वर्ग फ़ुट'},
        {unit: '1 बीघा', eq: '20 कट्ठा', value: 27225, suffix: 'वर्ग फ़ुट'},
        {unit: '1 एकड़', eq: '100 डिसमिल', value: 43560, suffix: 'वर्ग फ़ुट'},
      ],
      answer: '1 बीघा = *400* धुर',
    };
    t.callout = {
      title: 'हर इलाके में अलग!',
      lines: ['पटना: 1 कट्ठा ≈ *1,361* sq ft', 'कई इलाकों में *अलग* साइज़', 'जमाबंदी: *एकड़-डिसमिल* में'],
      chips: [['टिप', 'सौदे में रकबा डिसमिल में लिखवाएँ']],
    };
    t.end.next = 'बीघा हर राज्य में अलग?';
  });

const RJ_TEXT = toRajasthan(BASE.hi, (t) => {
    t.hook.text = '1 *बीघा* में कितने *बिस्वा* होते हैं?';
    t.title.subtitle = '*बिस्वांसी* · *बिस्वा* · *बीघा*';
    t.build = {
      heading: 'बिस्वांसी से *हेक्टेयर* तक',
      intro: {name: '1 पक्का बीघा', value: '= 165 ft × 165 ft'},
      ruler: '← 165 ft →',
      steps: [
        {name: '1 बिस्वांसी', eq: '= 1/20 बिस्वा', value: '≈ 68 sq ft', cols: 1, rows: 1},
        {name: '1 बिस्वा', eq: '= 20 बिस्वांसी', value: '1,361.25 sq ft', cols: 5, rows: 4},
        {name: '1 बीघा', eq: '= 20 बिस्वा', value: '27,225 sq ft · पक्का', cols: 5, rows: 4},
        {name: '1 हेक्टेयर', eq: '≈ 4 बीघा', value: '1,07,639 sq ft', cols: 4, rows: 1},
      ],
    };
    t.table = {
      heading: 'वर्ग फ़ुट में *हिसाब*',
      rows: [
        {unit: '1 बिस्वा', eq: '20 बिस्वांसी', value: 1361.25, decimals: 2, suffix: 'वर्ग फ़ुट'},
        {unit: '1 बीघा', eq: '20 बिस्वा · पक्का', value: 27225, suffix: 'वर्ग फ़ुट'},
        {unit: '1 हेक्टेयर', eq: '≈ 3.95 पक्का बीघा', value: 107639, suffix: 'वर्ग फ़ुट'},
      ],
      answer: '1 बीघा = *400* बिस्वांसी',
    };
    t.callout = {
      title: 'कच्चा बीघा अलग!',
      lines: ['पक्का बीघा = *27,225* sq ft', 'पश्चिम में कई जगह *कच्चा* बीघा', 'जो पक्के से *छोटा* होता है'],
      chips: [['टिप', 'जमाबंदी में रकबा हेक्टेयर में देखें']],
    };
    t.end.next = 'बीघा हर राज्य में अलग?';
  });

const HP_TEXT = toHimachal(BASE.hi, (t) => {
    t.hook.text = '1 *बीघा* में कितने *बिस्वा* होते हैं?';
    t.title.subtitle = '*बिस्वांसी* · *बिस्वा* · *बीघा*';
    t.build = {
      heading: 'बिस्वांसी से *एकड़* तक',
      intro: {name: '1 बीघा', value: '≈ 93 ft × 93 ft'},
      ruler: '← 93 ft →',
      steps: [
        {name: '1 बिस्वांसी', eq: '= 1/20 बिस्वा', value: '≈ 22 sq ft', cols: 1, rows: 1},
        {name: '1 बिस्वा', eq: '= 20 बिस्वांसी', value: '435.6 sq ft', cols: 5, rows: 4},
        {name: '1 बीघा', eq: '= 20 बिस्वा', value: '8,712 sq ft', cols: 5, rows: 4},
        {name: '1 एकड़', eq: '= 5 बीघा', value: '43,560 sq ft', cols: 5, rows: 1},
      ],
    };
    t.table = {
      heading: 'वर्ग फ़ुट में *हिसाब*',
      rows: [
        {unit: '1 बिस्वा', eq: '20 बिस्वांसी', value: 435.6, decimals: 1, suffix: 'वर्ग फ़ुट'},
        {unit: '1 बीघा', eq: '20 बिस्वा', value: 8712, suffix: 'वर्ग फ़ुट'},
        {unit: '1 एकड़', eq: '5 बीघा', value: 43560, suffix: 'वर्ग फ़ुट'},
      ],
      answer: '1 बीघा = *400* बिस्वांसी',
    };
    t.callout = {
      title: 'हिमाचल का बीघा छोटा!',
      lines: ['1 बीघा = *8,712* sq ft', 'पंजाब, राजस्थान से *छोटा*', 'कहीं-कहीं *कनाल-मरला* भी'],
      chips: [['टिप', 'रकबा जमाबंदी से मिलाएँ']],
    };
    t.end.next = 'बीघा हर राज्य में अलग?';
  });

const UK_TEXT = toUttarakhand(UP_TEXT, (t) => {
    t.hook.text = '1 *नाली* में कितनी *मुट्ठी*?';
    t.title.subtitle = '*मुट्ठी* · *नाली* · *एकड़*';
    t.build = {
      heading: 'मुट्ठी से *एकड़* तक',
      intro: {name: '1 नाली', value: '= 240 वर्ग गज़'},
      ruler: '← पहाड़ की इकाई →',
      steps: [
        {name: '1 मुट्ठी', eq: '= 1/16 नाली', value: '≈ 135 sq ft', cols: 1, rows: 1},
        {name: '1 नाली', eq: '= 16 मुट्ठी', value: '2,160 sq ft', cols: 4, rows: 4},
        {name: '1 नाली', eq: '= 240 वर्ग गज़', value: '≈ 200 वर्ग मी.', cols: 4, rows: 4},
        {name: '1 एकड़', eq: '≈ 20 नाली', value: '43,560 sq ft', cols: 5, rows: 4},
      ],
    };
    t.table = {
      heading: 'वर्ग फ़ुट में *हिसाब*',
      rows: [
        {unit: '1 मुट्ठी', eq: '1/16 नाली', value: 135, suffix: 'वर्ग फ़ुट'},
        {unit: '1 नाली', eq: '16 मुट्ठी', value: 2160, suffix: 'वर्ग फ़ुट'},
        {unit: '1 एकड़', eq: '≈ 20 नाली', value: 43560, suffix: 'वर्ग फ़ुट'},
      ],
      answer: '1 नाली = *16* मुट्ठी',
    };
    t.callout = {
      title: 'मैदान में बीघा भी!',
      lines: ['पहाड़: *नाली* और मुट्ठी', 'मैदान: *बीघा* और बिस्वा भी', 'बीघे का साइज़ *इलाके* से बदलता'],
      chips: [['टिप', 'खतौनी में रकबा हेक्टेयर में होता है']],
    };
    t.end.next = 'बीघा हर राज्य में अलग?';
  });

const MP_TEXT = toMadhyaPradesh(RJ_TEXT, (t) => {
    t.hook.text = '1 *हेक्टेयर* में कितने *एकड़*?';
    t.title.subtitle = '*हेक्टेयर* · *एकड़* · *बीघा*';
    t.build = {
      heading: 'हेक्टेयर से *बीघा* तक',
      intro: {name: 'खसरे में रकबा', value: 'हेक्टेयर में'},
      ruler: '← 100 मीटर →',
      steps: [
        {name: '1 हेक्टेयर', eq: '= 10,000 वर्ग मी.', value: '1,07,639 sq ft', cols: 1, rows: 1},
        {name: 'खेत 100 मी × 100 मी', eq: '= 1 हेक्टेयर', value: '10,000 वर्ग मी.', cols: 4, rows: 4},
        {name: '1 हेक्टेयर', eq: '≈ 2.47 एकड़', value: '1 एकड़ = 43,560 sq ft', cols: 5, rows: 2},
        {name: '1 बीघा', eq: 'इलाके से बदलता', value: 'कई जगह ≈ 12,000 sq ft', cols: 3, rows: 1},
      ],
    };
    t.table = {
      heading: 'वर्ग फ़ुट में *हिसाब*',
      rows: [
        {unit: '1 एकड़', eq: '≈ 0.405 हेक्टेयर', value: 43560, suffix: 'वर्ग फ़ुट'},
        {unit: '1 हेक्टेयर', eq: '≈ 2.47 एकड़', value: 107639, suffix: 'वर्ग फ़ुट'},
        {unit: '1 बीघा', eq: '20 कट्ठा · कई जगह', value: 12000, suffix: 'वर्ग फ़ुट'},
      ],
      answer: '1 हेक्टेयर ≈ *2.47* एकड़',
    };
    t.callout = {
      title: 'बीघा एक जैसा नहीं!',
      lines: ['खसरे में रकबा = *हेक्टेयर*', 'बीघे का साइज़ *इलाके* से बदलता', 'सौदा *sq ft* में लिखवाएँ'],
      chips: [['टिप', 'रकबा खसरे से मिलाएँ']],
    };
    t.end.next = 'बीघा हर राज्य में अलग?';
  });

const GJ_TEXT = toGujarat(MP_TEXT, 'EP02');

const MH_TEXT = toMaharashtra(MP_TEXT, 'EP02');

const KA_TEXT = toKarnataka(MP_TEXT, 'EP02');
const NL_TEXT = toNagaland(MP_TEXT, 'EP02');
const MZ_TEXT = toMizoram(MP_TEXT, 'EP02');
const MG_TEXT = toMeghalaya(MP_TEXT, 'EP02');
const AR_TEXT = toArunachal(MP_TEXT, 'EP02');
const SK_TEXT = toSikkim(MP_TEXT, 'EP02');
const MI_TEXT = toManipur(MP_TEXT, 'EP02');
const AS_TEXT = toAssam(MP_TEXT, 'EP02');
const OD_TEXT = toOdisha(MP_TEXT, 'EP02');
const TR_TEXT = toTripura(MP_TEXT, 'EP02');
const GA_TEXT = toGoa(MP_TEXT, 'EP02');
const CG_TEXT = toChhattisgarh(MP_TEXT, 'EP02');
const JH_TEXT = toJharkhand(MP_TEXT, 'EP02');
const KL_TEXT = toKerala(MP_TEXT, 'EP02');
const WB_TEXT = toWestBengal(MP_TEXT, 'EP02');
const TS_TEXT = toTelangana(MP_TEXT, 'EP02');
const AP_TEXT = toAndhraPradesh(MP_TEXT, 'EP02');
const TN_TEXT = toTamilNadu(MP_TEXT, 'EP02');

const TEXT = {...BASE, up: UP_TEXT, br: BR_TEXT, rj: RJ_TEXT, hp: HP_TEXT, uk: UK_TEXT, mp: MP_TEXT, gj: GJ_TEXT, mh: MH_TEXT, ka: KA_TEXT, nl: NL_TEXT, mz: MZ_TEXT, mg: MG_TEXT, ar: AR_TEXT, sk: SK_TEXT, mi: MI_TEXT, as: AS_TEXT, od: OD_TEXT, tr: TR_TEXT, ga: GA_TEXT, cg: CG_TEXT, jh: JH_TEXT, kl: KL_TEXT, wb: WB_TEXT, ts: TS_TEXT, ap: AP_TEXT, tn: TN_TEXT, hr: toHaryana(BASE.hi)};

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
export const ep02Duration = (lang: Lang) => TIMING[lang].total;

const URL = 'My-patwari.com';

export const EP02: React.FC<{lang: Lang}> = ({lang}) => {
  const t = TEXT[lang];
  const {d, cue, spoken, Voice} = TIMING[lang];

  // Build line: sentence 1 defines karam then sarsai; sentences 2-4 are marla, kanal, killa.
  const c1 = cue('build', 1);
  const c2 = cue('build', 2);
  const buildStarts = [Math.round(c1 + (c2 - c1) * 0.45), c2, cue('build', 3), cue('build', 4)];
  // Table line: sentences 0-2 are the rows; "160 marle" comes near the end of the last one.
  const t2 = cue('table', 2);
  const answerAt = Math.round(t2 + (8 + spoken('table') - t2) * 0.6);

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
        <Series.Sequence durationInFrames={d.build}>
          <UnitBuildScene duration={d.build} heading={t.build.heading} intro={t.build.intro} ruler={'ruler' in t.build ? (t.build as {ruler?: string}).ruler : undefined} steps={t.build.steps} starts={buildStarts} />
          <Voice id="build" />
        </Series.Sequence>
        <Series.Sequence durationInFrames={d.table}>
          <CountTableScene
            duration={d.table}
            heading={t.table.heading}
            rows={t.table.rows}
            starts={[0, 1, 2].map((i) => cue('table', i) + (i === 0 ? 4 : 0))}
            answer={t.table.answer}
            answerAt={answerAt}
          />
          <Voice id="table" />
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
      <BrandFrame episode={2} total={12} url={URL} />
    </AbsoluteFill>
  );
};
