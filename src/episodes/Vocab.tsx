import React from 'react';
import {AbsoluteFill, Series} from 'remotion';
import {Background} from '../components/Background';
import {BrandFrame} from '../components/BrandFrame';
import {CtaEndScene, StatHookScene, TermScene, TermVisual} from '../components/terms';
import {AudioMeta, makeTiming, sec} from '../timing';
import type {Lang} from './EP01';
import hiAudio from './vocab.hi.audio.json';
import paAudio from './vocab.pa.audio.json';
import hrAudio from './vocab.hr.audio.json';
import upAudio from './vocab.up.audio.json';
import brAudio from './vocab.br.audio.json';
import rjAudio from './vocab.rj.audio.json';
import hpAudio from './vocab.hp.audio.json';
import ukAudio from './vocab.uk.audio.json';
import mpAudio from './vocab.mp.audio.json';
import gjAudio from './vocab.gj.audio.json';
import mhAudio from './vocab.mh.audio.json';
import kaAudio from './vocab.ka.audio.json';
import nlAudio from './vocab.nl.audio.json';
import mzAudio from './vocab.mz.audio.json';
import mgAudio from './vocab.mg.audio.json';
import arAudio from './vocab.ar.audio.json';
import skAudio from './vocab.sk.audio.json';
import miAudio from './vocab.mi.audio.json';
import asAudio from './vocab.as.audio.json';
import odAudio from './vocab.od.audio.json';
import trAudio from './vocab.tr.audio.json';
import gaAudio from './vocab.ga.audio.json';
import cgAudio from './vocab.cg.audio.json';
import jhAudio from './vocab.jh.audio.json';
import klAudio from './vocab.kl.audio.json';
import wbAudio from './vocab.wb.audio.json';
import tsAudio from './vocab.ts.audio.json';
import apAudio from './vocab.ap.audio.json';
import tnAudio from './vocab.tn.audio.json';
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

/* ---------- Bonus: पटवारी के 12 शब्द (long format, up to ~3 min) ----------
   Sources: Punjab Land Records Manual ch.7 (tatimma shajra, inheritance mutation, partition, lambardar attests
   mutation entries, tenant-at-will = ghair maurusi, jinswar statement); Punjab Village Common Lands (Regulation)
   Act 1961 s.2(g) — shamlat deh vests in the gram panchayat, used for the village's benefit; Punjab Abadi Deh
   (Record of Rights) Act 2021 / Mera Ghar Mere Naam — drone survey, record of rights and property cards for
   houses inside the lal lakir; Punjab Land Revenue Act — headmen (lambardars) are village officers who collect
   land revenue; revenue glossaries — hadbast = village number on top of the jamabandi, rehan = mortgage with
   possession, aad rehan = without possession. 45/1, 45/2, 12//5, village and values are examples. */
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
    hook: {kicker: 'ज़मीन की जानकारी · बोनस', top: 'पटवारी के', big: '12 शब्द', chips: ['तत्तीमा', 'लाल लकीर', 'हदबस्त'], sub: 'सौदे से पहले जान लें'},
    terms: [
      {term: 'तत्तीमा', meaning: 'खेत बँटा = *नया नक्शा*', visual: {kind: 'split', from: '45', parts: ['45/1', '45/2'], tag: 'नए नंबर · उदाहरण'}},
      {term: 'लाल लकीर', meaning: 'लाल डोरा = *आबादी की हद*', visual: {kind: 'laldora', inside: 'आबादी देह', outside: 'खेती की ज़मीन'}},
      {
        term: 'मेरा घर मेरे नाम',
        badge: 'पंजाब स्कीम',
        meaning: 'लाल लकीर में *प्रॉपर्टी कार्ड*',
        visual: {kind: 'flow', steps: [{icon: '🚁', label: 'ड्रोन सर्वे'}, {icon: '📋', label: 'रिकॉर्ड बना'}, {icon: '🪪', label: 'प्रॉपर्टी कार्ड'}]},
      },
      {
        term: 'हदबस्त नंबर',
        meaning: '= *पूरे गाँव* का नंबर',
        visual: {kind: 'ledger', title: 'जमाबंदी', sample: 'नमूना', rows: [{label: 'गाँव', value: 'रामपुर'}, {label: 'हदबस्त नं.', value: '123'}, {label: 'खेवट नं.', value: '45'}, {label: 'खसरा नं.', value: '12//5'}]},
      },
      {term: 'मुस्तातिल · किल्ला', meaning: 'मुस्तातिल *12*, किल्ला *5*', visual: {kind: 'map', number: '12//5'}},
      {term: 'रकबा', meaning: '= ज़मीन का *क्षेत्रफल*', visual: {kind: 'measure', label: '2 कनाल 5 मरले'}},
      {term: 'शामलात देह', meaning: 'गाँव की *साझी ज़मीन*', visual: {kind: 'icons', items: [{icon: '🏘️', label: 'पूरा गाँव'}, {icon: '🏛️', label: 'पंचायत', sub: 'के पास'}], footer: 'गाँव की भलाई के लिए'}},
      {term: 'नंबरदार', meaning: 'गाँव के *मुखिया*', visual: {kind: 'icons', items: [{icon: '💰', label: 'मालिया', sub: 'इकट्ठा करना'}, {icon: '✍️', label: 'इंतकाल', sub: 'पर तस्दीक'}]}},
      {term: 'रहन', meaning: '= *गिरवी*', visual: {kind: 'icons', items: [{icon: '🔑', label: 'बा-कब्ज़ा', sub: 'कब्ज़ा लेनदार को'}, {icon: '📄', label: 'आड़ रहन', sub: 'कब्ज़ा मालिक के पास'}]}},
      {term: 'गैर मौरूसी', meaning: '*मर्ज़ी पर* काश्तकार', visual: {kind: 'icons', items: [{icon: '🏠', label: 'मालिक'}, {icon: '👨‍🌾', label: 'काश्तकार', sub: 'मालिक की मर्ज़ी पर'}]}},
      {
        term: 'तक़सीम',
        meaning: '= *बँटवारा*',
        visual: {kind: 'owners', owners: [{name: 'हिस्सेदार 1', share: '1/2', frac: 0.5}, {name: 'हिस्सेदार 2', share: '1/4', frac: 0.25}, {name: 'हिस्सेदार 3', share: '1/4', frac: 0.25}]},
      },
      {term: 'विरासत', meaning: 'ज़मीन *वारिसों* के नाम', visual: {kind: 'mutation', label: 'इंतकाल विरासत', oldName: 'पिता', newName: 'वारिस', stamp: 'मंज़ूर'}},
      {term: 'जिंसवार', meaning: '*फ़सलवार* हिसाब', visual: {kind: 'icons', items: [{icon: '🌾', label: 'गेहूँ', sub: 'रकबा'}, {icon: '🌱', label: 'धान', sub: 'रकबा'}, {icon: '🌼', label: 'सरसों', sub: 'रकबा'}], footer: 'गिरदावरी के बाद'}},
    ],
    end: {save: 'सेव करें', comment: 'कौन-सा शब्द पता था?', follow: 'फ़ॉलो करें', next: 'नई सीरीज़ जल्द'},
  },
  pa: {
    hook: {kicker: 'ਜ਼ਮੀਨ ਦੀ ਜਾਣਕਾਰੀ · ਬੋਨਸ', top: 'ਪਟਵਾਰੀ ਦੇ', big: '12 ਸ਼ਬਦ', chips: ['ਤਤੀਮਾ', 'ਲਾਲ ਲਕੀਰ', 'ਹੱਦਬਸਤ'], sub: 'ਸੌਦੇ ਤੋਂ ਪਹਿਲਾਂ ਜਾਣ ਲਓ'},
    terms: [
      {term: 'ਤਤੀਮਾ', meaning: 'ਖੇਤ ਵੰਡਿਆ = *ਨਵਾਂ ਨਕਸ਼ਾ*', visual: {kind: 'split', from: '45', parts: ['45/1', '45/2'], tag: 'ਨਵੇਂ ਨੰਬਰ · ਉਦਾਹਰਣ'}},
      {term: 'ਲਾਲ ਲਕੀਰ', meaning: 'ਲਾਲ ਡੋਰਾ = *ਆਬਾਦੀ ਦੀ ਹੱਦ*', visual: {kind: 'laldora', inside: 'ਆਬਾਦੀ ਦੇਹ', outside: 'ਖੇਤੀ ਵਾਲੀ ਜ਼ਮੀਨ'}},
      {
        term: 'ਮੇਰਾ ਘਰ ਮੇਰੇ ਨਾਮ',
        badge: 'ਪੰਜਾਬ ਸਕੀਮ',
        meaning: 'ਲਾਲ ਲਕੀਰ ਵਿੱਚ *ਪ੍ਰਾਪਰਟੀ ਕਾਰਡ*',
        visual: {kind: 'flow', steps: [{icon: '🚁', label: 'ਡਰੋਨ ਸਰਵੇ'}, {icon: '📋', label: 'ਰਿਕਾਰਡ ਬਣਿਆ'}, {icon: '🪪', label: 'ਪ੍ਰਾਪਰਟੀ ਕਾਰਡ'}]},
      },
      {
        term: 'ਹੱਦਬਸਤ ਨੰਬਰ',
        meaning: '= *ਪੂਰੇ ਪਿੰਡ* ਦਾ ਨੰਬਰ',
        visual: {kind: 'ledger', title: 'ਜਮ੍ਹਾਂਬੰਦੀ', sample: 'ਨਮੂਨਾ', rows: [{label: 'ਪਿੰਡ', value: 'ਰਾਮਪੁਰ'}, {label: 'ਹੱਦਬਸਤ ਨੰ.', value: '123'}, {label: 'ਖੇਵਟ ਨੰ.', value: '45'}, {label: 'ਖਸਰਾ ਨੰ.', value: '12//5'}]},
      },
      {term: 'ਮੁਸਤਤੀਲ · ਕਿੱਲਾ', meaning: 'ਮੁਸਤਤੀਲ *12*, ਕਿੱਲਾ *5*', visual: {kind: 'map', number: '12//5'}},
      {term: 'ਰਕਬਾ', meaning: '= ਜ਼ਮੀਨ ਦਾ *ਖੇਤਰਫਲ*', visual: {kind: 'measure', label: '2 ਕਨਾਲ 5 ਮਰਲੇ'}},
      {term: 'ਸ਼ਾਮਲਾਤ ਦੇਹ', meaning: 'ਪਿੰਡ ਦੀ *ਸਾਂਝੀ ਜ਼ਮੀਨ*', visual: {kind: 'icons', items: [{icon: '🏘️', label: 'ਸਾਰਾ ਪਿੰਡ'}, {icon: '🏛️', label: 'ਪੰਚਾਇਤ', sub: 'ਕੋਲ'}], footer: 'ਪਿੰਡ ਦੀ ਭਲਾਈ ਲਈ'}},
      {term: 'ਨੰਬਰਦਾਰ', meaning: 'ਪਿੰਡ ਦੇ *ਮੁਖੀ*', visual: {kind: 'icons', items: [{icon: '💰', label: 'ਮਾਲੀਆ', sub: 'ਇਕੱਠਾ ਕਰਨਾ'}, {icon: '✍️', label: 'ਇੰਤਕਾਲ', sub: 'ਉੱਤੇ ਤਸਦੀਕ'}]}},
      {term: 'ਰਹਿਨ', meaning: '= *ਗਿਰਵੀ*', visual: {kind: 'icons', items: [{icon: '🔑', label: 'ਬਾ-ਕਬਜ਼ਾ', sub: 'ਕਬਜ਼ਾ ਲੈਣਦਾਰ ਕੋਲ'}, {icon: '📄', label: 'ਆੜ ਰਹਿਨ', sub: 'ਕਬਜ਼ਾ ਮਾਲਕ ਕੋਲ'}]}},
      {term: 'ਗ਼ੈਰ ਮੌਰੂਸੀ', meaning: '*ਮਰਜ਼ੀ ਉੱਤੇ* ਕਾਸ਼ਤਕਾਰ', visual: {kind: 'icons', items: [{icon: '🏠', label: 'ਮਾਲਕ'}, {icon: '👨‍🌾', label: 'ਕਾਸ਼ਤਕਾਰ', sub: 'ਮਾਲਕ ਦੀ ਮਰਜ਼ੀ ਉੱਤੇ'}]}},
      {
        term: 'ਤਕਸੀਮ',
        meaning: '= *ਵੰਡ*',
        visual: {kind: 'owners', owners: [{name: 'ਹਿੱਸੇਦਾਰ 1', share: '1/2', frac: 0.5}, {name: 'ਹਿੱਸੇਦਾਰ 2', share: '1/4', frac: 0.25}, {name: 'ਹਿੱਸੇਦਾਰ 3', share: '1/4', frac: 0.25}]},
      },
      {term: 'ਵਿਰਾਸਤ', meaning: 'ਜ਼ਮੀਨ *ਵਾਰਸਾਂ* ਦੇ ਨਾਮ', visual: {kind: 'mutation', label: 'ਇੰਤਕਾਲ ਵਿਰਾਸਤ', oldName: 'ਪਿਤਾ', newName: 'ਵਾਰਸ', stamp: 'ਮਨਜ਼ੂਰ'}},
      {term: 'ਜਿਨਸਵਾਰ', meaning: '*ਫ਼ਸਲ-ਵਾਰ* ਹਿਸਾਬ', visual: {kind: 'icons', items: [{icon: '🌾', label: 'ਕਣਕ', sub: 'ਰਕਬਾ'}, {icon: '🌱', label: 'ਝੋਨਾ', sub: 'ਰਕਬਾ'}, {icon: '🌼', label: 'ਸਰ੍ਹੋਂ', sub: 'ਰਕਬਾ'}], footer: 'ਗਿਰਦਾਵਰੀ ਤੋਂ ਬਾਅਦ'}},
    ],
    end: {save: 'ਸੇਵ ਕਰੋ', comment: 'ਕਿਹੜਾ ਸ਼ਬਦ ਪਤਾ ਸੀ?', follow: 'ਫ਼ਾਲੋ ਕਰੋ', next: 'ਨਵੀਂ ਸੀਰੀਜ਼ ਜਲਦ'},
  },
};

const UP_TEXT = toUP(BASE.hi, (t) => {
    t.hook.top = 'लेखपाल के';
    t.hook.chips = ['गाटा', 'आबादी', 'घरौनी'];
    t.terms = [
      {term: 'गाटा', meaning: '= *खेत* का नंबर', visual: {kind: 'map', number: '237'}},
      {term: 'आबादी', meaning: '= गाँव की *बसावट*', visual: {kind: 'laldora', inside: 'आबादी', outside: 'खेती की ज़मीन'}},
      {
        term: 'घरौनी',
        badge: 'UP',
        meaning: 'आबादी में *प्रॉपर्टी कार्ड*',
        visual: {kind: 'flow', steps: [{icon: '🚁', label: 'ड्रोन सर्वे'}, {icon: '📋', label: 'रिकॉर्ड बना'}, {icon: '🪪', label: 'घरौनी'}]},
      },
      {
        term: 'खाता संख्या',
        meaning: '= *खातेदार* का खाता',
        visual: {kind: 'ledger', title: 'खतौनी', sample: 'नमूना', rows: [{label: 'गाँव', value: 'रामपुर'}, {label: 'खाता सं.', value: '00045'}, {label: 'गाटा सं.', value: '237'}]},
      },
      {term: 'श्रेणी', meaning: 'ज़मीन की *क़िस्म और हक़*', visual: {kind: 'icons', items: [{icon: '✅', label: '1-क', sub: 'संक्रमणीय'}, {icon: '⛔', label: '2', sub: 'असंक्रमणीय'}, {icon: '💧', label: '6', sub: 'अकृषिक'}]}},
      {term: 'रकबा', meaning: '= *क्षेत्रफल*, हेक्टेयर में', visual: {kind: 'measure', label: '0.4050 हेक्टेयर'}},
      {term: 'ग्राम सभा की ज़मीन', meaning: 'गाँव की *साझी ज़मीन*', visual: {kind: 'icons', items: [{icon: '🏘️', label: 'पूरा गाँव'}, {icon: '🏛️', label: 'ग्राम पंचायत', sub: 'के पास'}], footer: 'खतौनी में अलग दर्ज'}},
      {term: 'राजस्व निरीक्षक', meaning: '= *कानूनगो*', visual: {kind: 'icons', items: [{icon: '🔍', label: 'रिकॉर्ड की', sub: 'निगरानी'}, {icon: '✍️', label: 'निर्विवाद वरासत', sub: 'दर्ज करना'}]}},
      {term: 'फ़सली वर्ष', meaning: '= *राजस्व* का साल', visual: {kind: 'icons', items: [{icon: '🌾', label: 'फ़सली'}, {icon: '📒', label: 'रिकॉर्ड', sub: 'इसी साल से'}]}},
      {term: 'धारा 80', meaning: 'खेती की ज़मीन = *ग़ैर-कृषि*', visual: {kind: 'flow', steps: [{icon: '🌾', label: 'कृषि भूमि'}, {icon: '🏛️', label: 'SDM की घोषणा'}, {icon: '🏭', label: 'ग़ैर-कृषि उपयोग'}]}},
      {
        term: 'धारा 116',
        meaning: '= *बँटवारा*',
        visual: {kind: 'owners', owners: [{name: 'हिस्सेदार 1', share: '1/2', frac: 0.5}, {name: 'हिस्सेदार 2', share: '1/4', frac: 0.25}, {name: 'हिस्सेदार 3', share: '1/4', frac: 0.25}]},
      },
      {term: 'वरासत', meaning: 'ज़मीन *वारिसों* के नाम', visual: {kind: 'mutation', label: 'खतौनी · वरासत', oldName: 'पिता', newName: 'वारिस', stamp: 'दर्ज'}},
      {term: 'जिंसवार', meaning: '*फ़सलवार* हिसाब', visual: {kind: 'icons', items: [{icon: '🌾', label: 'खरीफ़'}, {icon: '🌿', label: 'रबी'}, {icon: '🍉', label: 'जायद'}], footer: 'पड़ताल के बाद'}},
    ];
    t.end.comment = 'कौन-सा शब्द पता था?';
  });

const BR_TEXT = toBihar(BASE.hi, (t) => {
    t.hook.top = 'ज़मीन के';
    t.hook.chips = ['खेसरा', 'मौजा', 'LPC'];
    t.terms = [
      {term: 'खेसरा', meaning: '= *खेत* का नंबर', visual: {kind: 'map', number: '237'}},
      {term: 'मौजा', meaning: '= *राजस्व गाँव*', visual: {kind: 'laldora', inside: 'मौजा', outside: 'पड़ोसी मौजा'}},
      {
        term: 'परिमार्जन',
        badge: 'बिहार',
        meaning: 'जमाबंदी की *ग़लती* सुधार',
        visual: {kind: 'flow', steps: [{icon: '💻', label: 'परिमार्जन प्लस'}, {icon: '📝', label: 'ग़लती सुधार'}, {icon: '✅', label: 'सही जमाबंदी'}]},
      },
      {
        term: 'जमाबंदी संख्या',
        meaning: '= *रैयत* का नंबर',
        visual: {kind: 'ledger', title: 'जमाबंदी पंजी', sample: 'नमूना', rows: [{label: 'मौजा', value: 'रामपुर'}, {label: 'जमाबंदी सं.', value: '120'}, {label: 'खेसरा सं.', value: '237'}]},
      },
      {term: 'खतियान', meaning: 'सर्वे का *अधिकार-अभिलेख*', visual: {kind: 'icons', items: [{icon: '📜', label: 'CS', sub: '1905–1915'}, {icon: '📋', label: 'RS', sub: '1952 से'}]}},
      {term: 'रकबा', meaning: '= *क्षेत्रफल*, एकड़-डिसमिल में', visual: {kind: 'measure', label: '12.5 डिसमिल'}},
      {term: 'गैरमजरुआ आम', meaning: 'गाँव की *साझी ज़मीन*', visual: {kind: 'icons', items: [{icon: '🐄', label: 'चरागाह'}, {icon: '💧', label: 'तालाब'}, {icon: '🛣️', label: 'रास्ता'}], footer: '❌ निजी मालिकाना नहीं'}},
      {term: 'अंचल अधिकारी', meaning: '= *CO*', visual: {kind: 'icons', items: [{icon: '🏛️', label: 'अंचल के', sub: 'राजस्व मुखिया'}, {icon: '✍️', label: 'दाखिल-ख़ारिज', sub: 'का आदेश'}]}},
      {term: 'लगान रसीद', meaning: 'अब सिर्फ़ *ऑनलाइन*', visual: {kind: 'icons', items: [{icon: '🌾', label: 'सालाना लगान'}, {icon: '🧾', label: 'रसीद', sub: 'ऑनलाइन'}]}},
      {term: 'LPC', meaning: '= *भूमि स्वामित्व प्रमाण पत्र*', visual: {kind: 'flow', steps: [{icon: '📝', label: 'ऑनलाइन आवेदन'}, {icon: '🏛️', label: 'अंचल'}, {icon: '🪪', label: 'LPC'}]}},
      {
        term: 'बंटवारा',
        meaning: 'हिस्सा *अलग* करना',
        visual: {kind: 'owners', owners: [{name: 'हिस्सेदार 1', share: '1/2', frac: 0.5}, {name: 'हिस्सेदार 2', share: '1/4', frac: 0.25}, {name: 'हिस्सेदार 3', share: '1/4', frac: 0.25}]},
      },
      {term: 'उत्तराधिकार', meaning: 'ज़मीन *वारिसों* के नाम', visual: {kind: 'mutation', label: 'जमाबंदी · वंशावली', oldName: 'पिता', newName: 'वारिस', stamp: 'दर्ज'}},
      {term: 'बटाई', meaning: 'फ़सल *बाँटकर* खेती', visual: {kind: 'icons', items: [{icon: '🧑‍🌾', label: 'ज़मीन मालिक'}, {icon: '🌾', label: 'बटाईदार'}], footer: 'फ़सल का बँटवारा'}},
    ];
    t.end.comment = 'कौन-सा शब्द पता था?';
  });

const RJ_TEXT = toRajasthan(BASE.hi, (t) => {
    t.hook.top = 'पटवारी के';
    t.hook.chips = ['खसरा', 'आबादी', 'रहन'];
    t.terms = [
      {term: 'खसरा', meaning: '= *खेत* का नंबर', visual: {kind: 'map', number: '237'}},
      {term: 'आबादी', meaning: 'गाँव की *बसावट*', visual: {kind: 'laldora', inside: 'आबादी', outside: 'खेती की ज़मीन'}},
      {
        term: 'अपना खाता',
        badge: 'राजस्थान',
        meaning: 'रिकॉर्ड की *ऑनलाइन* सेवाएँ',
        visual: {kind: 'flow', steps: [{icon: '💻', label: 'अपना खाता'}, {icon: '📄', label: 'जमाबंदी नकल'}, {icon: '📝', label: 'नामांतरण · सीमाज्ञान'}]},
      },
      {
        term: 'पटवार मंडल',
        meaning: '= पटवारी का *इलाका*',
        visual: {kind: 'ledger', title: 'राजस्व इकाई', sample: 'नमूना', rows: [{label: 'तहसील', value: 'क'}, {label: 'ILR सर्कल', value: 'ख'}, {label: 'पटवार मंडल', value: 'ग'}]},
      },
      {term: 'चौसाला जमाबंदी', meaning: 'हर *4 साल* का पुराना रजिस्टर', visual: {kind: 'icons', items: [{icon: '📒', label: 'चौसाला', sub: 'हर 4 साल'}, {icon: '💻', label: 'ऑनलाइन', sub: 'मौजूदा जमाबंदी'}]}},
      {term: 'रकबा', meaning: '= *क्षेत्रफल*, हेक्टेयर में', visual: {kind: 'measure', label: '0.4500 हे.'}},
      {term: 'चरागाह', meaning: 'पशुओं के *चरने* की ज़मीन', visual: {kind: 'icons', items: [{icon: '🐄', label: 'चरागाह'}, {icon: '🌿', label: 'गाँव की', sub: 'साझी ज़मीन'}], footer: '❌ खातेदारी हक़ नहीं'}},
      {term: 'गिरदावर', meaning: '= *भू-अभिलेख निरीक्षक*', visual: {kind: 'icons', items: [{icon: '🔍', label: 'पटवारी के काम', sub: 'की जाँच'}, {icon: '📋', label: 'रिपोर्ट', sub: 'तहसील को'}]}},
      {term: 'रहन', meaning: 'बैंक लोन का *भार*', visual: {kind: 'icons', items: [{icon: '🏦', label: 'लोन', sub: 'रहन दर्ज'}, {icon: '✅', label: 'NOC', sub: 'रहन मुक्त'}]}},
      {term: 'खातेदार', meaning: '= जमाबंदी में *दर्ज* मालिक', visual: {kind: 'flow', steps: [{icon: '📜', label: 'जमाबंदी'}, {icon: '👤', label: 'खातेदार'}, {icon: '📊', label: 'हिस्सा'}]}},
      {
        term: 'सहमति विभाजन',
        meaning: 'आपसी *सहमति* से बँटवारा',
        visual: {kind: 'owners', owners: [{name: 'खातेदार 1', share: '1/2', frac: 0.5}, {name: 'खातेदार 2', share: '1/4', frac: 0.25}, {name: 'खातेदार 3', share: '1/4', frac: 0.25}]},
      },
      {term: 'विरासत', meaning: 'ज़मीन *वारिसों* के नाम', visual: {kind: 'mutation', label: 'जमाबंदी · वारिस', oldName: 'पिता', newName: 'वारिस', stamp: 'दर्ज'}},
      {term: 'हकत्याग', meaning: 'अपना *हिस्सा छोड़ना*', visual: {kind: 'icons', items: [{icon: '👤', label: 'वारिस 1', sub: 'हिस्सा छोड़ा'}, {icon: '👤', label: 'वारिस 2', sub: 'हिस्सा मिला'}], footer: 'इसका भी नामांतरण'}},
    ];
    t.end.comment = 'कौन-सा शब्द पता था?';
  });

const HP_TEXT = toHimachal(BASE.hi, (t) => {
    t.hook.chips = ['तत्तीमा', 'कृषक', 'हदबस्त'];
    t.terms[1] = {term: 'आबादी देह', meaning: 'गाँव की *बसावट*', visual: {kind: 'laldora', inside: 'आबादी देह', outside: 'खेती की ज़मीन'}};
    t.terms[2] = {term: 'हिमभूमि', badge: 'हिमाचल', meaning: 'रिकॉर्ड की *ऑनलाइन* सेवाएँ', visual: {kind: 'flow', steps: [{icon: '📄', label: 'जमाबंदी नकल'}, {icon: '🔄', label: 'इंतकाल अनुरोध'}, {icon: '📏', label: 'निशानदेही'}]}};
    t.terms[3].visual = {kind: 'ledger', title: 'जमाबंदी', sample: 'नमूना', rows: [{label: 'गाँव', value: 'रामपुर'}, {label: 'हदबस्त नं.', value: '123'}, {label: 'खेवट नं.', value: '45'}, {label: 'खसरा नं.', value: '237'}]};
    t.terms[4] = {term: 'कृषक', meaning: 'जो *ख़ुद खेती* करे', visual: {kind: 'icons', items: [{icon: '🧑‍🌾', label: 'कृषक', sub: 'ख़रीद सकते हैं'}, {icon: '👤', label: 'ग़ैर-कृषक', sub: 'धारा 118 अनुमति'}]}};
    t.terms[5] = {term: 'रकबा', meaning: '= ज़मीन का *क्षेत्रफल*', visual: {kind: 'measure', label: '2 बीघा 5 बिस्वा'}};
    t.terms[6] = {term: 'शामलात देह', meaning: 'गाँव की *साझी ज़मीन*', visual: {kind: 'icons', items: [{icon: '🏘️', label: 'पूरा गाँव'}, {icon: '🏛️', label: 'राज्य सरकार', sub: 'में निहित'}], footer: '1974 का कानून'}};
  });

const UK_TEXT = toUttarakhand(UP_TEXT, (t) => {
    t.hook.top = 'पटवारी के';
    t.hook.chips = ['गाटा', 'नाली', 'धारा 143'];
    t.terms[2] = {term: 'स्वामित्व कार्ड', badge: 'उत्तराखंड', meaning: 'आबादी में *प्रॉपर्टी कार्ड*', visual: {kind: 'flow', steps: [{icon: '🚁', label: 'ड्रोन सर्वे'}, {icon: '🪪', label: 'प्रॉपर्टी कार्ड'}, {icon: '💻', label: 'भूलेख पर स्थिति'}]}};
    t.terms[4] = {term: 'नाली', meaning: '*16* मुट्ठी = 2,160 sq ft', visual: {kind: 'measure', label: '1 नाली'}};
    t.terms[5] = {...t.terms[5], visual: {kind: 'measure', label: '0.0400 हेक्टेयर'}};
    t.terms[7] = {term: 'राजस्व निरीक्षक', meaning: '= *कानूनगो*', visual: {kind: 'icons', items: [{icon: '🔍', label: 'पटवारी · लेखपाल', sub: 'के काम की निगरानी'}, {icon: '📋', label: 'रिपोर्ट', sub: 'तहसील को'}]}};
    t.terms[9] = {term: 'धारा 143', meaning: 'खेती की ज़मीन का *दूसरा इस्तेमाल*', visual: {kind: 'flow', steps: [{icon: '🌾', label: 'कृषि भूमि'}, {icon: '📝', label: 'धारा 143 अनुमति'}, {icon: '🏠', label: 'ग़ैर-कृषि उपयोग'}]}};
    t.terms[10] = {...t.terms[10], term: 'बँटवारा', meaning: 'हिस्सा *अलग*'};
    t.terms[12] = {...t.terms[12], visual: {kind: 'icons', items: [{icon: '🌾', label: 'खरीफ़'}, {icon: '🌿', label: 'रबी'}], footer: 'पड़ताल के बाद'}};
  });

const MP_TEXT = toMadhyaPradesh(RJ_TEXT, (t) => {
    t.hook.chips = ['खसरा', 'बी-1', 'हल्का'];
    t.terms[2] = {term: 'MP भूलेख', badge: 'मध्यप्रदेश', meaning: 'रिकॉर्ड की *ऑनलाइन* सेवाएँ', visual: {kind: 'flow', steps: [{icon: '📄', label: 'खसरा · बी-1'}, {icon: '🗺️', label: 'नक्शा'}, {icon: '📝', label: 'नामांतरण आवेदन'}]}};
    t.terms[3] = {term: 'हल्का', meaning: '= पटवारी का *इलाका*', visual: {kind: 'ledger', title: 'राजस्व इकाई', sample: 'नमूना', rows: [{label: 'तहसील', value: 'क'}, {label: 'RI मंडल', value: 'ख'}, {label: 'हल्का', value: 'ग'}]}};
    t.terms[4] = {term: 'बी-1', meaning: '= *खतौनी*, सारी ज़मीन एक साथ', visual: {kind: 'ledger', title: 'बी-1', sample: 'नमूना', rows: [{label: 'खाता सं.', value: '45'}, {label: 'खसरा सं.', value: '237, 238'}, {label: 'कुल रकबा', value: '0.8100 हे.'}]}};
    t.terms[5] = {...t.terms[5], visual: {kind: 'measure', label: '0.4050 हे.'}};
    t.terms[6] = {term: 'चरनोई', meaning: 'पशुओं के *चरने* की ज़मीन', visual: {kind: 'icons', items: [{icon: '🐄', label: 'चरनोई'}, {icon: '🌿', label: 'गाँव की', sub: 'साझी ज़मीन'}], footer: 'सौदे से पहले जाँचें'}};
    t.terms[7] = {term: 'राजस्व निरीक्षक', meaning: '= *RI*', visual: {kind: 'icons', items: [{icon: '🔍', label: 'पटवारी के काम', sub: 'की जाँच'}, {icon: '📏', label: 'सीमांकन', sub: 'भी करते हैं'}]}};
    t.terms[8] = {term: 'रहन', meaning: 'बैंक लोन का *भार*', visual: {kind: 'icons', items: [{icon: '🏦', label: 'लोन', sub: 'ज़मीन बंधक'}, {icon: '✅', label: 'NOC', sub: 'भार हटवाएँ'}]}};
    t.terms[9] = {term: 'भूमिस्वामी', meaning: '= खसरे में *दर्ज* धारक', visual: {kind: 'flow', steps: [{icon: '📜', label: 'खसरा · बी-1'}, {icon: '👤', label: 'भूमिस्वामी'}, {icon: '📊', label: 'हिस्सा'}]}};
    t.terms[10] = {term: 'बँटवारा', meaning: 'हिस्सा *अलग*', visual: {kind: 'owners', owners: [{name: 'भूमिस्वामी 1', share: '1/2', frac: 0.5}, {name: 'भूमिस्वामी 2', share: '1/4', frac: 0.25}, {name: 'भूमिस्वामी 3', share: '1/4', frac: 0.25}]}};
    t.terms[11] = {...t.terms[11], visual: {...t.terms[11].visual, label: 'खसरा · वारिस'}};
    t.terms[12] = {term: 'डायवर्शन', meaning: 'खेती की ज़मीन का *दूसरा इस्तेमाल*', visual: {kind: 'flow', steps: [{icon: '🌾', label: 'कृषि भूमि'}, {icon: '💰', label: 'प्रीमियम'}, {icon: '📝', label: 'SDO को सूचना'}]}};
  });

const GJ_TEXT = toGujarat(MP_TEXT, 'Vocab');

const MH_TEXT = toMaharashtra(MP_TEXT, 'Vocab');

const KA_TEXT = toKarnataka(MP_TEXT, 'Vocab');
const NL_TEXT = toNagaland(MP_TEXT, 'Vocab');
const MZ_TEXT = toMizoram(MP_TEXT, 'Vocab');
const MG_TEXT = toMeghalaya(MP_TEXT, 'Vocab');
const AR_TEXT = toArunachal(MP_TEXT, 'Vocab');
const SK_TEXT = toSikkim(MP_TEXT, 'Vocab');
const MI_TEXT = toManipur(MP_TEXT, 'Vocab');
const AS_TEXT = toAssam(MP_TEXT, 'Vocab');
const OD_TEXT = toOdisha(MP_TEXT, 'Vocab');
const TR_TEXT = toTripura(MP_TEXT, 'Vocab');
const GA_TEXT = toGoa(MP_TEXT, 'Vocab');
const CG_TEXT = toChhattisgarh(MP_TEXT, 'Vocab');
const JH_TEXT = toJharkhand(MP_TEXT, 'Vocab');
const KL_TEXT = toKerala(MP_TEXT, 'Vocab');
const WB_TEXT = toWestBengal(MP_TEXT, 'Vocab');
const TS_TEXT = toTelangana(MP_TEXT, 'Vocab');
const AP_TEXT = toAndhraPradesh(MP_TEXT, 'Vocab');
const TN_TEXT = toTamilNadu(MP_TEXT, 'Vocab');

const TEXT = {...BASE, up: UP_TEXT, br: BR_TEXT, rj: RJ_TEXT, hp: HP_TEXT, uk: UK_TEXT, mp: MP_TEXT, gj: GJ_TEXT, mh: MH_TEXT, ka: KA_TEXT, nl: NL_TEXT, mz: MZ_TEXT, mg: MG_TEXT, ar: AR_TEXT, sk: SK_TEXT, mi: MI_TEXT, as: AS_TEXT, od: OD_TEXT, tr: TR_TEXT, ga: GA_TEXT, cg: CG_TEXT, jh: JH_TEXT, kl: KL_TEXT, wb: WB_TEXT, ts: TS_TEXT, ap: AP_TEXT, tn: TN_TEXT, hr: toHaryana(BASE.hi, (t) => {
    t.hook.chips = ['तत्तीमा', 'लाल डोरा', 'हदबस्त'];
    t.terms[1] = {term: 'लाल डोरा', meaning: 'लाल लकीर = *आबादी की हद*', visual: {kind: 'laldora', inside: 'आबादी देह', outside: 'खेती की ज़मीन'}};
    t.terms[2] = {term: 'लाल डोरा मुक्त', badge: 'हरियाणा', meaning: 'ड्रोन सर्वे से *प्रॉपर्टी कार्ड*', visual: {kind: 'flow', steps: [{icon: '🚁', label: 'ड्रोन सर्वे'}, {icon: '📋', label: 'रिकॉर्ड बना'}, {icon: '🪪', label: 'प्रॉपर्टी कार्ड'}]}};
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
export const vocabDuration = (lang: Lang) => TIMING[lang].total;

const URL = 'My-patwari.com';
const IDS = ['tatima', 'laldora', 'mgmn', 'hadbast', 'mustatil', 'rakba', 'shamlat', 'lambardar', 'rehan', 'maurusi', 'takseem', 'virasat', 'jinswar'] as const;
// Numbered 1–12; the Mera Ghar Mere Naam scene follows lal lakir with its own badge.
const NUM = IDS.map((_, i) => (i < 2 ? i + 1 : i));

export const Vocab: React.FC<{lang: Lang}> = ({lang}) => {
  const t = TEXT[lang];
  const {d, cue, Voice} = TIMING[lang];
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
            <TermScene duration={d[id]} index={NUM[i]} total={12} {...t.terms[i]} visualAt={visAt(id)} />
            <Voice id={id} />
          </Series.Sequence>
        ))}
        <Series.Sequence durationInFrames={d.end}>
          <CtaEndScene duration={d.end} {...t.end} url={URL} commentAt={Math.round(cue('end', 0) + 30)} />
          <Voice id="end" />
        </Series.Sequence>
      </Series>
      <BrandFrame badge="BONUS" url={URL} />
    </AbsoluteFill>
  );
};
