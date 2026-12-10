import React from 'react';

// Simple line icons (drawn in SVG so they render identically everywhere).
type P = {size?: number; color?: string};

const wrap = (size: number, children: React.ReactNode) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);

export const IconDoc: React.FC<P> = ({size = 64, color = '#fff'}) =>
  wrap(size, <g stroke={color}><path d="M16 6h22l12 12v40H16z" /><path d="M38 6v12h12" /><path d="M24 30h18M24 39h18M24 48h12" /></g>);

export const IconCrop: React.FC<P> = ({size = 64, color = '#fff'}) =>
  wrap(size, <g stroke={color}><path d="M32 58V14" /><path d="M32 22c-8 0-12-6-12-12 8 0 12 6 12 12zM32 22c8 0 12-6 12-12-8 0-12 6-12 12z" /><path d="M32 36c-8 0-12-6-12-12 8 0 12 6 12 12zM32 36c8 0 12-6 12-12-8 0-12 6-12 12z" /><path d="M32 50c-8 0-12-6-12-12 8 0 12 6 12 12zM32 50c8 0 12-6 12-12-8 0-12 6-12 12z" /></g>);

export const IconSwap: React.FC<P> = ({size = 64, color = '#fff'}) =>
  wrap(size, <g stroke={color}><path d="M10 22h40l-10-10" /><path d="M54 42H14l10 10" /></g>);

export const IconRuler: React.FC<P> = ({size = 64, color = '#fff'}) =>
  wrap(size, <g stroke={color}><rect x="6" y="22" width="52" height="20" rx="3" /><path d="M16 22v8M26 22v12M36 22v8M46 22v12" /></g>);

export const IconAlert: React.FC<P> = ({size = 64, color = '#fff'}) =>
  wrap(size, <g stroke={color}><path d="M32 6 60 56H4z" /><path d="M32 24v14" /><circle cx="32" cy="47" r="1.5" fill={color} /></g>);

export const IconBell: React.FC<P> = ({size = 64, color = '#fff'}) =>
  wrap(size, <g stroke={color}><path d="M16 44V28a16 16 0 0 1 32 0v16l5 6H11z" /><path d="M26 54a6 6 0 0 0 12 0" /></g>);

export const IconOffice: React.FC<P> = ({size = 64, color = '#fff'}) =>
  wrap(size, <g stroke={color}><path d="M6 26 32 10l26 16" /><path d="M12 26v28h40V26" /><path d="M26 54V40h12v14" /></g>);
