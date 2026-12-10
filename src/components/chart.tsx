import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {C} from '../theme';
import {PopWords, Scene, ease} from './anim';

const fmt = (n: number) => Math.round(n).toLocaleString('en-IN');

export type Bar = {label: string; sub?: string; value: number; hl?: boolean};

/* ---------- Horizontal bar chart: each bar grows and counts up as it is spoken ---------- */
export const BarChartScene: React.FC<{
  duration: number;
  heading: string;
  unit: string; // shown after each value, e.g. "sq ft"
  bars: Bar[];
  starts: number[];
  note?: string; // small footnote shown after the last bar
}> = ({duration, heading, unit, bars, starts, note}) => {
  const frame = useCurrentFrame();
  const max = Math.max(...bars.map((b) => b.value));
  const TRACK = 920;
  const last = starts[starts.length - 1];
  return (
    <Scene duration={duration}>
      <PopWords text={heading} size={80} />
      <div style={{display: 'flex', flexDirection: 'column', gap: 34, marginTop: 56}}>
        {bars.map((b, i) => {
          const s = starts[i];
          const p = ease(frame, s, s + 12);
          const grow = ease(frame, s + 2, s + 34);
          const v = interpolate(grow, [0, 1], [0, b.value]);
          const active = frame >= s && (i === bars.length - 1 || frame < starts[i + 1]);
          const w = Math.max(24, (TRACK * b.value) / max) * grow;
          const color = b.hl ? `linear-gradient(90deg, ${C.amber}, ${C.gold})` : 'linear-gradient(90deg, #00509e, #4f9be8)';
          return (
            <div key={i} style={{opacity: p, transform: `translateX(${(1 - p) * -120}px)`}}>
              <div style={{display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 10}}>
                <div style={{fontSize: 50, fontWeight: 800, color: active ? C.gold : C.cream}}>
                  {b.label}
                  {b.sub && <span style={{fontSize: 34, fontWeight: 600, color: C.muted, marginLeft: 14}}>{b.sub}</span>}
                </div>
                <div style={{fontSize: 48, fontWeight: 800, fontVariantNumeric: 'tabular-nums'}}>
                  {fmt(v)} <span style={{fontSize: 30, fontWeight: 600, color: C.muted}}>{unit}</span>
                </div>
              </div>
              <div style={{height: 54, width: TRACK, borderRadius: 16, background: C.faint, overflow: 'hidden'}}>
                <div
                  style={{
                    height: '100%',
                    width: w,
                    borderRadius: 16,
                    background: color,
                    boxShadow: active ? `0 0 40px ${C.gold}88` : 'none',
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
      {note && (
        <div style={{marginTop: 44, textAlign: 'center', fontSize: 34, fontWeight: 600, color: C.muted, opacity: ease(frame, last + 30, last + 45)}}>
          {note}
        </div>
      )}
    </Scene>
  );
};
