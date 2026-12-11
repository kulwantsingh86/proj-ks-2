/* Maharashtra edition, in Marathi: starts from the Madhya Pradesh text (for the icon components and layout) and
   replaces every on-screen string with Marathi text from maharashtra.text.json (same overlay as gujarat.ts).
   Sources (checked Dec 2026):
   - Talathi now designated "Gram Mahsul Adhikari" (Revenue & Forest Dept GR); talathi saja; duties: 7/12 and 8-A,
     village form 6 mutation entries, crop inspection in village form 12, land revenue collection.
   - Hierarchy: talathi, mandal adhikari (circle officer), naib tahsildar, tahsildar, sub-divisional officer, collector.
   - 7/12 = village form 7 (record of rights) + form 12 (crop register); occupant class 1 / class 2 (MLRC s.29);
     Mahabhumi / bhulekh.mahabhumi.gov.in, digitally signed 7/12 and 8-A Rs 15.
   - Mutation: MLRC 1966 s.149 report, s.150 register of mutations, notice (form IX), 15 days, certified by the
     circle officer; s.154 registrar intimates the talathi; e-Ferfar.
   - e-Peek Pahani: farmers record crops through the mobile app into village form 12 (GR, kharif and rabi).
   - Measurement: e-Mojani / e-Measurement 2.0 online applications to the Land Records office; 2026 decision to
     appoint licensed private surveyors in every district and a 30-day measurement target.
   - Class 2 land needs Collector permission and nazrana; Tenancy Act s.63 bars sale to non-agriculturists.
   - NA: MLRC (Second Amendment) Act 2025 + GR 10 Feb 2026: no separate NA permission where the use is allowed
     by the DP/RP, building permission suffices, one-time premium, annual NA tax abolished.
   - Units: guntha 33 x 33 ft = 1,089 sq ft; 40 guntha = 1 acre; are = 100 sq m; 7/12 area in hectare-are.
   - Stamp duty on the higher of agreement value and ready reckoner value; Mumbai 6% incl. 1% metro cess;
     registration fee 1%, max Rs 30,000; women 1% concession on residential property in sole name. */
import MH from './maharashtra.text.json';

// Deep copy that keeps functions (icon components) as they are.
const copy = <T,>(v: T): T => {
  if (Array.isArray(v)) return v.map(copy) as unknown as T;
  if (v && typeof v === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, x] of Object.entries(v as Record<string, unknown>)) out[k] = copy(x);
    return out as T;
  }
  return v;
};

// Overlay the Gujarati patch: objects merge key by key (so icon functions from the base stay),
// arrays merge item by item and take the patch's length, and a visual of another kind is replaced whole.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const overlay = (base: any, patch: any): any => {
  if (Array.isArray(patch)) {
    return patch.map((p: unknown, i: number) => (Array.isArray(base) && i < base.length ? overlay(base[i], p) : copy(p)));
  }
  if (patch && typeof patch === 'object') {
    if (!base || typeof base !== 'object' || Array.isArray(base)) return copy(patch);
    if ('kind' in patch && base.kind !== patch.kind) return copy(patch);
    const out = {...base};
    for (const [k, v] of Object.entries(patch)) out[k] = overlay(base[k], v);
    return out;
  }
  return patch;
};

export const toMaharashtra = <T,>(base: T, ep: keyof typeof MH): T => overlay(copy(base), MH[ep]) as T;
