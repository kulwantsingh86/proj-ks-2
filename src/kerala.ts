/* Kerala edition, in Malayalam (overlay as karnataka.ts). Sources (checked Dec 2026):
   - Village Officer heads each village office (under the taluk/Tahsildar, RDO, Collector); thandaper (ownership account), BTR, land tax.
   - Pokkuvaravu (mutation) under the Kerala Transfer of Registry Rules 1966; online villages: Sub-Registrar sends data via ReLIS;
     digitally surveyed villages: application and sketch before registration, mutation with registration (2025).
   - Portals: Ente Bhoomi (entebhoomi.kerala.gov.in, ILIMS), ReLIS, e-Rekha; digital resurvey; area in hectare-are.
   - Kerala Conservation of Paddy Land and Wetland Act 2008: data bank; Form 5 (exclusion), Form 6 / s.27A change of nature by RDO;
     no fee up to 25 cents.
   - Sale deed: stamp duty 8% + registration fee 2% on the higher of price and fair value; no women's concession. */
import X from './kerala.text.json';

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

export const toKerala = <T,>(base: T, ep: keyof typeof X): T => overlay(copy(base), X[ep]) as T;
