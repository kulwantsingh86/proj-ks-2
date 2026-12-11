/* Gujarat edition, in Gujarati: starts from the Madhya Pradesh text (for the icon components and layout) and
   replaces every on-screen string with Gujarati text from gujarat.text.json.
   Sources (checked Dec 2026):
   - Records: village form 7/12 (VF-7 rights + VF-12 crops), 8A (all holdings of a khatedar in a village),
     VF-6 hakk patrak (mutation register); kept by the Talati-cum-Mantri; 7/12 digitally signed.
     AnyRoR (anyror.gujarat.gov.in): free view of VF-7, VF-8A, VF-6, 135-D notice; e-Dhara.
   - Hierarchy: talati, circle officer, deputy mamlatdar, mamlatdar (taluka), prant officer, collector.
   - Mutation: Gujarat Land Revenue Code 1879 s.135C/135D: entry in VF-6, notice to interested persons,
     30 days for objections, certified by an officer not below Deputy Mamlatdar; online via iORA, auto entry
     from GARVI registration through e-Dhara.
   - Measurement: iORA application (i-Mojni) to DILR with 7/12, ID; District Land Demarcation/measurement
     committees (2026 guidelines).
   - Crops: Digital Crop Survey (AgriStack), kharif and rabi, about 45 days, recorded in village form 12;
     farmers on the Farmer Registry can self-survey through the mobile app.
   - Units: records in hectare-are-sq m (e.g. 0-45-53); 1 guntha = 33 x 33 ft = 1,089 sq ft = 121 sq yd;
     40 guntha = 1 acre; vigha by custom 16 guntha (17,424 sq ft) in north/central Gujarat and Saurashtra,
     22 guntha in parts of south Gujarat (no single government figure).
   - Tenure: old tenure (juni sharat) vs new tenure (navi sharat; premium and permission needed);
     Tenancy Act s.63 bars transfer of agricultural land to non-agriculturists; NA permission under GLRC s.65.
   - Stamp duty 4.9% (3.5% + 1.4% surcharge) on the higher of price and jantri value; registration fee 1%,
     waived for property bought in the name of a woman only (garvi.gujarat.gov.in). */
import GJ from './gujarat.text.json';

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

export const toGujarat = <T,>(base: T, ep: keyof typeof GJ): T => overlay(copy(base), GJ[ep]) as T;
