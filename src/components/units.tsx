import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {C} from '../theme';
import {GlassCard, PopWords, Scene, ease} from './anim';

const fmt = (n: number, decimals = 0) =>
  n.toLocaleString('en-IN', {minimumFractionDigits: decimals, maximumFractionDigits: decimals});

/* ---------- Unit builder: each unit is made of N of the previous one ---------- */
export type UnitStep = {name: string; eq: string; value: string; cols: number; rows: number};

export const UnitBuildScene: React.FC<{
  duration: number;
  heading: string;
  intro: {name: string; value: string}; // e.g. 1 karam = 5.5 ft (shown before the first step)
  ruler?: string; // label under the intro ruler (default: one karam)
  steps: UnitStep[];
  starts: number[]; // frame each step begins (synced to voice)
}> = ({duration, heading, intro, ruler, steps, starts}) => {
  const frame = useCurrentFrame();
  let active = -1;
  starts.forEach((s, i) => {
    if (frame >= s) active = i;
  });
  const BOX = 600;

  const introP = ease(frame, 10, 30);
  const introOut = active >= 0 ? ease(frame, starts[0], starts[0] + 10) : 0;

  return (
    <Scene duration={duration}>
      <PopWords text={heading} size={80} />

      {/* Equation card */}
      <div style={{height: 210, marginTop: 30, position: 'relative'}}>
        {active < 0 ? (
          <GlassCard style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: introP}}>
            <div style={{fontSize: 76, fontWeight: 800}}>{intro.name}</div>
            <div style={{fontSize: 50, fontWeight: 800, color: C.gold}}>{intro.value}</div>
          </GlassCard>
        ) : (
          steps.map((st, i) => {
            if (i !== active) return null;
            const p = ease(frame, starts[i], starts[i] + 14);
            return (
              <GlassCard
                key={i}
                style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  opacity: p,
                  transform: `translateY(${(1 - p) * 30}px)`,
                  borderColor: `${C.gold}88`,
                }}
              >
                <div style={{fontSize: 76, fontWeight: 800, lineHeight: 1.1}}>
                  {st.name} <span style={{color: C.gold}}>{st.eq}</span>
                </div>
                <div style={{marginTop: 14, fontSize: 46, fontWeight: 800, padding: '6px 28px', borderRadius: 999, background: C.amber}}>{st.value}</div>
              </GlassCard>
            );
          })
        )}
      </div>

      {/* Visual */}
      <div style={{height: BOX + 40, display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: 20}}>
        {active < 0 ? (
          // Ruler: one karam
          <div style={{opacity: introP * (1 - introOut), width: 700}}>
            <div style={{height: 70, borderRadius: 12, background: `linear-gradient(90deg, ${C.amber}, ${C.gold})`, transform: `scaleX(${introP})`, transformOrigin: 'left', position: 'relative'}}>
              {[...Array(12)].map((_, k) => (
                <div key={k} style={{position: 'absolute', left: `${(k / 11) * 100}%`, top: 0, width: 4, height: k % 2 ? 24 : 40, background: C.deep}} />
              ))}
            </div>
            <div style={{textAlign: 'center', fontSize: 48, fontWeight: 800, marginTop: 20}}>{ruler ?? '← 5.5 ft →'}</div>
          </div>
        ) : (
          (() => {
            const st = steps[active];
            const s0 = starts[active];
            const cell = Math.min(BOX / st.cols, BOX / st.rows);
            const gap = Math.max(4, cell * 0.06);
            return (
              <div style={{display: 'grid', gridTemplateColumns: `repeat(${st.cols}, ${cell - gap}px)`, gap}}>
                {[...Array(st.cols * st.rows)].map((_, k) => {
                  const d = s0 + 6 + k * Math.min(4, 40 / (st.cols * st.rows));
                  const p = ease(frame, d, d + 10);
                  const first = k === 0 && active > 0;
                  return (
                    <div
                      key={k}
                      style={{
                        width: cell - gap,
                        height: cell - gap,
                        borderRadius: Math.max(6, cell * 0.08),
                        transform: `scale(${p})`,
                        background: first
                          ? `linear-gradient(145deg, ${C.gold}, ${C.amber})`
                          : 'linear-gradient(145deg, rgba(79,155,232,0.55), rgba(0,80,158,0.55))',
                        border: `3px solid ${first ? C.cream : 'rgba(255,255,255,0.35)'}`,
                        boxShadow: first ? `0 0 30px ${C.gold}88` : '0 8px 20px rgba(0,0,0,0.25)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: Math.min(40, cell * 0.28),
                        fontWeight: 800,
                        color: first ? C.deep : C.cream,
                      }}
                    >
                      {k + 1}
                    </div>
                  );
                })}
              </div>
            );
          })()
        )}
      </div>

      {/* Progress chain */}
      <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 12, marginTop: 10, flexWrap: 'nowrap'}}>
        {steps.map((st, i) => (
          <React.Fragment key={i}>
            {i > 0 && <div style={{fontSize: 36, color: C.muted}}>→</div>}
            <div
              style={{
                fontSize: 36,
                fontWeight: 800,
                padding: '8px 20px',
                borderRadius: 999,
                background: i === active ? C.gold : i < active ? 'rgba(242,184,75,0.25)' : C.faint,
                color: i === active ? C.deep : C.cream,
                whiteSpace: 'nowrap',
              }}
            >
              {st.name.replace(/^1\s*/, '')}
            </div>
          </React.Fragment>
        ))}
      </div>
    </Scene>
  );
};

/* ---------- Table whose numbers count up as each row is spoken ---------- */
export type CountRow = {unit: string; eq: string; value: number; decimals?: number; suffix: string};

export const CountTableScene: React.FC<{
  duration: number;
  heading: string;
  rows: CountRow[];
  starts: number[];
  answer: string; // highlighted banner, *word* marks gold
  answerAt: number;
}> = ({duration, heading, rows, starts, answer, answerAt}) => {
  const frame = useCurrentFrame();
  const ans = ease(frame, answerAt, answerAt + 16);
  return (
    <Scene duration={duration}>
      <PopWords text={heading} size={80} />
      <div style={{display: 'flex', flexDirection: 'column', gap: 26, marginTop: 50}}>
        {rows.map((r, i) => {
          const s = starts[i];
          const p = ease(frame, s, s + 14);
          const count = interpolate(frame, [s + 4, s + 40], [0, r.value], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
          const done = frame >= s + 40;
          return (
            <GlassCard
              key={i}
              style={{
                opacity: p,
                transform: `translateX(${(1 - p) * -260}px)`,
                padding: '30px 40px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{fontSize: 64, fontWeight: 800, lineHeight: 1.1}}>{r.unit}</div>
                <div style={{fontSize: 36, fontWeight: 600, color: C.muted}}>{r.eq}</div>
              </div>
              <div style={{textAlign: 'right'}}>
                <div style={{fontSize: 70, fontWeight: 800, color: C.gold, fontVariantNumeric: 'tabular-nums', textShadow: done ? `0 0 30px ${C.gold}66` : 'none'}}>
                  {fmt(done ? r.value : count, r.decimals ?? 0)}
                </div>
                <div style={{fontSize: 34, fontWeight: 600, color: C.muted}}>{r.suffix}</div>
              </div>
            </GlassCard>
          );
        })}
      </div>
      <div style={{display: 'flex', justifyContent: 'center', marginTop: 50, opacity: ans, transform: `scale(${0.8 + ans * 0.2})`}}>
        <div
          style={{
            padding: '22px 46px',
            borderRadius: 28,
            background: `linear-gradient(90deg, ${C.amber}, #8a3f07)`,
            border: `3px solid ${C.gold}`,
            boxShadow: `0 0 60px ${C.amber}99`,
          }}
        >
          <PopWords text={answer} size={68} delay={answerAt} stagger={3} />
        </div>
      </div>
    </Scene>
  );
};
