/* Haryana edition: the Hindi text with the state named on screen, plus per-episode corrections
   for anything that differs from Punjab (portals, schemes, procedures). */

const KICKER = 'ज़मीन की जानकारी';

const fixKicker = (k: string) => {
  if (k.includes('पंजाब')) return k.replace('पंजाब', 'हरियाणा');
  if (k === KICKER) return `${KICKER} · हरियाणा`;
  if (k.startsWith(`${KICKER} · `)) return `${KICKER} · हरियाणा`;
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

export const toHaryana = <T extends {hook: {kicker: string}}>(
  base: T,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  patch?: (t: any) => void,
): T => {
  const t = copy(base) as T & {hook: {kicker: string}};
  (t.hook as {kicker: string}).kicker = fixKicker(t.hook.kicker);
  patch?.(t);
  return t;
};
