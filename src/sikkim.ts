/* Sikkim edition, in Nepali (Edge voice ne-NP-SagarNeural). Sources checked Dec 2026:
 - District sites (Gangtok, Pakyong, Mangan, Soreng): Revenue Surveyor issues parcha; VLO / Revenue Supervisor spot verification; one-month notice; mutation order sent to VLO to correct khasra and khatiyan; Revenue Officer approves; mutation on registration needs copy of deed, Rs 50 BR, original parcha of seller; land-use change applied to SDM / RO with spot verification fee.
 - ILRMS (Land Revenue & Disaster Management Dept): parcha by block, revenue circle, khatiyan, khasra; COI / SSC of both parties; Revenue Order No. 1 (1917) restriction on Bhutia-Lepcha land.
 - Stamp duty: sources disagree, so the video points to the registration office. */
import X from './sikkim.text.json';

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

export const toSikkim = <T,>(base: T, ep: keyof typeof X): T => overlay(copy(base), X[ep]) as T;
