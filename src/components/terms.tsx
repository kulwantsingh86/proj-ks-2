import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {C, FONT} from '../theme';
import {GlassCard, PopWords, Scene, ease, usePop} from './anim';

const CHIP_COLORS = ['#2f80ed', C.amber, '#16a34a'];

/* ---------- Stat hook: the answer is on screen from the very first frame ---------- */
export const StatHookScene: React.FC<{
  duration: number;
  kicker: string;
  top: string; // e.g. "1 ज़मीन"
  big: string; // e.g. "3 नंबर"
  chips: string[];
  sub: string;
  subAt: number;
  eq?: string; // separator between top and big; '' hides it
}> = ({duration, kicker, top, big, chips, sub, subAt, eq = '='}) => {
  const frame = useCurrentFrame();
  const out = ease(frame, duration - 10, duration);
  const pulse = 1 + Math.sin(frame / 6) * 0.03;
  const bigIn = usePop(0, 11);
  return (
    <AbsoluteFill
      style={{
        fontFamily: FONT,
        color: C.cream,
        padding: '300px 80px 380px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        opacity: 1 - out,
      }}
    >
      <div style={{fontSize: 36, fontWeight: 700, color: C.gold, padding: '10px 28px', borderRadius: 999, border: `2px solid ${C.gold}66`, background: 'rgba(0,0,0,0.25)'}}>
        {kicker}
      </div>
      <div style={{fontSize: 140, fontWeight: 800, marginTop: 40, lineHeight: 1.1}}>{top}</div>
      {eq && <div style={{fontSize: 90, fontWeight: 800, color: C.muted, lineHeight: 1}}>{eq}</div>}
      <div
        style={{
          fontSize: 200,
          fontWeight: 800,
          color: C.gold,
          lineHeight: 1.15,
          textShadow: `0 0 60px ${C.gold}88`,
          transform: `scale(${(0.7 + Math.min(1, bigIn) * 0.3) * pulse})`,
        }}
      >
        {big}
      </div>
      <div style={{display: 'flex', gap: 22, marginTop: 40, flexWrap: 'wrap', justifyContent: 'center'}}>
        {chips.map((c, i) => {
          const p = usePop(10 + i * 9, 10);
          return (
            <div
              key={i}
              style={{
                fontSize: 60,
                fontWeight: 800,
                padding: '14px 36px',
                borderRadius: 24,
                background: CHIP_COLORS[i % 3],
                transform: `scale(${Math.min(1.1, p)}) translateY(${(1 - Math.min(1, p)) * 40}px)`,
                opacity: Math.min(1, p * 1.5),
                boxShadow: '0 16px 40px rgba(0,0,0,0.35)',
              }}
            >
              {c}
            </div>
          );
        })}
      </div>
      <div style={{marginTop: 50, fontSize: 46, fontWeight: 700, color: C.cream, opacity: ease(frame, subAt, subAt + 12)}}>{sub}</div>
    </AbsoluteFill>
  );
};

/* ---------- Visuals for each term ---------- */
type MapTone = 'green' | 'sepia' | 'trace';
const MAP_FIELDS: [number, number, number, number][] = [
  [1, 1, 2, 2], [3, 1, 2, 1], [5, 1, 2, 2], [3, 2, 1, 2], [4, 2, 1, 1],
  [1, 3, 1, 2], [2, 3, 1, 1], [4, 3, 2, 2], [6, 3, 1, 2], [2, 4, 2, 1],
];
const MapVisual: React.FC<{start: number; number?: string; tone?: MapTone; width?: number; stamp?: string}> = ({start, number, tone = 'green', width = 860, stamp}) => {
  const frame = useCurrentFrame();
  // Irregular "village map": fields of different sizes on a 6x4 grid.
  const k = width / 860;
  const HL = number ? 7 : -1;
  const bg = {green: 'rgba(22,101,52,0.35)', sepia: 'linear-gradient(160deg, #f3e3bf, #d9bf8a)', trace: 'rgba(255,255,255,0.06)'}[tone];
  const field = {
    green: 'linear-gradient(145deg, rgba(134,239,172,0.45), rgba(22,101,52,0.55))',
    sepia: 'rgba(120,80,30,0.10)',
    trace: 'transparent',
  }[tone];
  const line = {green: '3px solid rgba(255,255,255,0.3)', sepia: '3px solid #7a5a2b', trace: '3px dashed rgba(255,255,255,0.75)'}[tone];
  const ink = {green: 'rgba(255,255,255,0.85)', sepia: '#5b3d14', trace: 'rgba(255,255,255,0.85)'}[tone];
  return (
    <div style={{position: 'relative'}}>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gridTemplateRows: `repeat(4, ${110 * k}px)`, gap: 8 * k, width, padding: 12 * k, borderRadius: 22 * k, background: bg, border: tone === 'trace' ? '3px dashed rgba(255,255,255,0.4)' : '3px solid rgba(255,255,255,0.25)', boxShadow: tone === 'sepia' ? '0 20px 60px rgba(0,0,0,0.45)' : 'none'}}>
        {MAP_FIELDS.map(([c, r, w, h], i) => {
          const d = start + i * 3;
          const p = ease(frame, d, d + 10);
          const hl = i === HL;
          const glow = hl ? interpolate(Math.sin(frame / 5), [-1, 1], [20, 50]) : 0;
          return (
            <div
              key={i}
              style={{
                gridColumn: `${c} / span ${w}`,
                gridRow: `${r} / span ${h}`,
                borderRadius: 12 * k,
                background: hl ? `linear-gradient(145deg, ${C.gold}, ${C.amber})` : field,
                border: hl ? `3px solid ${C.cream}` : line,
                boxShadow: hl ? `0 0 ${glow}px ${C.gold}` : 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: (hl ? 52 : 30) * Math.max(k, 0.8),
                fontWeight: 800,
                color: hl ? C.deep : ink,
                opacity: p,
                transform: `scale(${0.8 + p * 0.2})`,
              }}
            >
              {hl ? number : 230 + i}
            </div>
          );
        })}
      </div>
      {stamp && (
        <div
          style={{
            position: 'absolute',
            top: -24 * k,
            right: -16 * k,
            fontSize: 44 * Math.max(k, 0.8),
            fontWeight: 800,
            color: '#b91c1c',
            background: '#fff7ed',
            border: '4px solid #b91c1c',
            borderRadius: 12,
            padding: '2px 18px',
            transform: `rotate(8deg) scale(${ease(frame, start + 30, start + 40) * 0.2 + 0.8})`,
            opacity: ease(frame, start + 30, start + 40),
          }}
        >
          {stamp}
        </div>
      )}
    </div>
  );
};

const CopyVisual: React.FC<{start: number; left: string; right: string}> = ({start, left, right}) => {
  const frame = useCurrentFrame();
  const a = ease(frame, start + 20, start + 34);
  const label = (t: string) => <div style={{fontSize: 40, fontWeight: 800, textAlign: 'center', marginTop: 16}}>{t}</div>;
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
      <div>
        <MapVisual start={start} tone="sepia" width={400} />
        {label(left)}
      </div>
      <div style={{fontSize: 70, color: C.gold, opacity: a, transform: `translateX(${(1 - a) * -30}px)`}}>➜</div>
      <div>
        <MapVisual start={start + 24} tone="trace" width={400} />
        {label(right)}
      </div>
    </div>
  );
};

const TreeVisual: React.FC<{start: number; root: string; kids: string[]; grandkids: string[]; tag: string}> = ({start, root, kids, grandkids, tag}) => {
  const frame = useCurrentFrame();
  const node = (t: string, d: number, color: string) => {
    const p = ease(frame, d, d + 10);
    return (
      <div style={{fontSize: 46, fontWeight: 800, padding: '16px 26px', borderRadius: 18, background: color, opacity: p, transform: `scale(${0.7 + p * 0.3})`, boxShadow: '0 12px 30px rgba(0,0,0,0.35)', whiteSpace: 'nowrap'}}>
        👤 {t}
      </div>
    );
  };
  const ln = (d: number) => <div style={{width: 4, height: 40, background: C.gold, margin: '0 auto', transform: `scaleY(${ease(frame, d, d + 8)})`, transformOrigin: 'top'}} />;
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', width: 860}}>
      {node(root, start, CHIP_COLORS[1])}
      {ln(start + 8)}
      <div style={{display: 'flex', gap: 120}}>
        {kids.map((k, i) => (
          <div key={i} style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
            {node(k, start + 14 + i * 6, CHIP_COLORS[0])}
            {ln(start + 26 + i * 6)}
          </div>
        ))}
      </div>
      <div style={{display: 'flex', gap: 24}}>
        {grandkids.map((g, i) => node(g, start + 34 + i * 6, CHIP_COLORS[2]))}
      </div>
      <div style={{marginTop: 36, fontSize: 46, fontWeight: 800, padding: '12px 30px', borderRadius: 18, background: 'rgba(185,28,28,0.85)', opacity: ease(frame, start + 56, start + 68)}}>{tag}</div>
    </div>
  );
};

const OwnersVisual: React.FC<{start: number; owners: {name: string; share: string; frac: number}[]}> = ({start, owners}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: 22, width: 860}}>
      {owners.map((o, i) => {
        const d = start + i * 8;
        const p = ease(frame, d, d + 14);
        const bar = ease(frame, d + 6, d + 30);
        return (
          <GlassCard key={i} style={{padding: '22px 28px', display: 'flex', alignItems: 'center', gap: 26, opacity: p, transform: `translateX(${(1 - p) * 120}px)`}}>
            <div style={{width: 90, height: 90, borderRadius: '50%', background: CHIP_COLORS[i % 3], display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 50}}>👤</div>
            <div style={{flex: 1}}>
              <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 46, fontWeight: 800}}>
                <span>{o.name}</span>
                <span style={{color: C.gold}}>{o.share}</span>
              </div>
              <div style={{height: 22, borderRadius: 11, background: C.faint, marginTop: 12, overflow: 'hidden'}}>
                <div style={{height: '100%', width: `${o.frac * 100 * bar}%`, background: `linear-gradient(90deg, ${C.amber}, ${C.gold})`, borderRadius: 11}} />
              </div>
            </div>
          </GlassCard>
        );
      })}
    </div>
  );
};

const FarmVisual: React.FC<{start: number; label: string}> = ({start, label}) => {
  const frame = useCurrentFrame();
  const x = interpolate(frame, [start, start + 90], [-120, 760], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div style={{position: 'relative', width: 860, height: 520, borderRadius: 24, overflow: 'hidden', background: 'linear-gradient(180deg, rgba(134,239,172,0.25), rgba(22,101,52,0.6))', border: '3px solid rgba(255,255,255,0.25)'}}>
      {[...Array(4)].map((_, r) => (
        <div key={r} style={{position: 'absolute', left: 30, right: 30, top: 60 + r * 100, display: 'flex', justifyContent: 'space-between'}}>
          {[...Array(8)].map((__, k) => {
            const d = start + r * 6 + k * 3;
            const p = ease(frame, d, d + 12);
            return (
              <div key={k} style={{fontSize: 60, transform: `scale(${p})`, transformOrigin: 'bottom'}}>
                🌾
              </div>
            );
          })}
        </div>
      ))}
      <div style={{position: 'absolute', left: x, bottom: 30, fontSize: 110, transform: 'scaleX(-1)'}}>🚜</div>
      <div
        style={{
          position: 'absolute',
          top: 20,
          right: 20,
          fontSize: 40,
          fontWeight: 800,
          padding: '10px 24px',
          borderRadius: 16,
          background: '#16a34a',
          opacity: ease(frame, start + 20, start + 34),
        }}
      >
        {label}
      </div>
    </div>
  );
};

const CalendarVisual: React.FC<{start: number; items: {season: string; date: string; icon: string}[]}> = ({start, items}) => {
  const frame = useCurrentFrame();
  const three = items.length > 2; // 3 seasons (UP: kharif, rabi, zaid) need narrower cards
  const k = three ? 0.75 : 1;
  return (
    <div style={{display: 'flex', gap: three ? 24 : 30}}>
      {items.map((it, i) => {
        const d = start + i * 30;
        const p = ease(frame, d, d + 14);
        return (
          <div key={i} style={{width: 400 * k, borderRadius: 26, overflow: 'hidden', background: '#fffdf6', color: C.ink, boxShadow: '0 24px 60px rgba(0,0,0,0.45)', opacity: p, transform: `translateY(${(1 - p) * 60}px) rotate(${(i ? 1 : -1) * (1 - p) * 6}deg)`}}>
            <div style={{background: CHIP_COLORS[i === 0 ? 1 : 2], color: '#fff', fontSize: 50 * k, fontWeight: 800, textAlign: 'center', padding: '16px 0'}}>{it.season}</div>
            <div style={{fontSize: 110 * k, textAlign: 'center', marginTop: 18}}>{it.icon}</div>
            <div style={{fontSize: 52 * k, fontWeight: 800, textAlign: 'center', padding: '10px 0 30px'}}>{it.date}</div>
          </div>
        );
      })}
    </div>
  );
};

const LedgerVisual: React.FC<{start: number; title: string; sample: string; rows: {label: string; value: string}[]}> = ({start, title, sample, rows}) => {
  const frame = useCurrentFrame();
  const paper = ease(frame, start, start + 16);
  return (
    <div style={{position: 'relative', width: 860, padding: '30px 36px', borderRadius: 22, background: 'linear-gradient(170deg, #fffdf6, #f3ead6)', color: '#1f2a37', boxShadow: '0 30px 80px rgba(0,0,0,0.45)', opacity: paper, transform: `translateY(${(1 - paper) * 50}px)`}}>
      <div style={{position: 'absolute', top: 22, right: 26, fontSize: 28, fontWeight: 800, color: '#b91c1c', border: '3px solid #b91c1c', borderRadius: 10, padding: '2px 14px', transform: 'rotate(6deg)', opacity: 0.8}}>{sample}</div>
      <div style={{fontSize: 42, fontWeight: 800, color: C.ink, borderBottom: '3px solid #c9b78f', paddingBottom: 12, marginBottom: 6}}>{title}</div>
      {rows.map((r, i) => {
        const d = start + 14 + i * 9;
        const p = ease(frame, d, d + 10);
        return (
          <div key={i} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '12px 0', borderBottom: i < rows.length - 1 ? '2px dashed #d6c7a3' : 'none', opacity: p, transform: `translateX(${(1 - p) * 40}px)`}}>
            <span style={{fontSize: 42, fontWeight: 800}}>{r.label}</span>
            <span style={{fontSize: 40, fontWeight: 700, color: '#374151'}}>{r.value}</span>
          </div>
        );
      })}
    </div>
  );
};

const FlowVisual: React.FC<{start: number; steps: {icon: string; label: string}[]}> = ({start, steps}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, width: 860}}>
      {steps.map((st, i) => {
        const d = start + i * 22;
        const p = ease(frame, d, d + 12);
        return (
          <React.Fragment key={i}>
            {i > 0 && <div style={{fontSize: 54, color: C.gold, opacity: p}}>▼</div>}
            <GlassCard style={{display: 'flex', alignItems: 'center', gap: 26, padding: '20px 34px', width: 700, opacity: p, transform: `scale(${0.85 + p * 0.15})`, borderColor: `${CHIP_COLORS[i % 3]}aa`}}>
              <div style={{fontSize: 74}}>{st.icon}</div>
              <div style={{fontSize: 50, fontWeight: 800}}>{st.label}</div>
            </GlassCard>
          </React.Fragment>
        );
      })}
    </div>
  );
};

const MutationVisual: React.FC<{start: number; label: string; oldName: string; newName: string; stamp: string}> = ({start, label, oldName, newName, stamp}) => {
  const frame = useCurrentFrame();
  const card = ease(frame, start, start + 14);
  const strike = ease(frame, start + 16, start + 30);
  const nw = ease(frame, start + 30, start + 44);
  const st = ease(frame, start + 50, start + 60);
  return (
    <div style={{position: 'relative', width: 860, padding: '34px 40px', borderRadius: 22, background: 'linear-gradient(170deg, #fffdf6, #f3ead6)', color: '#1f2a37', boxShadow: '0 30px 80px rgba(0,0,0,0.45)', opacity: card}}>
      <div style={{fontSize: 40, fontWeight: 800, color: '#6b7280'}}>{label}</div>
      <div style={{position: 'relative', display: 'inline-block', fontSize: 72, fontWeight: 800, marginTop: 10, color: '#6b7280'}}>
        {oldName}
        <div style={{position: 'absolute', left: -6, top: '52%', height: 8, width: `${strike * 104}%`, background: '#b91c1c', borderRadius: 4}} />
      </div>
      <div style={{fontSize: 80, fontWeight: 800, marginTop: 6, color: '#166534', opacity: nw, transform: `translateY(${(1 - nw) * 30}px)`}}>➜ {newName}</div>
      <div style={{position: 'absolute', right: 34, bottom: 30, fontSize: 46, fontWeight: 800, color: '#166534', border: '5px solid #166534', borderRadius: 14, padding: '4px 20px', transform: `rotate(-8deg) scale(${1.6 - st * 0.6})`, opacity: st}}>{stamp}</div>
    </div>
  );
};

const AlertVisual: React.FC<{start: number; icon: string; left: string; right: string; note: string}> = ({start, icon, left, right, note}) => {
  const frame = useCurrentFrame();
  const a = ease(frame, start, start + 14);
  const b = ease(frame, start + 20, start + 34);
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', width: 860}}>
      <div style={{fontSize: 150, transform: `rotate(${Math.sin(frame / 8) * 6}deg) scale(${0.6 + a * 0.4})`, opacity: a}}>{icon}</div>
      <div style={{display: 'flex', alignItems: 'center', gap: 26, marginTop: 20, opacity: b}}>
        <div style={{fontSize: 60, fontWeight: 800, padding: '14px 30px', borderRadius: 20, background: CHIP_COLORS[0]}}>{left}</div>
        <div style={{fontSize: 90, fontWeight: 800, color: '#ef4444'}}>≠</div>
        <div style={{fontSize: 60, fontWeight: 800, padding: '14px 30px', borderRadius: 20, background: CHIP_COLORS[1]}}>{right}</div>
      </div>
      <div style={{marginTop: 34, fontSize: 44, fontWeight: 700, color: C.cream, textAlign: 'center', opacity: ease(frame, start + 40, start + 54)}}>{note}</div>
    </div>
  );
};

const IconRowVisual: React.FC<{start: number; items: {icon: string; label: string; sub?: string}[]; footer?: string}> = ({start, items, footer}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', width: 860}}>
      <div style={{display: 'flex', gap: 24, justifyContent: 'center'}}>
        {items.map((it, i) => {
          const d = start + i * 10;
          const p = ease(frame, d, d + 12);
          return (
            <GlassCard key={i} style={{width: 260, padding: '28px 10px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, opacity: p, transform: `translateY(${(1 - p) * 50}px)`, borderColor: `${CHIP_COLORS[i % 3]}aa`}}>
              <div style={{fontSize: 100}}>{it.icon}</div>
              <div style={{fontSize: 50, fontWeight: 800}}>{it.label}</div>
              {it.sub && <div style={{fontSize: 34, fontWeight: 700, color: C.gold, textAlign: 'center'}}>{it.sub}</div>}
            </GlassCard>
          );
        })}
      </div>
      {footer && (
        <div style={{marginTop: 40, fontSize: 50, fontWeight: 800, padding: '14px 34px', borderRadius: 20, background: `linear-gradient(90deg, ${C.amber}, #8a3f07)`, border: `3px solid ${C.gold}`, opacity: ease(frame, start + 36, start + 50)}}>
          {footer}
        </div>
      )}
    </div>
  );
};

/* Village map: fields around the abadi, with a red line traced around the houses. */
const LalDoraVisual: React.FC<{start: number; inside: string; outside: string}> = ({start, inside, outside}) => {
  const frame = useCurrentFrame();
  const W = 860;
  const H = 600;
  const map = ease(frame, start, start + 14);
  const R = {x: 250, y: 150, w: 360, h: 280};
  const per = 2 * (R.w + R.h);
  const drawn = ease(frame, start + 10, start + 55) * per;
  const houses = ease(frame, start + 50, start + 64);
  const fields: [number, number, number, number][] = [];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) fields.push([c * (W / 5), r * (H / 4), W / 5, H / 4]);
  return (
    <div style={{position: 'relative', width: W, height: H, borderRadius: 26, overflow: 'hidden', background: 'rgba(22,101,52,0.35)', border: `3px solid ${C.faint}`, opacity: map, transform: `scale(${0.94 + 0.06 * map})`}}>
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        {fields.map(([x, y, w, h], i) => (
          <rect key={i} x={x + 4} y={y + 4} width={w - 8} height={h - 8} rx={8} fill={i % 3 === 0 ? 'rgba(74,222,128,0.22)' : 'rgba(250,204,21,0.14)'} stroke="rgba(255,255,255,0.18)" strokeWidth={2} />
        ))}
        <rect x={R.x} y={R.y} width={R.w} height={R.h} rx={30} fill="rgba(0,26,51,0.78)" opacity={houses} />
        <rect x={R.x} y={R.y} width={R.w} height={R.h} rx={30} fill="none" stroke="#ef4444" strokeWidth={12} strokeDasharray={`${drawn} ${per}`} strokeLinecap="round" />
      </svg>
      <div style={{position: 'absolute', left: R.x, top: R.y, width: R.w, height: R.h, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, opacity: houses}}>
        <div style={{fontSize: 70}}>🏠🏠🏠</div>
        <div style={{fontSize: 44, fontWeight: 800, color: C.gold}}>{inside}</div>
      </div>
      <div style={{position: 'absolute', bottom: 18, left: 0, right: 0, textAlign: 'center', fontSize: 36, fontWeight: 800, opacity: ease(frame, start + 60, start + 74)}}>
        <span style={{padding: '6px 22px', borderRadius: 14, background: 'rgba(0,26,51,0.8)'}}>🌾 {outside}</span>
      </div>
    </div>
  );
};

/* One field splits into two parts that get new numbers. */
const SplitVisual: React.FC<{start: number; from: string; parts: string[]; tag: string}> = ({start, from, parts, tag}) => {
  const frame = useCurrentFrame();
  const show = ease(frame, start, start + 14);
  const cut = ease(frame, start + 24, start + 40);
  const gap = cut * 50;
  const W = 760;
  const H = 440;
  const box = (i: number): React.CSSProperties => ({
    position: 'absolute',
    top: 0,
    height: H,
    width: W / 2,
    left: i === 0 ? -gap / 2 : W / 2 + gap / 2,
    background: i === 0 ? 'rgba(74,222,128,0.28)' : 'rgba(250,204,21,0.22)',
    border: `4px solid ${i === 0 ? '#4ade80' : C.gold}`,
    borderRadius: i === 0 ? '24px 0 0 24px' : '0 24px 24px 0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  });
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 34, opacity: show}}>
      <div style={{position: 'relative', width: W, height: H}}>
        {[0, 1].map((i) => (
          <div key={i} style={box(i)}>
            <div style={{fontSize: 86, fontWeight: 800, opacity: cut}}>{parts[i]}</div>
          </div>
        ))}
        <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 110, fontWeight: 800, opacity: 1 - cut}}>{from}</div>
        <div style={{position: 'absolute', left: W / 2 - 4, top: -30, width: 8, height: (H + 60) * ease(frame, start + 14, start + 26), background: '#ef4444', borderRadius: 4, opacity: 1 - cut * 0.7}} />
      </div>
      <div style={{fontSize: 48, fontWeight: 800, padding: '14px 34px', borderRadius: 20, background: `linear-gradient(90deg, ${C.amber}, #8a3f07)`, border: `3px solid ${C.gold}`, opacity: ease(frame, start + 44, start + 58)}}>{tag}</div>
    </div>
  );
};

const MeasureVisual: React.FC<{start: number; label: string}> = ({start, label}) => {
  const frame = useCurrentFrame();
  // A field whose boundary is traced, with a pillar dropped at each corner.
  const W = 760;
  const H = 440;
  const per = 2 * (W + H);
  const drawn = ease(frame, start, start + 70) * per;
  const corners: [number, number][] = [[0, 0], [W, 0], [W, H], [0, H]];
  const cornerAt = [0, W, W + H, 2 * W + H];
  // Position of the measuring tape's tip along the boundary.
  const tip = (() => {
    const d = Math.min(drawn, per - 1);
    if (d < W) return [d, 0];
    if (d < W + H) return [W, d - W];
    if (d < 2 * W + H) return [W - (d - W - H), H];
    return [0, H - (d - 2 * W - H)];
  })();
  return (
    <div style={{position: 'relative', width: W + 60, height: H + 60}}>
      <svg width={W + 60} height={H + 60} style={{position: 'absolute', left: 0, top: 0}}>
        <rect x={30} y={30} width={W} height={H} rx={14} fill="rgba(22,101,52,0.45)" />
        <rect x={30} y={30} width={W} height={H} rx={14} fill="none" stroke={C.gold} strokeWidth={8} strokeDasharray={`${drawn} ${per}`} />
      </svg>
      {corners.map(([x, y], i) => {
        const p = ease(frame, start + (cornerAt[i] / per) * 70, start + (cornerAt[i] / per) * 70 + 8);
        return <div key={i} style={{position: 'absolute', left: 30 + x - 18, top: 30 + y - 18, width: 36, height: 36, borderRadius: 8, background: '#f8fafc', border: `5px solid ${C.amber}`, transform: `scale(${p})`}} />;
      })}
      <div style={{position: 'absolute', left: 30 + tip[0] - 36, top: 30 + tip[1] - 70, fontSize: 70, opacity: drawn < per - 2 ? 1 : 0}}>📏</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: H / 2 - 10, textAlign: 'center', fontSize: 54, fontWeight: 800, opacity: ease(frame, start + 60, start + 74)}}>{label}</div>
    </div>
  );
};

const HarvestVisual: React.FC<{start: number; harvest: string; first: string; second: string}> = ({start, harvest, first, second}) => {
  const frame = useCurrentFrame();
  // Eight harvests left unsown: after 4 the land is "new fallow", after 8 "old fallow".
  const crossAt = (i: number) => start + (i < 4 ? i * 10 : 110 + (i - 4) * 10);
  const pill = (text: string, at: number, color: string, width: number) => {
    const p = ease(frame, at, at + 12);
    return (
      <div style={{width, marginTop: 18, textAlign: 'center', fontSize: 46, fontWeight: 800, padding: '12px 0', borderRadius: 18, background: color, opacity: p, transform: `translateY(${(1 - p) * 20}px)`}}>
        {text}
      </div>
    );
  };
  return (
    <div style={{display: 'flex', flexDirection: 'column', width: 860}}>
      <div style={{fontSize: 38, fontWeight: 700, color: C.muted, marginBottom: 14}}>{harvest} →</div>
      <div style={{display: 'flex', gap: 12}}>
        {[...Array(8)].map((_, i) => {
          const p = ease(frame, crossAt(i), crossAt(i) + 8);
          return (
            <div key={i} style={{width: 96, height: 96, borderRadius: 18, background: 'rgba(255,255,255,0.08)', border: `3px solid ${p > 0.5 ? '#ef4444' : 'rgba(255,255,255,0.3)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative'}}>
              <span style={{fontSize: 38, fontWeight: 800, color: C.muted}}>{i + 1}</span>
              <span style={{position: 'absolute', fontSize: 64, opacity: p, transform: `scale(${0.5 + p * 0.5})`}}>❌</span>
            </div>
          );
        })}
      </div>
      <div style={{display: 'flex', flexDirection: 'column'}}>
        {pill(first, start + 46, CHIP_COLORS[1], 4 * 96 + 3 * 12)}
        {pill(second, start + 156, '#b91c1c', 8 * 96 + 7 * 12)}
      </div>
    </div>
  );
};

const CompareVisual: React.FC<{start: number; bars: {label: string; value: string; frac: number}[]; pick: string}> = ({start, bars, pick}) => {
  const frame = useCurrentFrame();
  const best = bars.reduce((b, x, i) => (x.frac > bars[b].frac ? i : b), 0);
  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: 34, width: 860}}>
      {bars.map((b, i) => {
        const d = start + i * 16;
        const g = ease(frame, d, d + 24);
        const won = i === best;
        const tag = ease(frame, start + 50, start + 62);
        return (
          <div key={i}>
            <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 46, fontWeight: 800, marginBottom: 10}}>
              <span>{b.label}</span>
              <span style={{color: won ? C.gold : C.cream}}>{b.value}</span>
            </div>
            <div style={{height: 70, borderRadius: 18, background: C.faint, overflow: 'hidden', position: 'relative'}}>
              <div style={{height: '100%', width: `${b.frac * 100 * g}%`, borderRadius: 18, background: won ? `linear-gradient(90deg, ${C.amber}, ${C.gold})` : 'linear-gradient(90deg, #2f80ed, #60a5fa)'}} />
            </div>
            {won && (
              <div style={{marginTop: 14, display: 'inline-block', fontSize: 42, fontWeight: 800, padding: '8px 24px', borderRadius: 14, background: '#16a34a', opacity: tag, transform: `scale(${0.8 + tag * 0.2})`}}>
                ✅ {pick}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

/* ---------- One term per scene ---------- */
export type TermVisual =
  | {kind: 'map'; number: string}
  | {kind: 'owners'; owners: {name: string; share: string; frac: number}[]}
  | {kind: 'farm'; label: string}
  | {kind: 'sheet'; tone: MapTone; stamp?: string}
  | {kind: 'copy'; left: string; right: string}
  | {kind: 'tree'; root: string; kids: string[]; grandkids: string[]; tag: string}
  | {kind: 'calendar'; items: {season: string; date: string; icon: string}[]}
  | {kind: 'ledger'; title: string; sample: string; rows: {label: string; value: string}[]}
  | {kind: 'flow'; steps: {icon: string; label: string}[]}
  | {kind: 'mutation'; label: string; oldName: string; newName: string; stamp: string}
  | {kind: 'alert'; icon: string; left: string; right: string; note: string}
  | {kind: 'icons'; items: {icon: string; label: string; sub?: string}[]; footer?: string}
  | {kind: 'measure'; label: string}
  | {kind: 'harvest'; harvest: string; first: string; second: string}
  | {kind: 'compare'; bars: {label: string; value: string; frac: number}[]; pick: string}
  | {kind: 'laldora'; inside: string; outside: string}
  | {kind: 'split'; from: string; parts: string[]; tag: string};

export const TermScene: React.FC<{
  duration: number;
  index: number;
  total: number;
  term: string;
  meaning: string; // *word* = gold
  visual: TermVisual;
  visualAt: number;
  badge?: string; // replaces "index/total", e.g. "बोनस"
}> = ({duration, index, total, term, meaning, visual, visualAt, badge}) => {
  const frame = useCurrentFrame();
  const t = usePop(0, 12);
  const color = CHIP_COLORS[(index - 1) % 3];
  return (
    <Scene duration={duration}>
      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20}}>
        <div style={{fontSize: 36, fontWeight: 800, padding: '6px 18px', borderRadius: 12, background: color}}>
          {badge ?? `${index}/${total}`}
        </div>
        <div style={{fontSize: 110, fontWeight: 800, color: C.gold, transform: `scale(${0.7 + Math.min(1, t) * 0.3})`}}>{term}</div>
      </div>
      <div style={{marginTop: 14}}>
        <PopWords text={meaning} size={64} delay={6} stagger={3} />
      </div>
      <div style={{display: 'flex', justifyContent: 'center', marginTop: 50, opacity: ease(frame, 4, 16)}}>
        {visual.kind === 'map' && <MapVisual start={Math.min(visualAt, 20)} number={visual.number} />}
        {visual.kind === 'owners' && <OwnersVisual start={visualAt} owners={visual.owners} />}
        {visual.kind === 'farm' && <FarmVisual start={Math.min(visualAt, 20)} label={visual.label} />}
        {visual.kind === 'sheet' && <MapVisual start={Math.min(visualAt, 20)} tone={visual.tone} stamp={visual.stamp} />}
        {visual.kind === 'copy' && <CopyVisual start={Math.min(visualAt, 20)} left={visual.left} right={visual.right} />}
        {visual.kind === 'tree' && <TreeVisual start={Math.min(visualAt, 20)} root={visual.root} kids={visual.kids} grandkids={visual.grandkids} tag={visual.tag} />}
        {visual.kind === 'calendar' && <CalendarVisual start={Math.min(visualAt, 20)} items={visual.items} />}
        {visual.kind === 'ledger' && <LedgerVisual start={Math.min(visualAt, 20)} title={visual.title} sample={visual.sample} rows={visual.rows} />}
        {visual.kind === 'flow' && <FlowVisual start={Math.min(visualAt, 20)} steps={visual.steps} />}
        {visual.kind === 'mutation' && <MutationVisual start={Math.min(visualAt, 20)} {...visual} />}
        {visual.kind === 'alert' && <AlertVisual start={Math.min(visualAt, 20)} {...visual} />}
        {visual.kind === 'compare' && <CompareVisual start={Math.min(visualAt, 20)} bars={visual.bars} pick={visual.pick} />}
        {visual.kind === 'harvest' && <HarvestVisual start={Math.min(visualAt, 20)} {...visual} />}
        {visual.kind === 'measure' && <MeasureVisual start={Math.min(visualAt, 20)} label={visual.label} />}
        {visual.kind === 'laldora' && <LalDoraVisual start={Math.min(visualAt, 20)} inside={visual.inside} outside={visual.outside} />}
        {visual.kind === 'split' && <SplitVisual start={Math.min(visualAt, 20)} from={visual.from} parts={visual.parts} tag={visual.tag} />}
        {visual.kind === 'icons' && <IconRowVisual start={Math.min(visualAt, 20)} items={visual.items} footer={visual.footer} />}
      </div>
    </Scene>
  );
};

/* ---------- Recap: three terms side by side, then the portal ---------- */
export const RecapScene: React.FC<{
  duration: number;
  heading: string;
  rows: {term: string; icon: string; meaning: string}[];
  portal: string;
  portalAt: number;
}> = ({duration, heading, rows, portal, portalAt}) => {
  const frame = useCurrentFrame();
  const pp = ease(frame, portalAt, portalAt + 14);
  return (
    <Scene duration={duration}>
      <PopWords text={heading} size={80} />
      <div style={{display: 'flex', flexDirection: 'column', gap: 24, marginTop: 44}}>
        {rows.map((r, i) => {
          const s = 14 + i * 22;
          const p = ease(frame, s, s + 14);
          return (
            <GlassCard key={i} style={{display: 'flex', alignItems: 'center', padding: '26px 34px', gap: 26, opacity: p, transform: `translateX(${(1 - p) * -200}px)`, borderColor: `${CHIP_COLORS[i]}aa`}}>
              <div style={{fontSize: 70}}>{r.icon}</div>
              <div style={{fontSize: 64, fontWeight: 800, flex: 1}}>{r.term}</div>
              <div style={{fontSize: 46, color: C.muted}}>=</div>
              <div style={{fontSize: 60, fontWeight: 800, color: C.gold}}>{r.meaning}</div>
            </GlassCard>
          );
        })}
      </div>
      <div style={{display: 'flex', justifyContent: 'center', marginTop: 50, opacity: pp, transform: `scale(${0.85 + pp * 0.15})`}}>
        <div style={{fontSize: 42, fontWeight: 800, padding: '18px 34px', borderRadius: 20, background: '#f8fafc', color: '#0f172a', fontFamily: 'monospace'}}>🔍 {portal}</div>
      </div>
    </Scene>
  );
};

/* ---------- Call-to-action end card ---------- */
export const CtaEndScene: React.FC<{
  duration: number;
  save: string;
  comment: string;
  follow: string;
  next: string;
  url: string;
  commentAt: number;
}> = ({duration, save, comment, follow, next, url, commentAt}) => {
  const frame = useCurrentFrame();
  const a = usePop(4, 10);
  const b = ease(frame, commentAt, commentAt + 12);
  const bob = Math.sin(frame / 6) * 6;
  return (
    <Scene duration={duration}>
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 30}}>
        <div style={{fontSize: 70, fontWeight: 800, padding: '24px 50px', borderRadius: 30, background: `linear-gradient(90deg, ${C.amber}, #8a3f07)`, border: `3px solid ${C.gold}`, transform: `scale(${Math.min(1, a)}) translateY(${bob}px)`}}>
          🔖 {save}
        </div>
        <div style={{fontSize: 62, fontWeight: 800, padding: '22px 44px', borderRadius: 30, background: '#2f80ed', opacity: b, transform: `translateY(${(1 - b) * 40}px)`}}>
          💬 {comment}
        </div>
        <div style={{marginTop: 30, fontSize: 52, fontWeight: 800}}>{follow}</div>
        <div style={{fontSize: 74, fontWeight: 800, color: C.gold}}>{url}</div>
        <div style={{marginTop: 20, fontSize: 38, fontWeight: 600, color: C.muted}}>{next}</div>
      </div>
    </Scene>
  );
};
