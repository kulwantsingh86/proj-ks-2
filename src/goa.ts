/* Goa edition (English narration; Konkani has no free neural voice). Sources checked Dec 2026:
 - DSLR Goa (dslr.goa.gov.in): Form I & XIV (rural RoR), Form D (urban), mutation status and public notices, survey plans.
 - Collectorate citizen charter (goa.gov.in): Form I & XIV from village Talathi; mutation applied to Talathi under s.96 Goa LRC 1968, notice in Form X with 15 days for objections, certified by Mamlatdar / Jt. Mamlatdar.
 - Conversion sanad by Collector under s.32 Goa Land Revenue Code 1968 (Goa IPB service sheet; Conversion Rules 1969).
 - Stamp duty slabs notified July 2026 (The Goan, 8 Jul 2026): 3% up to Rs 50 lakh, 4%, 4.5%, 5%, 6% above Rs 5 crore; no women's rate; registration fee extra. */
import X from './goa.text.json';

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

export const toGoa = <T,>(base: T, ep: keyof typeof X): T => overlay(copy(base), X[ep]) as T;
