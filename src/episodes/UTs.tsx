import React from 'react';
import {AbsoluteFill, Series} from 'remotion';
import {Background} from '../components/Background';
import {BrandFrame} from '../components/BrandFrame';
import {CtaEndScene, StatHookScene, TermScene, TermVisual} from '../components/terms';
import {AudioMeta, makeTiming, sec} from '../timing';
import utAudio from './uts.ut.audio.json';

/* ---------- Union territories: land records in one video (Hindi, voice hi-IN-MadhurNeural) ----------
   Sources checked 12 Dec 2026:
   - Delhi: DC (South) / DC (West) sites — ownership record under the DLR Act 1954 is the khatauni, under the Punjab
     Land Revenue Act 1887 the jamabandi; mutation by the Tehsildar, objections to the Revenue Assistant (SDM);
     DLRC portal dlrc.delhigovt.nic.in. Revenue records cover revenue villages; DDA / MCD areas keep their own records.
   - Jammu & Kashmir: DILRMP evaluation (DoLR 2025) — one jamabandi per revenue village, girdawari register, fard;
     LRIS portal landrecords.jk.gov.in; kanal-marla in official figures. Land laws of Oct 2020: any Indian can buy
     non-agricultural land; agricultural land can be sold only to agriculturists (J&K govt FAQ, Daily Excelsior).
   - Ladakh: Ladakh Land Records (LaLR) Web GIS portal launched 29 Dec 2025, phased by revenue village;
     jamabandi and fard online at landrecords.ladakh.gov.in (Ladakh govt press releases). Agricultural land rules
     are strict, so the video says: check eligibility at the DC office first.
   - Chandigarh: jamabandi for revenue villages (UT Revenue Dept); sector properties are recorded by the Estate Office
     (leasehold / freehold), which must be checked before a deal.
   - Puducherry: patta / chitta and settlement register on Nilamagal (nilamagal.py.gov.in), FMB map copies;
     four regions — Puducherry, Karaikal, Mahe, Yanam (district sites, Directorate of Survey & Land Records).
   - Andaman & Nicobar: A&N Islands Land Revenue and Land Reforms Regulation 1966; record of rights in Form F;
     tribal reserve areas under the 1956 Protection of Aboriginal Tribes Regulation are closed to purchase;
     sale / gift / mortgage needs permission from the administration.
   - Lakshadweep: Land Revenue and Tenancy Regulation 1965; land is protected for Scheduled Tribe islanders and
     outsiders cannot buy it (1964 Protection of Scheduled Tribes Regulation); records portal land.utl.gov.in.
   - Dadra & Nagar Haveli and Daman & Diu: merged in Jan 2020; record of rights in Form 7/12, on the Avanika portal;
     Mamlatdar office. */

type Term = {term: string; meaning: string; visual: TermVisual; badge?: string};
const T: {
  hook: {kicker: string; top: string; big: string; chips: string[]; sub: string};
  terms: Term[];
  end: {save: string; comment: string; follow: string; next: string};
} = {
  hook: {kicker: 'ज़मीन की जानकारी · केंद्र शासित प्रदेश', top: '8 केंद्र शासित प्रदेश', big: '8 नियम', chips: ['दिल्ली', 'J&K', 'पुडुचेरी'], sub: 'एक वीडियो में सब'},
  terms: [
    {
      term: 'दिल्ली',
      badge: 'खतौनी',
      meaning: 'गाँव की ज़मीन = *खतौनी* / जमाबंदी',
      visual: {kind: 'flow', steps: [{icon: '📄', label: 'खतौनी · जमाबंदी'}, {icon: '💻', label: 'DLRC पोर्टल'}, {icon: '🏙️', label: 'कॉलोनी: DDA / MCD'}]},
    },
    {
      term: 'जम्मू-कश्मीर',
      badge: 'जमाबंदी',
      meaning: 'खेती की ज़मीन *सिर्फ़ किसान* को',
      visual: {kind: 'icons', items: [{icon: '🏠', label: 'ग़ैर-कृषि ज़मीन', sub: 'हर भारतीय'}, {icon: '🌾', label: 'कृषि ज़मीन', sub: 'सिर्फ़ किसान'}], footer: 'कनाल · मरला'},
    },
    {
      term: 'लद्दाख',
      badge: 'जमाबंदी',
      meaning: 'नया *ऑनलाइन* पोर्टल',
      visual: {kind: 'flow', steps: [{icon: '📄', label: 'जमाबंदी · फ़र्द'}, {icon: '💻', label: 'LaLR पोर्टल'}, {icon: '🏛️', label: 'पहले DC दफ़्तर'}]},
    },
    {
      term: 'चंडीगढ़',
      badge: 'दो सिस्टम',
      meaning: 'गाँव = जमाबंदी, सेक्टर = *एस्टेट ऑफ़िस*',
      visual: {kind: 'icons', items: [{icon: '🌾', label: 'गाँव', sub: 'जमाबंदी'}, {icon: '🏢', label: 'सेक्टर', sub: 'एस्टेट ऑफ़िस'}], footer: 'लीज़होल्ड या फ़्रीहोल्ड?'},
    },
    {
      term: 'पुडुचेरी',
      badge: 'पट्टा',
      meaning: '*पट्टा-चिट्टा* ऑनलाइन',
      visual: {kind: 'flow', steps: [{icon: '📄', label: 'पट्टा · चिट्टा'}, {icon: '💻', label: 'निलमगल पोर्टल'}, {icon: '🗺️', label: 'FMB नक्शा'}]},
    },
    {
      term: 'अंडमान-निकोबार',
      badge: 'फ़ॉर्म F',
      meaning: 'आदिवासी इलाकों में *ख़रीद नहीं*',
      visual: {kind: 'icons', items: [{icon: '📄', label: 'फ़ॉर्म F', sub: 'अधिकार रिकॉर्ड'}, {icon: '🚫', label: 'जनजाति रिज़र्व', sub: 'ख़रीद बंद'}], footer: 'बिक्री से पहले अनुमति'},
    },
    {
      term: 'लक्षद्वीप',
      badge: 'सुरक्षा',
      meaning: 'बाहरी लोग *ज़मीन नहीं* ख़रीद सकते',
      visual: {kind: 'icons', items: [{icon: '🏝️', label: 'द्वीपवासी', sub: 'अनुसूचित जनजाति'}, {icon: '🚫', label: 'बाहरी ख़रीदार', sub: 'अनुमति नहीं'}]},
    },
    {
      term: 'दादरा-दमन-दीव',
      badge: '7/12',
      meaning: 'रिकॉर्ड = *7/12* फ़ॉर्म',
      visual: {kind: 'flow', steps: [{icon: '📄', label: 'फ़ॉर्म 7/12'}, {icon: '💻', label: 'अवनिका पोर्टल'}, {icon: '🏛️', label: 'मामलतदार'}]},
    },
  ],
  end: {save: 'वीडियो सेव करें', comment: 'आप किस प्रदेश से हैं?', follow: 'फ़ॉलो करें', next: 'हर राज्य की सीरीज़ चैनल पर'},
};

const IDS = ['delhi', 'jk', 'ladakh', 'chd', 'py', 'an', 'lk', 'dnhdd'] as const;
const TIMING = makeTiming(utAudio as AudioMeta, {end: sec(3.5)});
export const utsDuration = () => TIMING.total;
const URL = 'My-patwari.com';

export const UTs: React.FC = () => {
  const {d, cue, Voice} = TIMING;
  const visAt = (id: (typeof IDS)[number]) => {
    const v = cue(id, 1);
    return Number.isFinite(v) ? v : 20;
  };
  return (
    <AbsoluteFill>
      <Background />
      <Series>
        <Series.Sequence durationInFrames={d.hook}>
          <StatHookScene duration={d.hook} {...T.hook} eq="" subAt={cue('hook', 1)} />
          <Voice id="hook" />
        </Series.Sequence>
        {IDS.map((id, i) => (
          <Series.Sequence key={id} durationInFrames={d[id]}>
            <TermScene duration={d[id]} index={i + 1} total={8} {...T.terms[i]} visualAt={visAt(id)} />
            <Voice id={id} />
          </Series.Sequence>
        ))}
        <Series.Sequence durationInFrames={d.end}>
          <CtaEndScene duration={d.end} {...T.end} url={URL} commentAt={Math.round(cue('end', 0) + 30)} />
          <Voice id="end" />
        </Series.Sequence>
      </Series>
      <BrandFrame badge="UT" url={URL} />
    </AbsoluteFill>
  );
};
