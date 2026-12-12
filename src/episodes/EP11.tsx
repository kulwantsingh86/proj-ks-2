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
import brAudio from './ep11.br.audio.json';
import rjAudio from './ep11.rj.audio.json';
import hpAudio from './ep11.hp.audio.json';
import ukAudio from './ep11.uk.audio.json';
import mpAudio from './ep11.mp.audio.json';
import gjAudio from './ep11.gj.audio.json';
import mhAudio from './ep11.mh.audio.json';
import kaAudio from './ep11.ka.audio.json';
import nlAudio from './ep11.nl.audio.json';
import mzAudio from './ep11.mz.audio.json';
import mgAudio from './ep11.mg.audio.json';
import arAudio from './ep11.ar.audio.json';
import skAudio from './ep11.sk.audio.json';
import miAudio from './ep11.mi.audio.json';
import asAudio from './ep11.as.audio.json';
import odAudio from './ep11.od.audio.json';
import trAudio from './ep11.tr.audio.json';
import gaAudio from './ep11.ga.audio.json';
import cgAudio from './ep11.cg.audio.json';
import jhAudio from './ep11.jh.audio.json';
import klAudio from './ep11.kl.audio.json';
import wbAudio from './ep11.wb.audio.json';
import tsAudio from './ep11.ts.audio.json';
import apAudio from './ep11.ap.audio.json';
import tnAudio from './ep11.tn.audio.json';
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

const BR_TEXT = toBihar(BASE.hi, (t) => {
    t.hook.top = 'ज़मीन की';
    t.hook.big = 'क़िस्म';
    t.hook.chips = ['रैयती', 'गैरमजरुआ', 'बकाश्त'];
    t.hook.sub = 'आपकी ज़मीन किस क़िस्म की?';
    t.terms = [
      {term: 'रैयती', badge: '1', meaning: 'रैयत की *अपनी* ज़मीन', visual: {kind: 'icons', items: [{icon: '🧑‍🌾', label: 'रैयत'}, {icon: '✅', label: 'जमाबंदी', sub: 'में नाम'}]}},
      {term: 'गैरमजरुआ खास', badge: '2', meaning: '*सरकार* में निहित', visual: {kind: 'icons', items: [{icon: '🏛️', label: 'सरकार', sub: 'में निहित'}, {icon: '📜', label: '1950', sub: 'भूमि सुधार'}]}},
      {term: 'बकाश्त', badge: '3', meaning: 'ज़मींदार की *ख़ुद की* खेती', visual: {kind: 'icons', items: [{icon: '🌾', label: 'ख़ुद खेती'}, {icon: '📜', label: 'पुराने', sub: 'रिकॉर्ड में'}]}},
      {term: 'गैरमजरुआ आम', badge: 'ध्यान दें', meaning: 'सबकी *साझी* ज़मीन', visual: {kind: 'icons', items: [{icon: '🐄', label: 'चरागाह'}, {icon: '💧', label: 'तालाब'}, {icon: '🛣️', label: 'रास्ता'}], footer: '❌ निजी मालिकाना नहीं'}},
    ];
    t.end.comment = 'आपकी ज़मीन किस क़िस्म की?';
    t.end.next = 'अगला एपिसोड: MVR और स्टांप ड्यूटी';
  });

const RJ_TEXT = toRajasthan(BASE.hi, (t) => {
    t.hook.top = 'जमाबंदी में';
    t.hook.big = 'खातेदारी?';
    t.hook.chips = ['खातेदारी', 'गैर-खातेदारी', '90-ए'];
    t.hook.sub = 'आपकी ज़मीन किस तरह की?';
    t.terms = [
      {term: 'खातेदारी', badge: '1', meaning: '*पूरे हक़* वाली काश्त', visual: {kind: 'icons', items: [{icon: '🧑‍🌾', label: 'खातेदार', sub: 'धारा 15'}, {icon: '✅', label: 'पूरे हक़'}]}},
      {term: 'गैर-खातेदारी', badge: '2', meaning: 'हक़ *कम*', visual: {kind: 'icons', items: [{icon: '👤', label: 'गैर-खातेदार', sub: 'धारा 17'}, {icon: '⚠️', label: 'सीमित हक़'}]}},
      {term: 'चरागाह', badge: '3', meaning: 'यहाँ *खातेदारी नहीं*', visual: {kind: 'icons', items: [{icon: '🐄', label: 'चरागाह'}, {icon: '📜', label: 'धारा 16'}], footer: '❌ खातेदारी हक़ नहीं'}},
      {term: 'धारा 90-ए', badge: 'ध्यान दें', meaning: 'घर/दुकान से पहले *रूपांतरण*', visual: {kind: 'flow', steps: [{icon: '🌾', label: 'खेती की ज़मीन'}, {icon: '📝', label: '90-ए अनुमति'}, {icon: '🏠', label: 'मकान / दुकान'}]}},
    ];
    t.end.comment = 'ज़मीन खातेदारी है?';
    t.end.next = 'अगला एपिसोड: DLC रेट और स्टांप ड्यूटी';
  });

const HP_TEXT = toHimachal(BASE.hi, (t) => {
    t.hook.top = 'हिमाचल में';
    t.hook.big = 'धारा 118';
    t.hook.chips = ['कृषक', 'ग़ैर-कृषक', 'अनुमति'];
    t.hook.sub = 'ज़मीन हर कोई नहीं ख़रीद सकता';
    t.terms = [
      {term: 'कृषक', badge: '1', meaning: 'जो *ख़ुद खेती* करे', visual: {kind: 'icons', items: [{icon: '🧑‍🌾', label: 'कृषक', sub: 'ख़ुद खेती'}, {icon: '✅', label: 'खेती की ज़मीन', sub: 'ख़रीद सकते हैं'}]}},
      {term: 'धारा 118', badge: '2', meaning: 'ग़ैर-कृषक को *अनुमति* चाहिए', visual: {kind: 'flow', steps: [{icon: '👤', label: 'ग़ैर-कृषक'}, {icon: '📝', label: 'राज्य सरकार की अनुमति'}, {icon: '🏡', label: 'फिर ख़रीद'}]}},
      {term: 'छूट', badge: '3', meaning: '*हिमुडा* से ख़रीद', visual: {kind: 'icons', items: [{icon: '🏢', label: 'हिमुडा', sub: 'फ़्लैट / प्लॉट'}, {icon: '✅', label: 'अनुमति', sub: 'नहीं चाहिए'}]}},
      {term: 'शामलात', badge: 'ध्यान दें', meaning: '*सरकार* में निहित', visual: {kind: 'icons', items: [{icon: '🏘️', label: 'शामलात', sub: 'गाँव की साझी ज़मीन'}, {icon: '🏛️', label: 'राज्य सरकार', sub: '1974 का कानून'}], footer: 'जमाबंदी में क़िस्म और मालिक देखें'}},
    ];
    t.end.comment = 'धारा 118 पता था?';
    t.end.next = 'अगला एपिसोड: सर्किल रेट और स्टांप ड्यूटी';
  });

const UK_TEXT = toUttarakhand(UP_TEXT, (t) => {
    t.hook.top = 'उत्तराखंड का';
    t.hook.big = 'नया भू-क़ानून';
    t.hook.chips = ['11 ज़िले', '250 वर्ग मी.', 'शपथपत्र'];
    t.hook.sub = '2025 का संशोधन';
    t.terms = [
      {term: '11 ज़िले', badge: '1', meaning: 'बाहरी = *खेती की ज़मीन नहीं*', visual: {kind: 'icons', items: [{icon: '🚫', label: 'खेती · बाग़वानी', sub: 'ख़रीद पर रोक'}, {icon: '🏛️', label: 'DM अनुमति', sub: 'ख़त्म'}]}},
      {term: 'छूट', badge: '2', meaning: '*हरिद्वार* और *ऊधम सिंह नगर*', visual: {kind: 'icons', items: [{icon: '📍', label: 'हरिद्वार'}, {icon: '📍', label: 'ऊधम सिंह नगर'}], footer: 'बड़े सौदे: राज्य सरकार तय करे'}},
      {term: '250 वर्ग मी.', badge: '3', meaning: 'सिर्फ़ *रहने* के लिए', visual: {kind: 'flow', steps: [{icon: '🏠', label: 'आवास के लिए'}, {icon: '📝', label: 'शपथपत्र'}, {icon: '⚠️', label: 'झूठा = सरकार में निहित'}]}},
      {term: 'शहरी इलाके', badge: 'ध्यान दें', meaning: 'नियम *अलग*', visual: {kind: 'icons', items: [{icon: '🏙️', label: 'नगर क्षेत्र', sub: 'अलग नियम'}, {icon: '🏛️', label: 'तहसील', sub: 'पहले पूछें'}]}},
    ];
    t.end.comment = 'नया क़ानून पता था?';
    t.end.next = 'अगला एपिसोड: सर्किल रेट और स्टांप ड्यूटी';
  });

const MP_TEXT = toMadhyaPradesh(RJ_TEXT, (t) => {
    t.hook.top = 'बी-1 में';
    t.hook.big = 'भूमिस्वामी?';
    t.hook.chips = ['भूमिस्वामी', 'पट्टा', 'डायवर्शन'];
    t.hook.sub = 'खेत पर घर से पहले';
    t.terms = [
      {term: 'भूमिस्वामी', badge: '1', meaning: 'ज़मीन का *दर्ज धारक*', visual: {kind: 'icons', items: [{icon: '🧑‍🌾', label: 'भूमिस्वामी', sub: 'धारा 158'}, {icon: '📄', label: 'खसरा · बी-1', sub: 'में नाम'}]}},
      {term: 'पट्टे की ज़मीन', badge: '2', meaning: 'बेचने से पहले *अनुमति*', visual: {kind: 'icons', items: [{icon: '📜', label: 'सरकारी पट्टा'}, {icon: '🏛️', label: 'कलेक्टर', sub: 'की अनुमति'}]}},
      {term: 'डायवर्शन', badge: '3', meaning: '*धारा 59*', visual: {kind: 'flow', steps: [{icon: '🌾', label: 'खेती की ज़मीन'}, {icon: '💰', label: 'प्रीमियम जमा'}, {icon: '📝', label: 'SDO को सूचना'}]}},
      {term: 'सूचना नहीं?', badge: 'ध्यान दें', meaning: 'प्रीमियम + *जुर्माना*', visual: {kind: 'icons', items: [{icon: '⚠️', label: 'SDO', sub: 'ख़ुद तय करे'}, {icon: '🏠', label: 'सौदे से पहले', sub: 'जाँचें'}]}},
    ];
    t.end.comment = 'डायवर्शन हुआ है?';
    t.end.next = 'अगला एपिसोड: गाइडलाइन दर और स्टांप ड्यूटी';
  });

const GJ_TEXT = toGujarat(MP_TEXT, 'EP11');

const MH_TEXT = toMaharashtra(MP_TEXT, 'EP11');

const KA_TEXT = toKarnataka(MP_TEXT, 'EP11');
const NL_TEXT = toNagaland(MP_TEXT, 'EP11');
const MZ_TEXT = toMizoram(MP_TEXT, 'EP11');
const MG_TEXT = toMeghalaya(MP_TEXT, 'EP11');
const AR_TEXT = toArunachal(MP_TEXT, 'EP11');
const SK_TEXT = toSikkim(MP_TEXT, 'EP11');
const MI_TEXT = toManipur(MP_TEXT, 'EP11');
const AS_TEXT = toAssam(MP_TEXT, 'EP11');
const OD_TEXT = toOdisha(MP_TEXT, 'EP11');
const TR_TEXT = toTripura(MP_TEXT, 'EP11');
const GA_TEXT = toGoa(MP_TEXT, 'EP11');
const CG_TEXT = toChhattisgarh(MP_TEXT, 'EP11');
const JH_TEXT = toJharkhand(MP_TEXT, 'EP11');
const KL_TEXT = toKerala(MP_TEXT, 'EP11');
const WB_TEXT = toWestBengal(MP_TEXT, 'EP11');
const TS_TEXT = toTelangana(MP_TEXT, 'EP11');
const AP_TEXT = toAndhraPradesh(MP_TEXT, 'EP11');
const TN_TEXT = toTamilNadu(MP_TEXT, 'EP11');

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
