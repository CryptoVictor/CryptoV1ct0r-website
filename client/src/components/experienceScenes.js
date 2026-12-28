// Animations of the experience page, keyed by the id of each job.
// `art` is the drawing next to the text and `scenes` the symbols floating behind the page.
const TAU = Math.PI * 2;
const random = n => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };
const wrap = (v, max) => ((v % max) + max) % max;
const clamp = v => Math.max(0, Math.min(1, v));
const ease = v => { const x = clamp(v); return x * x * (3 - 2 * x); };
const mix = (a, b, p) => a + (b - a) * p;
const MONO = "'JetBrains Mono', Consolas, monospace";

const line = (ctx, points, color, alpha = 1, width = 2) => {
  ctx.beginPath();
  points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.strokeStyle = color;
  ctx.globalAlpha = clamp(alpha);
  ctx.lineWidth = width;
  ctx.stroke();
};

const disc = (ctx, x, y, r, color, alpha = 1) => {
  ctx.beginPath();
  ctx.arc(x, y, Math.max(0, r), 0, TAU);
  ctx.fillStyle = color;
  ctx.globalAlpha = clamp(alpha);
  ctx.fill();
};

const oval = (ctx, x, y, rx, ry, color, alpha = 1, width = 2) => {
  ctx.beginPath();
  ctx.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), 0, 0, TAU);
  ctx.strokeStyle = color;
  ctx.globalAlpha = clamp(alpha);
  ctx.lineWidth = width;
  ctx.stroke();
};

// Rounded box with the page color inside, so what passes behind it stays hidden
const box = (ctx, x, y, w, h, r, c, { fill = 0.14, stroke = 0.9, width = 2 } = {}) => {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
  ctx.fillStyle = c.bg;
  ctx.globalAlpha = 1;
  ctx.fill();
  ctx.fillStyle = c.accent;
  ctx.globalAlpha = clamp(fill);
  ctx.fill();
  ctx.strokeStyle = c.accent;
  ctx.globalAlpha = clamp(stroke);
  ctx.lineWidth = width;
  ctx.stroke();
};

const write = (ctx, text, x, y, size, color, alpha = 1, align = 'center') => {
  ctx.font = `600 ${size}px ${MONO}`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillStyle = color;
  ctx.globalAlpha = clamp(alpha);
  ctx.fillText(text, x, y);
};

// A qubit: gates move the state over the sphere and the odds of measuring 0 or 1 follow it
const GATES = [['H', 0.5, 0], ['T', 0.5, 0.25], ['X', 0.5, -0.25], ['Ry', 0.22, 0.6], ['Z', 0.22, 1.6], ['X', 0.78, 0.4], ['H', 0.06, 0.1]];
const inteli = (ctx, w, h, t, c) => {
  const r = Math.min(w * 0.3, h * 0.29);
  const x = w * 0.42;
  const y = h * 0.42;
  const step = t / 2.2;
  const now = Math.floor(step);
  const p = ease((step - now) * 1.8);
  const from = GATES[wrap(now - 1, GATES.length)];
  const to = GATES[wrap(now, GATES.length)];
  const theta = mix(from[1], to[1], p) * Math.PI;
  const phi = mix(from[2], to[2], p) * Math.PI;
  const spin = t * 0.25;
  const project = (a, b) => {
    const px = Math.sin(a) * Math.cos(b + spin);
    const pz = Math.sin(a) * Math.sin(b + spin);
    return [x + px * r, y - Math.cos(a) * r * 0.95 + pz * r * 0.28, pz];
  };
  const glow = ctx.createRadialGradient(x, y, 0, x, y, r * 1.3);
  glow.addColorStop(0, `${c.accent}55`);
  glow.addColorStop(1, `${c.accent}00`);
  disc(ctx, x, y, r * 1.3, glow, 0.8 + 0.2 * Math.sin(t * 1.5));
  oval(ctx, x, y, r, r, c.accent, 0.95, 2.5);
  for (let i = 1; i < 6; i++) {
    const a = (i / 6) * Math.PI;
    oval(ctx, x, y - Math.cos(a) * r * 0.95, Math.sin(a) * r, Math.sin(a) * r * 0.28, c.accent, i === 3 ? 0.75 : 0.22, i === 3 ? 2 : 1.2);
  }
  for (let i = 0; i < 6; i++) line(ctx, Array.from({ length: 25 }, (_, k) => project((k / 24) * Math.PI, (i / 6) * TAU)), c.accent, 0.22, 1.2);
  line(ctx, [[x, y - r], [x, y + r]], c.text, 0.3, 1.2);
  write(ctx, '|0⟩', x, y - r - 18, 17, c.text);
  write(ctx, '|1⟩', x, y + r + 20, 17, c.text);
  // Trail and state
  for (let i = 14; i > 0; i--) {
    const back = ease((step - i * 0.022 - now) * 1.8);
    const [tx, ty] = project(mix(from[1], to[1], back) * Math.PI, mix(from[2], to[2], back) * Math.PI);
    disc(ctx, tx, ty, 6 * (1 - i / 15), c.accent, 0.55 * (1 - i / 15));
  }
  const [sx, sy] = project(theta, phi);
  line(ctx, [[x, y], [sx, sy]], c.text, 1, 3.5);
  disc(ctx, x, y, 4, c.text);
  disc(ctx, sx, sy, 17, c.accent, 0.3);
  disc(ctx, sx, sy, 8, c.text);
  // Odds
  const zero = Math.cos(theta / 2) ** 2;
  const bx = Math.min(w - 70, x + r + 42);
  [['0', zero], ['1', 1 - zero]].forEach(([label, odds], i) => {
    const cx = bx + i * 36;
    const tall = r * 1.4;
    line(ctx, [[cx, y + tall / 2], [cx, y - tall / 2]], c.accent, 0.2, 14);
    line(ctx, [[cx, y + tall / 2], [cx, y + tall / 2 - tall * odds]], c.accent, 0.95, 14);
    write(ctx, label, cx, y + tall / 2 + 20, 14, c.text);
  });
  // Circuit: the gate in the middle is the one being applied
  const cy = h * 0.93;
  const gap = Math.min(74, w / 7);
  line(ctx, [[0, cy], [w, cy]], c.accent, 0.5, 1.5);
  for (let i = -4; i <= 4; i++) {
    const gx = w / 2 + (i - (step - now) + 0.35) * gap;
    const on = i === 0 ? 1 : 0;
    const edge = clamp(1 - Math.abs(gx - w / 2) / (w * 0.5));
    if (edge <= 0.04) continue;
    box(ctx, gx - 18, cy - 18, 36, 36, 7, c, { fill: on ? 0.55 : 0.12, stroke: edge });
    write(ctx, GATES[wrap(now + i, GATES.length)][0], gx, cy + 1, 15, c.text, edge);
  }
};

// Nodes agree on each block and then it joins the chain, with telemetry running below
const HEX = '0123456789abcdef';
const hash = n => Array.from({ length: 4 }, (_, i) => HEX[Math.floor(random(n * 7 + i) * 16)]).join('');
const nexus = (ctx, w, h, t, c) => {
  const step = t / 3;
  const now = Math.floor(step);
  const p = step - now;
  const x = w / 2;
  const y = h * 0.29;
  const rx = Math.min(w * 0.4, 230);
  const ry = h * 0.21;
  const count = 7;
  const nodes = Array.from({ length: count }, (_, i) => {
    const a = (i / count) * TAU + t * 0.1;
    return [x + Math.cos(a) * rx, y + Math.sin(a) * ry];
  });
  const leader = now % count;
  nodes.forEach((a, i) => nodes.slice(i + 1).forEach(b => line(ctx, [a, b], c.accent, 0.16, 1)));
  const [lx, ly] = nodes[leader];
  nodes.forEach(([nx, ny], i) => {
    const far = i === leader ? 0 : 1;
    const heard = i === leader || p > 0.3;
    if (far && p < 0.3) disc(ctx, mix(lx, nx, ease(p / 0.3)), mix(ly, ny, ease(p / 0.3)), 5, c.text);
    if (far && p > 0.3 && p < 0.6) disc(ctx, mix(nx, x, ease((p - 0.3) / 0.3)), mix(ny, y, ease((p - 0.3) / 0.3)), 4, c.accent);
    if (heard) oval(ctx, nx, ny, 13 + clamp((p - (far ? 0.3 : 0)) * 2.5) * 20, 13 + clamp((p - (far ? 0.3 : 0)) * 2.5) * 20, c.accent, 1 - (p - (far ? 0.3 : 0)) * 2.5, 2);
    disc(ctx, nx, ny, 13, c.bg);
    disc(ctx, nx, ny, 13, c.accent, heard ? 0.95 : 0.35);
    disc(ctx, nx, ny, 5, c.bg);
  });
  // The chain slides as the agreed block falls into place
  const size = Math.min(78, w / 5.4, h * 0.19);
  const gap = size * 1.36;
  const row = h * 0.71;
  const slide = ease((p - 0.6) / 0.3);
  const drop = ease((p - 0.55) / 0.35);
  for (let i = 4; i >= 0; i--) {
    const fresh = i === 0;
    if (fresh && p < 0.45) continue;
    const bx = x + gap * 1.1 - (i - 1 + slide) * gap;
    const by = fresh ? mix(y, row, drop) : row;
    const s = fresh ? size * mix(0.4, 1, drop) : size;
    const fade = clamp((bx + size) / (size * 1.4));
    if (fade <= 0) continue;
    if (i < 4) line(ctx, [[bx - s / 2, by], [bx - gap + size / 2, row]], c.accent, fresh ? drop * 0.9 : fade * 0.9, 3);
    box(ctx, bx - s / 2, by - s / 2, s, s, 10, c, { fill: fresh ? 0.6 - drop * 0.3 : 0.16, stroke: fade });
    write(ctx, `#${4820 + now - i}`, bx, by - s * 0.16, s * 0.2, c.text, fade);
    write(ctx, hash(now - i), bx, by + s * 0.18, s * 0.17, c.accent, fade);
  }
  // Telemetry: one beat per block
  const base = h * 0.94;
  line(ctx, Array.from({ length: 121 }, (_, i) => {
    const q = wrap(i / 40 + step, 1);
    const beat = Math.exp(-(((q - 0.6) / 0.025) ** 2)) * 26 - Math.exp(-(((q - 0.66) / 0.03) ** 2)) * 12;
    return [(i / 120) * w, base - beat - Math.sin(i * 0.9 + t * 3) * 1.5];
  }), c.accent, 0.9, 2);
};

// Account abstraction: taps on the phone become operations, travel together and are settled
const picnic = (ctx, w, h, t, c) => {
  const cycle = t / 4.4;
  const now = Math.floor(cycle);
  const p = cycle - now;
  const y = h * 0.47;
  const ph = Math.min(h * 0.74, w * 0.72);
  const pw = ph * 0.5;
  const left = w * 0.04;
  const top = y - ph / 2;
  const mid = w * 0.64;
  const end = w * 0.9;
  const rowY = i => top + ph * (0.36 + i * 0.13);
  line(ctx, [[left + pw, y], [end, y]], c.accent, 0.25, 2);
  box(ctx, left, top, pw, ph, 24, c, { fill: 0.1, width: 3 });
  line(ctx, [[left + pw * 0.36, top + 14], [left + pw * 0.64, top + 14]], c.accent, 0.8, 5);
  disc(ctx, left + pw / 2, top + ph * 0.17, ph * 0.055, c.accent, 0.85);
  line(ctx, [[left + pw * 0.28, top + ph * 0.27], [left + pw * 0.72, top + ph * 0.27]], c.text, 0.7, 6);
  for (let i = 0; i < 3; i++) {
    const sent = clamp((p - 0.12 - i * 0.07) / 0.05);
    ctx.save();
    box(ctx, left + pw * 0.14, rowY(i) - ph * 0.045, pw * 0.72, ph * 0.09, 8, c, { fill: 0.18 + 0.4 * sent * (1 - clamp((p - 0.4) * 4)), stroke: 0.5 });
    ctx.restore();
    disc(ctx, left + pw * 0.25, rowY(i), 4, c.accent);
    line(ctx, [[left + pw * 0.36, rowY(i)], [left + pw * (0.6 + random(i + 2) * 0.14), rowY(i)]], c.text, 0.6, 4);
  }
  // One tap signs everything
  const tap = clamp(p / 0.12);
  const by = top + ph * 0.84;
  box(ctx, left + pw * 0.14, by - ph * 0.05, pw * 0.72, ph * 0.1, ph * 0.05, c, { fill: 0.55 + 0.4 * (1 - tap) });
  if (p < 0.2) oval(ctx, left + pw / 2, by, 8 + p * 260, 8 + p * 260, c.text, 1 - p * 5, 2.5);
  // Smart account in the middle
  const inside = clamp((p - 0.42) * 8) * (1 - clamp((p - 0.6) * 8));
  const s = Math.min(w * 0.13, 66) * (1 + inside * 0.12);
  const hexagon = k => Array.from({ length: 7 }, (_, i) => [mid + Math.cos((i / 6) * TAU + Math.PI / 6) * s * k, y + Math.sin((i / 6) * TAU + Math.PI / 6) * s * k]);
  line(ctx, hexagon(1.35 + 0.05 * Math.sin(t * 2)), c.accent, 0.35, 1.5);
  ctx.beginPath();
  hexagon(1).forEach(([hx, hy], i) => (i ? ctx.lineTo(hx, hy) : ctx.moveTo(hx, hy)));
  ctx.fillStyle = c.bg;
  ctx.globalAlpha = 1;
  ctx.fill();
  ctx.fillStyle = c.accent;
  ctx.globalAlpha = 0.18 + inside * 0.5;
  ctx.fill();
  line(ctx, hexagon(1), c.accent, 1, 3);
  write(ctx, '{ }', mid, y, s * 0.5, c.text);
  // The operations
  for (let i = 0; i < 3; i++) {
    const q = (p - 0.16 - i * 0.07) / 0.24;
    if (q <= 0 || q >= 1) continue;
    const e = ease(q);
    const ox = mix(left + pw * 0.86, mid - s * 0.8, e);
    const oy = mix(rowY(i), y, e) - Math.sin(e * Math.PI) * (1 - i) * 46;
    disc(ctx, ox, oy, 14, c.accent, 0.25);
    disc(ctx, ox, oy, 7, c.text);
  }
  const out = ease((p - 0.6) / 0.16);
  if (out > 0 && out < 1) disc(ctx, mix(mid + s, end - 20, out), y, 10, c.text);
  // Blocks on chain; the new one gets a check
  for (let i = 0; i < 4; i++) {
    const move = ease((p - 0.76) / 0.12);
    const cy = y + (i - 1 + move) * 66;
    const fresh = i === 0;
    const fade = (fresh ? move : 1) * clamp(1.5 - Math.abs(cy - y) / (h * 0.3));
    if (fade <= 0) continue;
    box(ctx, end - 23, cy - 23, 46, 46, 9, c, { fill: 0.15 + (fresh ? 0.45 * (1 - clamp((p - 0.9) * 10)) : 0), stroke: fade });
    line(ctx, [[end - 9, cy + 1], [end - 2, cy + 8], [end + 10, cy - 7]], c.text, fade, 3);
  }
};

// Liquidity pool: trades move the price along x · y = k while the candles record it
const panorama = (ctx, w, h, t, c) => {
  const price = n => 0.5 + 0.24 * Math.sin(n * 0.55) + 0.13 * Math.sin(n * 1.35 + 1) + 0.08 * Math.sin(n * 2.9);
  const ox = w * 0.1;
  const oy = h * 0.58;
  const gw = w * 0.82;
  const gh = h * 0.52;
  const now = t * 0.7;
  line(ctx, [[ox, oy - gh], [ox, oy], [ox + gw, oy]], c.text, 0.5, 2);
  for (let i = 1; i < 5; i++) {
    line(ctx, [[ox, oy - (gh * i) / 5], [ox + gw, oy - (gh * i) / 5]], c.accent, 0.13, 1);
    line(ctx, [[ox + (gw * i) / 5, oy], [ox + (gw * i) / 5, oy - gh]], c.accent, 0.13, 1);
  }
  const curve = q => { const u = mix(0.13, 1, q); return [ox + u * gw, oy - (0.12 / u) * gh]; };
  const points = Array.from({ length: 61 }, (_, i) => curve(i / 60));
  ctx.beginPath();
  points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.lineTo(ox + gw, oy);
  ctx.lineTo(points[0][0], oy);
  ctx.closePath();
  const fill = ctx.createLinearGradient(0, oy - gh, 0, oy);
  fill.addColorStop(0, `${c.accent}66`);
  fill.addColorStop(1, `${c.accent}08`);
  ctx.fillStyle = fill;
  ctx.globalAlpha = 1;
  ctx.fill();
  line(ctx, points, c.accent, 1, 3.5);
  write(ctx, 'x · y = k', ox + gw * 0.72, oy - gh * 0.8, 20, c.text, 0.9);
  const at = clamp(0.62 - price(now) * 0.62);
  const [px, py] = curve(at);
  ctx.setLineDash([5, 6]);
  line(ctx, [[ox, py], [px, py], [px, oy]], c.text, 0.75, 1.5);
  ctx.setLineDash([]);
  oval(ctx, px, py, 14 + wrap(t, 1) * 20, 14 + wrap(t, 1) * 20, c.accent, 1 - wrap(t, 1), 2);
  disc(ctx, px, py, 14, c.accent, 0.35);
  disc(ctx, px, py, 7.5, c.text);
  // Tokens traded between the two reserves
  for (let i = 0; i < 6; i++) {
    const q = wrap(t * 0.22 + i / 6, 1);
    const [a, b] = i % 2 ? [[ox, py], [px, py]] : [[px, py], [px, oy]];
    disc(ctx, mix(a[0], b[0], q), mix(a[1], b[1], q), 3.5, c.accent, Math.sin(q * Math.PI));
  }
  const step = Math.max(17, gw / 24);
  const count = Math.floor(gw / step);
  const floor = h * 0.97;
  const tall = h * 0.29;
  for (let i = 0; i < count; i++) {
    const n = Math.floor(now * 2) - count + 1 + i;
    const open = price(n / 2);
    const close = i === count - 1 ? price(now) : price((n + 1) / 2);
    const cx = ox + (i + 0.5) * step;
    const yOf = v => floor - v * tall;
    const up = close >= open;
    line(ctx, [[cx, yOf(Math.max(open, close) + random(n) * 0.12)], [cx, yOf(Math.min(open, close) - random(n + 5) * 0.12)]], up ? c.accent : c.muted, 0.8, 1.5);
    line(ctx, [[cx, yOf(open)], [cx, yOf(close) - (up ? 2 : -2)]], up ? c.accent : c.muted, 0.35 + 0.65 * (i / count), step * 0.55);
  }
};

// Requests come from every side, cross the API and are answered by the servers
const dux = (ctx, w, h, t, c) => {
  const x = w * 0.5;
  const sw = Math.min(w * 0.42, 230);
  const units = 5;
  const uh = Math.min(h * 0.125, 62);
  const gap = uh * 1.2;
  const top = h * 0.47 - (gap * units) / 2;
  const rowY = i => top + i * gap + uh / 2;
  const lanes = 7;
  for (let i = 0; i < lanes; i++) {
    const unit = i % units;
    const y0 = h * (0.06 + (i / (lanes - 1)) * 0.84);
    const inX = x - sw / 2;
    const outX = x + sw / 2;
    const path = q => {
      return q < 0.5
        ? [mix(0, inX, q * 2), mix(y0, rowY(unit), ease(q * 2))]
        : [mix(outX, w, q * 2 - 1), mix(rowY(unit), h * (0.06 + (((i * 3) % lanes) / (lanes - 1)) * 0.84), ease(q * 2 - 1))];
    };
    [[0, 0.499], [0.5, 1]].forEach(([a, b]) => line(ctx, Array.from({ length: 25 }, (_, k) => path(mix(a, b, k / 24))), c.accent, 0.3, 1.5));
    for (let k = 0; k < 3; k++) {
      const q = wrap(t * (0.13 + random(i) * 0.06) + k / 3 + random(i + 4), 1);
      const [px, py] = path(q);
      const size = q < 0.5 ? 5 : 6.5;
      ctx.fillStyle = q < 0.5 ? c.text : c.accent;
      ctx.globalAlpha = clamp(Math.min(q, 1 - q) * 14);
      ctx.fillRect(px - size, py - size / 2, size * 2, size);
    }
  }
  for (let i = 0; i < units; i++) {
    const y = rowY(i) - uh / 2;
    const load = 0.5 + 0.5 * Math.sin(t * (1.1 + random(i) * 1.2) + i * 2);
    box(ctx, x - sw / 2, y, sw, uh, 10, c, { fill: 0.1 + load * 0.14, width: 2.5 });
    for (let k = 0; k < 3; k++) disc(ctx, x - sw / 2 + 18 + k * 14, y + uh / 2, 4, k ? c.accent : c.text, Math.sin(t * (4 + k * 2) + i * 3 + k) > -0.1 ? 1 : 0.2);
    const bars = 9;
    const bw = (sw - 92) / bars;
    for (let k = 0; k < bars; k++) {
      const level = 0.25 + 0.75 * Math.abs(Math.sin(t * 1.7 + k * 0.8 + i * 1.7));
      ctx.fillStyle = c.accent;
      ctx.globalAlpha = 0.85;
      ctx.fillRect(x - sw / 2 + 74 + k * bw, y + uh / 2 + uh * 0.28 - uh * 0.56 * level, bw * 0.6, uh * 0.56 * level);
    }
  }
};

// One person lights the ones around, and each of them goes on to light others
const person = (ctx, x, y, s, color, bg, alpha) => {
  [[bg, 1], [color, alpha]].forEach(([fill, a]) => {
    disc(ctx, x, y - s * 0.62, s * 0.36, fill, a);
    ctx.beginPath();
    ctx.arc(x, y + s * 0.42, s * 0.62, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
  });
};

const volunteering = (ctx, w, h, t, c) => {
  const x = w / 2;
  const y = h * 0.5;
  const s = Math.min(w, h);
  const inner = 5;
  const outer = 10;
  const p = wrap(t / 6, 1);
  const off = 1 - ease((p - 0.9) * 10);
  const near = Array.from({ length: inner }, (_, i) => {
    const a = (i / inner) * TAU - Math.PI / 2 + Math.sin(t * 0.3) * 0.08;
    return [x + Math.cos(a) * s * 0.25, y + Math.sin(a) * s * 0.23];
  });
  const far = Array.from({ length: outer }, (_, i) => {
    const a = ((i + 0.5) / outer) * TAU - Math.PI / 2 - Math.PI / inner + Math.PI / outer + Math.sin(t * 0.3) * 0.05;
    return [x + Math.cos(a) * Math.min(w * 0.45, s * 0.47), y + Math.sin(a) * s * 0.42];
  });
  const glow = ctx.createRadialGradient(x, y, 0, x, y, s * 0.45);
  glow.addColorStop(0, `${c.accent}55`);
  glow.addColorStop(1, `${c.accent}00`);
  disc(ctx, x, y, s * 0.45, glow, 0.5 + 0.5 * ease(p * 1.6) * off);
  const link = (from, to, q, lit) => {
    line(ctx, [from, to], c.accent, 0.16, 1.5);
    const e = ease(q);
    if (e > 0) line(ctx, [from, [mix(from[0], to[0], e), mix(from[1], to[1], e)]], c.accent, 0.85 * lit, 2.5);
    if (e > 0 && e < 1) {
      disc(ctx, mix(from[0], to[0], e), mix(from[1], to[1], e), 11, c.accent, 0.35);
      disc(ctx, mix(from[0], to[0], e), mix(from[1], to[1], e), 5, c.text);
    }
  };
  const reach = i => (p - 0.06 - i * 0.05) / 0.13;
  const pass = i => (p - 0.42 - i * 0.025) / 0.13;
  far.forEach((to, i) => link(near[Math.floor(i / 2)], to, pass(i), off));
  near.forEach((to, i) => link([x, y], to, reach(i), off));
  far.forEach(([px, py], i) => {
    const lit = clamp((pass(i) - 1) * 4) * off;
    person(ctx, px, py, s * 0.062, c.accent, c.bg, 0.25 + 0.7 * lit);
  });
  near.forEach(([px, py], i) => {
    const lit = clamp((reach(i) - 1) * 4) * off;
    if (reach(i) > 1) oval(ctx, px, py, s * 0.08 + (reach(i) - 1) * 14, s * 0.08 + (reach(i) - 1) * 14, c.accent, 1 - (reach(i) - 1) * 0.8);
    person(ctx, px, py, s * 0.085, c.accent, c.bg, 0.25 + 0.75 * lit);
  });
  oval(ctx, x, y, s * 0.135, s * 0.135, c.text, 0.5 + 0.3 * Math.sin(t * 2), 2);
  person(ctx, x, y, s * 0.115, c.text, c.bg, 1);
};

// Knowledge as a tree that keeps growing, with light climbing from the root to the leaves
const BRANCHES = [];
const grow = (x, y, angle, length, level, parent) => {
  const index = BRANCHES.length;
  const ex = x + Math.cos(angle) * length;
  const ey = y + Math.sin(angle) * length;
  BRANCHES.push({ x, y, ex, ey, level, parent, seed: index });
  if (level === 6) return;
  const spread = 0.42 + random(index + 3) * 0.16;
  grow(ex, ey, angle - spread, length * (0.76 + random(index) * 0.08), level + 1, index);
  grow(ex, ey, angle + spread, length * (0.76 + random(index + 9) * 0.08), level + 1, index);
};
grow(0, 0, -Math.PI / 2, 0.235, 0, -1);

const education = (ctx, w, h, t, c) => {
  const size = Math.min(h * 0.92, w * 0.86);
  const x = w / 2;
  const y = h * 0.95;
  const sway = (px, py) => [x + (px + Math.sin(t * 0.7 + py * 3) * 0.018 * -py * 2) * size, y + py * size];
  const glow = ctx.createRadialGradient(x, y - size * 0.6, 0, x, y - size * 0.6, size * 0.42);
  glow.addColorStop(0, `${c.accent}44`);
  glow.addColorStop(1, `${c.accent}00`);
  disc(ctx, x, y - size * 0.6, size * 0.42, glow, 0.8 + 0.2 * Math.sin(t));
  const wave = wrap(t * 1.6, 11) - 1;
  BRANCHES.forEach(({ x: bx, y: by, ex, ey, level, seed }) => {
    const a = sway(bx, by);
    const b = sway(ex, ey);
    const light = clamp(1 - Math.abs(wave - level) * 0.8);
    line(ctx, [a, b], light > 0.3 ? c.text : c.accent, 0.5 + light * 0.5, 9 * 0.68 ** level + light * 1.5);
    if (level === 6) disc(ctx, b[0], b[1], 3.6 + Math.sin(t * 2 + seed) * 1.2 + light * 3, seed % 3 ? c.accent : c.text, 0.65 + light * 0.35);
  });
  for (let i = 0; i < 16; i++) {
    const p = wrap(t * 0.07 + random(i), 1);
    disc(ctx, x + (random(i + 7) - 0.5) * size + Math.sin(t + i) * 12, y - size * (0.55 + p * 0.45), 2.4, c.text, Math.sin(p * Math.PI) * 0.8);
  }
  line(ctx, [[x - size * 0.3, y], [x + size * 0.3, y]], c.accent, 0.7, 2.5);
};

const drawings = { inteli, nexus, picnic, panorama, dux, volunteering, education };

// Every drawing stands on the same timeline, with the periods of the job lit
const FIRST = 2022;
const LAST = 2029;
const timeline = (ctx, w, y, t, c, periods) => {
  const at = year => 14 + ((year - FIRST) / (LAST - FIRST)) * (w - 28);
  line(ctx, [[at(FIRST), y], [at(LAST), y]], c.accent, 0.3, 2);
  for (let year = FIRST; year < LAST; year++) {
    const lit = periods.some(([from, to]) => year + 1 > from && year < to);
    disc(ctx, at(year), y, 3, c.accent, 0.7);
    write(ctx, year, at(year + 0.5), y + 17, 11.5, lit ? c.text : c.muted, lit ? 1 : 0.75);
  }
  periods.forEach(([from, to]) => {
    line(ctx, [[at(from), y], [at(to), y]], c.accent, 1, 6);
    const p = wrap(t * 0.35, 1);
    disc(ctx, at(mix(from, to, p)), y, 11, c.accent, 0.35 * Math.sin(p * Math.PI));
    disc(ctx, at(mix(from, to, p)), y, 5.5, c.text, Math.sin(p * Math.PI));
  });
};

export const createArt = ({ id, years }) => () => {
  let width = 0;
  let height = 0;
  return {
    resize: (w, h) => { width = w; height = h; },
    draw: (ctx, t, dt, colors) => {
      ctx.clearRect(0, 0, width, height);
      ctx.lineCap = id === 'education' ? 'round' : 'butt';
      ctx.lineJoin = 'round';
      drawings[id](ctx, width, height - 52, t, colors);
      timeline(ctx, width, height - 30, t, colors, Array.isArray(years[0]) ? years : [years]);
    }
  };
};

// Symbols of each job rising slowly behind the page
const SYMBOLS = {
  inteli: ['|ψ⟩', '|0⟩', '|1⟩', 'H', '⟨φ|', 'CNOT', 'π/4', '⊗'],
  nexus: ['fn', '&mut', '0x7f', 'impl', '::', 'sha256', 'Ok(())', 'async'],
  picnic: ['0x', 'UserOp', 'sign()', '{ }', 'await', 'viem', '=>'],
  panorama: ['swap', 'k', 'Δx', 'Δy', '%', 'LP', 'x·y'],
  dux: ['GET', 'POST', '200', '{ }', 'JSON', '/api', '201'],
  volunteering: ['?', '!', 'gm', '+1', 'ZK', '</>', ':)'],
  education: ['∑', '∫', 'π', 'λ', 'O(n)', '∀', '√', '∞']
};

const scenes = Object.fromEntries(Object.keys(SYMBOLS).map(id => [id, (ctx, w, h, t, c, a) => {
  const symbols = SYMBOLS[id];
  const count = w > 900 ? 34 : 18;
  for (let i = 0; i < count; i++) {
    const depth = 0.35 + random(i + 60) * 0.65;
    const x = ((i + random(i)) / count) * w + Math.sin(t * 0.3 + i) * 14;
    const y = wrap(random(i + 20) * h - t * (7 + depth * 16), h + 60) - 30;
    write(ctx, symbols[i % symbols.length], x, y, 11 + depth * 14, i % 4 ? c.accent : c.text, a * depth * 0.2);
  }
}]));

export default scenes;
