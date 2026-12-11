/* West Bengal edition, in Bengali (overlay as karnataka.ts). Sources (checked Dec 2026):
   - L&LR department: Revenue Inspector (mouza), BL&LRO (block), SDL&LRO, DL&LRO; banglarbhumi.gov.in: khatian & plot info, mutation
     application and status, mouza maps; online mutation; mutation via portal, BL&LRO or RI office (wb.gov.in).
   - Units: 1 chhatak 45 sq ft, 16 chhatak = 1 katha (720), 20 katha = 1 bigha (14,400); records in acre/decimal (435.6 sq ft).
   - Conversion under s.4C WBLR Act 1955: online; BL&LRO up to 10 decimals, SDL&LRO to 100, DL&LRO above; RI inspection (silpasathi checklist).
   - Ceiling WBLR Act: 5 standard hectares for a family of 2-5, max 7. Filling ponds/water bodies prohibited.
   - Stamp duty on the higher of price and market value: 6% (urban) / 5% (rural) up to Rs 1 crore, +1% above; registration fee about 1%. */
import X from './westbengal.text.json';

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

export const toWestBengal = <T,>(base: T, ep: keyof typeof X): T => overlay(copy(base), X[ep]) as T;
