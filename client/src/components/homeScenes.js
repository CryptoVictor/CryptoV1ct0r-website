// Background animations of the home page. Signature: (ctx, w, h, t, colors, alpha)
import { createScene } from './Background';
import projectScenes from './projectScenes';
import publicationScenes from './publicationScenes';

const TAU = Math.PI * 2;
const random = n => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };

// The site's universe (stars, shapes and formulas), at full strength around the name
const universe = createScene();
let size = '';
let last = 0;
const intro = (ctx, w, h, t, c, a) => {
  if (size !== `${w}x${h}`) {
    size = `${w}x${h}`;
    universe.resize(w, h);
  }
  const dt = Math.max(0, Math.min(0.1, t - last));
  last = t;
  universe.draw(ctx, t, dt, { ...c.universe, alpha: c.universe.alpha * a });
};

// Paths climbing across the page, with steps along them and lights going up
const PATHS = 7;
const career = (ctx, w, h, t, c, a) => {
  const at = (i, u) => [
    u * w * 1.1 - w * 0.05,
    h * (0.62 + i * 0.13) - u * h * (0.62 + random(i + 2) * 0.25) + Math.sin(u * 5 + i * 1.3 + t * 0.25) * h * 0.045
  ];
  for (let i = 0; i < PATHS; i++) {
    ctx.beginPath();
    for (let k = 0; k <= 60; k++) {
      const [x, y] = at(i, k / 60);
      if (k) ctx.lineTo(x, y);
      else ctx.moveTo(x, y);
    }
    ctx.strokeStyle = c.accent;
    ctx.lineWidth = 1.4;
    ctx.globalAlpha = a * 0.3;
    ctx.stroke();

    const light = (t * (0.05 + random(i) * 0.03) + random(i * 7 + 1)) % 1.15;
    for (let k = 1; k < 9; k++) {
      const u = (k + random(i * 11 + k) * 0.6) / 9;
      const [x, y] = at(i, u);
      const near = Math.max(0, 1 - Math.abs(light - u) * 14);
      ctx.beginPath();
      ctx.arc(x, y, 3 + near * 4, 0, TAU);
      ctx.fillStyle = near > 0.3 ? c.text : c.accent;
      ctx.globalAlpha = a * (0.4 + near * 0.5);
      ctx.fill();
    }
    for (let k = 0; k < 14; k++) {
      const u = light - k * 0.006;
      if (u < 0 || u > 1) continue;
      ctx.beginPath();
      ctx.arc(...at(i, u), 2.6 * (1 - k / 14), 0, TAU);
      ctx.fillStyle = c.text;
      ctx.globalAlpha = a * 0.8 * (1 - k / 14);
      ctx.fill();
    }
  }
};

// Passes through the background of every project
const SCENE_SECONDS = 7;
const reel = Object.values(projectScenes);
const work = (ctx, w, h, t, c, a) => {
  const phase = (t / SCENE_SECONDS) % reel.length;
  const local = phase % 1;
  reel[Math.floor(phase)](ctx, w, h, t, c, a * Math.min(1, local * 7, (1 - local) * 7));
};

// Lines of handwriting being written, one after the other
const ROWS = 11;
const WRITE_SECONDS = 3;
const REST_SECONDS = 5;
// Tight loops with an uneven height, cut into words of different lengths
const stroke = (row, x) => Math.sin(x * 0.42 + row) * (4 + 4 * Math.sin(x * 0.11 + row * 3) + 2 * Math.sin(x * 0.047 + row));
const WORDS = Array.from({ length: ROWS }, (_, row) => {
  const words = [];
  for (let x = 0, k = 0; x < 4000; k++) {
    const end = x + 30 + random(row * 70 + k) * 85;
    words.push([x, end]);
    x = end + 16;
  }
  return words;
});

const writing = (ctx, w, h, t, c, a) => {
  const cycle = ROWS * WRITE_SECONDS + REST_SECONDS;
  const now = (t + ROWS * WRITE_SECONDS * 0.6) % cycle;
  const fade = Math.min(1, (cycle - now) / 2);
  const gap = h / (ROWS + 1);
  const left = w * 0.05;
  const width = w * 0.9;
  ctx.lineCap = 'round';
  for (let row = 0; row < ROWS; row++) {
    const y = gap * (row + 1);
    ctx.strokeStyle = c.accent;
    ctx.lineWidth = 1;
    ctx.globalAlpha = a * 0.18;
    ctx.beginPath();
    ctx.moveTo(0, y + 16);
    ctx.lineTo(w, y + 16);
    ctx.stroke();

    const written = Math.max(0, Math.min(1, now / WRITE_SECONDS - row));
    const end = written * width * (0.7 + random(row + 5) * 0.3);
    if (!end) continue;
    ctx.globalAlpha = a * fade * 0.55;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    WORDS[row].forEach(([from, to]) => {
      for (let x = from; x <= Math.min(to, end); x += 2) {
        if (x === from) ctx.moveTo(left + x, y + stroke(row, x));
        else ctx.lineTo(left + x, y + stroke(row, x));
      }
    });
    ctx.stroke();

    if (written < 1) {
      ctx.beginPath();
      ctx.arc(left + end, y + stroke(row, end), 4, 0, TAU);
      ctx.fillStyle = c.text;
      ctx.globalAlpha = a * fade;
      ctx.fill();
    }
  }
};

export default { intro, career, work, research: publicationScenes['ghost-fields'], writing };
