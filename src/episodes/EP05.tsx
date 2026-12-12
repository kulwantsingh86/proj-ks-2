import React from 'react';
import {AbsoluteFill, Series} from 'remotion';
import {Background} from '../components/Background';
import {BrandFrame} from '../components/BrandFrame';
import {CtaEndScene, RecapScene, StatHookScene, TermScene, TermVisual} from '../components/terms';
import {AudioMeta, makeTiming, sec} from '../timing';
import type {Lang} from './EP01';
import hiAudio from './ep05.hi.audio.json';
import paAudio from './ep05.pa.audio.json';
import hrAudio from './ep05.hr.audio.json';
import upAudio from './ep05.up.audio.json';
import brAudio from './ep05.br.audio.json';
import rjAudio from './ep05.rj.audio.json';
import hpAudio from './ep05.hp.audio.json';
import ukAudio from './ep05.uk.audio.json';
import mpAudio from './ep05.mp.audio.json';
import gjAudio from './ep05.gj.audio.json';
import mhAudio from './ep05.mh.audio.json';
import kaAudio from './ep05.ka.audio.json';
import nlAudio from './ep05.nl.audio.json';
import mzAudio from './ep05.mz.audio.json';
import mgAudio from './ep05.mg.audio.json';
import arAudio from './ep05.ar.audio.json';
import skAudio from './ep05.sk.audio.json';
import miAudio from './ep05.mi.audio.json';
import asAudio from './ep05.as.audio.json';
import odAudio from './ep05.od.audio.json';
import trAudio from './ep05.tr.audio.json';
import gaAudio from './ep05.ga.audio.json';
import cgAudio from './ep05.cg.audio.json';
import jhAudio from './ep05.jh.audio.json';
import klAudio from './ep05.kl.audio.json';
import wbAudio from './ep05.wb.audio.json';
import tsAudio from './ep05.ts.audio.json';
import apAudio from './ep05.ap.audio.json';
import tnAudio from './ep05.tn.audio.json';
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

/* ---------- EP 5: खसरा · खेवट · खतौनी (short format, ~50s) ----------
   Khasra = field number, Khewat = owners' account with shares, Khatauni = cultivation record.
   Map numbers and owner shares are made-up examples. */
const PORTAL = {hi: 'jamabandi.punjab.gov.in', pa: 'jamabandi.punjab.gov.in', hr: 'jamabandi.nic.in', up: 'upbhulekh.gov.in', br: 'biharbhumi.bihar.gov.in', rj: 'apnakhata.rajasthan.gov.in', hp: 'himachal.nic.in/revenue', uk: 'bhulekh.uk.gov.in', mp: 'mpbhulekh.gov.in', gj: 'anyror.gujarat.gov.in', mh: 'bhulekh.mahabhumi.gov.in', ka: 'landrecords.karnataka.gov.in', nl: '—', mz: '—', mg: '—', ar: '—', sk: 'ilrms.sikkim.gov.in', mi: 'louchapathap.nic.in', as: 'dharitree.assam.gov.in', od: 'bhulekh.ori.nic.in', tr: 'jami.tripura.gov.in', ga: 'dslr.goa.gov.in', cg: 'bhuiyan.cg.nic.in', jh: 'jharbhoomi.jharkhand.gov.in', kl: 'entebhoomi.kerala.gov.in', wb: 'banglarbhumi.gov.in', ts: 'bhubharati.telangana.gov.in', ap: 'meebhoomi.ap.gov.in', tn: 'eservices.tn.gov.in'};
const BASE: Record<
  'hi' | 'pa',
  {
    hook: {kicker: string; top: string; big: string; chips: string[]; sub: string};
    terms: {term: string; meaning: string; visual: TermVisual}[];
    recap: {heading: string; rows: {term: string; icon: string; meaning: string}[]};
    end: {save: string; comment: string; follow: string; next: string};
  }
> = {
  hi: {
    hook: {kicker: 'ज़मीन की जानकारी', top: '1 ज़मीन', big: '3 नंबर', chips: ['खसरा', 'खेवट', 'खतौनी'], sub: 'फ़र्क — 1 मिनट में'},
    terms: [
      {term: 'खसरा', meaning: '= *खेत* का नंबर', visual: {kind: 'map', number: '237'}},
      {
        term: 'खेवट',
        meaning: '= *मालिकों* का खाता',
        visual: {kind: 'owners', owners: [{name: 'मालिक 1', share: '1/2', frac: 0.5}, {name: 'मालिक 2', share: '1/4', frac: 0.25}, {name: 'मालिक 3', share: '1/4', frac: 0.25}]},
      },
      {term: 'खतौनी', meaning: '= *खेती* का खाता', visual: {kind: 'farm', label: 'खेती कौन करता है?'}},
    ],
    recap: {
      heading: 'याद *रखें*',
      rows: [
        {term: 'खसरा', icon: '🗺️', meaning: 'खेत'},
        {term: 'खेवट', icon: '👤', meaning: 'मालिक'},
        {term: 'खतौनी', icon: '🌾', meaning: 'खेती'},
      ],
    },
    end: {save: 'सेव करें', comment: 'अपना ज़िला बताएँ', follow: 'फ़ॉलो करें', next: 'अगला एपिसोड: शजरा — गाँव का नक्शा'},
  },
  pa: {
    hook: {kicker: 'ਜ਼ਮੀਨ ਦੀ ਜਾਣਕਾਰੀ', top: '1 ਜ਼ਮੀਨ', big: '3 ਨੰਬਰ', chips: ['ਖਸਰਾ', 'ਖੇਵਟ', 'ਖਤੌਨੀ'], sub: 'ਫ਼ਰਕ — 1 ਮਿੰਟ ਵਿੱਚ'},
    terms: [
      {term: 'ਖਸਰਾ', meaning: '= *ਖੇਤ* ਦਾ ਨੰਬਰ', visual: {kind: 'map', number: '237'}},
      {
        term: 'ਖੇਵਟ',
        meaning: '= *ਮਾਲਕਾਂ* ਦਾ ਖਾਤਾ',
        visual: {kind: 'owners', owners: [{name: 'ਮਾਲਕ 1', share: '1/2', frac: 0.5}, {name: 'ਮਾਲਕ 2', share: '1/4', frac: 0.25}, {name: 'ਮਾਲਕ 3', share: '1/4', frac: 0.25}]},
      },
      {term: 'ਖਤੌਨੀ', meaning: '= *ਖੇਤੀ* ਦਾ ਖਾਤਾ', visual: {kind: 'farm', label: 'ਖੇਤੀ ਕੌਣ ਕਰਦਾ ਹੈ?'}},
    ],
    recap: {
      heading: 'ਯਾਦ *ਰੱਖੋ*',
      rows: [
        {term: 'ਖਸਰਾ', icon: '🗺️', meaning: 'ਖੇਤ'},
        {term: 'ਖੇਵਟ', icon: '👤', meaning: 'ਮਾਲਕ'},
        {term: 'ਖਤੌਨੀ', icon: '🌾', meaning: 'ਖੇਤੀ'},
      ],
    },
    end: {save: 'ਸੇਵ ਕਰੋ', comment: 'ਆਪਣਾ ਜ਼ਿਲ੍ਹਾ ਦੱਸੋ', follow: 'ਫ਼ਾਲੋ ਕਰੋ', next: 'ਅਗਲਾ ਐਪੀਸੋਡ: ਸ਼ਜਰਾ — ਪਿੰਡ ਦਾ ਨਕਸ਼ਾ'},
  },
};

const UP_TEXT = toUP(BASE.hi, (t) => {
    t.hook.big = '3 शब्द';
    t.hook.chips = ['खसरा', 'खाता', 'खतौनी'];
    t.terms = [
      {term: 'खसरा', meaning: '= *खेत* का रिकॉर्ड', visual: {kind: 'map', number: '237'}},
      {
        term: 'खाता',
        meaning: '= *खातेदारों* का खाता',
        visual: {kind: 'owners', owners: [{name: 'खातेदार 1', share: '1/2', frac: 0.5}, {name: 'खातेदार 2', share: '1/4', frac: 0.25}, {name: 'खातेदार 3', share: '1/4', frac: 0.25}]},
      },
      {
        term: 'खतौनी',
        meaning: '= *सारे खातों* का रजिस्टर',
        visual: {kind: 'ledger', title: 'खतौनी', sample: 'नमूना', rows: [{label: 'खाता सं.', value: '00045'}, {label: 'खातेदार', value: 'क.ख.'}, {label: 'गाटा सं.', value: '237, 238'}]},
      },
    ];
    t.recap.rows = [
      {term: 'खसरा', icon: '🗺️', meaning: 'खेत'},
      {term: 'खाता', icon: '👤', meaning: 'खातेदार'},
      {term: 'खतौनी', icon: '📒', meaning: 'रजिस्टर'},
    ];
    t.end.next = 'अगला एपिसोड: गाँव का नक्शा';
  });

const BR_TEXT = toBihar(BASE.hi, (t) => {
    t.hook.big = '3 शब्द';
    t.hook.chips = ['खेसरा', 'खाता', 'खतियान'];
    t.terms = [
      {term: 'खेसरा', meaning: '= *खेत* का नंबर', visual: {kind: 'map', number: '237'}},
      {
        term: 'खाता',
        meaning: '= *रैयत* का खाता',
        visual: {kind: 'owners', owners: [{name: 'रैयत 1', share: '1/2', frac: 0.5}, {name: 'रैयत 2', share: '1/4', frac: 0.25}, {name: 'रैयत 3', share: '1/4', frac: 0.25}]},
      },
      {
        term: 'खतियान',
        meaning: '= *सर्वे* का अधिकार-अभिलेख',
        visual: {kind: 'ledger', title: 'खतियान', sample: 'नमूना', rows: [{label: 'खाता सं.', value: '45'}, {label: 'रैयत', value: 'क.ख.'}, {label: 'खेसरा सं.', value: '237, 238'}]},
      },
    ];
    t.recap.rows = [
      {term: 'खेसरा', icon: '🗺️', meaning: 'खेत'},
      {term: 'खाता', icon: '👤', meaning: 'रैयत'},
      {term: 'खतियान', icon: '📒', meaning: 'अभिलेख'},
    ];
    t.end.next = 'अगला एपिसोड: गाँव का नक्शा';
  });

const RJ_TEXT = toRajasthan(BASE.hi, (t) => {
    t.hook.big = '3 शब्द';
    t.hook.chips = ['खसरा', 'खाता', 'खातेदार'];
    t.terms = [
      {term: 'खसरा', meaning: '= *खेत* का नंबर', visual: {kind: 'map', number: '237'}},
      {
        term: 'खाता',
        meaning: '= *होल्डिंग*, कई खेत, कई साझेदार',
        visual: {kind: 'owners', owners: [{name: 'खातेदार 1', share: '1/2', frac: 0.5}, {name: 'खातेदार 2', share: '1/4', frac: 0.25}, {name: 'खातेदार 3', share: '1/4', frac: 0.25}]},
      },
      {
        term: 'खातेदार',
        meaning: '= जमाबंदी में *दर्ज* मालिक',
        visual: {kind: 'ledger', title: 'जमाबंदी', sample: 'नमूना', rows: [{label: 'खाता सं.', value: '45'}, {label: 'खातेदार', value: 'क.ख.'}, {label: 'खसरा सं.', value: '237, 238'}]},
      },
    ];
    t.recap.rows = [
      {term: 'खसरा', icon: '🗺️', meaning: 'खेत'},
      {term: 'खाता', icon: '📂', meaning: 'होल्डिंग'},
      {term: 'खातेदार', icon: '👤', meaning: 'दर्ज मालिक'},
    ];
    t.end.next = 'अगला एपिसोड: गाँव का नक्शा';
  });

const HP_TEXT = toHimachal(BASE.hi);

const UK_TEXT = toUttarakhand(UP_TEXT);

const MP_TEXT = toMadhyaPradesh(RJ_TEXT, (t) => {
    t.hook.chips = ['खसरा', 'बी-1', 'भूमिस्वामी'];
    t.terms[1] = {term: 'बी-1', meaning: '= *खतौनी*, सारे खसरे एक साथ', visual: {kind: 'ledger', title: 'बी-1', sample: 'नमूना', rows: [{label: 'खाता सं.', value: '45'}, {label: 'खसरा सं.', value: '237, 238'}, {label: 'कुल रकबा', value: '0.8100 हे.'}]}};
    t.terms[2] = {term: 'भूमिस्वामी', meaning: '= रिकॉर्ड में *दर्ज* मालिक', visual: {kind: 'icons', items: [{icon: '🧑‍🌾', label: 'भूमिस्वामी', sub: 'धारा 158'}, {icon: '📄', label: 'खसरा · बी-1', sub: 'में नाम'}]}};
    t.recap.rows = [
      {term: 'खसरा', icon: '🗺️', meaning: 'खेत'},
      {term: 'बी-1', icon: '📂', meaning: 'पूरी होल्डिंग'},
      {term: 'भूमिस्वामी', icon: '👤', meaning: 'दर्ज मालिक'},
    ];
  });

const GJ_TEXT = toGujarat(MP_TEXT, 'EP05');

const MH_TEXT = toMaharashtra(MP_TEXT, 'EP05');

const KA_TEXT = toKarnataka(MP_TEXT, 'EP05');
const NL_TEXT = toNagaland(MP_TEXT, 'EP05');
const MZ_TEXT = toMizoram(MP_TEXT, 'EP05');
const MG_TEXT = toMeghalaya(MP_TEXT, 'EP05');
const AR_TEXT = toArunachal(MP_TEXT, 'EP05');
const SK_TEXT = toSikkim(MP_TEXT, 'EP05');
const MI_TEXT = toManipur(MP_TEXT, 'EP05');
const AS_TEXT = toAssam(MP_TEXT, 'EP05');
const OD_TEXT = toOdisha(MP_TEXT, 'EP05');
const TR_TEXT = toTripura(MP_TEXT, 'EP05');
const GA_TEXT = toGoa(MP_TEXT, 'EP05');
const CG_TEXT = toChhattisgarh(MP_TEXT, 'EP05');
const JH_TEXT = toJharkhand(MP_TEXT, 'EP05');
const KL_TEXT = toKerala(MP_TEXT, 'EP05');
const WB_TEXT = toWestBengal(MP_TEXT, 'EP05');
const TS_TEXT = toTelangana(MP_TEXT, 'EP05');
const AP_TEXT = toAndhraPradesh(MP_TEXT, 'EP05');
const TN_TEXT = toTamilNadu(MP_TEXT, 'EP05');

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
export const ep05Duration = (lang: Lang) => TIMING[lang].total;

const URL = 'My-patwari.com';
const IDS = ['khasra', 'khewat', 'khatauni'] as const;

export const EP05: React.FC<{lang: Lang}> = ({lang}) => {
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
        <Series.Sequence durationInFrames={d.recap}>
          <RecapScene duration={d.recap} heading={t.recap.heading} rows={t.recap.rows} portal={PORTAL[lang]} portalAt={cue('recap', 1)} />
          <Voice id="recap" />
        </Series.Sequence>
        <Series.Sequence durationInFrames={d.end}>
          <CtaEndScene duration={d.end} {...t.end} url={URL} commentAt={Math.round(cue('end', 0) + 30)} />
          <Voice id="end" />
        </Series.Sequence>
      </Series>
      <BrandFrame episode={5} total={12} url={URL} />
    </AbsoluteFill>
  );
};
