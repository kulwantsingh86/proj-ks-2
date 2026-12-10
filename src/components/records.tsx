import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C} from '../theme';
import {PopWords, Scene, ease} from './anim';

/* ---------- Sample Fard: a paper record whose rows light up as each is explained ---------- */
export type FardRow = {label: string; value: string; meaning: string};

export const FardScene: React.FC<{
  duration: number;
  heading: string;
  sampleTag: string; // e.g. "नमूना" so the sheet is clearly not a real record
  docTitle: string;
  rows: FardRow[];
  starts: number[];
}> = ({duration, heading, sampleTag, docTitle, rows, starts}) => {
  const frame = useCurrentFrame();
  const paper = ease(frame, 4, 22);
  let active = -1;
  starts.forEach((s, i) => {
    if (frame >= s) active = i;
  });
  return (
    <Scene duration={duration}>
      <PopWords text={heading} size={76} />
      <div
        style={{
          position: 'relative',
          marginTop: 40,
          padding: '34px 34px 26px',
          borderRadius: 22,
          background: 'linear-gradient(170deg, #fffdf6, #f3ead6)',
          color: '#1f2a37',
          boxShadow: '0 30px 80px rgba(0,0,0,0.45)',
          opacity: paper,
          transform: `translateY(${(1 - paper) * 60}px) rotate(${(1 - paper) * -3}deg)`,
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 22,
            right: 26,
            fontSize: 28,
            fontWeight: 800,
            color: '#b91c1c',
            border: '3px solid #b91c1c',
            borderRadius: 10,
            padding: '2px 14px',
            transform: 'rotate(6deg)',
            opacity: 0.8,
          }}
        >
          {sampleTag}
        </div>
        <div style={{fontSize: 40, fontWeight: 800, color: C.ink, borderBottom: '3px solid #c9b78f', paddingBottom: 12, marginBottom: 10}}>
          {docTitle}
        </div>
        {rows.map((r, i) => {
          const s = starts[i];
          const on = i === active;
          const seen = frame >= s;
          const p = ease(frame, s, s + 12);
          return (
            <div
              key={i}
              style={{
                margin: '8px -14px',
                padding: '12px 14px',
                borderRadius: 14,
                background: on ? 'rgba(242,184,75,0.35)' : 'transparent',
                border: `3px solid ${on ? C.amber : 'transparent'}`,
                transition: 'none',
              }}
            >
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 20}}>
                <div style={{fontSize: 42, fontWeight: 800, color: seen ? C.ink : '#6b7280'}}>{r.label}</div>
                <div style={{fontSize: 40, fontWeight: 700, color: '#374151', fontVariantNumeric: 'tabular-nums', textAlign: 'right'}}>{r.value}</div>
              </div>
              {seen && (
                <div style={{fontSize: 32, fontWeight: 600, color: C.amber, marginTop: 4, opacity: p}}>
                  → {r.meaning}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </Scene>
  );
};

/* ---------- Portal walkthrough: a simple browser window with a search menu ---------- */
export const PortalScene: React.FC<{
  duration: number;
  heading: string;
  url: string;
  menu: string;
  options: string[];
  urlAt: number;
  menuAt: number;
  footer: string; // e.g. certified copy from Fard Kendra
  footerAt: number;
}> = ({duration, heading, url, menu, options, urlAt, menuAt, footer, footerAt}) => {
  const frame = useCurrentFrame();
  const win = ease(frame, urlAt, urlAt + 16);
  const typed = Math.round(url.length * ease(frame, urlAt + 6, urlAt + 40));
  const m = ease(frame, menuAt, menuAt + 12);
  const f = ease(frame, footerAt, footerAt + 16);
  return (
    <Scene duration={duration}>
      <PopWords text={heading} size={76} />
      <div
        style={{
          marginTop: 40,
          borderRadius: 24,
          overflow: 'hidden',
          background: '#f8fafc',
          boxShadow: '0 30px 80px rgba(0,0,0,0.45)',
          opacity: win,
          transform: `scale(${0.9 + win * 0.1})`,
        }}
      >
        <div style={{background: '#e2e8f0', padding: '18px 22px', display: 'flex', alignItems: 'center', gap: 12}}>
          {['#ef4444', '#f59e0b', '#22c55e'].map((c) => (
            <div key={c} style={{width: 18, height: 18, borderRadius: '50%', background: c}} />
          ))}
          <div
            style={{
              flex: 1,
              marginLeft: 12,
              background: '#fff',
              borderRadius: 999,
              padding: '10px 24px',
              fontSize: 34,
              fontWeight: 700,
              color: '#0f172a',
              fontFamily: 'monospace',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
            }}
          >
            🔒 {url.slice(0, typed)}
            <span style={{opacity: frame % 30 < 15 && typed < url.length ? 1 : 0}}>|</span>
          </div>
        </div>
        <div style={{padding: '28px 30px 34px', color: '#0f172a'}}>
          <div
            style={{
              display: 'inline-block',
              fontSize: 40,
              fontWeight: 800,
              color: '#fff',
              background: C.blue,
              padding: '10px 26px',
              borderRadius: 14,
              opacity: m,
            }}
          >
            {menu} ▾
          </div>
          <div style={{marginTop: 18, display: 'flex', flexDirection: 'column', gap: 12}}>
            {options.map((o, i) => {
              const s = menuAt + 10 + i * 10;
              const p = ease(frame, s, s + 10);
              return (
                <div
                  key={i}
                  style={{
                    fontSize: 38,
                    fontWeight: 700,
                    padding: '14px 22px',
                    borderRadius: 14,
                    background: 'rgba(0,80,158,0.08)',
                    border: '2px solid rgba(0,80,158,0.25)',
                    opacity: p,
                    transform: `translateX(${(1 - p) * 60}px)`,
                  }}
                >
                  🔍 {o}
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div
        style={{
          marginTop: 40,
          display: 'flex',
          alignItems: 'center',
          gap: 18,
          padding: '20px 28px',
          borderRadius: 22,
          background: `linear-gradient(90deg, ${C.amber}, #8a3f07)`,
          border: `3px solid ${C.gold}`,
          fontSize: 40,
          fontWeight: 800,
          opacity: f,
          transform: `translateY(${(1 - f) * 30}px)`,
        }}
      >
        <span style={{fontSize: 48}}>📄</span>
        {footer}
      </div>
    </Scene>
  );
};
