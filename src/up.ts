/* Uttar Pradesh edition: starts from the Hindi text and replaces it with UP terms and facts.
   UP uses its own vocabulary (Lekhpal, khatauni, gata, padtal, dakhil-kharij, paimaish), so most
   episodes replace whole sections rather than a few words.
   Sources (checked Dec 2026):
   - UP Revenue Code, 2006 (indiacode.nic.in): s.16 Lekhpal/Revenue Inspector, s.24 boundary disputes,
     s.30-32 map/khasra/khatauni, s.33-35 mutation, s.74 tenure classes, s.80 non-agricultural use.
   - UP Revenue Code Rules, 2016: r.22 (demarcation application to SDO), r.34 (proclamation, 45/90 days).
   - upbhulekh.gov.in / upbhunaksha.gov.in (Board of Revenue), vaad.up.nic.in (RCCMS), igrsup.gov.in.
   - UP land type list (khatauni categories 1-क, 2, 5-1, 5-2, 6).
   - UP Cabinet, July 2025: 1% stamp-duty rebate for women on property up to Rs 1 crore.
   - Bigha: no statutory size; ~27,225 sq ft (20 biswa) east UP/Lucknow, often 5 biswa (~6,806 sq ft)
     in west UP (en.wikipedia.org/wiki/Bigha). Official records state area in hectares. */

const KICKER = 'ज़मीन की जानकारी';
const STATE = 'उत्तर प्रदेश';

const fixKicker = (k: string) => {
  if (k.includes('पंजाब')) return k.replace('पंजाब', STATE);
  if (k === KICKER) return `${KICKER} · ${STATE}`;
  if (k.startsWith(`${KICKER} · `)) return k.includes('बोनस') ? `${KICKER} · बोनस · UP` : `${KICKER} · ${STATE}`;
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

export const toUP = <T extends {hook: {kicker: string}}>(
  base: T,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  patch?: (t: any) => void,
): T => {
  const t = copy(base) as T & {hook: {kicker: string}};
  (t.hook as {kicker: string}).kicker = fixKicker(t.hook.kicker);
  patch?.(t);
  return t;
};
