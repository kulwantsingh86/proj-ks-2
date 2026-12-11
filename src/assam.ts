/* Assam edition, in Assamese. Voice: AI4Bharat Indic Parler-TTS (speaker Amit), since free Edge voices have no Assamese. Sources checked Dec 2026:
 - dlrar.assam.gov.in / landrevenue.assam.gov.in: Lot Mandal verifies on Dharitree and Circle Officer approves; mutation u/s 50 Assam Land and Revenue Regulation 1886; field / office mutation at Circle Office.
 - basundhara.assam.gov.in: mutation, partition, annual patta to periodic patta conversion services.
 - Dharitree: jamabandi, chitha, dag, patta, cadastral map. Units: 1 bigha = 5 katha = 100 lessa = 14,400 sq ft.
 - Tribal belts and blocks (Chapter X ALRR): transfer restricted; DC permission.
 - Stamp duty: sources disagree, so the video only points to the IGR Assam / e-Panjeeyan calculator. */
import X from './assam.text.json';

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

export const toAssam = <T,>(base: T, ep: keyof typeof X): T => overlay(copy(base), X[ep]) as T;
