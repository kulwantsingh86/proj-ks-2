/* Rajasthan edition: starts from the Hindi text and replaces it with Rajasthan terms and facts.
   Sources (checked Dec 2026):
   - Rajasthan Land Revenue Act 1956 (indiacode.nic.in): s.128 boundary disputes; s.132 annual registers (jamabandi);
     s.133 report succession/transfer to patwari / tehsildar within 3 months; s.134 fine for neglect to report;
     s.135 tehsildar records undisputed cases after inquiry, decides or refers disputed ones; s.90-A conversion.
   - Rajasthan Tenancy Act 1955: s.14 classes of tenants, s.15 khatedar, s.16 land where khatedari does not accrue,
     s.17 gair-khatedar.
   - Rajasthan Land Revenue (Land Records) Rules 1957 (patwar circles, inspector land records / girdawar);
     Duties of Tehsildars and Naib-Tehsildars Rules 1958.
   - Apna Khata (apnakhata.rajasthan.gov.in, Board of Revenue Ajmer): jamabandi nakal free (information only,
     certified copy from e-Mitra / tehsil), namantaran online (8 types), sahmati vibhajan, seemagyan, chausala jamabandi,
     khata/khasra reconciliation after resurvey (anantamias.com summary); bhunaksha.rajasthan.gov.in.
   - Girdawari: twice a year, kharif (15 Sep - 15 Oct) and rabi (Patrika); Form 13; Kisan Girdawari app (DoIT&C).
   - Units: pakka bigha 165 ft x 165 ft = 27,225 sq ft, 20 biswa; kachha bigha smaller (about 17,424 sq ft) in parts
     of western Rajasthan (1acre.in, housing.com).
   - Stamp duty: 6% (men / joint), 5% sole woman buyer, registration fee 1%, on the higher of price or DLC rate;
     surcharges extra (ClearTax, HomeFirst, e-Panjiyan). */

const KICKER = 'ज़मीन की जानकारी';
const STATE = 'राजस्थान';

const fixKicker = (k: string) => {
  if (k.includes('पंजाब')) return k.replace('पंजाब', STATE);
  if (k === KICKER) return `${KICKER} · ${STATE}`;
  if (k.startsWith(`${KICKER} · `)) return k.includes('बोनस') ? `${KICKER} · बोनस · राजस्थान` : `${KICKER} · ${STATE}`;
  return k;
};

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

export const toRajasthan = <T extends {hook: {kicker: string}}>(
  base: T,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  patch?: (t: any) => void,
): T => {
  const t = copy(base) as T & {hook: {kicker: string}};
  (t.hook as {kicker: string}).kicker = fixKicker(t.hook.kicker);
  patch?.(t);
  return t;
};
