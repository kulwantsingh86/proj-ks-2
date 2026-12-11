/* Tamil Nadu edition, in Tamil: starts from the Madhya Pradesh text (for the icon components and layout) and
   replaces every on-screen string with Tamil text from tamilnadu.text.json (same overlay as karnataka.ts).
   Sources (checked Dec 2026):
   - VAO for each revenue village (must reside there), Revenue Inspector for a firka, Zonal Deputy Tahsildar,
     Tahsildar (taluk), RDO / Sub Collector (division), Collector (cra.tn.gov.in, Revenue policy notes).
   - Records: patta / chitta, A-register (survey-number-wise), FMB sketches, adangal; view and verify on
     eservices.tn.gov.in (Patta & FMB / Chitta / TSLR, A-register, Verify Patta, Verify Poramboke); extent in hectare-are.
   - Online Patta Transfer (G.O.Ms.303, 2016) on Tamil Nilam citizen portal or CSC (Rs 60); automatic patta transfer
     after registration where no sub-division; order by Zonal Deputy Tahsildar (no sub-division) / Tahsildar
     (sub-division); appeal to RDO within 30 days (cla.tn.gov.in).
   - e-Adangal app (2019) lets farmers record crops; Digital Crop Survey app (TNeGA, AgriStack) feeds adangal.
   - Ceiling: TN Land Reforms (Fixation of Ceiling on Land) Act 1961, 15 standard acres for a family of up to 5.
   - Change of land use in non-planning areas: TN Change of Land Use Rules 2017 (local authority, DTCP concurrence);
     unapproved plots not registered unless regularised (Regularisation Rules 2017, r.15(b)).
   - Stamp duty 7% (incl. transfer duty) + registration fee 2% (from 1 Apr 2023) on the higher of price and guideline
     value; women: 1% registration fee on property up to Rs 10 lakh (from 1 Apr 2025). */
import TN from './tamilnadu.text.json';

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

export const toTamilNadu = <T,>(base: T, ep: keyof typeof TN): T => overlay(copy(base), TN[ep]) as T;
