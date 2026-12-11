/* Odisha edition, in Odia. Voice: AI4Bharat Indic Parler-TTS (speaker Manas), since free Edge voices have no Odia. Sources checked Dec 2026:
 - bhulekh.ori.nic.in (Revenue & DM Dept): RoR / khatian, plot, khata, tenant search by district, tahasil, RI circle, village; mutation status; e-Pauti land revenue.
 - revenue.odisha.gov.in: suo motu mutation on automatic transmission of Form 3 from registration offices (2016); e-mutation in tahasils; conversion under s.8-A OLR Act 1960 by Tahasildar (Form 25).
 - Tahasildar decides mutation after RI enquiry; appeal to Sub-Collector.
 - Stamp duty 5% (women 4%), registration fee 2% (IGR Odisha via IndiaFilings). */
import X from './odisha.text.json';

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

export const toOdisha = <T,>(base: T, ep: keyof typeof X): T => overlay(copy(base), X[ep]) as T;
