// Artwork for the "ज़मीन का इतिहास" history series.
// Every function returns a complete 1920x1080 SVG string for one moment (t = seconds into the shot),
// so the same code renders in Remotion and can be previewed with rsvg-convert outside it.
// Style: silhouette "shadow-play" figures against painted, layered skies (cinematic letterbox added in React).

export const W = 1920;
export const H = 1080;

// ---------- helpers ----------
export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
export const easeInOut = (p: number) => (p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2);
export const easeOut = (p: number) => 1 - Math.pow(1 - p, 3);
const prog = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const r1 = (n: number) => Math.round(n * 10) / 10;

export const rng = (seed: number) => {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
};

// Rolling silhouette band (hills or tree line).
const band = (y: number, h: number, seed: number, color: string, step = [40, 120], spiky = false, xoff = 0) => {
  const r = rng(seed);
  let x = -200 + xoff;
  const d = [`M${-200 + xoff},${H + 50} L${-200 + xoff},${y}`];
  while (x < W + 200) {
    const w = step[0] + r() * (step[1] - step[0]);
    const top = y - h * (0.35 + r() * 0.65);
    if (spiky) d.push(`L${r1(x + w * 0.5)},${r1(top)} L${r1(x + w)},${r1(y - r() * h * 0.25)}`);
    else d.push(`Q${r1(x + w / 2)},${r1(top)} ${r1(x + w)},${r1(y - r() * h * 0.3)}`);
    x += w;
  }
  d.push(`L${W + 200 + xoff},${H + 50} Z`);
  return `<path d="${d.join(' ')}" fill="${color}"/>`;
};

// A tall tree silhouette (trunk + layered canopy blobs), base at (x,y).
const tree = (x: number, y: number, s: number, seed: number, color: string) => {
  const r = rng(seed);
  let blobs = '';
  for (let i = 0; i < 9; i++) {
    const bx = (r() - 0.5) * 260;
    const by = -380 - r() * 260;
    const rx = 90 + r() * 90;
    const ry = 60 + r() * 60;
    blobs += `<ellipse cx="${r1(bx)}" cy="${r1(by)}" rx="${r1(rx)}" ry="${r1(ry)}"/>`;
  }
  return `<g transform="translate(${r1(x)},${r1(y)}) scale(${s})" fill="${color}">
<path d="M-26,0 C-20,-120 -22,-260 -12,-420 L12,-420 C20,-260 22,-120 30,0 Z"/>
<path d="M-8,-300 C-60,-340 -110,-360 -150,-420 L-140,-430 C-100,-380 -50,-360 -2,-330 Z"/>
<path d="M8,-260 C60,-300 120,-330 160,-390 L170,-380 C130,-320 70,-280 14,-240 Z"/>
${blobs}</g>`;
};

// Torch flame + glow at (x,y) = top of the stick.
const flame = (x: number, y: number, t: number, seed: number, s = 1) => {
  const k = 1 + 0.12 * Math.sin(t * 17 + seed) + 0.08 * Math.sin(t * 29 + seed * 3);
  const sway = 6 * Math.sin(t * 9 + seed);
  return `<g stroke="none" transform="translate(${r1(x)},${r1(y)}) scale(${r1(s * 100) / 100})">
<circle r="${r1(150 * k)}" fill="url(#glow)" opacity="0.55"/>
<path d="M-14,0 C-20,-20 -10,-40 ${r1(sway)},${r1(-62 * k)} C10,-40 22,-20 14,0 Z" fill="#ff9a2e"/>
<path d="M-7,0 C-10,-14 -4,-26 ${r1(sway * 0.6)},${r1(-38 * k)} C5,-24 10,-12 7,0 Z" fill="#ffe38a"/></g>`;
};

const defsNight = `<defs>
<radialGradient id="glow"><stop offset="0" stop-color="#ffcf6b" stop-opacity="0.85"/><stop offset="0.4" stop-color="#ff8a2a" stop-opacity="0.35"/><stop offset="1" stop-color="#ff7a1a" stop-opacity="0"/></radialGradient>
<radialGradient id="moonglow"><stop offset="0" stop-color="#ffe9c0" stop-opacity="0.55"/><stop offset="1" stop-color="#ffe9c0" stop-opacity="0"/></radialGradient>
<radialGradient id="vig" cx="0.5" cy="0.5" r="0.78"><stop offset="0.55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.78"/></radialGradient>
<linearGradient id="fog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c46a3a" stop-opacity="0"/><stop offset="0.5" stop-color="#c46a3a" stop-opacity="0.22"/><stop offset="1" stop-color="#c46a3a" stop-opacity="0"/></linearGradient>
<filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6"/></filter>
</defs>`;

const sky = (id: string, stops: [number, string][]) =>
  `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops
    .map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`)
    .join('')}</linearGradient>`;

const embers = (t: number, n: number, seed: number, color = '#ffb347') => {
  const r = rng(seed);
  let out = '';
  for (let i = 0; i < n; i++) {
    const x0 = r() * W;
    const sp = 25 + r() * 45;
    const ph = r() * 40;
    const y = H - (((t + ph) * sp) % (H + 100));
    const x = x0 + 30 * Math.sin((t + ph) * 1.3 + i);
    const a = 0.35 + 0.5 * Math.abs(Math.sin((t + ph) * 2 + i));
    out += `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(1.5 + r() * 2.5)}" fill="${color}" opacity="${r1(a * 100) / 100}"/>`;
  }
  return out;
};

// ---------- figures (all drawn facing right; ground at y=0) ----------

// Horse with rider. walk = leg phase (radians), rear = rearing angle in degrees (negative lifts the front).
export const horseRider = (walk: number, rear = 0, opts: {spear?: boolean; lookBack?: boolean} = {}) => {
  const swing = (ph: number) => 22 * Math.sin(walk + ph);
  const leg = (hx: number, ang: number, bend = 0) =>
    `<g transform="translate(${hx},-158) rotate(${r1(ang)})"><path d="M-17,0 L17,0 L11,78 L${r1(9 + bend)},128 L${r1(15 + bend)},156 L${r1(-8 + bend)},158 L${r1(-6 + bend)},128 L-9,78 Z"/></g>`;
  const front = rear < -5 ? leg(105, -70, 25) + leg(125, -45, 30) : leg(105, swing(0)) + leg(125, swing(Math.PI));
  const back = leg(-105, swing(Math.PI / 2)) + leg(-125, swing(Math.PI * 1.5));
  const head = opts.lookBack ? 'translate(-6,0)' : '';
  const rider = `
<path d="M-34,-246 L14,-246 L22,-338 L-18,-344 Z"/>
<path d="M-18,-340 C-52,-330 -86,-300 -98,-258 C-76,-280 -48,-300 -16,-312 Z"/>
<path d="M-10,-252 L16,-248 L38,-188 L52,-172 L34,-168 L12,-190 Z"/>
<g transform="${head}"><circle cx="2" cy="-366" r="23"/>
<path d="M-24,-368 C-26,-402 28,-404 28,-370 C18,-380 -10,-380 -24,-368 Z"/>
<path d="M16,-396 L30,-426 L24,-392 Z"/></g>
<path d="M12,-330 L66,-300 L72,-290 L60,-288 L8,-312 Z"/>
${opts.spear ? '<path d="M-80,-200 L240,-430 L246,-424 L-74,-192 Z"/><path d="M240,-430 L266,-452 L250,-420 Z"/>' : ''}`;
  return `<g transform="rotate(${r1(rear)} -120 0)">
<path d="M-140,-200 C-140,-246 -90,-256 -20,-251 C40,-249 90,-253 120,-236 C152,-220 156,-180 140,-160 C120,-140 60,-146 0,-146 C-60,-146 -120,-140 -138,-166 Z"/>
<path d="M88,-236 C110,-278 146,-318 182,-344 L218,-318 C192,-292 166,-256 152,-200 Z"/>
<path d="M178,-350 C196,-366 222,-362 234,-346 L276,-296 C282,-284 274,-272 260,-274 L238,-278 C220,-294 200,-312 184,-322 Z"/>
<path d="M186,-352 L188,-378 L202,-354 Z"/>
<path d="M94,-242 C118,-284 152,-324 186,-352 L176,-330 C148,-306 122,-276 108,-234 Z"/>
<path d="M-138,-214 C-178,-204 -198,-158 -204,-104 C-192,-136 -172,-168 -140,-184 Z"/>
${front}${back}${rider}</g>`;
};

// Standing / walking man. pose: walk phase, arm angles (degrees from straight down, positive = forward/up),
// item in right hand: 'sword' | 'torch' | 'none'; swordAng = blade angle.
export const man = (o: {
  walk?: number;
  stride?: number;
  armR?: number;
  armL?: number;
  item?: 'sword' | 'torch' | 'none';
  swordAng?: number;
  lean?: number;
  cape?: number;
  t?: number;
}) => {
  const walk = o.walk ?? 0;
  const stride = o.stride ?? 0;
  const hip = -112;
  const legPath = (ph: number) => {
    const a = (stride * Math.sin(walk + ph) * Math.PI) / 180;
    const kx = Math.sin(a) * 58;
    const ky = hip + Math.cos(a) * 58;
    const bend = Math.max(0, Math.sin(walk + ph + 1)) * stride * 0.6;
    const fa = a - (bend * Math.PI) / 180;
    const fx = kx + Math.sin(fa) * 56;
    const fy = ky + Math.cos(fa) * 56;
    return `<path d="M0,${hip} L${r1(kx)},${r1(ky)} L${r1(fx)},${r1(Math.min(0, fy))} L${r1(fx + 16)},${r1(Math.min(0, fy))}" fill="none" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/>`;
  };
  const arm = (sx: number, ang: number) => {
    const a = (ang * Math.PI) / 180;
    const ex = sx + Math.sin(a) * 52;
    const ey = -232 + Math.cos(a) * 52;
    const a2 = a + 0.35;
    const hx = ex + Math.sin(a2) * 50;
    const hy = ey + Math.cos(a2) * 50;
    return {d: `<path d="M${sx},-232 L${r1(ex)},${r1(ey)} L${r1(hx)},${r1(hy)}" fill="none" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>`, hx, hy};
  };
  const R = arm(14, o.armR ?? 10);
  const L = arm(-14, o.armL ?? -8);
  let item = '';
  if (o.item === 'sword') {
    const sa = o.swordAng ?? -60;
    item = `<g transform="translate(${r1(R.hx)},${r1(R.hy)}) rotate(${r1(sa)})"><path d="M0,-4 Q70,-14 150,4 L148,9 Q70,0 0,5 Z"/><rect x="-6" y="-14" width="6" height="28" rx="2"/><rect x="-26" y="-4" width="22" height="8" rx="3"/></g>`;
  } else if (o.item === 'torch') {
    item = `<path d="M${r1(R.hx - 6)},${r1(R.hy + 30)} L${r1(R.hx + 10)},${r1(R.hy - 70)}" stroke-width="8" stroke-linecap="round"/>${flame(R.hx + 10, R.hy - 66, o.t ?? 0, R.hx, 0.8)}`;
  }
  const t = o.t ?? 0;
  const capeLen = o.cape ?? 0;
  const cape = capeLen
    ? `<path d="M-20,-236 C${r1(-60 - capeLen * 0.4)},${r1(-200 + 10 * Math.sin(t * 5))} ${r1(-80 - capeLen)},${r1(-150 + 14 * Math.sin(t * 6 + 1))} ${r1(-90 - capeLen)},${r1(-118 + 10 * Math.sin(t * 7))} C${r1(-50 - capeLen * 0.5)},-140 -30,-170 -14,-200 Z"/>`
    : '';
  return `<g transform="rotate(${r1(o.lean ?? 0)} 0 0)" stroke="currentColor">
${cape}${legPath(0)}${legPath(Math.PI)}
<path d="M-30,-232 C-30,-250 30,-250 30,-232 L44,-108 L-44,-108 Z" stroke="none"/>
<rect x="-30" y="-150" width="60" height="9" rx="3" stroke="none" opacity="0.6"/>
<rect x="-7" y="-266" width="14" height="22" stroke="none"/>
<circle cx="2" cy="-286" r="21" stroke="none"/>
<path d="M-22,-290 C-24,-318 26,-322 26,-290 C12,-300 -8,-300 -22,-290 Z" stroke="none"/>
<path d="M10,-275 C16,-262 6,-256 -2,-262 Z" stroke="none"/>
${L.d}${R.d}${item}</g>`;
};

// Tiger, facing right. pose 'leap' | 'crouch' | 'down'. Dark rim-lit body with black stripes so it reads as a tiger.
const TB = '#4a1d0c';
const TS = '#0b0508';
const stripes = (list: [number, number, number, number][]) =>
  list.map(([x, y, h, a]) => `<path d="M${x - 5},${y} Q${x + 3},${y + h / 2} ${x},${y + h} Q${x + 9},${y + h / 2} ${x + 6},${y} Z" transform="rotate(${a} ${x} ${y})" fill="${TS}"/>`).join('');
export const tiger = (pose: 'leap' | 'crouch' | 'down', t = 0, eyes = 1) => {
  const eye = (x: number, y: number) =>
    eyes > 0 ? `<ellipse cx="${x}" cy="${y}" rx="7" ry="3.5" fill="#ffd34d" opacity="${r1(eyes * 100) / 100}"/>` : '';
  if (pose === 'down') {
    return `<g><path d="M-170,0 C-168,-58 -70,-86 30,-82 C110,-78 150,-56 158,-24 C162,-8 154,0 138,0 Z" fill="${TB}"/>
${stripes([[-120, -62, 50, 10], [-80, -74, 60, 8], [-40, -80, 66, 4], [0, -80, 66, 0], [40, -78, 62, -6], [80, -70, 56, -10], [115, -58, 44, -14]])}
<path d="M138,-40 C146,-70 186,-84 214,-72 C238,-62 248,-38 244,-18 C240,-2 222,2 200,0 L148,0 Z" fill="${TB}"/>
<path d="M168,-76 C164,-96 182,-102 190,-80 Z" fill="${TB}"/><path d="M198,-80 C200,-98 216,-98 214,-76 Z" fill="${TB}"/>
${stripes([[175, -66, 22, 20], [196, -70, 20, 0], [220, -58, 18, -20]])}
<path d="M-168,-10 C-210,-8 -250,-2 -290,-8 C-256,8 -212,12 -168,4 Z" fill="${TB}"/>
<path d="M40,-8 L130,-6 L134,4 L40,4 Z" fill="${TB}"/></g>`;
  }
  if (pose === 'crouch') {
    const b = 3 * Math.sin(t * 3);
    return `<g><path d="M-150,0 C-150,-64 -60,${r1(-98 - b)} 40,${r1(-94 - b)} C110,-90 150,-66 158,-32 C162,-10 150,0 130,0 Z" fill="#0b0508"/>
<path d="M128,-62 C136,-96 178,-110 208,-98 C232,-88 246,-66 244,-44 C242,-26 226,-14 204,-12 C180,-10 150,-20 136,-36 Z" fill="#0b0508"/>
<path d="M160,-100 C156,-120 176,-126 182,-104 Z" fill="#0b0508"/><path d="M192,-104 C194,-124 212,-124 210,-100 Z" fill="#0b0508"/>
<path d="M-150,-30 C-196,-40 -230,-30 -262,-6 C-228,-20 -196,-24 -150,-14 Z" fill="#0b0508"/>
${eye(210, -70)}${eye(232, -64)}</g>`;
  }
  return `<g>
<path d="M-150,-14 C-120,-62 -40,-76 40,-70 C104,-64 146,-46 164,-20 C176,0 164,26 140,32 C80,44 0,44 -60,36 C-112,28 -148,16 -150,-14 Z" fill="${TB}"/>
${stripes([[-110, -50, 70, 14], [-70, -64, 86, 8], [-30, -70, 92, 4], [10, -70, 94, 0], [50, -66, 90, -6], [90, -58, 80, -12], [124, -44, 66, -18]])}
<path d="M136,-48 C144,-84 188,-100 220,-88 C246,-78 260,-54 258,-32 C256,-12 240,0 218,4 C194,8 164,4 148,-10 Z" fill="${TB}"/>
<path d="M168,-90 C164,-110 184,-116 192,-94 Z" fill="${TB}"/><path d="M204,-94 C206,-114 224,-114 222,-90 Z" fill="${TB}"/>
<path d="M240,-60 L278,-46 L274,-26 L252,-22 Z" fill="${TB}"/><path d="M214,0 C230,16 250,24 270,16 L262,-2 Z" fill="${TB}"/>
<path d="M240,-2 L246,10 L250,-2 Z M256,-4 L262,8 L264,-4 Z" fill="#f2e6cf"/>
${stripes([[180, -82, 24, 20], [204, -86, 22, 0], [232, -74, 20, -24]])}
<path d="M118,4 C146,22 172,36 200,44 L214,56 L190,64 C158,56 130,40 102,22 Z" fill="${TB}"/>
<path d="M96,14 C120,40 144,62 166,78 L178,92 L156,96 C132,80 108,58 86,32 Z" fill="${TB}"/>
<path d="M-110,14 C-146,30 -178,44 -210,52 L-224,60 L-204,70 C-170,60 -138,46 -102,32 Z" fill="${TB}"/>
<path d="M-80,24 C-104,50 -128,72 -150,90 L-162,100 L-142,104 C-118,86 -94,64 -70,40 Z" fill="${TB}"/>
<path d="M-148,-10 C-190,-24 -226,-54 -242,-100 C-248,-118 -238,-128 -228,-116 C-218,-84 -190,-48 -145,-30 Z" fill="${TB}"/>
${eye(222, -60)}</g>`;
};

const svgOpen = (extraDefs = '') =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${defsNight}<defs>${extraDefs}</defs>`;

// ---------- Scene 3: the hunt ----------

export type HuntInfo = {len: number; leapAt: number};

// Shot 1: night forest, hunting party walking; tiger leaps at info.leapAt.
export const huntWide = (t: number, info: HuntInfo) => {
  const ink = '#0b0508';
  const slow = t > info.leapAt ? info.leapAt + (t - info.leapAt) * 0.55 : t; // slow motion once the leap starts
  const camS = 1 + 0.05 * (t / info.len) + (t > info.leapAt ? 0.06 * easeOut(prog(t, info.leapAt, info.leapAt + 1.6)) : 0);
  const riderX = 330 + 38 * Math.min(slow, info.leapAt);
  const walkPh = slow * 2 * Math.PI * 1.1;
  const startled = t > info.leapAt + 0.25;
  const rear = startled ? -24 * easeOut(prog(t, info.leapAt + 0.25, info.leapAt + 0.9)) : 0;
  // Farid: walks behind, then runs in front of the rider.
  const runP = easeInOut(prog(t, info.leapAt + 0.1, info.leapAt + 1.25));
  const faridX = lerp(riderX - 330, riderX + 300, runP);
  const faridArm = lerp(8, 150, easeOut(prog(t, info.leapAt + 0.6, info.leapAt + 1.4)));
  const faridSword = lerp(-70, -150, easeOut(prog(t, info.leapAt + 0.6, info.leapAt + 1.4)));
  // Tiger: eyes in the bush, then leap toward Farid.
  const eyes = clamp((t - (info.leapAt - 2.2)) / 0.6);
  const lp = easeOut(prog(slow, info.leapAt, info.leapAt + 1.3));
  const tigX = lerp(1640, riderX + 430, lp);
  const tigY = 860 - 280 * Math.sin((lp * Math.PI) / 2);
  const tigerG =
    t < info.leapAt
      ? `<g transform="translate(1760,872) scale(-1.0,1.0)">${tiger('crouch', t, eyes)}</g>`
      : `<g transform="translate(${r1(tigX)},${r1(tigY)}) scale(-1.15,1.15) rotate(${r1(-14 + lp * 18)})">${tiger('leap', t)}</g>`;
  const x = (dx: number) => r1(dx);
  return `${svgOpen(sky('s1sky', [[0, '#12091f'], [0.5, '#5a2140'], [0.78, '#a3442a'], [1, '#e48a3c']]))}
<rect width="${W}" height="${H}" fill="url(#s1sky)"/>
<g transform="translate(${W / 2},${H * 0.62}) scale(${r1(camS * 1000) / 1000}) translate(${-W / 2},${-H * 0.62})">
<circle cx="1480" cy="250" r="230" fill="url(#moonglow)"/><circle cx="1480" cy="250" r="78" fill="#ffe8b8" opacity="0.92"/>
${band(560, 140, 11, '#4a1e33', [120, 260])}
<rect y="470" width="${W}" height="200" fill="url(#fog)" transform="translate(${x(-40 + 12 * t)},0)"/>
${band(680, 260, 3, '#2c1223', [40, 110], true, -10 * t)}
${tree(160, 860, 1.1, 5, '#1d0c17')}${tree(1180, 840, 0.9, 9, '#1d0c17')}
${band(790, 200, 7, '#1a0a14', [30, 90], true, -22 * t)}
<rect y="720" width="${W}" height="160" fill="url(#fog)" opacity="0.7" transform="translate(${x(30 - 20 * t)},0)"/>
<path d="M-200,868 Q480,830 960,856 T2120,846 L2120,1200 L-200,1200 Z" fill="${ink}"/>
<g fill="${ink}" color="${ink}">
<g transform="translate(${x(riderX - 180)},866) scale(1.05)">${man({walk: walkPh, stride: startled ? 0 : 22, armR: 150, item: 'torch', t})}</g>
<g transform="translate(${x(riderX + 190)},866) scale(1.05)">${man({walk: walkPh + 1.5, stride: startled ? 0 : 22, armR: 150, item: 'torch', t})}</g>
<g transform="translate(${x(riderX - 520)},866) scale(1.0)">${man({walk: walkPh + 0.7, stride: 22, armR: 150, item: 'torch', t})}</g>
<g transform="translate(${x(riderX)},866) scale(1.05)">${horseRider(startled ? 0 : walkPh, rear, {spear: true})}</g>
<g transform="translate(${x(faridX)},866) scale(1.12)">${man({walk: walkPh * (1 + runP * 1.6), stride: 22 + runP * 14, armR: faridArm, item: 'sword', swordAng: faridSword, lean: runP * 8 * (1 - prog(t, info.leapAt + 1.2, info.leapAt + 1.6)), cape: 0, t})}</g>
${tigerG}
<path d="M1460,880 C1500,760 1560,720 1620,760 C1660,700 1740,700 1780,770 C1830,740 1900,760 1940,840 L1940,900 L1460,900 Z"/>
</g>
${embers(t, 46, 21)}
</g>
<rect width="${W}" height="${H}" fill="url(#vig)"/></svg>`;
};

// Shot 2: low angle, horse rearing against the moon.
export const huntRear = (t: number) => {
  const ink = '#090407';
  const rear = -26 * easeOut(prog(t, 0, 0.5)) + 3 * Math.sin(t * 4);
  const camS = 1.02 + 0.03 * t / 4;
  return `${svgOpen(sky('s2sky', [[0, '#0d0718'], [0.55, '#3d1835'], [1, '#93402c']]))}
<rect width="${W}" height="${H}" fill="url(#s2sky)"/>
<g transform="translate(960,700) scale(${r1(camS * 1000) / 1000}) translate(-960,-700)">
<circle cx="1060" cy="430" r="420" fill="url(#moonglow)"/><circle cx="1060" cy="430" r="250" fill="#ffe3b0" opacity="0.95"/>
${band(820, 160, 4, '#2a1020', [50, 120], true)}
<path d="M-100,930 Q960,880 2020,930 L2020,1200 L-100,1200 Z" fill="${ink}"/>
<g fill="${ink}" color="${ink}">
<g transform="translate(420,936) scale(1.35)">${man({armR: 150, item: 'torch', t})}</g>
<g transform="translate(1560,936) scale(-1.35,1.35)">${man({armR: 150, item: 'torch', t})}</g>
<g transform="translate(980,936) scale(1.55)">${horseRider(0, rear, {lookBack: true})}</g>
</g></g>
${embers(t, 30, 31)}
<rect width="${W}" height="${H}" fill="url(#vig)"/></svg>`;
};

// Shot 3: Farid stands over the fallen tiger; a soldier points to him.
export const huntAfter = (t: number) => {
  const ink = '#0a0508';
  const camS = 1.0 + 0.07 * easeInOut(clamp(t / 4));
  return `${svgOpen(sky('s3sky', [[0, '#120a1f'], [0.6, '#4b1d34'], [1, '#b0532f']]))}
<rect width="${W}" height="${H}" fill="url(#s3sky)"/>
<g transform="translate(1020,760) scale(${r1(camS * 1000) / 1000}) translate(-1020,-760)">
<circle cx="1500" cy="230" r="70" fill="#ffe8b8" opacity="0.85"/><circle cx="1500" cy="230" r="200" fill="url(#moonglow)"/>
${band(700, 220, 8, '#2a1121', [40, 100], true)}
${tree(1750, 900, 1.0, 12, '#180a13')}
<path d="M-100,900 Q960,860 2020,900 L2020,1200 L-100,1200 Z" fill="${ink}"/>
<g fill="${ink}" color="${ink}">
<g transform="translate(1360,900) scale(-1.0,1.0)">${tiger('down', t)}</g>
<g transform="translate(1000,900) scale(1.45)">${man({armR: 25, item: 'sword', swordAng: 75, armL: -12, cape: 0, t})}</g>
<g transform="translate(500,900) scale(1.35)">${man({armR: 150, item: 'torch', armL: 100, t})}</g>
<g transform="translate(760,900) scale(1.2)">${man({armR: 150, item: 'torch', t})}</g>
<g transform="translate(1680,900) scale(-1.25,1.25)">${man({armR: 150, item: 'torch', t})}</g>
</g></g>
${embers(t, 30, 41)}
<rect width="${W}" height="${H}" fill="url(#vig)"/></svg>`;
};

// Shot 4: dawn on a ridge — "Sher Khan".
export const dawnRidge = (t: number) => {
  const ink = '#1a0d0a';
  const sun = 640 - 60 * easeOut(clamp(t / 6));
  return `${svgOpen(
    sky('s4sky', [[0, '#2b1640'], [0.45, '#b4483a'], [0.75, '#f29b46'], [1, '#fcd48a']]) +
      `<radialGradient id="s4sun"><stop offset="0" stop-color="#fff3c4"/><stop offset="0.25" stop-color="#ffd27a" stop-opacity="0.9"/><stop offset="1" stop-color="#ff9a3c" stop-opacity="0"/></radialGradient>`,
  )}
<rect width="${W}" height="${H}" fill="url(#s4sky)"/>
<circle cx="1300" cy="${r1(sun)}" r="520" fill="url(#s4sun)" opacity="0.8"/><circle cx="1300" cy="${r1(sun)}" r="96" fill="#fff1c2"/>
${band(720, 160, 14, '#a8503a', [140, 300])}
${band(800, 160, 15, '#6e2f2c', [90, 200])}
${band(880, 120, 16, '#3a1a1c', [60, 140])}
<path d="M-100,1100 L-100,900 C300,880 700,800 1050,770 C1200,760 1350,800 1500,850 C1700,900 1900,940 2020,960 L2020,1100 Z" fill="${ink}"/>
<g fill="${ink}" color="${ink}"><g transform="translate(1130,782) scale(1.5)">${man({armR: 18, item: 'sword', swordAng: 95, armL: -14, cape: 0, t})}</g></g>
${embers(t, 18, 51, '#ffd9a0')}
<rect width="${W}" height="${H}" fill="url(#vig)" opacity="0.7"/></svg>`;
};

// ---------- Scene 8: the wheat sum ----------
// heaps: grow 0..1 for good / middling / weak land; merge 0..1 into the average heap; tax 0..1 moves one-third out.
export const wheatField = (t: number, s: {g: [number, number, number]; merge: number; tax: number}) => {
  const ink = '#3a2416';
  const yields = [18, 12, 8 + 35 / 40];
  const avg = (yields[0] + yields[1] + yields[2]) / 3;
  const hOf = (v: number) => v * 11.5;
  const xs = [250, 540, 800];
  const heap = (cx: number, h: number, w: number, seed: number) => {
    if (h < 2) return '';
    const r = rng(seed);
    let dots = '';
    for (let i = 0; i < Math.round(w * h * 0.004); i++) {
      const dx = (r() - 0.5) * w * 0.9;
      const lim = h * (1 - Math.pow((2 * dx) / w, 2));
      const dy = -r() * lim * 0.95;
      dots += `<ellipse cx="${r1(dx)}" cy="${r1(dy)}" rx="3" ry="1.6" fill="#8a5a12" opacity="0.5"/>`;
    }
    return `<g transform="translate(${r1(cx)},860)"><ellipse cx="0" cy="4" rx="${r1(w * 0.58)}" ry="16" fill="#5b3b16" opacity="0.35"/>
<path d="M${r1(-w / 2)},0 Q${r1(-w * 0.22)},${r1(-h * 1.05)} 0,${r1(-h)} Q${r1(w * 0.22)},${r1(-h * 1.05)} ${r1(w / 2)},0 Z" fill="url(#s8heap)"/>${dots}</g>`;
  };
  let heaps = '';
  if (s.merge < 1) {
    yields.forEach((y, i) => {
      const g = easeOut(s.g[i]);
      const cx = lerp(xs[i], 520, easeInOut(s.merge));
      const h = lerp(hOf(y) * g, hOf(avg), easeInOut(s.merge));
      heaps += heap(cx, h, lerp(150 + y * 6, 230, s.merge), 100 + i);
    });
  } else {
    const k = easeInOut(s.tax);
    heaps += heap(520, hOf(avg) * lerp(1, 0.82, k), 230, 200);
    heaps += heap(lerp(520, 820, k), hOf(avg) * lerp(0.15, 0.62, k), lerp(80, 160, k), 201);
  }
  const sway = (i: number) => r1(5 * Math.sin(t * 1.6 + i * 0.7));
  let stalks = '';
  const r = rng(77);
  for (let i = 0; i < 70; i++) {
    const x = r() * W;
    const hgt = 60 + r() * 70;
    const sw = sway(i);
    stalks += `<path d="M${r1(x)},1080 Q${r1(x + sw / 2)},${r1(1080 - hgt / 2)} ${r1(x + sw)},${r1(1080 - hgt)}" stroke="#9b6a1c" stroke-width="3" fill="none"/><ellipse cx="${r1(x + sw)}" cy="${r1(1080 - hgt - 10)}" rx="5" ry="15" fill="#c48b2a" transform="rotate(${sw * 2} ${r1(x + sw)} ${r1(1080 - hgt - 10)})"/>`;
  }
  const hut = (x: number, s2: number) =>
    `<g transform="translate(${x},700) scale(${s2})" fill="#8c5a3c"><rect x="-50" y="-60" width="100" height="60"/><path d="M-70,-56 L0,-110 L70,-56 Z" fill="#6b4128"/></g>`;
  return `${svgOpen(
    sky('s8sky', [[0, '#f3c47a'], [0.5, '#f7dfaa'], [1, '#fbefcf']]) +
      `<linearGradient id="s8heap" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6cc62"/><stop offset="1" stop-color="#c98d22"/></linearGradient>
<linearGradient id="s8field" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9a25a"/><stop offset="1" stop-color="#a77a36"/></linearGradient>
<radialGradient id="s8sun"><stop offset="0" stop-color="#fff6d8"/><stop offset="1" stop-color="#ffe2a0" stop-opacity="0"/></radialGradient>`,
  )}
<rect width="${W}" height="${H}" fill="url(#s8sky)"/>
<circle cx="320" cy="230" r="260" fill="url(#s8sun)"/><circle cx="320" cy="230" r="70" fill="#fff4cf"/>
${band(660, 90, 61, '#b8925c', [140, 280])}
${band(700, 110, 62, '#8c7a44', [50, 120])}
${hut(1240, 0.8)}${hut(1380, 0.65)}${hut(160, 0.7)}
<path d="M-50,720 L1970,720 L1970,1100 L-50,1100 Z" fill="url(#s8field)"/>
${Array.from({length: 14}, (_, i) => `<path d="M${960 + (i - 7) * 40},720 L${960 + (i - 7) * 300},1080" stroke="#8f6a2c" stroke-width="3" opacity="0.4"/>`).join('')}
${tree(60, 760, 0.75, 71, '#5a4a26')}
<g fill="${ink}" color="${ink}" opacity="0.92">
<g transform="translate(110,870) scale(0.95)">${man({armR: 30, armL: -10})}</g>
<g transform="translate(960,870) scale(-0.95,0.95)">${man({armR: 60, armL: 40})}</g>
</g>
${heaps}
${stalks}
</svg>`;
};
