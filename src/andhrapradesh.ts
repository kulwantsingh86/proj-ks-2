/* Andhra Pradesh edition, in Telugu (overlay as karnataka.ts). Sources (checked Dec 2026):
   - VRO at the village/ward secretariat; RI, Deputy Tahsildar, Tahsildar (mandal), RDO, Collector. Records: 1-B (ROR, AP Rights in Land and
     Pattadar Pass Books Act 1971), adangal (acre-cents), FMB / LP maps on meebhoomi.ap.gov.in.
   - Auto-mutation: a registered sale reaches the Tahsildar's login and 1-B/adangal update; succession via MeeSeva/secretariat, Tahsildar decides.
   - e-Crop (e-Panta) by village agriculture assistants and VROs at Rythu Seva Kendras, geo-tagged photo; basis for insurance, MSP etc.
   - Resurvey 2.0 with LPM (land parcel map) numbers. Ceiling Act 1973: 10-27 acres wet / 35-54 dry per family of five.
   - Registration Act s.22A prohibited-property list. NALA Act 2006 repealed (Act 20 of 2025); conversion fee now with panchayats / ULBs.
   - Sale deed: stamp duty 5% + transfer duty 1.5% + registration fee 1% = 7.5% on the higher of price and market value; no women's rate. */
import X from './andhrapradesh.text.json';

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

export const toAndhraPradesh = <T,>(base: T, ep: keyof typeof X): T => overlay(copy(base), X[ep]) as T;
