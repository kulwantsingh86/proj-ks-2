/* Bihar edition: starts from the Hindi text and replaces it with Bihar terms and facts.
   Bihar uses its own vocabulary (raajasv karmachari, halka, anchal, jamabandi panji, khesra, khatiyan,
   lagan, dakhil-kharij, mapi), so most episodes replace whole sections.
   Sources (checked Dec 2026):
   - Bihar Revenue Glossary, biharbhumi.bihar.gov.in (Oct 2025): khatiyan (CS 1905-15, RS from 1952),
     jamabandi / panji-II, khata, khesra, rakba, lagan rasid (online only), halka karmachari, raajasv adhikari,
     anchal adhikari, amin, mapi, gairmajrua aam / khas, bakasht, batai, thana number, mauza,
     katha (~1,361 sq ft Patna area, varies), dhur = 1/20 katha, bigha ~20 katha, decimal = 435.6 sq ft.
   - Bihar Land Mutation Act 2011 (s.6 CO decides on reports of karmachari / circle inspector, s.7 appeal to
     DCLR in 30 days) and Rules 2012 as amended 2017 (online petitions to Anchal Adhikari).
   - Revenue & Land Reforms Dept: mutation 35 days (no objection) / 75 days (objection) (Patna Press, Landeed).
   - Parimarjan Plus (biharbhumiplus.bihar.gov.in): correction of digitised jamabandi; heirs by vanshavali.
   - bhunaksha.bihar.gov.in (NIC), bhulagan.bihar.gov.in (online lagan), bhumijankari.bihar.gov.in (MVR).
   - Mapi fee doubled 2026 (Prabhat Khabar): rural Rs 1,000 / urban Rs 2,000 per khesra; tatkal Rs 2,000 / 4,000.
   - Stamp duty from 18 June 2026 (Notification 4060): 7%, male-to-female sale 6.6%; registration fee 2%
     (male-to-female 1.9%); MVR rural x1.6, urban x2 (csis indianstates, Prabhat Khabar, realcostiq). */

const KICKER = 'ज़मीन की जानकारी';
const STATE = 'बिहार';

const fixKicker = (k: string) => {
  if (k.includes('पंजाब')) return k.replace('पंजाब', STATE);
  if (k === KICKER) return `${KICKER} · ${STATE}`;
  if (k.startsWith(`${KICKER} · `)) return k.includes('बोनस') ? `${KICKER} · बोनस · बिहार` : `${KICKER} · ${STATE}`;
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

export const toBihar = <T extends {hook: {kicker: string}}>(
  base: T,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  patch?: (t: any) => void,
): T => {
  const t = copy(base) as T & {hook: {kicker: string}};
  (t.hook as {kicker: string}).kicker = fixKicker(t.hook.kicker);
  patch?.(t);
  return t;
};
