import React from 'react';
import {AbsoluteFill, Series} from 'remotion';
import {Background} from '../components/Background';
import {BrandFrame} from '../components/BrandFrame';
import {CtaEndScene, StatHookScene, TermScene, TermVisual} from '../components/terms';
import {AudioMeta, makeTiming, sec} from '../timing';
import type {Lang} from './EP01';
import hiAudio from './ep08.hi.audio.json';
import paAudio from './ep08.pa.audio.json';
import hrAudio from './ep08.hr.audio.json';
import upAudio from './ep08.up.audio.json';
import brAudio from './ep08.br.audio.json';
import rjAudio from './ep08.rj.audio.json';
import hpAudio from './ep08.hp.audio.json';
import ukAudio from './ep08.uk.audio.json';
import mpAudio from './ep08.mp.audio.json';
import gjAudio from './ep08.gj.audio.json';
import mhAudio from './ep08.mh.audio.json';
import kaAudio from './ep08.ka.audio.json';
import nlAudio from './ep08.nl.audio.json';
import mzAudio from './ep08.mz.audio.json';
import mgAudio from './ep08.mg.audio.json';
import arAudio from './ep08.ar.audio.json';
import skAudio from './ep08.sk.audio.json';
import miAudio from './ep08.mi.audio.json';
import asAudio from './ep08.as.audio.json';
import odAudio from './ep08.od.audio.json';
import trAudio from './ep08.tr.audio.json';
import gaAudio from './ep08.ga.audio.json';
import cgAudio from './ep08.cg.audio.json';
import jhAudio from './ep08.jh.audio.json';
import klAudio from './ep08.kl.audio.json';
import wbAudio from './ep08.wb.audio.json';
import tsAudio from './ep08.ts.audio.json';
import apAudio from './ep08.ap.audio.json';
import tnAudio from './ep08.tn.audio.json';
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

/* ---------- EP 8: रजिस्ट्री बनाम इंतकाल (short format) ----------
   Facts: registry = sale deed registered at the sub-registrar office; intkal (mutation) = patwari enters the new
   owner in the jamabandi and a revenue officer sanctions it (Punjab land records manual: no mutation goes into the
   jamabandi until sanctioned); Supreme Court, Jitendra Singh v. State of MP (2021): a mutation entry confers no
   right, title or interest and is only for fiscal purposes. Names and numbers are made-up examples. */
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
    hook: {kicker: 'ज़मीन की जानकारी', top: 'रजिस्ट्री', big: 'इंतकाल', chips: ['रजिस्ट्री ✅', 'इंतकाल ⏳'], sub: 'एक काम अभी बाकी!'},
    terms: [
      {
        term: 'रजिस्ट्री',
        badge: '1',
        meaning: '= *सेल डीड*',
        visual: {kind: 'ledger', title: '🏢 सब-रजिस्ट्रार ऑफ़िस', sample: 'नमूना', rows: [{label: 'बेचने वाला', value: 'क.ख.'}, {label: 'ख़रीदार', value: 'ग.घ.'}, {label: 'खसरा नं.', value: '237'}, {label: 'रकबा', value: '8 कनाल'}]},
      },
      {term: 'इंतकाल', badge: '2', meaning: '= *म्यूटेशन*', visual: {kind: 'mutation', label: 'जमाबंदी · मालिक', oldName: 'क.ख.', newName: 'ग.घ.', stamp: 'मंज़ूर'}},
      {
        term: 'सही क्रम',
        badge: '3',
        meaning: 'पहले *रजिस्ट्री*, फिर *इंतकाल*',
        visual: {kind: 'flow', steps: [{icon: '📜', label: 'रजिस्ट्री'}, {icon: '🔄', label: 'इंतकाल'}, {icon: '📄', label: 'नई फ़र्द में नाम'}]},
      },
      {term: 'सुप्रीम कोर्ट', badge: 'ध्यान दें', meaning: '*इंतकाल* = सिर्फ़ रिकॉर्ड', visual: {kind: 'alert', icon: '⚖️', left: 'इंतकाल', right: 'मालिकाना हक़', note: 'इंतकाल राजस्व रिकॉर्ड के लिए है'}},
    ],
    end: {save: 'सेव करें', comment: 'इंतकाल कितने दिन में?', follow: 'फ़ॉलो करें', next: 'अगला एपिसोड: इंतकाल कैसे होता है'},
  },
  pa: {
    hook: {kicker: 'ਜ਼ਮੀਨ ਦੀ ਜਾਣਕਾਰੀ', top: 'ਰਜਿਸਟਰੀ', big: 'ਇੰਤਕਾਲ', chips: ['ਰਜਿਸਟਰੀ ✅', 'ਇੰਤਕਾਲ ⏳'], sub: 'ਇੱਕ ਕੰਮ ਹਾਲੇ ਬਾਕੀ!'},
    terms: [
      {
        term: 'ਰਜਿਸਟਰੀ',
        badge: '1',
        meaning: '= *ਸੇਲ ਡੀਡ*',
        visual: {kind: 'ledger', title: '🏢 ਸਬ-ਰਜਿਸਟਰਾਰ ਦਫ਼ਤਰ', sample: 'ਨਮੂਨਾ', rows: [{label: 'ਵੇਚਣ ਵਾਲਾ', value: 'ੳ.ਅ.'}, {label: 'ਖ਼ਰੀਦਦਾਰ', value: 'ੲ.ਸ.'}, {label: 'ਖਸਰਾ ਨੰ:', value: '237'}, {label: 'ਰਕਬਾ', value: '8 ਕਨਾਲ'}]},
      },
      {term: 'ਇੰਤਕਾਲ', badge: '2', meaning: '= *ਮਿਊਟੇਸ਼ਨ*', visual: {kind: 'mutation', label: 'ਜਮ੍ਹਾਂਬੰਦੀ · ਮਾਲਕ', oldName: 'ੳ.ਅ.', newName: 'ੲ.ਸ.', stamp: 'ਮਨਜ਼ੂਰ'}},
      {
        term: 'ਸਹੀ ਤਰਤੀਬ',
        badge: '3',
        meaning: 'ਪਹਿਲਾਂ *ਰਜਿਸਟਰੀ*, ਫਿਰ *ਇੰਤਕਾਲ*',
        visual: {kind: 'flow', steps: [{icon: '📜', label: 'ਰਜਿਸਟਰੀ'}, {icon: '🔄', label: 'ਇੰਤਕਾਲ'}, {icon: '📄', label: 'ਨਵੀਂ ਫ਼ਰਦ ਵਿੱਚ ਨਾਮ'}]},
      },
      {term: 'ਸੁਪਰੀਮ ਕੋਰਟ', badge: 'ਧਿਆਨ ਦਿਓ', meaning: '*ਇੰਤਕਾਲ* = ਸਿਰਫ਼ ਰਿਕਾਰਡ', visual: {kind: 'alert', icon: '⚖️', left: 'ਇੰਤਕਾਲ', right: 'ਮਾਲਕੀ ਹੱਕ', note: 'ਇੰਤਕਾਲ ਮਾਲ ਰਿਕਾਰਡ ਲਈ ਹੈ'}},
    ],
    end: {save: 'ਸੇਵ ਕਰੋ', comment: 'ਇੰਤਕਾਲ ਕਿੰਨੇ ਦਿਨਾਂ ਵਿੱਚ?', follow: 'ਫ਼ਾਲੋ ਕਰੋ', next: 'ਅਗਲਾ ਐਪੀਸੋਡ: ਇੰਤਕਾਲ ਕਿਵੇਂ ਹੁੰਦਾ ਹੈ'},
  },
};

const UP_TEXT = toUP(BASE.hi, (t) => {
    t.hook.big = 'दाखिल-ख़ारिज';
    t.hook.chips = ['रजिस्ट्री ✅', 'दाखिल-ख़ारिज ⏳'];
    t.terms = [
      {
        term: 'रजिस्ट्री',
        badge: '1',
        meaning: '= *बैनामा / सेल डीड*',
        visual: {kind: 'ledger', title: '🏢 सब-रजिस्ट्रार ऑफ़िस', sample: 'नमूना', rows: [{label: 'बेचने वाला', value: 'क.ख.'}, {label: 'ख़रीदार', value: 'ग.घ.'}, {label: 'गाटा सं.', value: '237'}, {label: 'रकबा', value: '0.4050 हे.'}]},
      },
      {term: 'दाखिल-ख़ारिज', badge: '2', meaning: '= *नामांतरण*', visual: {kind: 'mutation', label: 'खतौनी · खातेदार', oldName: 'क.ख.', newName: 'ग.घ.', stamp: 'आदेश'}},
      {
        term: 'सही क्रम',
        badge: '3',
        meaning: 'पहले *रजिस्ट्री*, फिर *दाखिल-ख़ारिज*',
        visual: {kind: 'flow', steps: [{icon: '📜', label: 'रजिस्ट्री'}, {icon: '🔄', label: 'दाखिल-ख़ारिज'}, {icon: '📄', label: 'खतौनी में नाम'}]},
      },
      {term: 'सुप्रीम कोर्ट', badge: 'ध्यान दें', meaning: '*नामांतरण* = सिर्फ़ रिकॉर्ड', visual: {kind: 'alert', icon: '⚖️', left: 'नामांतरण', right: 'मालिकाना हक़', note: 'नामांतरण राजस्व रिकॉर्ड के लिए है'}},
    ];
    t.end.comment = 'दाखिल-ख़ारिज कितने दिन में?';
    t.end.next = 'अगला एपिसोड: दाखिल-ख़ारिज कैसे होता है';
  });

const BR_TEXT = toBihar(BASE.hi, (t) => {
    t.hook.big = 'दाखिल-ख़ारिज';
    t.hook.chips = ['रजिस्ट्री ✅', 'दाखिल-ख़ारिज ⏳'];
    t.terms = [
      {
        term: 'रजिस्ट्री',
        badge: '1',
        meaning: '= *केवाला / सेल डीड*',
        visual: {kind: 'ledger', title: '🏢 निबंधन कार्यालय', sample: 'नमूना', rows: [{label: 'बेचने वाला', value: 'क.ख.'}, {label: 'ख़रीदार', value: 'ग.घ.'}, {label: 'खेसरा सं.', value: '237'}, {label: 'रकबा', value: '12.5 डिसमिल'}]},
      },
      {term: 'दाखिल-ख़ारिज', badge: '2', meaning: '= *नामांतरण*', visual: {kind: 'mutation', label: 'जमाबंदी · रैयत', oldName: 'क.ख.', newName: 'ग.घ.', stamp: 'आदेश'}},
      {
        term: 'सही क्रम',
        badge: '3',
        meaning: 'पहले *रजिस्ट्री*, फिर *दाखिल-ख़ारिज*',
        visual: {kind: 'flow', steps: [{icon: '📜', label: 'रजिस्ट्री'}, {icon: '🔄', label: 'दाखिल-ख़ारिज'}, {icon: '📄', label: 'जमाबंदी में नाम'}]},
      },
      {term: 'सुप्रीम कोर्ट', badge: 'ध्यान दें', meaning: '*नामांतरण* = सिर्फ़ रिकॉर्ड', visual: {kind: 'alert', icon: '⚖️', left: 'नामांतरण', right: 'मालिकाना हक़', note: 'नामांतरण राजस्व रिकॉर्ड के लिए है'}},
    ];
    t.end.comment = 'दाखिल-ख़ारिज कितने दिन में?';
    t.end.next = 'अगला एपिसोड: दाखिल-ख़ारिज कैसे होता है';
  });

const RJ_TEXT = toRajasthan(BASE.hi, (t) => {
    t.hook.big = 'नामांतरण';
    t.hook.chips = ['रजिस्ट्री ✅', 'नामांतरण ⏳'];
    t.terms = [
      {
        term: 'रजिस्ट्री',
        badge: '1',
        meaning: '= *सेल डीड*',
        visual: {kind: 'ledger', title: '🏢 उप-पंजीयक कार्यालय', sample: 'नमूना', rows: [{label: 'बेचने वाला', value: 'क.ख.'}, {label: 'ख़रीदार', value: 'ग.घ.'}, {label: 'खसरा सं.', value: '237'}, {label: 'रकबा', value: '0.4500 हे.'}]},
      },
      {term: 'नामांतरण', badge: '2', meaning: '= *म्यूटेशन*', visual: {kind: 'mutation', label: 'जमाबंदी · खातेदार', oldName: 'क.ख.', newName: 'ग.घ.', stamp: 'दर्ज'}},
      {
        term: 'सही क्रम',
        badge: '3',
        meaning: 'पहले *रजिस्ट्री*, फिर *नामांतरण*',
        visual: {kind: 'flow', steps: [{icon: '📜', label: 'रजिस्ट्री'}, {icon: '🔄', label: 'नामांतरण'}, {icon: '📄', label: 'जमाबंदी में नाम'}]},
      },
      {term: 'सुप्रीम कोर्ट', badge: 'ध्यान दें', meaning: '*नामांतरण* = सिर्फ़ रिकॉर्ड', visual: {kind: 'alert', icon: '⚖️', left: 'नामांतरण', right: 'मालिकाना हक़', note: 'नामांतरण राजस्व रिकॉर्ड के लिए है'}},
    ];
    t.end.comment = 'नामांतरण कितने दिन में?';
    t.end.next = 'अगला एपिसोड: नामांतरण कैसे होता है';
  });

const HP_TEXT = toHimachal(BASE.hi);

const UK_TEXT = toUttarakhand(UP_TEXT);

const MP_TEXT = toMadhyaPradesh(RJ_TEXT, (t) => {
    t.terms[0] = {...t.terms[0], meaning: '= *विक्रय विलेख*'};
    t.terms[1] = {...t.terms[1], visual: {...t.terms[1].visual, label: 'खसरा · भूमिस्वामी'}};
    t.terms[2] = {...t.terms[2], visual: {kind: 'flow', steps: [{icon: '📜', label: 'रजिस्ट्री'}, {icon: '🔄', label: 'नामांतरण'}, {icon: '📄', label: 'खसरे में नाम'}]}};
  });

const GJ_TEXT = toGujarat(MP_TEXT, 'EP08');

const MH_TEXT = toMaharashtra(MP_TEXT, 'EP08');

const KA_TEXT = toKarnataka(MP_TEXT, 'EP08');
const NL_TEXT = toNagaland(MP_TEXT, 'EP08');
const MZ_TEXT = toMizoram(MP_TEXT, 'EP08');
const MG_TEXT = toMeghalaya(MP_TEXT, 'EP08');
const AR_TEXT = toArunachal(MP_TEXT, 'EP08');
const SK_TEXT = toSikkim(MP_TEXT, 'EP08');
const MI_TEXT = toManipur(MP_TEXT, 'EP08');
const AS_TEXT = toAssam(MP_TEXT, 'EP08');
const OD_TEXT = toOdisha(MP_TEXT, 'EP08');
const TR_TEXT = toTripura(MP_TEXT, 'EP08');
const GA_TEXT = toGoa(MP_TEXT, 'EP08');
const CG_TEXT = toChhattisgarh(MP_TEXT, 'EP08');
const JH_TEXT = toJharkhand(MP_TEXT, 'EP08');
const KL_TEXT = toKerala(MP_TEXT, 'EP08');
const WB_TEXT = toWestBengal(MP_TEXT, 'EP08');
const TS_TEXT = toTelangana(MP_TEXT, 'EP08');
const AP_TEXT = toAndhraPradesh(MP_TEXT, 'EP08');
const TN_TEXT = toTamilNadu(MP_TEXT, 'EP08');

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
export const ep08Duration = (lang: Lang) => TIMING[lang].total;

const URL = 'My-patwari.com';
const IDS = ['registry', 'intkal', 'order', 'law'] as const;

export const EP08: React.FC<{lang: Lang}> = ({lang}) => {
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
          <StatHookScene duration={d.hook} {...t.hook} eq="≠" subAt={cue('hook', 1)} />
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
      <BrandFrame episode={8} total={12} url={URL} />
    </AbsoluteFill>
  );
};
