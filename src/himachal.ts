/* Himachal Pradesh edition: starts from the Hindi text (Punjab-style terms: jamabandi, khewat, khatauni,
   intkal, shajra are also used in HP) and replaces state facts.
   Sources (checked Dec 2026):
   - HP Land Revenue Act 1954 (indiacode.nic.in, prsindia.org): s.34 periodical record by patwari; s.35 report
     acquisition of rights to patwari or the Revenue Officer (2011 amendment); s.39 mutation fees; s.40 penalty for
     not reporting within three months.
   - HP Land Records Manual 1992 para 8.1A-8.1C (himachal.nic.in): mutation may be entered by the patwari at the patwar
     circle or by the Revenue Officer at tehsil / sub-tehsil HQ; attestation by the Revenue Officer.
   - HP Land Records Manual ch.9 harvest inspections: dates per district, e.g. Bilaspur rabi 1-31 March,
     kharif 1 Oct - 15 Nov.
   - Revenue hierarchy: patwari, kanungo, naib tehsildar, tehsildar, SDM, DC (HP Revenue Department notices).
   - Himbhoomi / e-Himbhoomi (himachal.nic.in revenue, ehimbhoomi.nic.in): jamabandi and shajra nasab copies,
     online mutation request, online demarcation request and status; HP Circle Rates app.
   - Units: 1 bigha = 20 biswa = 8,712 sq ft, 1 biswa = 20 biswansi = 435.6 sq ft, 5 bigha = 1 acre
     (Wikipedia, bhumicalculator, Kotak).
   - HP Tenancy and Land Reforms Act 1972 s.118: no transfer of land to a non-agriculturist without State Government
     permission; HIMUDA purchases need no permission (Tribune).
   - HP Village Common Lands Vesting and Utilization Act 1974: shamlat vested in the State Government.
   - Stamp duty commonly cited 6% men, 4% women (up to a value limit), higher slab on costly property, registration
     fee extra; 2026 bill proposes changes (housing.com, Bajaj, 1acre, news) -> on screen: "check before registry". */

const KICKER = 'ज़मीन की जानकारी';
const STATE = 'हिमाचल प्रदेश';

const fixKicker = (k: string) => {
  if (k.includes('बोनस')) return `${KICKER} · बोनस · ${STATE}`;
  if (k.includes('पंजाब')) return k.replace('पंजाब', STATE);
  if (k === KICKER) return `${KICKER} · ${STATE}`;
  if (k.startsWith(`${KICKER} · `)) return `${KICKER} · ${STATE}`;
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

export const toHimachal = <T extends {hook: {kicker: string}}>(
  base: T,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  patch?: (t: any) => void,
): T => {
  const t = copy(base) as T & {hook: {kicker: string}};
  (t.hook as {kicker: string}).kicker = fixKicker(t.hook.kicker);
  patch?.(t);
  return t;
};
