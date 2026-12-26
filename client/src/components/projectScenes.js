// One background animation per project, keyed by project id.
// Each one draws the whole screen: (ctx, w, h, t, colors, alpha)
const TAU = Math.PI * 2;
const random = n => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };
const wrap = (v, max) => ((v % max) + max) % max;

const line = (ctx, points, color, alpha, width = 1.5) => {
  ctx.beginPath();
  points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.strokeStyle = color;
  ctx.globalAlpha = Math.max(0, alpha);
  ctx.lineWidth = width;
  ctx.stroke();
};

const disc = (ctx, x, y, r, color, alpha) => {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  ctx.fillStyle = color;
  ctx.globalAlpha = Math.max(0, alpha);
  ctx.fill();
};

const ring = (ctx, x, y, r, color, alpha, width = 1.5, from = 0, to = TAU) => {
  ctx.beginPath();
  ctx.arc(x, y, r, from, to);
  ctx.strokeStyle = color;
  ctx.globalAlpha = Math.max(0, alpha);
  ctx.lineWidth = width;
  ctx.stroke();
};

const shape = (ctx, points, color, alpha) => {
  ctx.beginPath();
  points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.globalAlpha = Math.max(0, alpha);
  ctx.fill();
};

// Breathing circles, Baymax's eyes and a routine lighting up step by step
const baymax = (ctx, w, h, t, c, a) => {
  const x = w * 0.26;
  const y = h * 0.46;
  for (let i = 0; i < 6; i++) {
    const p = wrap(t * 0.12 + i / 6, 1);
    ring(ctx, x, y, 80 + p * Math.max(w, h) * 0.6, c.accent, a * 0.45 * (1 - p), 2);
  }
  for (let i = 0; i < 9; i++) {
    const size = 7 + random(i) * 11;
    const ex = random(i + 20) * w;
    const ey = wrap(random(i + 40) * h - t * (8 + random(i) * 10), h + 80) - 40;
    const blink = Math.sin(t * 1.3 + i * 2) > 0.96 ? 0.15 : 1;
    line(ctx, [[ex - size * 2, ey], [ex + size * 2, ey]], c.text, a * 0.3, size * 0.22);
    [-1, 1].forEach(s => {
      ctx.beginPath();
      ctx.ellipse(ex + s * size * 2, ey, size * 0.6, size * 0.8 * blink, 0, 0, TAU);
      ctx.fillStyle = c.text;
      ctx.globalAlpha = a * 0.3;
      ctx.fill();
    });
  }
  const steps = 7;
  const current = (t * 0.9) % (steps + 1);
  for (let i = 0; i < steps; i++) {
    const sx = w * (0.08 + (i / (steps - 1)) * 0.84);
    const done = i <= current;
    if (i) line(ctx, [[sx - w * 0.84 / (steps - 1) + 12, h * 0.85], [sx - 12, h * 0.85]], c.accent, a * (done ? 0.8 : 0.2), 2);
    ring(ctx, sx, h * 0.85, 9, c.accent, a * 0.7, 2);
    if (done) disc(ctx, sx, h * 0.85, 5, c.accent, a * 0.9);
  }
};

// Broadcast arcs, four-point stars and a live signal
const star = (ctx, x, y, r, color, alpha) => shape(ctx, Array.from({ length: 8 }, (_, i) => {
  const angle = (i / 8) * TAU - Math.PI / 2;
  const d = i % 2 ? r * 0.26 : r;
  return [x + Math.cos(angle) * d, y + Math.sin(angle) * d];
}), color, alpha);

const viewshow = (ctx, w, h, t, c, a) => {
  for (let i = 0; i < 7; i++) {
    const p = wrap(t * 0.1 + i / 7, 1);
    ring(ctx, w * 0.26, h * 1.02, p * Math.max(w, h) * 0.95, c.accent, a * 0.6 * (1 - p), 3 + p * 22, Math.PI, TAU);
  }
  for (let i = 0; i < 26; i++) {
    star(ctx, random(i) * w, random(i + 50) * h * 0.85, 5 + random(i + 9) * 15, c.text, a * (0.12 + 0.45 * Math.max(0, Math.sin(t * 1.1 + i * 1.9))));
  }
  const bars = Math.floor(w / 16);
  for (let i = 0; i < bars; i++) {
    const level = Math.abs(Math.sin(i * 0.35 + t * 1.6) * Math.sin(i * 0.13 - t * 0.7));
    ctx.fillStyle = i % 17 === Math.floor(t * 3) % 17 ? c.text : c.accent;
    ctx.globalAlpha = a * 0.45;
    ctx.fillRect(i * 16, h - 90 - level * 90, 8, level * 90);
  }
};

// Overlapping pangolin scales with a wave of light running through them
const pangolim = (ctx, w, h, t, c, a) => {
  const r = 46;
  for (let row = -1; row * r * 0.75 < h + r; row++) {
    for (let col = -1; col * r * 2 < w + r * 2; col++) {
      const x = col * r * 2 + (row % 2 ? r : 0);
      const y = row * r * 0.75;
      const glow = Math.max(0, Math.sin(x * 0.005 + y * 0.007 - t * 0.9)) ** 4;
      ctx.beginPath();
      ctx.moveTo(x - r, y);
      ctx.quadraticCurveTo(x - r * 0.9, y + r * 0.85, x, y + r * 1.2);
      ctx.quadraticCurveTo(x + r * 0.9, y + r * 0.85, x + r, y);
      ctx.strokeStyle = c.accent;
      ctx.lineWidth = 1.5;
      ctx.globalAlpha = a * (0.16 + glow * 0.6);
      ctx.stroke();
      if (glow > 0.05) {
        ctx.fillStyle = c.accent;
        ctx.globalAlpha = a * glow * 0.13;
        ctx.fill();
      }
    }
  }
};

// A dispatch graph: pulses travel to the fires while embers rise
const NODES = Array.from({ length: 34 }, (_, i) => [
  ((i % 7) + 0.15 + random(i) * 0.7) / 7,
  (Math.floor(i / 7) + 0.15 + random(i + 70) * 0.7) / 5
]);

const nofeeling = (ctx, w, h, t, c, a) => {
  const at = ([x, y], i) => [x * w + Math.sin(t * 0.5 + i) * 8, y * h + Math.cos(t * 0.4 + i * 2) * 8];
  const points = NODES.map(at);
  const reach = Math.max(w / 5.2, 150);
  points.forEach((p, i) => points.slice(i + 1).forEach((q, k) => {
    if (Math.hypot(p[0] - q[0], p[1] - q[1]) > reach) return;
    line(ctx, [p, q], c.accent, a * 0.32, 1.2);
    if ((i + k) % 3 === 0) {
      const s = wrap(t * 0.35 + random(i * 9 + k), 1);
      disc(ctx, p[0] + (q[0] - p[0]) * s, p[1] + (q[1] - p[1]) * s, 2.6, c.text, a * 0.8);
    }
  }));
  points.forEach(([x, y], i) => {
    disc(ctx, x, y, i % 6 ? 4 : 6, i % 6 ? c.accent : '#ff7a2f', a * 0.8);
    if (i % 6 === 0) {
      const p = wrap(t * 0.5 + i * 0.13, 1);
      ring(ctx, x, y, 6 + p * 36, '#ff7a2f', a * 0.8 * (1 - p), 2);
    }
  });
  for (let i = 0; i < 40; i++) {
    const p = wrap(t * (0.05 + random(i) * 0.06) + random(i + 5), 1);
    disc(ctx, random(i + 11) * w + Math.sin(t + i) * 16, h * (1 - p), 1 + random(i + 3) * 1.8, '#ff9a4d', a * 0.75 * (1 - p));
  }
};

// Rails rushing towards the viewer, with radio waves over the horizon
const argos = (ctx, w, h, t, c, a) => {
  const x = w * 0.27;
  const horizon = h * 0.3;
  const spread = Math.max(w * 0.42, 260);
  const project = z => ({ y: horizon + (h - horizon) * z, half: spread * z });
  for (let i = 0; i < 18; i++) {
    const z = ((i + wrap(t * 1.6, 1)) / 18) ** 2.4;
    const { y, half } = project(z);
    line(ctx, [[x - half * 1.25, y], [x + half * 1.25, y]], c.text, a * 0.35 * Math.min(1, z * 6), 1 + z * 16);
  }
  [-1, 1].forEach(s => shape(ctx, [[x, horizon], [x + s * spread * 0.94, h], [x + s * spread * 1.05, h]], c.accent, a * 0.6));
  for (let i = 0; i < 5; i++) {
    const p = wrap(t * 0.28 + i / 5, 1);
    [0, Math.PI].forEach(side => ring(ctx, x, horizon, 30 + p * w * 0.45, c.accent, a * 0.6 * (1 - p), 3, side - 0.5, side + 0.5));
  }
  // The eyes of Argos: they blink one at a time and follow the train
  for (let i = 0; i < 18; i++) {
    const px = random(i) * w;
    const py = random(i + 30) * h * 0.8;
    const size = 14 + random(i + 60) * 12;
    const blink = wrap(t * 0.16 + random(i + 90), 1);
    const open = blink < 0.08 ? Math.abs(blink - 0.04) / 0.04 : 1;
    const lid = size * 0.6 * open;
    const aim = Math.atan2(horizon - py, x - px);
    ctx.beginPath();
    ctx.moveTo(px - size, py);
    ctx.quadraticCurveTo(px, py - lid * 2, px + size, py);
    ctx.quadraticCurveTo(px, py + lid * 2, px - size, py);
    ctx.strokeStyle = c.text;
    ctx.globalAlpha = a * 0.6;
    ctx.lineWidth = 1.4;
    ctx.stroke();
    if (open > 0.4) disc(ctx, px + Math.cos(aim) * size * 0.25, py + Math.sin(aim) * size * 0.15, size * 0.32, c.accent, a * 0.9);
  }
};

// A live series, its moving columns and a dashed forecast
const finsight = (ctx, w, h, t, c, a) => {
  for (let x = wrap(-t * 26, 80); x < w; x += 80) line(ctx, [[x, 0], [x, h]], c.text, a * 0.07, 1);
  for (let y = 40; y < h; y += 80) line(ctx, [[0, y], [w, y]], c.text, a * 0.07, 1);
  const value = u => Math.sin(u * 0.9) * 0.32 + Math.sin(u * 2.3) * 0.16 + Math.sin(u * 4.9) * 0.06;
  const level = (x, k) => h * (0.52 - k * 0.12) - value(x / 210 + t * 0.13 * (k + 1) + k * 5) * h * 0.24;
  const first = Math.floor(t * 26 / 40);
  for (let i = 0; i < w / 40 + 2; i++) {
    const x = i * 40 - wrap(t * 26, 40);
    const height = (0.15 + random(first + i) * 0.85) * h * 0.24;
    ctx.fillStyle = c.accent;
    ctx.globalAlpha = a * 0.16;
    ctx.fillRect(x, h - 80 - height, 24, height);
  }
  const now = w * 0.62;
  [0, 1].forEach(k => {
    const points = Array.from({ length: Math.ceil(w / 8) + 1 }, (_, i) => [i * 8, level(i * 8, k)]);
    line(ctx, points.filter(p => p[0] <= now), k ? c.text : c.accent, a * (k ? 0.3 : 0.95), k ? 1.5 : 3);
    ctx.setLineDash([4, 10]);
    line(ctx, points.filter(p => p[0] >= now), k ? c.text : c.accent, a * (k ? 0.3 : 0.95), k ? 1.5 : 3);
    ctx.setLineDash([]);
  });
  const pulse = wrap(t * 0.8, 1);
  disc(ctx, now, level(now, 0), 6, c.accent, a);
  ring(ctx, now, level(now, 0), 6 + pulse * 28, c.accent, a * (1 - pulse), 2);
};

// Crowns drifting over a school calendar that fills in day by day
const crown = (ctx, x, y, s, tilt, color, alpha) => {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(tilt);
  shape(ctx, [[-s, s * 0.6], [-s * 1.15, -s * 0.45], [-s * 0.45, s * 0.05], [0, -s * 0.8], [s * 0.45, s * 0.05], [s * 1.15, -s * 0.45], [s, s * 0.6]], color, alpha);
  [[-1.15, -0.55], [0, -0.92], [1.15, -0.55]].forEach(([dx, dy]) => disc(ctx, dx * s, dy * s, s * 0.17, color, alpha));
  ctx.restore();
};

const diana = (ctx, w, h, t, c, a) => {
  const cell = 74;
  const cols = Math.ceil(w / cell);
  const rows = Math.ceil(h / cell);
  for (let i = 0; i < cols * rows; i++) {
    const x = (i % cols) * cell;
    const y = Math.floor(i / cols) * cell;
    ctx.strokeStyle = c.text;
    ctx.lineWidth = 1;
    ctx.globalAlpha = a * 0.11;
    ctx.strokeRect(x + 5, y + 5, cell - 10, cell - 10);
    const glow = Math.max(0, Math.sin(t * 0.7 + random(i) * TAU)) ** 6;
    ctx.fillStyle = c.accent;
    ctx.globalAlpha = a * glow * 0.3;
    ctx.fillRect(x + 5, y + 5, cell - 10, cell - 10);
  }
  for (let i = 0; i < 13; i++) {
    const y = wrap(random(i + 8) * h - t * (12 + random(i) * 16), h + 120) - 60;
    crown(ctx, random(i + 2) * w + Math.sin(t * 0.5 + i) * 20, y, 13 + random(i + 4) * 22, Math.sin(t * 0.6 + i * 2) * 0.35, c.accent, a * 0.55);
  }
};

// Everything snaps to a pixel grid: XP blocks rise over a scrolling skyline
const workxp = (ctx, w, h, t, c, a) => {
  const px = 12;
  const snap = v => Math.round(v / px) * px;
  const block = (x, y, bw, bh, color, alpha) => {
    ctx.fillStyle = color;
    ctx.globalAlpha = a * alpha;
    ctx.fillRect(snap(x), snap(y), bw * px, bh * px);
  };
  const width = px * 9;
  const scroll = Math.floor(t * 4) * px;
  const first = Math.floor(scroll / width);
  for (let i = 0; i < w / width + 2; i++) {
    const tall = 8 + Math.floor(random(first + i) * 17);
    const x = i * width - (scroll % width);
    const y = snap(h - 72) - tall * px;
    block(x, y, 8, tall, c.accent, 0.2);
    for (let k = 0; k < tall / 3 - 1; k++) {
      [1, 5].forEach(d => random((first + i) * 31 + k * 7 + d) > 0.4 && block(x + d * px, y + (k * 3 + 1) * px, 2, 1, c.text, 0.35));
    }
  }
  for (let i = 0; i < 22; i++) {
    const y = wrap(random(i + 6) * h - t * (22 + random(i) * 34), h + 60) - 30;
    const x = random(i + 1) * w;
    if (i % 3) block(x, y, 1, 1, i % 2 ? c.accent : c.text, 0.65);
    else { // a plus sign, as in "+XP"
      block(x - px, y, 3, 1, c.accent, 0.75);
      block(x, y - px, 1, 1, c.accent, 0.75);
      block(x, y + px, 1, 1, c.accent, 0.75);
    }
  }
};

export default { baymax, viewshow, pangolim, nofeeling, argos, finsight, diana, workxp };
