import React from 'react';
import {AbsoluteFill, Series} from 'remotion';
import {Background} from '../components/Background';
import {BrandFrame} from '../components/BrandFrame';
import {IconCrop, IconDoc, IconOffice, IconSwap} from '../components/icons';
import {FardScene, PortalScene} from '../components/records';
import {CalloutScene, EndCard, HookScene, IconListScene, TitleScene} from '../components/scenes';
import {AudioMeta, makeTiming, sec} from '../timing';
import type {Lang} from './EP01';
import hiAudio from './ep04.hi.audio.json';
import paAudio from './ep04.pa.audio.json';
import hrAudio from './ep04.hr.audio.json';
import upAudio from './ep04.up.audio.json';
import brAudio from './ep04.br.audio.json';
import rjAudio from './ep04.rj.audio.json';
import hpAudio from './ep04.hp.audio.json';
import ukAudio from './ep04.uk.audio.json';
import mpAudio from './ep04.mp.audio.json';
import gjAudio from './ep04.gj.audio.json';
import mhAudio from './ep04.mh.audio.json';
import kaAudio from './ep04.ka.audio.json';
import nlAudio from './ep04.nl.audio.json';
import mzAudio from './ep04.mz.audio.json';
import mgAudio from './ep04.mg.audio.json';
import arAudio from './ep04.ar.audio.json';
import skAudio from './ep04.sk.audio.json';
import miAudio from './ep04.mi.audio.json';
import asAudio from './ep04.as.audio.json';
import odAudio from './ep04.od.audio.json';
import trAudio from './ep04.tr.audio.json';
import gaAudio from './ep04.ga.audio.json';
import cgAudio from './ep04.cg.audio.json';
import jhAudio from './ep04.jh.audio.json';
import klAudio from './ep04.kl.audio.json';
import wbAudio from './ep04.wb.audio.json';
import tsAudio from './ep04.ts.audio.json';
import apAudio from './ep04.ap.audio.json';
import tnAudio from './ep04.tn.audio.json';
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

/* ---------- EP 4: जमाबंदी (फ़र्द) ----------
   Facts: Punjab revenue manual (record of rights), jamabandi.punjab.gov.in menu.
   The Fard sheet uses made-up sample values and is stamped as a sample. */
const PORTAL = {hi: 'jamabandi.punjab.gov.in', pa: 'jamabandi.punjab.gov.in', hr: 'jamabandi.nic.in', up: 'upbhulekh.gov.in', br: 'biharbhumi.bihar.gov.in', rj: 'apnakhata.rajasthan.gov.in', hp: 'himachal.nic.in/revenue', uk: 'bhulekh.uk.gov.in', mp: 'mpbhulekh.gov.in', gj: 'anyror.gujarat.gov.in', mh: 'bhulekh.mahabhumi.gov.in', ka: 'landrecords.karnataka.gov.in', nl: '—', mz: '—', mg: '—', ar: '—', sk: 'ilrms.sikkim.gov.in', mi: 'louchapathap.nic.in', as: 'dharitree.assam.gov.in', od: 'bhulekh.ori.nic.in', tr: 'jami.tripura.gov.in', ga: 'dslr.goa.gov.in', cg: 'bhuiyan.cg.nic.in', jh: 'jharbhoomi.jharkhand.gov.in', kl: 'entebhoomi.kerala.gov.in', wb: 'banglarbhumi.gov.in', ts: 'bhubharati.telangana.gov.in', ap: 'meebhoomi.ap.gov.in', tn: 'eservices.tn.gov.in'};
const BASE = {
  hi: {
    hook: {kicker: 'ज़मीन की जानकारी · पंजाब', text: 'ज़मीन ख़रीदने से पहले *सबसे ज़रूरी* काग़ज़?'},
    title: {pre: 'ज़मीन का रिपोर्ट कार्ड', title: 'जमाबंदी', subtitle: '*फ़र्द* कैसे पढ़ें', tag: 'आसान भाषा में'},
    what: {
      heading: 'जमाबंदी *क्या है?*',
      items: [
        {icon: IconDoc, title: 'रिकॉर्ड ऑफ़ राइट्स', sub: 'ज़मीन का अधिकार-अभिलेख'},
        {icon: IconCrop, title: 'मालिक और काश्तकार', sub: 'मालिक कौन, खेती कौन करता है'},
        {icon: IconOffice, title: 'पटवारी तैयार करते हैं', sub: 'कानूनगो व तहसीलदार जाँच करते हैं'},
        {icon: IconSwap, title: 'फ़र्द = नकल', sub: 'जमाबंदी की नकल को फ़र्द कहते हैं'},
      ],
    },
    fard: {
      heading: 'फ़र्द में *क्या देखें?*',
      docTitle: 'जमाबंदी',
      sampleTag: 'नमूना',
      rows: [
        {label: 'खेवट नं.', value: '45', meaning: 'मालिकों का खाता'},
        {label: 'खतौनी नं.', value: '61', meaning: 'खेती करने वालों का खाता'},
        {label: 'मालिक (हिस्सा)', value: 'क.ख. — 1/2', meaning: 'मालिक का नाम और हिस्सा'},
        {label: 'खसरा नं.', value: '12//7', meaning: 'खेत का नंबर'},
        {label: 'रकबा', value: '8 कनाल 0 मरले', meaning: 'ज़मीन का क्षेत्र'},
      ],
    },
    online: {
      heading: 'फ़र्द *ऑनलाइन* देखें',
      menu: 'View Jamabandi',
      options: ['मालिक के नाम से', 'खेवट नं. से', 'खसरा नं. से', 'खतौनी नं. से'],
      footer: 'प्रमाणित फ़र्द → फ़र्द केंद्र',
    },
    callout: {
      title: 'सौदे से पहले',
      lines: ['बेचने वाले का नाम *मालिक* में?', 'उसका *हिस्सा* कितना?', '*रकबा* सौदे से मेल खाता है?'],
      chips: [['टिप', 'हमेशा ताज़ा फ़र्द देखें']],
    },
    end: {label: 'अगला एपिसोड', next: 'खसरा · खेवट · खतौनी', sub: 'तीनों नंबरों का फ़र्क', follow: 'फ़ॉलो करें'},
  },
  pa: {
    hook: {kicker: 'ਜ਼ਮੀਨ ਦੀ ਜਾਣਕਾਰੀ · ਪੰਜਾਬ', text: 'ਜ਼ਮੀਨ ਖ਼ਰੀਦਣ ਤੋਂ ਪਹਿਲਾਂ *ਸਭ ਤੋਂ ਜ਼ਰੂਰੀ* ਕਾਗ਼ਜ਼?'},
    title: {pre: 'ਜ਼ਮੀਨ ਦਾ ਰਿਪੋਰਟ ਕਾਰਡ', title: 'ਜਮ੍ਹਾਂਬੰਦੀ', subtitle: '*ਫ਼ਰਦ* ਕਿਵੇਂ ਪੜ੍ਹੀਏ', tag: 'ਸੌਖੀ ਭਾਸ਼ਾ ਵਿੱਚ'},
    what: {
      heading: 'ਜਮ੍ਹਾਂਬੰਦੀ *ਕੀ ਹੈ?*',
      items: [
        {icon: IconDoc, title: 'ਰਿਕਾਰਡ ਆਫ਼ ਰਾਈਟਸ', sub: 'ਜ਼ਮੀਨ ਦਾ ਹੱਕ-ਰਿਕਾਰਡ'},
        {icon: IconCrop, title: 'ਮਾਲਕ ਅਤੇ ਕਾਸ਼ਤਕਾਰ', sub: 'ਮਾਲਕ ਕੌਣ, ਖੇਤੀ ਕੌਣ ਕਰਦਾ ਹੈ'},
        {icon: IconOffice, title: 'ਪਟਵਾਰੀ ਤਿਆਰ ਕਰਦੇ ਹਨ', sub: 'ਕਾਨੂੰਗੋ ਤੇ ਤਹਿਸੀਲਦਾਰ ਜਾਂਚ ਕਰਦੇ ਹਨ'},
        {icon: IconSwap, title: 'ਫ਼ਰਦ = ਨਕਲ', sub: 'ਜਮ੍ਹਾਂਬੰਦੀ ਦੀ ਨਕਲ ਨੂੰ ਫ਼ਰਦ ਕਹਿੰਦੇ ਹਨ'},
      ],
    },
    fard: {
      heading: 'ਫ਼ਰਦ ਵਿੱਚ *ਕੀ ਵੇਖੀਏ?*',
      docTitle: 'ਜਮ੍ਹਾਂਬੰਦੀ',
      sampleTag: 'ਨਮੂਨਾ',
      rows: [
        {label: 'ਖੇਵਟ ਨੰ:', value: '45', meaning: 'ਮਾਲਕਾਂ ਦਾ ਖਾਤਾ'},
        {label: 'ਖਤੌਨੀ ਨੰ:', value: '61', meaning: 'ਖੇਤੀ ਕਰਨ ਵਾਲਿਆਂ ਦਾ ਖਾਤਾ'},
        {label: 'ਮਾਲਕ (ਹਿੱਸਾ)', value: 'ੳ.ਅ. — 1/2', meaning: 'ਮਾਲਕ ਦਾ ਨਾਮ ਅਤੇ ਹਿੱਸਾ'},
        {label: 'ਖਸਰਾ ਨੰ:', value: '12//7', meaning: 'ਖੇਤ ਦਾ ਨੰਬਰ'},
        {label: 'ਰਕਬਾ', value: '8 ਕਨਾਲ 0 ਮਰਲੇ', meaning: 'ਜ਼ਮੀਨ ਦਾ ਖੇਤਰ'},
      ],
    },
    online: {
      heading: 'ਫ਼ਰਦ *ਆਨਲਾਈਨ* ਵੇਖੋ',
      menu: 'View Jamabandi',
      options: ['ਮਾਲਕ ਦੇ ਨਾਮ ਮੁਤਾਬਕ', 'ਖੇਵਟ ਨੰ: ਮੁਤਾਬਕ', 'ਖਸਰਾ ਨੰ: ਮੁਤਾਬਕ', 'ਖਤੌਨੀ ਨੰ: ਮੁਤਾਬਕ'],
      footer: 'ਤਸਦੀਕਸ਼ੁਦਾ ਫ਼ਰਦ → ਫ਼ਰਦ ਕੇਂਦਰ',
    },
    callout: {
      title: 'ਸੌਦੇ ਤੋਂ ਪਹਿਲਾਂ',
      lines: ['ਵੇਚਣ ਵਾਲੇ ਦਾ ਨਾਮ *ਮਾਲਕ* ਵਿੱਚ?', 'ਉਸ ਦਾ *ਹਿੱਸਾ* ਕਿੰਨਾ?', '*ਰਕਬਾ* ਸੌਦੇ ਨਾਲ ਮਿਲਦਾ ਹੈ?'],
      lineSize: 58,
      chips: [['ਟਿੱਪ', 'ਹਮੇਸ਼ਾ ਤਾਜ਼ਾ ਫ਼ਰਦ ਵੇਖੋ']],
    },
    end: {label: 'ਅਗਲਾ ਐਪੀਸੋਡ', next: 'ਖਸਰਾ · ਖੇਵਟ · ਖਤੌਨੀ', sub: 'ਤਿੰਨਾਂ ਨੰਬਰਾਂ ਦਾ ਫ਼ਰਕ', follow: 'ਫ਼ਾਲੋ ਕਰੋ'},
  },
};

const UP_TEXT = toUP(BASE.hi, (t) => {
    t.title.pre = 'ज़मीन का अधिकार-अभिलेख';
    t.title.title = 'खतौनी';
    t.title.subtitle = '*खतौनी* कैसे पढ़ें';
    t.what.heading = 'खतौनी *क्या है?*';
    t.what.items = [
      {icon: IconDoc, title: 'रिकॉर्ड ऑफ़ राइट्स', sub: 'अधिकार अभिलेख · राजस्व संहिता धारा 31'},
      {icon: IconCrop, title: 'खातेदार और हिस्सा', sub: 'किसके नाम, कितना हिस्सा'},
      {icon: IconOffice, title: 'लेखपाल तैयार करते हैं', sub: 'बदलाव तहसील के आदेश से'},
      {icon: IconSwap, title: 'गाटा और रकबा', sub: 'हर खेत का नंबर और क्षेत्रफल'},
    ];
    t.fard.heading = 'खतौनी में *क्या देखें?*';
    t.fard.docTitle = 'खतौनी';
    t.fard.rows = [
      {label: 'खाता संख्या', value: '00045', meaning: 'खातेदार का खाता'},
      {label: 'श्रेणी', value: '1-क', meaning: 'ज़मीन की श्रेणी'},
      {label: 'खातेदार (हिस्सा)', value: 'क.ख. — 1/2', meaning: 'नाम और हिस्सा'},
      {label: 'गाटा संख्या', value: '237', meaning: 'खेत का नंबर'},
      {label: 'रकबा', value: '0.4050 हे.', meaning: 'क्षेत्रफल हेक्टेयर में'},
    ];
    t.online.heading = 'खतौनी *ऑनलाइन* देखें';
    t.online.menu = 'खतौनी की नकल देखें';
    t.online.options = ['खसरा / गाटा संख्या से', 'खाता संख्या से', 'खातेदार के नाम से'];
    t.online.footer = 'देखना मुफ़्त · प्रमाणित नकल → तहसील';
    t.callout.lines = ['बेचने वाले का नाम *खातेदार* में?', 'उसका *हिस्सा* कितना?', '*रकबा* सौदे से मेल खाता है?'];
    t.callout.chips = [['टिप', 'हमेशा ताज़ा खतौनी देखें']];
    t.end.next = 'खसरा · खाता · खतौनी';
    t.end.sub = 'तीनों का फ़र्क';
  });

const BR_TEXT = toBihar(BASE.hi, (t) => {
    t.title.pre = 'ज़मीन का रजिस्टर';
    t.title.title = 'जमाबंदी';
    t.title.subtitle = '*जमाबंदी पंजी* कैसे पढ़ें';
    t.what.heading = 'जमाबंदी *क्या है?*';
    t.what.items = [
      {icon: IconDoc, title: 'पंजी-II', sub: 'हर राजस्व गाँव का रजिस्टर'},
      {icon: IconCrop, title: 'रैयत का नाम', sub: 'आज ज़मीन किसके नाम'},
      {icon: IconOffice, title: 'हल्का कर्मचारी रखते हैं', sub: 'नाम बदले → दाखिल-ख़ारिज से'},
      {icon: IconSwap, title: 'खाता · खेसरा · रकबा', sub: 'चौहद्दी और लगान भी'},
    ];
    t.fard.heading = 'जमाबंदी में *क्या देखें?*';
    t.fard.docTitle = 'जमाबंदी पंजी';
    t.fard.rows = [
      {label: 'जमाबंदी सं.', value: '120', meaning: 'रैयत का नंबर'},
      {label: 'रैयत', value: 'क.ख.', meaning: 'किसके नाम दर्ज'},
      {label: 'खाता सं.', value: '45', meaning: 'सर्वे का खाता'},
      {label: 'खेसरा सं.', value: '237', meaning: 'खेत का नंबर'},
      {label: 'रकबा', value: '0 ए. 12.5 डि.', meaning: 'एकड़ · डिसमिल'},
    ];
    t.online.heading = 'जमाबंदी *ऑनलाइन* देखें';
    t.online.menu = 'जमाबंदी पंजी देखें';
    t.online.options = ['रैयत के नाम से', 'खाता / खेसरा संख्या से', 'जमाबंदी संख्या से'];
    t.online.footer = 'देखना मुफ़्त · लगान रसीद भी ऑनलाइन';
    t.callout.lines = ['बेचने वाले के नाम *जमाबंदी*?', '*लगान* की ताज़ा रसीद है?', '*रकबा* सौदे से मेल खाता है?'];
    t.callout.chips = [['टिप', 'जमाबंदी के साथ खतियान भी देखें']];
    t.end.next = 'खेसरा · खाता · खतियान';
    t.end.sub = 'तीनों का फ़र्क';
  });

const RJ_TEXT = toRajasthan(BASE.hi, (t) => {
    t.title.pre = 'ज़मीन का रजिस्टर';
    t.title.title = 'जमाबंदी';
    t.title.subtitle = '*जमाबंदी नकल* कैसे पढ़ें';
    t.what.heading = 'जमाबंदी *क्या है?*';
    t.what.items = [
      {icon: IconDoc, title: 'सालाना रजिस्टर', sub: 'भू-राजस्व अधिनियम धारा 132'},
      {icon: IconCrop, title: 'खातेदार का नाम', sub: 'आज ज़मीन किसके नाम'},
      {icon: IconOffice, title: 'पटवारी रखते हैं', sub: 'नाम बदले → नामांतरण से'},
      {icon: IconSwap, title: 'खाता · हिस्सा · खसरा', sub: 'और रकबा भी'},
    ];
    t.fard.heading = 'जमाबंदी में *क्या देखें?*';
    t.fard.docTitle = 'जमाबंदी नकल';
    t.fard.rows = [
      {label: 'खाता सं.', value: '45', meaning: 'होल्डिंग का नंबर'},
      {label: 'खातेदार', value: 'क.ख.', meaning: 'किसके नाम दर्ज'},
      {label: 'हिस्सा', value: '1/2', meaning: 'हर खातेदार का भाग'},
      {label: 'खसरा सं.', value: '237', meaning: 'खेत का नंबर'},
      {label: 'रकबा', value: '0.4500 हे.', meaning: 'हेक्टेयर में'},
    ];
    t.online.heading = 'जमाबंदी *ऑनलाइन* देखें';
    t.online.menu = 'जमाबंदी नकल';
    t.online.options = ['खातेदार के नाम से', 'खाता संख्या से', 'खसरा संख्या से'];
    t.online.footer = 'मुफ़्त नकल · प्रमाणित नकल ई-मित्र से';
    t.callout.lines = ['बेचने वाला *खातेदार* में है?', 'उसका *हिस्सा* कितना है?', 'कोई *रहन* / बैंक लोन तो नहीं?'];
    t.callout.chips = [['टिप', 'ताज़ा जमाबंदी ही देखें']];
    t.end.next = 'खसरा · खाता · खातेदार';
    t.end.sub = 'तीनों का फ़र्क';
  });

const HP_TEXT = toHimachal(BASE.hi, (t) => {
    t.title.subtitle = '*नकल* कैसे पढ़ें';
    t.what.items[3] = {...t.what.items[3], title: 'नकल', sub: 'जमाबंदी की प्रति'};
    t.fard.heading = 'जमाबंदी में *क्या देखें?*';
    t.fard.rows[3] = {label: 'खसरा नं.', value: '237', meaning: 'खेत का नंबर'};
    t.fard.rows[4] = {label: 'रकबा', value: '2 बीघा 5 बिस्वा', meaning: 'ज़मीन का क्षेत्र'};
    t.online.heading = 'जमाबंदी *ऑनलाइन* देखें';
    t.online.menu = 'हिमभूमि · जमाबंदी';
    t.online.options = ['ज़िला · तहसील · गाँव', 'जमाबंदी का साल', 'खेवट / खसरा नं. से'];
    t.online.footer = 'शजरा नसब की नकल भी यहीं';
    t.callout.lines = ['बेचने वाले का नाम *मालिक* में?', 'उसका *हिस्सा* कितना?', 'ख़रीदार ग़ैर-कृषक? *धारा 118*'];
    t.callout.chips = [['टिप', 'हमेशा ताज़ा जमाबंदी देखें']];
  });

const UK_TEXT = toUttarakhand(UP_TEXT, (t) => {
    t.what.items[0] = {...t.what.items[0], sub: 'ज़मीन का अधिकार-अभिलेख'};
    t.what.items[2] = {...t.what.items[2], title: 'पटवारी / लेखपाल रखते हैं'};
    t.what.items[3] = {...t.what.items[3], title: 'खसरा और रकबा'};
    t.fard.rows = [
      {label: 'खाता संख्या', value: '00045', meaning: 'खातेदार का खाता'},
      {label: 'खातेदार (हिस्सा)', value: 'क.ख. — 1/2', meaning: 'नाम और हिस्सा'},
      {label: 'खसरा संख्या', value: '237', meaning: 'खेत का नंबर'},
      {label: 'रकबा', value: '0.0400 हे.', meaning: 'क्षेत्रफल हेक्टेयर में'},
      {label: 'दाखिल-ख़ारिज', value: 'आदेश दिनांक', meaning: 'नाम कब और कैसे बदला'},
    ];
    t.online.menu = 'Public ROR';
    t.online.options = ['खसरा / खाता संख्या से', 'खातेदार के नाम से', 'रजिस्ट्री नंबर से'];
    t.online.footer = 'देखना मुफ़्त · लॉग-इन नहीं';
    t.callout.lines = ['बेचने वाले का नाम *खातेदार* में?', 'उसका *हिस्सा* कितना?', 'बाहर से हैं? *नया भू-क़ानून*'];
  });

const MP_TEXT = toMadhyaPradesh(RJ_TEXT, (t) => {
    t.title.pre = 'ज़मीन का रिकॉर्ड';
    t.title.title = 'खसरा';
    t.title.subtitle = '*बी-1* कैसे पढ़ें';
    t.what.heading = 'खसरा · बी-1 *क्या है?*';
    t.what.items = [
      {...t.what.items[0], title: 'राजस्व अभिलेख', sub: 'खसरा और बी-1'},
      {...t.what.items[1], title: 'खसरा', sub: 'हर खेत: भूमिस्वामी, रकबा, फ़सल'},
      {...t.what.items[2], title: 'बी-1 (खतौनी)', sub: 'खातेदार की सारी ज़मीन एक साथ'},
      {...t.what.items[3], title: 'पटवारी रखते हैं', sub: 'नाम बदले → नामांतरण से'},
    ];
    t.fard.heading = 'खसरे में *क्या देखें?*';
    t.fard.docTitle = 'खसरा / बी-1';
    t.fard.rows = [
      {label: 'खसरा सं.', value: '237', meaning: 'खेत का नंबर'},
      {label: 'भूमिस्वामी', value: 'क.ख.', meaning: 'किसके नाम दर्ज'},
      {label: 'हिस्सा', value: '1/2', meaning: 'हर भूमिस्वामी का भाग'},
      {label: 'रकबा', value: '0.4050 हे.', meaning: 'हेक्टेयर में'},
      {label: 'फ़सल', value: 'गेहूँ 🌾', meaning: 'फ़सल व सिंचाई'},
    ];
    t.online.heading = 'खसरा *ऑनलाइन* देखें';
    t.online.menu = 'निःशुल्क सेवा';
    t.online.options = ['खसरा नंबर से', 'भूमिस्वामी के नाम से', 'बी-1 / नक्शा नकल'];
    t.online.footer = 'डिजिटली प्रमाणित नकल भी';
    t.callout.lines = ['बेचने वाला *भूमिस्वामी* में?', 'उसका *हिस्सा* कितना?', 'कोई *बैंक लोन* तो नहीं?'];
    t.callout.chips = [['टिप', 'ताज़ा खसरा और बी-1 देखें']];
    t.end.next = 'खसरा · बी-1 · भूमिस्वामी';
    t.end.sub = 'तीनों का फ़र्क';
  });

const GJ_TEXT = toGujarat(MP_TEXT, 'EP04');

const MH_TEXT = toMaharashtra(MP_TEXT, 'EP04');

const KA_TEXT = toKarnataka(MP_TEXT, 'EP04');
const NL_TEXT = toNagaland(MP_TEXT, 'EP04');
const MZ_TEXT = toMizoram(MP_TEXT, 'EP04');
const MG_TEXT = toMeghalaya(MP_TEXT, 'EP04');
const AR_TEXT = toArunachal(MP_TEXT, 'EP04');
const SK_TEXT = toSikkim(MP_TEXT, 'EP04');
const MI_TEXT = toManipur(MP_TEXT, 'EP04');
const AS_TEXT = toAssam(MP_TEXT, 'EP04');
const OD_TEXT = toOdisha(MP_TEXT, 'EP04');
const TR_TEXT = toTripura(MP_TEXT, 'EP04');
const GA_TEXT = toGoa(MP_TEXT, 'EP04');
const CG_TEXT = toChhattisgarh(MP_TEXT, 'EP04');
const JH_TEXT = toJharkhand(MP_TEXT, 'EP04');
const KL_TEXT = toKerala(MP_TEXT, 'EP04');
const WB_TEXT = toWestBengal(MP_TEXT, 'EP04');
const TS_TEXT = toTelangana(MP_TEXT, 'EP04');
const AP_TEXT = toAndhraPradesh(MP_TEXT, 'EP04');
const TN_TEXT = toTamilNadu(MP_TEXT, 'EP04');

const TEXT = {...BASE, up: UP_TEXT, br: BR_TEXT, rj: RJ_TEXT, hp: HP_TEXT, uk: UK_TEXT, mp: MP_TEXT, gj: GJ_TEXT, mh: MH_TEXT, ka: KA_TEXT, nl: NL_TEXT, mz: MZ_TEXT, mg: MG_TEXT, ar: AR_TEXT, sk: SK_TEXT, mi: MI_TEXT, as: AS_TEXT, od: OD_TEXT, tr: TR_TEXT, ga: GA_TEXT, cg: CG_TEXT, jh: JH_TEXT, kl: KL_TEXT, wb: WB_TEXT, ts: TS_TEXT, ap: AP_TEXT, tn: TN_TEXT, hr: toHaryana(BASE.hi, (t) => {
    t.online.menu = 'Jamabandi Nakal';
    t.online.options = ['मालिक के नाम से', 'खेवट नं. से', 'खसरा नं. से'];
    t.online.footer = 'डिजिटल साइन वाली फ़र्द → ऑनलाइन';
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
export const ep04Duration = (lang: Lang) => TIMING[lang].total;

const URL = 'My-patwari.com';

export const EP04: React.FC<{lang: Lang}> = ({lang}) => {
  const t = TEXT[lang];
  const {d, cue, Voice} = TIMING[lang];

  // what: one sentence per item. fard: sentence 0 is the intro, 1-5 the rows.
  // online: sentence 0 = website, 1 = search options, 2 = certified copy.
  const whatStarts = [0, 1, 2, 3].map((i) => cue('what', i) + (i === 0 ? 6 : 0));
  const fardStarts = [1, 2, 3, 4, 5].map((i) => cue('fard', i));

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
        <Series.Sequence durationInFrames={d.what}>
          <IconListScene duration={d.what} heading={t.what.heading} items={t.what.items} starts={whatStarts} />
          <Voice id="what" />
        </Series.Sequence>
        <Series.Sequence durationInFrames={d.fard}>
          <FardScene duration={d.fard} heading={t.fard.heading} docTitle={t.fard.docTitle} sampleTag={t.fard.sampleTag} rows={t.fard.rows} starts={fardStarts} />
          <Voice id="fard" />
        </Series.Sequence>
        <Series.Sequence durationInFrames={d.online}>
          <PortalScene
            duration={d.online}
            heading={t.online.heading}
            url={PORTAL[lang]}
            menu={t.online.menu}
            options={t.online.options}
            urlAt={cue('online', 0)}
            menuAt={cue('online', 1)}
            footer={t.online.footer}
            footerAt={cue('online', 2)}
          />
          <Voice id="online" />
        </Series.Sequence>
        <Series.Sequence durationInFrames={d.callout}>
          <CalloutScene
            duration={d.callout}
            title={t.callout.title}
            lines={t.callout.lines}
            chips={t.callout.chips.map(([a, b]) => [a, b] as [string, string])}
            lineSize={'lineSize' in t.callout ? t.callout.lineSize : 62}
          />
          <Voice id="callout" />
        </Series.Sequence>
        <Series.Sequence durationInFrames={d.end}>
          <EndCard duration={d.end} nextLabel={t.end.label} next={t.end.next} nextSub={t.end.sub} follow={t.end.follow} url={URL} />
          <Voice id="end" />
        </Series.Sequence>
      </Series>
      <BrandFrame episode={4} total={12} url={URL} />
    </AbsoluteFill>
  );
};
