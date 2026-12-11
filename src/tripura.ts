/* Tripura edition, in Bengali (from the West Bengal script). Sources checked Dec 2026:
 - jami.tripura.gov.in (e-Jami): khatian (RoR), dag, mouza, mutation online and status, plot unit conversion, maps; search by district, sub-division, revenue circle, tehsil, mouza.
 - TLR & LR Act 1960: circles and tehsils under circle officer / tehsildar; mutation s.46 ordered by Revenue Inspector, disputed cases Deputy Collector (Revenue Circle) (court records); s.187 tribal land transfer to non-tribal needs Collector's prior permission.
 - Stamp duty 5% uniform, registration fee 1.5% plus fixed fees (registration.tripura.gov.in e-payment manual via 1acre, June 2025 revision). */
import X from './tripura.text.json';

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

export const toTripura = <T,>(base: T, ep: keyof typeof X): T => overlay(copy(base), X[ep]) as T;
