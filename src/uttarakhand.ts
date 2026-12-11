/* Uttarakhand edition: starts from the UP text (same record words: khatauni, khasra/gata, dakhil-kharij,
   lekhpal) and replaces state facts. Uttarakhand still uses the UP Land Revenue Act 1901 and the UP ZA & LR Act
   1950 as applicable in Uttarakhand, not the UP Revenue Code 2006.
   Sources (checked Dec 2026):
   - Revenue staff: patwari (hills) and lekhpal (plains) = Revenue Sub Inspector; kanungo = Revenue Inspector;
     naib tehsildar, tehsildar, SDM, DM (Board of Revenue Uttarakhand service rules; uaoa.gov.in).
   - Revenue police in hill villages, being replaced by regular police in phases since the Oct 2022 cabinet decision
     (Drishti, Tribune, IANS).
   - Units: 1 nali = 16 mutthi = 2,160 sq ft = 240 sq yd (euttaranchal, bhumiconverter); official records use hectare
     (bhumicalculator); bigha size varies.
   - bhulekh.uk.gov.in Public ROR: search by khasra, khata, owner name, registry number; free, no login;
     mutation status; Svamitva status. bhunaksha.uk.gov.in for maps.
   - Mutation: UP LR Act 1901 s.34 report to the tehsildar, s.35 order, s.33-A undisputed succession,
     s.34(5) no revenue court entertains a suit until the report is made (uaoa.gov.in Mutation.pdf, HC orders).
   - Demarcation: UP LR Act 1901 s.41, summary; possession cannot be claimed under s.41 (Uttarakhand HC).
   - Land use change: ZA & LR Act s.143 (revenue.uk.gov.in forms).
   - Land law 2025 amendment: outsiders barred from buying agricultural / horticultural land in 11 districts,
     Haridwar and Udham Singh Nagar excluded; 250 sq m residential only, affidavit, false affidavit -> land vests in
     State; DM permission removed; municipal areas outside its scope (Scroll, ThePrint, Business Standard, The Wire).
   - Stamp duty 5%, women 3.75% up to Rs 25 lakh, registration fee 2% capped at Rs 25,000
     (Stamps & Registration Dept schedule; housing.com, HomeFirst).
   - Digital crop survey under Agri Stack being rolled out in phases (Drishti). */

const KICKER = 'ज़मीन की जानकारी';
const STATE = 'उत्तराखंड';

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

export const toUttarakhand = <T extends {hook: {kicker: string}}>(
  base: T,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  patch?: (t: any) => void,
): T => {
  const t = copy(base) as T & {hook: {kicker: string}};
  (t.hook as {kicker: string}).kicker = fixKicker(t.hook.kicker);
  patch?.(t);
  return t;
};
