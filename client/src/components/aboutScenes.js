// Background animation of the about page: a globe turning around the photo, with
// waves and connections leaving from it. Signature: (ctx, w, h, t, colors, alpha)
const TAU = Math.PI * 2;
const random = n => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };

// Points spread evenly over a sphere (Fibonacci lattice)
const COUNT = 520;
const POINTS = Array.from({ length: COUNT }, (_, i) => {
  const y = 1 - (2 * (i + 0.5)) / COUNT;
  const ring = Math.sqrt(1 - y * y);
  const angle = i * Math.PI * (3 - Math.sqrt(5));
  return [Math.cos(angle) * ring, y, Math.sin(angle) * ring];
});

const turn = ([x, y, z], spin) => {
  const x1 = x * Math.cos(spin) + z * Math.sin(spin);
  const z1 = z * Math.cos(spin) - x * Math.sin(spin);
  const tilt = 0.35;
  return [x1, y * Math.cos(tilt) - z1 * Math.sin(tilt), z1 * Math.cos(tilt) + y * Math.sin(tilt)];
};

const ARCS = 9;
const STEPS = 28;

const about = (ctx, w, h, t, c, a) => {
  const photo = document.querySelector('.about-photo');
  if (!photo) return;
  const box = photo.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  const r = (box.width / 2) * (w > 900 ? 1.5 : 1.34);
  const spin = t * 0.16;

  // Beside the photo, the connections fade out before they reach the text
  const text = w > 900 && document.querySelector('#about .showcase-text');
  const edge = text ? text.getBoundingClientRect().left - 14 : Infinity;
  const visible = px => Math.max(0, Math.min(1, (edge - px) / 50));

  const dot = (px, py, size, color, alpha) => {
    ctx.beginPath();
    ctx.arc(px, py, size, 0, TAU);
    ctx.fillStyle = color;
    ctx.globalAlpha = Math.max(0, a * alpha);
    ctx.fill();
  };

  // Waves crossing the whole page
  for (let i = 0; i < 4; i++) {
    const p = (t * 0.07 + i / 4) % 1;
    ctx.beginPath();
    ctx.arc(x, y, r + p * Math.max(w, h) * 0.75, 0, TAU);
    ctx.strokeStyle = c.accent;
    ctx.lineWidth = 1.5;
    ctx.globalAlpha = a * 0.28 * (1 - p) ** 2;
    ctx.stroke();
  }

  // Glow behind the photo
  const glow = ctx.createRadialGradient(x, y, r * 0.5, x, y, r * 1.25);
  glow.addColorStop(0, `${c.accent}66`);
  glow.addColorStop(1, `${c.accent}00`);
  dot(x, y, r * 1.25, glow, 0.75 + Math.sin(t * 1.2) * 0.15);

  // The globe; a band of light runs over it from pole to pole
  const band = ((t * 0.3) % 1.6) * 2 - 1.6;
  POINTS.forEach(point => {
    const [px, py, pz] = turn(point, spin);
    const light = Math.max(0, 1 - Math.abs(point[1] - band) * 4);
    const depth = (pz + 1) / 2;
    dot(x + px * r, y + py * r, 0.8 + depth * 1.1 + light * 1.3, light > 0.4 ? c.text : c.accent, (0.22 + depth * 0.45 + light * 0.35) * visible(x + px * r));
  });

  // Connections flying from one place to another
  for (let i = 0; i < ARCS; i++) {
    const time = t * 0.28 + i / ARCS * 3;
    const round = Math.floor(time / 1.5);
    const p = (time % 1.5) / 1.5;
    const from = POINTS[Math.floor(random(i * 13 + round) * COUNT)];
    const to = POINTS[Math.floor(random(i * 29 + round + 7) * COUNT)];
    const mix = u => {
      const v = from.map((value, k) => value * (1 - u) + to[k] * u);
      const length = Math.hypot(...v) || 1;
      const lift = 1 + Math.sin(u * Math.PI) * 0.22;
      const [px, py, pz] = turn(v.map(value => (value / length) * lift), spin);
      return [x + px * r, y + py * r, pz];
    };
    const head = Math.min(1, p * 1.6);
    const tail = Math.max(0, p * 1.6 - 0.6);
    ctx.strokeStyle = c.text;
    if (text) {
      ctx.strokeStyle = ctx.createLinearGradient(edge - 50, 0, edge, 0);
      ctx.strokeStyle.addColorStop(0, c.text);
      ctx.strokeStyle.addColorStop(1, `${c.text}00`);
    }
    ctx.beginPath();
    for (let k = 0; k <= STEPS; k++) {
      const [px, py] = mix(tail + (head - tail) * (k / STEPS));
      if (k) ctx.lineTo(px, py);
      else ctx.moveTo(px, py);
    }
    ctx.lineWidth = 1.4;
    ctx.globalAlpha = a * 0.6 * Math.sin(p * Math.PI);
    ctx.stroke();
    const [hx, hy] = mix(head);
    dot(hx, hy, 2.8, c.text, 0.95 * Math.sin(p * Math.PI) * visible(hx));
  }
};

export default { about };
