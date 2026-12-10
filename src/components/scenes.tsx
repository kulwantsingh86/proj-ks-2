import React from 'react';
import {Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {C} from '../theme';
import {GlassCard, Kicker, PopWords, Scene, ease, usePop} from './anim';
import {IconAlert, IconBell} from './icons';

/* ---------- Hook: big question that grabs attention ---------- */
export const HookScene: React.FC<{duration: number; kicker: string; text: string}> = ({duration, kicker, text}) => {
  const frame = useCurrentFrame();
  const q = usePop(18, 9);
  const pulse = 1 + Math.sin(frame / 5) * 0.04;
  return (
    <Scene duration={duration}>
      <Kicker text={kicker} />
      <PopWords text={text} size={118} stagger={3} />
      <div style={{display: 'flex', justifyContent: 'center', marginTop: 60}}>
        <div
          style={{
            width: 220,
            height: 220,
            borderRadius: '50%',
            background: `radial-gradient(circle at 35% 30%, ${C.gold}, ${C.amber})`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 170,
            fontWeight: 800,
            color: C.deep,
            transform: `scale(${q * pulse}) rotate(${(1 - q) * -40}deg)`,
            boxShadow: `0 0 90px ${C.amber}aa`,
          }}
        >
          ?
        </div>
      </div>
    </Scene>
  );
};

/* ---------- Title card: the term being explained ---------- */
export const TitleScene: React.FC<{duration: number; pre: string; title: string; subtitle: string; tag?: string}> = ({
  duration,
  pre,
  title,
  subtitle,
  tag,
}) => {
  const frame = useCurrentFrame();
  const t = usePop(6, 10);
  const bar = ease(frame, 18, 40);
  const glow = 40 + Math.sin(frame / 8) * 15;
  return (
    <Scene duration={duration}>
      <PopWords text={pre} size={60} weight={600} color={C.muted} />
      <div
        style={{
          textAlign: 'center',
          fontSize: 250,
          fontWeight: 800,
          lineHeight: 1.15,
          color: C.gold,
          textShadow: `0 0 ${glow}px ${C.gold}88, 0 12px 40px rgba(0,0,0,0.4)`,
          transform: `scale(${0.6 + t * 0.4})`,
          opacity: t,
        }}
      >
        {title}
      </div>
      <div style={{display: 'flex', justifyContent: 'center', margin: '10px 0 50px'}}>
        <div style={{width: 520 * bar, height: 10, borderRadius: 10, background: `linear-gradient(90deg, ${C.amber}, ${C.gold})`}} />
      </div>
      <PopWords text={subtitle} size={70} delay={26} stagger={3} />
      {tag && (
        <div style={{display: 'flex', justifyContent: 'center', marginTop: 50, opacity: ease(frame, 50, 65)}}>
          <div style={{fontSize: 36, fontWeight: 600, color: C.muted, padding: '12px 30px', borderRadius: 18, background: C.faint}}>{tag}</div>
        </div>
      )}
    </Scene>
  );
};

/* ---------- Icon list: numbered cards that slide in ---------- */
export type ListItem = {icon: React.FC<{size?: number; color?: string}>; title: string; sub: string};

export const IconListScene: React.FC<{duration: number; heading: string; items: ListItem[]; gap?: number; starts?: number[]}> = ({
  duration,
  heading,
  items,
  gap = 60,
  starts,
}) => {
  const frame = useCurrentFrame();
  return (
    <Scene duration={duration}>
      <PopWords text={heading} size={84} />
      <div style={{display: 'flex', flexDirection: 'column', gap: 30, marginTop: 50}}>
        {items.map((it, i) => {
          const start = starts ? starts[i] : 20 + i * gap;
          const end = Math.max(start + 30, starts?.[i + 1] ?? start + gap);
          const p = ease(frame, start, start + 18);
          const fresh = interpolate(frame, [start, start + 20, end], [0, 1, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          const Icon = it.icon;
          return (
            <GlassCard
              key={i}
              style={{
                opacity: p,
                transform: `translateX(${(1 - p) * 300}px)`,
                display: 'flex',
                alignItems: 'center',
                gap: 32,
                padding: '30px 36px',
                borderColor: fresh > 0.05 ? `rgba(242,184,75,${0.2 + fresh * 0.8})` : undefined,
                boxShadow: `0 24px 60px rgba(0,0,0,0.35), 0 0 ${fresh * 60}px ${C.amber}88`,
              }}
            >
              <div
                style={{
                  flex: '0 0 auto',
                  width: 120,
                  height: 120,
                  borderRadius: 28,
                  background: `linear-gradient(145deg, ${C.amber}, #7c3a06)`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                }}
              >
                <Icon size={70} color={C.cream} />
                <div
                  style={{
                    position: 'absolute',
                    top: -14,
                    left: -14,
                    width: 46,
                    height: 46,
                    borderRadius: '50%',
                    background: C.gold,
                    color: C.deep,
                    fontSize: 30,
                    fontWeight: 800,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {i + 1}
                </div>
              </div>
              <div>
                <div style={{fontSize: 58, fontWeight: 800, lineHeight: 1.15}}>{it.title}</div>
                <div style={{fontSize: 38, fontWeight: 400, color: C.muted, lineHeight: 1.3, marginTop: 6}}>{it.sub}</div>
              </div>
            </GlassCard>
          );
        })}
      </div>
    </Scene>
  );
};

/* ---------- Ladder: hierarchy building from bottom to top ---------- */
export const LadderScene: React.FC<{
  duration: number;
  heading: string;
  steps: {label: string; note?: string}[]; // bottom → top
  bottomTag: string;
  topTag: string;
  stagger?: number;
}> = ({duration, heading, steps, bottomTag, topTag, stagger = 28}) => {
  const frame = useCurrentFrame();
  const stepH = 112;
  const gapY = 22;
  const shift = 46;
  const n = steps.length;
  const totalH = n * stepH + (n - 1) * gapY;
  const arrow = ease(frame, 20, 20 + stagger * n);

  return (
    <Scene duration={duration}>
      <PopWords text={heading} size={84} />
      <div style={{position: 'relative', height: totalH, marginTop: 70}}>
        {/* climbing arrow */}
        <div style={{position: 'absolute', left: 10, bottom: 0, width: 10, height: totalH * arrow, borderRadius: 10, background: `linear-gradient(to top, ${C.amber}, ${C.gold})`}} />
        <div
          style={{
            position: 'absolute',
            left: -5,
            bottom: totalH * arrow - 10,
            width: 0,
            height: 0,
            borderLeft: '20px solid transparent',
            borderRight: '20px solid transparent',
            borderBottom: `30px solid ${C.gold}`,
            opacity: arrow > 0.02 ? 1 : 0,
          }}
        />
        {steps.map((s, i) => {
          const start = 20 + i * stagger;
          const p = ease(frame, start, start + 16);
          const isEnd = i === 0 || i === n - 1;
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: 60 + i * shift,
                right: (n - 1 - i) * shift * 0.2,
                bottom: i * (stepH + gapY),
                height: stepH,
                borderRadius: 24,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 34px',
                opacity: p,
                transform: `translateY(${(1 - p) * 40}px)`,
                background: isEnd
                  ? `linear-gradient(90deg, ${C.amber}, #8a3f07)`
                  : 'linear-gradient(90deg, rgba(255,255,255,0.16), rgba(255,255,255,0.05))',
                border: `2px solid ${isEnd ? C.gold : 'rgba(255,255,255,0.18)'}`,
                boxShadow: '0 16px 40px rgba(0,0,0,0.3)',
              }}
            >
              <div style={{fontSize: 52, fontWeight: 800}}>{s.label}</div>
              {s.note && <div style={{fontSize: 32, fontWeight: 600, color: isEnd ? C.cream : C.muted}}>{s.note}</div>}
            </div>
          );
        })}
      </div>
      <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 34, fontSize: 36, fontWeight: 600, color: C.gold, opacity: ease(frame, 40 + stagger * n, 60 + stagger * n)}}>
        <span>↓ {bottomTag}</span>
        <span>↑ {topTag}</span>
      </div>
    </Scene>
  );
};

/* ---------- Callout: important warning / myth-buster ---------- */
export const CalloutScene: React.FC<{duration: number; title: string; lines: string[]; chips: [string, string][]; lineSize?: number}> = ({
  duration,
  title,
  lines,
  chips,
  lineSize = 64,
}) => {
  const frame = useCurrentFrame();
  const box = usePop(4, 12);
  const shake = frame > 6 && frame < 22 ? Math.sin(frame * 2.2) * (22 - frame) * 0.6 : 0;
  return (
    <Scene duration={duration}>
      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22, transform: `rotate(${shake}deg)`}}>
        <IconAlert size={96} color={C.gold} />
        <div style={{fontSize: 96, fontWeight: 800, color: C.gold}}>{title}</div>
      </div>
      <GlassCard
        style={{
          marginTop: 44,
          padding: '50px 46px',
          borderColor: `${C.gold}aa`,
          borderWidth: 3,
          transform: `scale(${0.85 + box * 0.15})`,
          opacity: box,
        }}
      >
        {lines.map((l, i) => (
          <PopWords key={i} text={l} size={lineSize} delay={14 + i * 14} stagger={3} />
        ))}
      </GlassCard>
      <div style={{display: 'flex', flexDirection: 'column', gap: 22, marginTop: 44}}>
        {chips.map(([a, b], i) => {
          const p = ease(frame, 60 + i * 14, 78 + i * 14);
          return (
            <div key={i} style={{display: 'flex', justifyContent: 'center', opacity: p, transform: `translateY(${(1 - p) * 30}px)`}}>
              <div style={{display: 'flex', borderRadius: 999, overflow: 'hidden', fontSize: 44, fontWeight: 800, boxShadow: '0 12px 30px rgba(0,0,0,0.3)'}}>
                <div style={{background: C.gold, color: C.deep, padding: '14px 34px'}}>{a}</div>
                <div style={{background: C.ink, padding: '14px 34px', border: `2px solid ${C.gold}`}}>{b}</div>
              </div>
            </div>
          );
        })}
      </div>
    </Scene>
  );
};

/* ---------- End card: next episode + follow ---------- */
export const EndCard: React.FC<{duration: number; nextLabel: string; next: string; nextSub: string; note?: string; url: string; follow?: string}> = ({
  duration,
  nextLabel,
  next,
  nextSub,
  note,
  url,
  follow = 'फ़ॉलो करें',
}) => {
  const frame = useCurrentFrame();
  const logo = usePop(0, 11);
  const btn = usePop(30, 10);
  const ring = (frame % 40) / 40;
  return (
    <Scene duration={duration}>
      <div style={{display: 'flex', justifyContent: 'center'}}>
        <div
          style={{
            width: 220,
            height: 220,
            borderRadius: '50%',
            background: C.cream,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `scale(${logo}) rotate(${(1 - logo) * 180}deg)`,
            boxShadow: `0 0 80px ${C.blue}`,
          }}
        >
          <Img src={staticFile('logo-mark.svg')} style={{width: 210, height: 210}} />
        </div>
      </div>
      <div style={{textAlign: 'center', marginTop: 50}}>
        <PopWords text={nextLabel} size={50} weight={600} color={C.muted} delay={10} />
        <PopWords text={next} size={104} delay={16} stagger={4} color={C.gold} />
        <PopWords text={nextSub} size={56} weight={600} delay={26} />
      </div>
      <div style={{display: 'flex', justifyContent: 'center', marginTop: 60}}>
        <div style={{position: 'relative'}}>
          <div
            style={{
              position: 'absolute',
              inset: -14,
              borderRadius: 999,
              border: `4px solid ${C.gold}`,
              opacity: (1 - ring) * btn,
              transform: `scale(${1 + ring * 0.15})`,
            }}
          />
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 18,
              padding: '24px 56px',
              borderRadius: 999,
              background: `linear-gradient(90deg, ${C.amber}, ${C.gold})`,
              color: C.deep,
              fontSize: 56,
              fontWeight: 800,
              transform: `scale(${btn})`,
            }}
          >
            <IconBell size={56} color={C.deep} />
            {follow}
          </div>
        </div>
      </div>
      <div style={{textAlign: 'center', marginTop: 56, fontSize: 64, fontWeight: 800, letterSpacing: 1, color: C.cream, opacity: ease(frame, 36, 50)}}>{url}</div>
      {note && <div style={{textAlign: 'center', marginTop: 30, fontSize: 30, color: C.muted, opacity: ease(frame, 40, 55)}}>{note}</div>}
    </Scene>
  );
};
