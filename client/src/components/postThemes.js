// Colors and background animation of each post. A post that is not listed here uses
// `defaultTheme`, so a new post only needs its texts. Scenes: (ctx, w, h, t, colors, alpha)
import homeScenes from './homeScenes';

const TAU = Math.PI * 2;
const random = n => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };

const line = (ctx, points, color, alpha, width = 1.5) => {
  ctx.beginPath();
  points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.strokeStyle = color;
  ctx.globalAlpha = alpha;
  ctx.lineWidth = width;
  ctx.stroke();
};

const ring = (ctx, x, y, rx, ry, color, alpha, width = 1.5) => {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, TAU);
  ctx.strokeStyle = color;
  ctx.globalAlpha = alpha;
  ctx.lineWidth = width;
  ctx.stroke();
};

const disc = (ctx, x, y, r, color, alpha) => {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  ctx.fillStyle = color;
  ctx.globalAlpha = alpha;
  ctx.fill();
};

const ROMAN = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

// A big clock whose hands run, with dust of time falling around it
const clock = (ctx, w, h, t, c, a) => {
  const x = w * 0.26;
  const y = h * 0.47;
  const r = Math.min(h * 0.46, w * 0.5);
  const hand = (angle, length, width) => line(ctx, [
    [x - Math.sin(angle) * length * 0.15, y + Math.cos(angle) * length * 0.15],
    [x + Math.sin(angle) * length, y - Math.cos(angle) * length]
  ], c.accent, a * 0.6, width);
  ring(ctx, x, y, r, r, c.accent, a * 0.5, 3);
  ring(ctx, x, y, r * 0.95, r * 0.95, c.accent, a * 0.3);
  ring(ctx, x, y, r * 0.68, r * 0.68, c.accent, a * 0.2);
  for (let i = 0; i < 60; i++) {
    const angle = i * TAU / 60;
    const inner = i % 5 ? 0.92 : 0.88;
    line(ctx, [inner, 0.95].map(k => [x + Math.sin(angle) * r * k, y - Math.cos(angle) * r * k]), c.accent, a * 0.45, i % 5 ? 1 : 3);
  }
  ctx.font = `${Math.round(r * 0.11)}px Georgia, serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = c.accent;
  ctx.globalAlpha = a * 0.5;
  ROMAN.forEach((numeral, i) => ctx.fillText(numeral, x + Math.sin(i * TAU / 12) * r * 0.78, y - Math.cos(i * TAU / 12) * r * 0.78));
  hand(t * 0.02 + 5.2, r * 0.45, 6);
  hand(t * 0.24, r * 0.64, 4);
  hand((Math.floor(t) + Math.min(1, (t % 1) * 6)) * TAU / 60, r * 0.84, 1.5);
  disc(ctx, x, y, 7, c.accent, a * 0.8);
  for (let i = 0; i < 70; i++) {
    const p = (random(i) + t * (0.012 + random(i + 90) * 0.02)) % 1;
    disc(ctx, random(i + 40) * w + Math.sin(t * 0.5 + i) * 12, p * h, 1 + random(i + 7) * 1.6, c.accent, a * 0.6 * Math.sin(p * Math.PI));
  }
};

// Still water: drops fall now and then, and their rings fade out
const water = (ctx, w, h, t, c, a) => {
  for (let i = 0; i < 7; i++) {
    const time = t / 9 + i / 7;
    const round = Math.floor(time);
    const p = time % 1;
    const x = (0.08 + random(i * 17 + round) * 0.84) * w;
    const y = (0.12 + random(i * 31 + round) * 0.72) * h;
    for (let k = 0; k < 5; k++) {
      const q = p * 1.5 - k * 0.09;
      if (q <= 0 || q >= 1) continue;
      const r = q * Math.min(w, 900) * 0.42;
      ring(ctx, x, y, r, r * 0.42, c.accent, a * 0.6 * (1 - q) ** 1.5, 2.2 - q);
    }
  }
};

// A black hole pulling the stars around it
const blackHole = (ctx, w, h, t, c, a) => {
  const x = w * 0.26;
  const y = h * 0.47;
  const r = Math.min(h * 0.2, w * 0.2);
  for (let i = 0; i < 420; i++) {
    const p = (random(i) + t * 0.012 * (1 + random(i + 3))) % 1;
    const d = r * 1.3 + (1 - p) ** 1.4 * Math.max(w, h) * 0.85;
    const angle = random(i + 11) * TAU + t * 0.05 + (r / d) * 4.5;
    disc(ctx, x + Math.cos(angle) * d, y + Math.sin(angle) * d * 0.62, 0.6 + random(i + 5) * 1.3, i % 4 ? c.text : c.accent, a * 0.75 * Math.min(1, p * 6, (1 - p) * 10));
  }
  const glow = ctx.createRadialGradient(x, y, r * 0.8, x, y, r * 2.3);
  glow.addColorStop(0, `${c.accent}aa`);
  glow.addColorStop(1, `${c.accent}00`);
  disc(ctx, x, y, r * 2.3, glow, a * 0.55);
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-0.25);
  for (let i = 0; i < 9; i++) {
    const k = 1.35 + i * 0.13;
    ring(ctx, 0, 0, r * k, r * k * 0.3, i % 3 ? c.accent : c.text, a * (0.55 - i * 0.045) * (0.8 + 0.2 * Math.sin(t * 1.4 - i)), 2);
  }
  ctx.restore();
  disc(ctx, x, y, r, c.bg, a);
  ring(ctx, x, y, r, r, c.accent, a * 0.95, 3);
};

// Flights leaving from one point to the rest of the world
const flights = (ctx, w, h, t, c, a) => {
  for (let i = 0; i < 26; i++) {
    for (let j = 0; j < 15; j++) {
      const wave = Math.sin(i * 0.55 + t * 0.5) + Math.cos(j * 0.7 - t * 0.35);
      disc(ctx, (i + 0.5) * w / 26, (j + 0.5) * h / 15, 1.4 + wave * 0.35, c.text, a * (0.16 + wave * 0.05));
    }
  }
  const from = [w * 0.1, h * 0.8];
  for (let i = 0; i < 8; i++) {
    const to = [w * (0.35 + random(i + 2) * 0.6), h * (0.12 + random(i + 60) * 0.6)];
    const top = [(from[0] + to[0]) / 2, Math.min(from[1], to[1]) - h * (0.12 + random(i + 8) * 0.25)];
    const at = u => [0, 1].map(k => (1 - u) ** 2 * from[k] + 2 * u * (1 - u) * top[k] + u * u * to[k]);
    const p = (t * 0.09 + i / 8) % 1;
    const fly = Math.min(1, p * 1.5);
    const fade = Math.min(1, (1 - p) * 4);
    ctx.setLineDash([7, 8]);
    line(ctx, Array.from({ length: 41 }, (_, k) => at(fly * k / 40)), c.accent, a * 0.6 * fade, 1.8);
    ctx.setLineDash([]);
    const [px, py] = at(fly);
    const [qx, qy] = at(Math.max(0, fly - 0.02));
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(Math.atan2(py - qy, px - qx));
    ctx.beginPath();
    [[11, 0], [-8, -7], [-4, 0], [-8, 7]].forEach(([dx, dy]) => ctx.lineTo(dx, dy));
    ctx.fillStyle = c.text;
    ctx.globalAlpha = a * 0.85 * fade;
    ctx.fill();
    ctx.restore();
    if (fly === 1) ring(ctx, to[0], to[1], (p - 0.66) * 90, (p - 0.66) * 90, c.accent, a * fade * 0.8, 2);
  }
  disc(ctx, from[0], from[1], 5, c.accent, a);
};

const defaultTheme = {
  scene: homeScenes.writing,
  dark: { bg: '#2b1407', text: '#fff4ea', muted: '#dcb99f', accent: '#ff9440' },
  light: { bg: '#fdeadb', text: '#2e1607', muted: '#74513a', accent: '#a84a00' }
};

const themes = {
  'post-5': {
    scene: clock,
    dark: { bg: '#2a1a0c', text: '#fff6e8', muted: '#d6bd9c', accent: '#f0b45a' },
    light: { bg: '#f8ecd9', text: '#2c1c0b', muted: '#6e5637', accent: '#94530a' }
  },
  'post-4': {
    scene: water,
    dark: { bg: '#15171a', text: '#f6f5f1', muted: '#b4b5b3', accent: '#d8cfb8' },
    light: { bg: '#ebe9e3', text: '#1d1e20', muted: '#56575a', accent: '#6b5b36' }
  },
  'post-3': {
    scene: blackHole,
    dark: { bg: '#140a1f', text: '#fff3ee', muted: '#cbb2c4', accent: '#ff9a6b' },
    light: { bg: '#f3e6f0', text: '#24102e', muted: '#634a68', accent: '#a03a1c' }
  },
  'post-2': {
    scene: flights,
    dark: { bg: '#04244a', text: '#f1f8ff', muted: '#a9c4e2', accent: '#ffd84a' },
    light: { bg: '#dfecfb', text: '#07213f', muted: '#40597a', accent: '#00702f' }
  }
};

export const themeOf = id => themes[id] || defaultTheme;
