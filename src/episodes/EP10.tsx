import React from 'react';
import {AbsoluteFill, Series} from 'remotion';
import {Background} from '../components/Background';
import {BrandFrame} from '../components/BrandFrame';
import {CtaEndScene, StatHookScene, TermScene, TermVisual} from '../components/terms';
import {AudioMeta, makeTiming, sec} from '../timing';
import type {Lang} from './EP01';
import hiAudio from './ep10.hi.audio.json';
import paAudio from './ep10.pa.audio.json';
import hrAudio from './ep10.hr.audio.json';
import upAudio from './ep10.up.audio.json';
import brAudio from './ep10.br.audio.json';
import rjAudio from './ep10.rj.audio.json';
import hpAudio from './ep10.hp.audio.json';
import ukAudio from './ep10.uk.audio.json';
import mpAudio from './ep10.mp.audio.json';
import gjAudio from './ep10.gj.audio.json';
import mhAudio from './ep10.mh.audio.json';
import kaAudio from './ep10.ka.audio.json';
import nlAudio from './ep10.nl.audio.json';
import mzAudio from './ep10.mz.audio.json';
import mgAudio from './ep10.mg.audio.json';
import arAudio from './ep10.ar.audio.json';
import skAudio from './ep10.sk.audio.json';
import miAudio from './ep10.mi.audio.json';
import asAudio from './ep10.as.audio.json';
import odAudio from './ep10.od.audio.json';
import trAudio from './ep10.tr.audio.json';
import gaAudio from './ep10.ga.audio.json';
import cgAudio from './ep10.cg.audio.json';
import jhAudio from './ep10.jh.audio.json';
import klAudio from './ep10.kl.audio.json';
import wbAudio from './ep10.wb.audio.json';
import tsAudio from './ep10.ts.audio.json';
import apAudio from './ep10.ap.audio.json';
import tnAudio from './ep10.tn.audio.json';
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

/* ---------- EP 10: निशानदेही (short format) ----------
   Facts: Punjab Land Revenue Act 1887 s.101 — a revenue officer may, on the application of any person interested,
   define the limits of any holding or field. Punjab Land Demarcation Application System (services.india.gov.in):
   apply online to the Circle Revenue Officer, pay facilitation charges online, the application goes to the kanungo,
   who carries out the demarcation; the report is collected through the CRO. Values are made-up examples. */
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
    hook: {kicker: 'ज़मीन की जानकारी', top: 'ज़मीन की हद?', big: 'निशानदेही', chips: ['आवेदन', 'नाप', 'रिपोर्ट'], sub: 'झगड़ा नहीं — नाप!'},
    terms: [
      {term: 'निशानदेही', badge: 'क्या?', meaning: '= *हद की सरकारी नाप*', visual: {kind: 'map', number: '237'}},
      {
        term: 'आवेदन',
        badge: '1',
        meaning: '*ऑनलाइन* अर्ज़ी',
        visual: {kind: 'flow', steps: [{icon: '💻', label: 'ऑनलाइन अर्ज़ी'}, {icon: '💳', label: 'फ़ीस ऑनलाइन'}, {icon: '🏛️', label: 'सर्कल रेवेन्यू अफ़सर'}]},
      },
      {term: 'नाप', badge: '2', meaning: '*कानूनगो* मौके पर', visual: {kind: 'measure', label: 'खसरा 237'}},
      {
        term: 'रिपोर्ट',
        badge: '3',
        meaning: '*सर्कल रेवेन्यू अफ़सर* से',
        visual: {kind: 'ledger', title: 'निशानदेही रिपोर्ट', sample: 'नमूना', rows: [{label: 'खसरा नं.', value: '237'}, {label: 'नाप', value: 'कानूनगो'}, {label: 'हद', value: 'तय ✅'}]},
      },
    ],
    end: {save: 'सेव करें', comment: 'निशानदेही करवाई है?', follow: 'फ़ॉलो करें', next: 'अगला एपिसोड: ज़मीन की किस्में'},
  },
  pa: {
    hook: {kicker: 'ਜ਼ਮੀਨ ਦੀ ਜਾਣਕਾਰੀ', top: 'ਜ਼ਮੀਨ ਦੀ ਹੱਦ?', big: 'ਨਿਸ਼ਾਨਦੇਹੀ', chips: ['ਅਰਜ਼ੀ', 'ਮਿਣਤੀ', 'ਰਿਪੋਰਟ'], sub: 'ਝਗੜਾ ਨਹੀਂ — ਮਿਣਤੀ!'},
    terms: [
      {term: 'ਨਿਸ਼ਾਨਦੇਹੀ', badge: 'ਕੀ?', meaning: '= *ਹੱਦ ਦੀ ਸਰਕਾਰੀ ਮਿਣਤੀ*', visual: {kind: 'map', number: '237'}},
      {
        term: 'ਅਰਜ਼ੀ',
        badge: '1',
        meaning: '*ਆਨਲਾਈਨ* ਅਰਜ਼ੀ',
        visual: {kind: 'flow', steps: [{icon: '💻', label: 'ਆਨਲਾਈਨ ਅਰਜ਼ੀ'}, {icon: '💳', label: 'ਫ਼ੀਸ ਆਨਲਾਈਨ'}, {icon: '🏛️', label: 'ਸਰਕਲ ਰੈਵੇਨਿਊ ਅਫ਼ਸਰ'}]},
      },
      {term: 'ਮਿਣਤੀ', badge: '2', meaning: '*ਕਾਨੂੰਗੋ* ਮੌਕੇ ਉੱਤੇ', visual: {kind: 'measure', label: 'ਖਸਰਾ 237'}},
      {
        term: 'ਰਿਪੋਰਟ',
        badge: '3',
        meaning: '*ਸਰਕਲ ਰੈਵੇਨਿਊ ਅਫ਼ਸਰ* ਤੋਂ',
        visual: {kind: 'ledger', title: 'ਨਿਸ਼ਾਨਦੇਹੀ ਰਿਪੋਰਟ', sample: 'ਨਮੂਨਾ', rows: [{label: 'ਖਸਰਾ ਨੰ:', value: '237'}, {label: 'ਮਿਣਤੀ', value: 'ਕਾਨੂੰਗੋ'}, {label: 'ਹੱਦ', value: 'ਤੈਅ ✅'}]},
      },
    ],
    end: {save: 'ਸੇਵ ਕਰੋ', comment: 'ਨਿਸ਼ਾਨਦੇਹੀ ਕਰਵਾਈ ਹੈ?', follow: 'ਫ਼ਾਲੋ ਕਰੋ', next: 'ਅਗਲਾ ਐਪੀਸੋਡ: ਜ਼ਮੀਨ ਦੀਆਂ ਕਿਸਮਾਂ'},
  },
};

const UP_TEXT = toUP(BASE.hi, (t) => {
    t.hook.big = 'पैमाइश';
    t.hook.chips = ['आवेदन', 'नाप', 'आदेश'];
    t.terms = [
      {term: 'पैमाइश', badge: 'क्या?', meaning: '= *हद की सरकारी नाप*', visual: {kind: 'map', number: '237'}},
      {
        term: 'आवेदन',
        badge: '1',
        meaning: '*SDM* को अर्ज़ी',
        visual: {kind: 'flow', steps: [{icon: '📄', label: 'खतौनी, खसरा, नक्शा'}, {icon: '📝', label: 'धारा 24 की अर्ज़ी'}, {icon: '🏛️', label: 'SDM'}]},
      },
      {term: 'नाप', badge: '2', meaning: 'नक्शे के हिसाब से *मौके पर*', visual: {kind: 'measure', label: 'गाटा 237'}},
      {
        term: 'आदेश',
        badge: '3',
        meaning: 'कोशिश — *3 महीने* में',
        visual: {kind: 'ledger', title: 'पैमाइश आदेश', sample: 'नमूना', rows: [{label: 'गाटा सं.', value: '237'}, {label: 'धारा', value: '24'}, {label: 'अपील', value: 'कमिश्नर · 30 दिन'}]},
      },
    ];
    t.end.comment = 'पैमाइश करवाई है?';
    t.end.next = 'अगला एपिसोड: खतौनी की श्रेणियाँ';
  });

const BR_TEXT = toBihar(BASE.hi, (t) => {
    t.hook.big = 'मापी';
    t.hook.chips = ['आवेदन', 'अमीन', 'शुल्क'];
    t.terms = [
      {term: 'मापी', badge: 'क्या?', meaning: '= *ज़मीन की सरकारी नाप*', visual: {kind: 'map', number: '237'}},
      {
        term: 'आवेदन',
        badge: '1',
        meaning: '*ई-मापी* पोर्टल पर',
        visual: {kind: 'flow', steps: [{icon: '💻', label: 'ई-मापी पोर्टल'}, {icon: '🔎', label: 'खेसरा चुनें'}, {icon: '💳', label: 'शुल्क जमा'}]},
      },
      {term: 'अमीन', badge: '2', meaning: 'नक्शे से *मौके पर* नाप', visual: {kind: 'measure', label: 'खेसरा 237'}},
      {
        term: 'शुल्क',
        badge: 'ध्यान दें',
        meaning: 'प्रति *खेसरा*',
        visual: {kind: 'ledger', title: 'मापी शुल्क', sample: 'सामान्य', rows: [{label: 'ग्रामीण', value: '₹1,000'}, {label: 'शहरी', value: '₹2,000'}, {label: 'तत्काल', value: 'दोगुना'}]},
      },
    ];
    t.end.comment = 'मापी करवाई है?';
    t.end.next = 'अगला एपिसोड: ज़मीन की क़िस्म';
  });

const RJ_TEXT = toRajasthan(BASE.hi, (t) => {
    t.hook.big = 'सीमाज्ञान';
    t.hook.chips = ['आवेदन', 'नाप', 'सीमा-चिह्न'];
    t.terms = [
      {term: 'सीमाज्ञान', badge: 'क्या?', meaning: '= *हद की सरकारी नाप*', visual: {kind: 'map', number: '237'}},
      {
        term: 'आवेदन',
        badge: '1',
        meaning: '*अपना खाता* पर',
        visual: {kind: 'flow', steps: [{icon: '💻', label: 'अपना खाता'}, {icon: '🔎', label: 'खसरा चुनें'}, {icon: '📝', label: 'आवेदन जमा'}]},
      },
      {term: 'नाप', badge: '2', meaning: 'नक्शे से *मौके पर*', visual: {kind: 'measure', label: 'खसरा 237'}},
      {
        term: 'सीमा-चिह्न',
        badge: 'ध्यान दें',
        meaning: 'सँभालना *आपकी* ज़िम्मेदारी',
        visual: {kind: 'icons', items: [{icon: '🪨', label: 'सीमा-चिह्न', sub: 'सँभालें'}, {icon: '⚠️', label: 'तोड़ना', sub: 'दंडनीय'}]},
      },
    ];
    t.end.comment = 'सीमाज्ञान करवाया है?';
    t.end.next = 'अगला एपिसोड: खातेदारी और ज़मीन की क़िस्म';
  });

const HP_TEXT = toHimachal(BASE.hi, (t) => {
    t.hook.chips = ['आवेदन', 'नाप', 'स्थिति'];
    t.terms[1] = {term: 'आवेदन', badge: '1', meaning: '*ई-हिमभूमि* पर', visual: {kind: 'flow', steps: [{icon: '💻', label: 'ई-हिमभूमि'}, {icon: '📝', label: 'निशानदेही अनुरोध'}, {icon: '🏛️', label: 'तहसील'}]}};
    t.terms[2] = {term: 'नाप', badge: '2', meaning: 'नक्शे से *मौके पर*', visual: {kind: 'measure', label: 'खसरा 237'}};
    t.terms[3] = {term: 'स्थिति', badge: '3', meaning: 'अर्ज़ी की स्थिति *ऑनलाइन*', visual: {kind: 'flow', steps: [{icon: '🔢', label: 'आवेदन नं.'}, {icon: '💻', label: 'पोर्टल'}, {icon: '✅', label: 'स्थिति देखें'}]}};
    t.end.next = 'अगला एपिसोड: धारा 118';
  });

const UK_TEXT = toUttarakhand(UP_TEXT, (t) => {
    t.hook.big = 'सीमांकन';
    t.hook.chips = ['आवेदन', 'नाप', 'आदेश'];
    t.terms[0] = {...t.terms[0], term: 'सीमांकन'};
    t.terms[1] = {term: 'आवेदन', badge: '1', meaning: '*धारा 41* में तहसील', visual: {kind: 'flow', steps: [{icon: '📄', label: 'खसरा · खतौनी'}, {icon: '📝', label: 'धारा 41 की अर्ज़ी'}, {icon: '🏛️', label: 'तहसील'}]}};
    t.terms[2] = {term: 'नाप', badge: '2', meaning: 'नक्शे से *मौके पर*', visual: {kind: 'measure', label: 'खसरा 237'}};
    t.terms[3] = {term: 'आदेश', badge: '3', meaning: 'कब्ज़ा? *अलग वाद*', visual: {kind: 'icons', items: [{icon: '📏', label: 'सीमांकन', sub: 'हद तय'}, {icon: '⚖️', label: 'कब्ज़े का झगड़ा', sub: 'अलग वाद'}]}};
    t.end.comment = 'सीमांकन करवाया है?';
    t.end.next = 'अगला एपिसोड: नया भू-क़ानून';
  });

const MP_TEXT = toMadhyaPradesh(RJ_TEXT, (t) => {
    t.hook.big = 'सीमांकन';
    t.hook.chips = ['आवेदन', 'नाप', 'आपत्ति'];
    t.terms = [
      {term: 'सीमांकन', badge: 'क्या?', meaning: '= *हद की सरकारी नाप*', visual: {kind: 'map', number: '237'}},
      {term: 'आवेदन', badge: '1', meaning: '*तहसीलदार* को', visual: {kind: 'flow', steps: [{icon: '📄', label: 'खसरा नंबर'}, {icon: '📝', label: 'धारा 129 आवेदन'}, {icon: '🏛️', label: 'तहसीलदार'}]}},
      {term: 'नाप', badge: '2', meaning: 'RI / पटवारी *मौके पर*', visual: {kind: 'measure', label: 'खसरा 237'}},
      {term: 'आपत्ति', badge: '3', meaning: '*SDO* के पास', visual: {kind: 'icons', items: [{icon: '📏', label: 'सीमांकन रिपोर्ट', sub: 'तहसीलदार को'}, {icon: '⚖️', label: 'SDO', sub: 'धारा 129(5)'}]}},
    ];
    t.end.comment = 'सीमांकन करवाया है?';
    t.end.next = 'अगला एपिसोड: भूमिस्वामी और डायवर्शन';
  });

const GJ_TEXT = toGujarat(MP_TEXT, 'EP10');

const MH_TEXT = toMaharashtra(MP_TEXT, 'EP10');

const KA_TEXT = toKarnataka(MP_TEXT, 'EP10');
const NL_TEXT = toNagaland(MP_TEXT, 'EP10');
const MZ_TEXT = toMizoram(MP_TEXT, 'EP10');
const MG_TEXT = toMeghalaya(MP_TEXT, 'EP10');
const AR_TEXT = toArunachal(MP_TEXT, 'EP10');
const SK_TEXT = toSikkim(MP_TEXT, 'EP10');
const MI_TEXT = toManipur(MP_TEXT, 'EP10');
const AS_TEXT = toAssam(MP_TEXT, 'EP10');
const OD_TEXT = toOdisha(MP_TEXT, 'EP10');
const TR_TEXT = toTripura(MP_TEXT, 'EP10');
const GA_TEXT = toGoa(MP_TEXT, 'EP10');
const CG_TEXT = toChhattisgarh(MP_TEXT, 'EP10');
const JH_TEXT = toJharkhand(MP_TEXT, 'EP10');
const KL_TEXT = toKerala(MP_TEXT, 'EP10');
const WB_TEXT = toWestBengal(MP_TEXT, 'EP10');
const TS_TEXT = toTelangana(MP_TEXT, 'EP10');
const AP_TEXT = toAndhraPradesh(MP_TEXT, 'EP10');
const TN_TEXT = toTamilNadu(MP_TEXT, 'EP10');

const TEXT = {...BASE, up: UP_TEXT, br: BR_TEXT, rj: RJ_TEXT, hp: HP_TEXT, uk: UK_TEXT, mp: MP_TEXT, gj: GJ_TEXT, mh: MH_TEXT, ka: KA_TEXT, nl: NL_TEXT, mz: MZ_TEXT, mg: MG_TEXT, ar: AR_TEXT, sk: SK_TEXT, mi: MI_TEXT, as: AS_TEXT, od: OD_TEXT, tr: TR_TEXT, ga: GA_TEXT, cg: CG_TEXT, jh: JH_TEXT, kl: KL_TEXT, wb: WB_TEXT, ts: TS_TEXT, ap: AP_TEXT, tn: TN_TEXT, hr: toHaryana(BASE.hi, (t) => {
    t.terms[1] = {term: 'आवेदन', badge: '1', meaning: '*डिमार्केशन पोर्टल* पर', visual: {kind: 'flow', steps: [{icon: '💻', label: 'ऑनलाइन अर्ज़ी'}, {icon: '🗂️', label: 'डिमार्केशन पोर्टल'}, {icon: '🏛️', label: 'तहसील'}]}};
    t.terms[2] = {term: 'नाप', badge: '2', meaning: '*रोवर / GPS* से नाप', visual: {kind: 'measure', label: 'GPS रोवर से नाप'}};
    t.terms[3] = {term: 'रिपोर्ट', badge: '3', meaning: 'नाप के बाद *रिपोर्ट*', visual: {kind: 'ledger', title: 'निशानदेही रिपोर्ट', sample: 'नमूना', rows: [{label: 'खसरा नं.', value: '237'}, {label: 'नाप', value: 'रोवर / GPS'}, {label: 'हद', value: 'तय ✅'}]}};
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
export const ep10Duration = (lang: Lang) => TIMING[lang].total;

const URL = 'My-patwari.com';
const IDS = ['what', 'apply', 'measure', 'report'] as const;

export const EP10: React.FC<{lang: Lang}> = ({lang}) => {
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
      <BrandFrame episode={10} total={12} url={URL} />
    </AbsoluteFill>
  );
};
