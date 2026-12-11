/* Madhya Pradesh edition: starts from the Rajasthan text (same shape: khasra, namantaran decided by the tehsildar)
   and replaces it with Madhya Pradesh terms and facts.
   Sources (checked Dec 2026):
   - MP Land Revenue Code 1959 (prsindia, indiankanoon): s.109 report acquisition of rights (within 6 months,
     obligatory not mandatory per MP HC); s.110 tehsildar registers the case within 15 days, notice, order; undisputed
     within 2 months, disputed within 6 months, else report to the Collector (s.110(7)); s.112 intimation of transfers
     by registering officers; s.129 demarcation (report to tehsildar in Form II, objection to SDO under s.129(5), no
     further appeal s.129(8)); s.158 bhumiswami (incl. lease holders, s.158(3) with s.165(7-b) prior permission);
     s.59 diversion as substituted in 2018 (bhumiswami deposits premium and informs the SDO; SDO assesses with penalty
     if not informed, s.59(9)).
   - Hierarchy: patwari (halka), revenue inspector (RI circle), naib tehsildar, tehsildar, SDO, Collector
     (MP Bhulekh search order: district, RI circle, tehsil, halka, village).
   - MP Bhulekh (mpbhulekh.gov.in): free service khasra / B-1 / map, digitally certified copies; WebGIS 2.0
     (webgis2.mpbhulekh.gov.in) statewide from 30 July 2025.
   - Digital crop survey (SAARA app) kharif and rabi; MP Kisan app self declaration and objection; crop data updated
     on MP Bhulekh after verification (saara.mp.gov.in manuals, Drishti).
   - Units: records in hectare; bigha varies, often quoted 20 katha x 600 sq ft = 12,000 sq ft (Wikipedia, Kotak).
   - Stamp duty 7.5% and registration fee 3%, guideline value on SAMPADA 2.0; most 2026 sources list one rate for men
     and women (Bajaj, Kotak, Godrej, HomeFirst). */

const KICKER = 'ज़मीन की जानकारी';
const STATE = 'मध्यप्रदेश';

const fixKicker = (k: string) => (k.includes('बोनस') ? `${KICKER} · बोनस · ${STATE}` : `${KICKER} · ${STATE}`);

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

export const toMadhyaPradesh = <T extends {hook: {kicker: string}}>(
  base: T,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  patch?: (t: any) => void,
): T => {
  const t = copy(base) as T & {hook: {kicker: string}};
  (t.hook as {kicker: string}).kicker = fixKicker(t.hook.kicker);
  patch?.(t);
  return t;
};
