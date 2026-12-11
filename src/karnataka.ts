/* Karnataka edition, in Kannada: starts from the Madhya Pradesh text (for the icon components and layout) and
   replaces every on-screen string with Kannada text from karnataka.text.json (same overlay as gujarat.ts).
   Sources (checked Dec 2026):
   - Village Accountant (grama lekkiga) under the Revenue Inspector (hobli), deputy tahsildar (nadakacheri),
     tahsildar, assistant commissioner (sub-division), deputy commissioner; duties: RTC, mutation, crop data, revenue.
   - RTC / pahani on Bhoomi (landrecords.karnataka.gov.in): record of rights, tenancy and crops; area in acre-gunta.
   - Mutation: KLR Act 1964 s.128/129; Kaveri 2.0 registration sends a J-slip to Bhoomi, MR entry opens, notice,
     30 days for objections (KLR Rules), entry checked and accepted by the Revenue Inspector.
   - Crop survey: farmers' crop survey app since 2020 (first in India), data reflected in the RTC; used for
     insurance, relief and MSP purchase (FRUITS).
   - Survey: Mojini (bhoomojini.karnataka.gov.in): survey requests, 11E sketch required to register a part sale,
     podi (sub-division).
   - Karnataka Land Reforms Act s.79A/79B (income limit, non-agriculturists) omitted in 2020; granted land needs
     permission before sale; KLR Act s.95 conversion: DC decides within 30 days or deemed approved (2023 Act),
     master plan lands need no separate conversion order (2025 Rules, Feb 2026 circular).
   - Units: 1 gunta = 33 x 33 ft = 1,089 sq ft; 40 guntas = 1 acre; cent = 1/100 acre (coastal usage).
   - Stamp duty on the higher of price and guidance value: 2% (to Rs 20 lakh), 3% (to Rs 45 lakh), 5% above, plus
     10% cess and surcharge; registration fee 2% from 31 Aug 2025; no separate rate for women. */
import KA from './karnataka.text.json';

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

export const toKarnataka = <T,>(base: T, ep: keyof typeof KA): T => overlay(copy(base), KA[ep]) as T;
