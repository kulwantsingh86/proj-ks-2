/* Telangana edition, in Telugu (overlay as karnataka.ts). Sources (checked Dec 2026):
   - VRO posts abolished 2020; Grama Palana Officers (GPO) for each revenue village from 2025; RI, Tahsildar (mandal), RDO, Collector.
   - Bhu Bharati (Record of Rights in Land) Act 2025, in force 14 Apr 2025, portal bhubharati.telangana.gov.in; pahani and ROR-1B in acre-guntas;
     agricultural sale: slot, registration and mutation by the Tahsildar; succession: Tahsildar inquiry within a time limit; appeals RDO then Collector.
   - Bhudhaar unique parcel number and resurvey; licensed surveyors per mandal; survey map before registration/mutation.
   - Crop booking by Agricultural Extension Officers. Ceiling Act 1973: 10-27 acres wet / 35-54 dry per family of five. s.22A prohibited list.
   - Conversion under the Agricultural Land (Conversion for Non-Agricultural Purposes) Act 2006 (NALA) via Bhu Bharati, RDO, 3% of basic value.
   - Sale deed since 22 Jul 2021: stamp duty 5.5% + transfer duty 1.5% + registration fee 0.5% = 7.5% (gram panchayat 5.5% + 2%). */
import X from './telangana.text.json';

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

export const toTelangana = <T,>(base: T, ep: keyof typeof X): T => overlay(copy(base), X[ep]) as T;
