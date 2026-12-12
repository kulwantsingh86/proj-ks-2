import React from 'react';
import {AbsoluteFill, Series} from 'remotion';
import {Background} from '../components/Background';
import {BrandFrame} from '../components/BrandFrame';
import {CtaEndScene, StatHookScene, TermScene, TermVisual} from '../components/terms';
import {AudioMeta, makeTiming, sec} from '../timing';
import type {Lang} from './EP01';
import hiAudio from './ep06.hi.audio.json';
import paAudio from './ep06.pa.audio.json';
import hrAudio from './ep06.hr.audio.json';
import upAudio from './ep06.up.audio.json';
import brAudio from './ep06.br.audio.json';
import rjAudio from './ep06.rj.audio.json';
import hpAudio from './ep06.hp.audio.json';
import ukAudio from './ep06.uk.audio.json';
import mpAudio from './ep06.mp.audio.json';
import gjAudio from './ep06.gj.audio.json';
import mhAudio from './ep06.mh.audio.json';
import kaAudio from './ep06.ka.audio.json';
import nlAudio from './ep06.nl.audio.json';
import mzAudio from './ep06.mz.audio.json';
import mgAudio from './ep06.mg.audio.json';
import arAudio from './ep06.ar.audio.json';
import skAudio from './ep06.sk.audio.json';
import miAudio from './ep06.mi.audio.json';
import asAudio from './ep06.as.audio.json';
import odAudio from './ep06.od.audio.json';
import trAudio from './ep06.tr.audio.json';
import gaAudio from './ep06.ga.audio.json';
import cgAudio from './ep06.cg.audio.json';
import jhAudio from './ep06.jh.audio.json';
import klAudio from './ep06.kl.audio.json';
import wbAudio from './ep06.wb.audio.json';
import tsAudio from './ep06.ts.audio.json';
import apAudio from './ep06.ap.audio.json';
import tnAudio from './ep06.tn.audio.json';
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

/* ---------- EP 6: शजरा · मुसावी · अक्स शजरा (short format) ----------
   Facts: shajra (kishtwar) = village map with position and boundaries of every field (Punjab Settlement Manual);
   musavi = original map (land-record glossaries); aks shajra = copy of the map;
   shajra nasab = owners' pedigree / kursinama, not a map. Field numbers and names are made-up examples. */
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
    hook: {kicker: 'ज़मीन की जानकारी', top: '1 नक्शा', big: '3 शब्द', chips: ['शजरा', 'मुसावी', 'अक्स शजरा'], sub: 'फ़र्क — 1 मिनट में'},
    terms: [
      {term: 'शजरा', meaning: '= *गाँव का नक्शा*', visual: {kind: 'sheet', tone: 'green'}},
      {term: 'मुसावी', meaning: '= *असली* नक्शा', visual: {kind: 'sheet', tone: 'sepia', stamp: 'मूल'}},
      {term: 'अक्स शजरा', meaning: '= शजरे की *नकल*', visual: {kind: 'copy', left: 'असली', right: 'कॉपी'}},
      {
        term: 'शजरा नसब',
        meaning: '= *फ़ैमिली ट्री*',
        badge: 'ध्यान दें',
        visual: {kind: 'tree', root: 'दादा', kids: ['पिता', 'चाचा'], grandkids: ['बेटा', 'बेटी', 'भतीजा'], tag: '❌ नक्शा नहीं'},
      },
    ],
    end: {save: 'सेव करें', comment: 'शजरा देखा है?', follow: 'फ़ॉलो करें', next: 'अगला एपिसोड: गिरदावरी'},
  },
  pa: {
    hook: {kicker: 'ਜ਼ਮੀਨ ਦੀ ਜਾਣਕਾਰੀ', top: '1 ਨਕਸ਼ਾ', big: '3 ਸ਼ਬਦ', chips: ['ਸ਼ਜਰਾ', 'ਮੁਸਾਵੀ', 'ਅਕਸ ਸ਼ਜਰਾ'], sub: 'ਫ਼ਰਕ — 1 ਮਿੰਟ ਵਿੱਚ'},
    terms: [
      {term: 'ਸ਼ਜਰਾ', meaning: '= *ਪਿੰਡ ਦਾ ਨਕਸ਼ਾ*', visual: {kind: 'sheet', tone: 'green'}},
      {term: 'ਮੁਸਾਵੀ', meaning: '= *ਅਸਲ* ਨਕਸ਼ਾ', visual: {kind: 'sheet', tone: 'sepia', stamp: 'ਅਸਲ'}},
      {term: 'ਅਕਸ ਸ਼ਜਰਾ', meaning: '= ਸ਼ਜਰੇ ਦੀ *ਨਕਲ*', visual: {kind: 'copy', left: 'ਅਸਲ', right: 'ਕਾਪੀ'}},
      {
        term: 'ਸ਼ਜਰਾ ਨਸਬ',
        meaning: '= *ਫ਼ੈਮਿਲੀ ਟ੍ਰੀ*',
        badge: 'ਧਿਆਨ ਦਿਓ',
        visual: {kind: 'tree', root: 'ਦਾਦਾ', kids: ['ਪਿਤਾ', 'ਚਾਚਾ'], grandkids: ['ਪੁੱਤਰ', 'ਧੀ', 'ਭਤੀਜਾ'], tag: '❌ ਨਕਸ਼ਾ ਨਹੀਂ'},
      },
    ],
    end: {save: 'ਸੇਵ ਕਰੋ', comment: 'ਸ਼ਜਰਾ ਵੇਖਿਆ ਹੈ?', follow: 'ਫ਼ਾਲੋ ਕਰੋ', next: 'ਅਗਲਾ ਐਪੀਸੋਡ: ਗਿਰਦਾਵਰੀ'},
  },
};

const UP_TEXT = toUP(BASE.hi, (t) => {
    t.hook.top = '1 गाँव';
    t.hook.big = '1 नक्शा';
    t.hook.chips = ['नक्शा', 'गाटा', 'भू-नक्शा'];
    t.terms = [
      {term: 'नक्शा', meaning: '= *गाँव का मानचित्र*', visual: {kind: 'sheet', tone: 'green'}},
      {term: 'गाटा', meaning: '= नक्शे में *खेत* का नंबर', visual: {kind: 'map', number: '237'}},
      {
        term: 'भू-नक्शा',
        meaning: '= नक्शा *ऑनलाइन*',
        visual: {kind: 'flow', steps: [{icon: '💻', label: 'upbhunaksha.gov.in'}, {icon: '🔎', label: 'गाटा चुनें'}, {icon: '🗺️', label: 'नक्शा देखें'}]},
      },
      {
        term: 'चकबंदी',
        meaning: 'बिखरे खेत = *एक चक*',
        badge: 'ध्यान दें',
        visual: {kind: 'flow', steps: [{icon: '🧩', label: 'बिखरे खेत'}, {icon: '🔄', label: 'चकबंदी'}, {icon: '🟩', label: 'एक चक'}]},
      },
    ];
    t.end.comment = 'अपना गाटा नंबर पता है?';
    t.end.next = 'अगला एपिसोड: खसरा पड़ताल';
  });

const BR_TEXT = toBihar(BASE.hi, (t) => {
    t.hook.top = '1 मौजा';
    t.hook.big = '1 नक्शा';
    t.hook.chips = ['नक्शा', 'खेसरा', 'भू-नक्शा'];
    t.terms = [
      {term: 'नक्शा', meaning: '= *मौजा का मानचित्र*', visual: {kind: 'sheet', tone: 'green'}},
      {term: 'खेसरा', meaning: '= नक्शे में *खेत* का नंबर', visual: {kind: 'map', number: '237'}},
      {
        term: 'भू-नक्शा',
        meaning: '= नक्शा *ऑनलाइन*',
        visual: {kind: 'flow', steps: [{icon: '💻', label: 'भू-नक्शा पोर्टल'}, {icon: '🔎', label: 'मौजा चुनें'}, {icon: '🗺️', label: 'खेसरा देखें'}]},
      },
      {
        term: 'थाना नंबर',
        meaning: '= *मौजा* का पहचान नंबर',
        badge: 'ध्यान दें',
        visual: {kind: 'flow', steps: [{icon: '🏘️', label: 'मौजा'}, {icon: '🔢', label: 'थाना नंबर'}, {icon: '📜', label: 'नक्शा · खतियान'}]},
      },
    ];
    t.end.comment = 'अपना खेसरा नंबर पता है?';
    t.end.next = 'अगला एपिसोड: लगान और रसीद';
  });

const RJ_TEXT = toRajasthan(BASE.hi, (t) => {
    t.hook.top = '1 गाँव';
    t.hook.big = '1 नक्शा';
    t.hook.chips = ['नक्शा', 'खसरा', 'भू-नक्शा'];
    t.terms = [
      {term: 'नक्शा', meaning: '= *गाँव का राजस्व मानचित्र*', visual: {kind: 'sheet', tone: 'green'}},
      {term: 'खसरा', meaning: '= नक्शे में *खेत* का नंबर', visual: {kind: 'map', number: '237'}},
      {
        term: 'भू-नक्शा',
        meaning: '= नक्शा *ऑनलाइन*',
        visual: {kind: 'flow', steps: [{icon: '💻', label: 'भू-नक्शा पोर्टल'}, {icon: '🔎', label: 'गाँव चुनें'}, {icon: '🗺️', label: 'खसरा देखें'}]},
      },
      {
        term: 'मिलान रिपोर्ट',
        meaning: 'नए सर्वे के बाद *नए नंबर*',
        badge: 'ध्यान दें',
        visual: {kind: 'flow', steps: [{icon: '📜', label: 'पुराना खसरा'}, {icon: '🔄', label: 'नया सर्वे'}, {icon: '🆕', label: 'नया खसरा'}]},
      },
    ];
    t.end.comment = 'अपना खसरा नंबर पता है?';
    t.end.next = 'अगला एपिसोड: गिरदावरी';
  });

const HP_TEXT = toHimachal(BASE.hi);

const UK_TEXT = toUttarakhand(UP_TEXT, (t) => {
    t.terms[2] = {...t.terms[2], visual: {kind: 'flow', steps: [{icon: '💻', label: 'bhunaksha.uk.gov.in'}, {icon: '🔎', label: 'खसरा चुनें'}, {icon: '🗺️', label: 'नक्शा देखें'}]}};
    t.terms[3] = {term: 'मिलान', meaning: 'खतौनी + *नक्शा*', badge: 'ध्यान दें', visual: {kind: 'flow', steps: [{icon: '📄', label: 'खतौनी'}, {icon: '🗺️', label: 'नक्शा'}, {icon: '📍', label: 'मौके पर खेत'}]}};
    t.end.comment = 'अपना खसरा नंबर पता है?';
  });

const MP_TEXT = toMadhyaPradesh(RJ_TEXT, (t) => {
    t.terms[2] = {...t.terms[2], visual: {kind: 'flow', steps: [{icon: '💻', label: 'MP भूलेख WebGIS'}, {icon: '🔎', label: 'खसरा चुनें'}, {icon: '🗺️', label: 'नक्शा देखें'}]}};
    t.terms[3] = {term: 'मिलान', meaning: 'खसरा + बी-1 + *नक्शा*', badge: 'ध्यान दें', visual: {kind: 'flow', steps: [{icon: '📄', label: 'खसरा · बी-1'}, {icon: '🗺️', label: 'नक्शा'}, {icon: '📍', label: 'मौके पर खेत'}]}};
  });

const GJ_TEXT = toGujarat(MP_TEXT, 'EP06');

const MH_TEXT = toMaharashtra(MP_TEXT, 'EP06');

const KA_TEXT = toKarnataka(MP_TEXT, 'EP06');
const NL_TEXT = toNagaland(MP_TEXT, 'EP06');
const MZ_TEXT = toMizoram(MP_TEXT, 'EP06');
const MG_TEXT = toMeghalaya(MP_TEXT, 'EP06');
const AR_TEXT = toArunachal(MP_TEXT, 'EP06');
const SK_TEXT = toSikkim(MP_TEXT, 'EP06');
const MI_TEXT = toManipur(MP_TEXT, 'EP06');
const AS_TEXT = toAssam(MP_TEXT, 'EP06');
const OD_TEXT = toOdisha(MP_TEXT, 'EP06');
const TR_TEXT = toTripura(MP_TEXT, 'EP06');
const GA_TEXT = toGoa(MP_TEXT, 'EP06');
const CG_TEXT = toChhattisgarh(MP_TEXT, 'EP06');
const JH_TEXT = toJharkhand(MP_TEXT, 'EP06');
const KL_TEXT = toKerala(MP_TEXT, 'EP06');
const WB_TEXT = toWestBengal(MP_TEXT, 'EP06');
const TS_TEXT = toTelangana(MP_TEXT, 'EP06');
const AP_TEXT = toAndhraPradesh(MP_TEXT, 'EP06');
const TN_TEXT = toTamilNadu(MP_TEXT, 'EP06');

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
export const ep06Duration = (lang: Lang) => TIMING[lang].total;

const URL = 'My-patwari.com';
const IDS = ['shajra', 'musavi', 'aks', 'nasab'] as const;

export const EP06: React.FC<{lang: Lang}> = ({lang}) => {
  const t = TEXT[lang];
  const {d, cue, Voice} = TIMING[lang];
  return (
    <AbsoluteFill>
      <Background />
      <Series>
        <Series.Sequence durationInFrames={d.hook}>
          <StatHookScene duration={d.hook} {...t.hook} subAt={cue('hook', 1)} />
          <Voice id="hook" />
        </Series.Sequence>
        {IDS.map((id, i) => (
          <Series.Sequence key={id} durationInFrames={d[id]}>
            <TermScene duration={d[id]} index={i + 1} total={3} {...t.terms[i]} visualAt={cue(id, 1)} />
            <Voice id={id} />
          </Series.Sequence>
        ))}
        <Series.Sequence durationInFrames={d.end}>
          <CtaEndScene duration={d.end} {...t.end} url={URL} commentAt={Math.round(cue('end', 0) + 30)} />
          <Voice id="end" />
        </Series.Sequence>
      </Series>
      <BrandFrame episode={6} total={12} url={URL} />
    </AbsoluteFill>
  );
};
