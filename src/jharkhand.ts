/* Jharkhand edition (Hindi). Sources checked Dec 2026:
 - jharbhoomi.jharkhand.gov.in (Revenue, Registration & Land Reforms Dept): khatiyan, Register-II, khesra, online dakhil-kharij, lagan, mapi.
 - Mutation decided by Circle Officer (Anchal Adhikari) on karmchari report; Right to Service timelines 30 days / 90 days with objection; appeal DCLR.
 - CNT Act 1908 / SPT Act 1949: transfer of tribal raiyat land to non-tribal without DC permission is void.
 - jharnibandhan.gov.in: stamp duty 4%, registration fee 3%. */
import X from './jharkhand.text.json';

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

export const toJharkhand = <T,>(base: T, ep: keyof typeof X): T => overlay(copy(base), X[ep]) as T;
