/* Meghalaya short series (EP04, EP08, EP11 only), in English. Customary land: Land is mostly owned by tribal clans, communities and families under Khasi, Jaintia and Garo customary law. There is no online land records portal, and records are kept offline by local revenue authorities. The Transfer of Land Act stops tribal land from being transferred to non-tribals.
 Sources checked Dec 2026: LBSNAA note on land administration in NE states; DoLR CoE land governance note (2025); Nagaland DCCP concept note; The Quint on land purchase limits; Thomson Reuters/Yahoo on Arunachal 2018 law; Meghalaya land records guides. */
import X from './meghalaya.text.json';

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

export const toMeghalaya = <T,>(base: T, ep: keyof typeof X): T => overlay(copy(base), X[ep]) as T;
