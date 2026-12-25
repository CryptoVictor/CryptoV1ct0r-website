// One background animation per publication, keyed by id: (ctx, w, h, t, colors, alpha)
const TAU = Math.PI * 2;
const random = n => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };

// A DOM tree full of fields: some are solid, others are ghosts that only show up
// when the agent's scan passes, and the data they hold leaks away to the edge
const LEVELS = [1, 3, 6, 10];
const NODES = LEVELS.flatMap((count, level) => Array.from({ length: count }, (_, i) => ({
  level,
  x: (i + 0.5) / count + (random(level * 20 + i) - 0.5) * 0.35 / count,
  y: 0.14 + level * 0.225 + (random(level * 30 + i) - 0.5) * 0.07,
  parent: level ? LEVELS.slice(0, level - 1).reduce((a, b) => a + b, 0) + Math.floor(i * LEVELS[level - 1] / count) : -1,
  ghost: level > 0 && random(level * 40 + i) > 0.5
})));

const ghostFields = (ctx, w, h, t, c, a) => {
  const scan = ((t * 0.11) % 1.3) * w - w * 0.15;
  const size = w > 900 ? 1 : 0.6;
  const bw = 92 * size;
  const bh = 26 * size;
  const at = ({ x, y, level }, i) => [x * w + Math.sin(t * 0.4 + i) * 7, y * h + Math.cos(t * 0.5 + i * 2) * 7 * (level + 1) / 2];
  const points = NODES.map(at);
  const glow = i => (NODES[i].ghost ? Math.max(0.12, 1 - Math.abs(points[i][0] - scan) / (w * 0.2)) : 0.55);

  NODES.forEach((node, i) => {
    const [x, y] = points[i];
    if (i) {
      const [px, py] = points[node.parent];
      ctx.beginPath();
      ctx.moveTo(px, py + bh / 2);
      ctx.bezierCurveTo(px, (py + y) / 2, x, (py + y) / 2, x, y - bh / 2);
      ctx.strokeStyle = c.accent;
      ctx.lineWidth = 1.2;
      ctx.globalAlpha = a * glow(i) * 0.5;
      ctx.stroke();
    }
    ctx.setLineDash(node.ghost ? [5, 5] : []);
    ctx.strokeStyle = node.ghost ? c.accent : c.text;
    ctx.lineWidth = 1.5;
    ctx.globalAlpha = a * glow(i) * 0.8;
    ctx.strokeRect(x - bw / 2, y - bh / 2, bw, bh);
    ctx.setLineDash([]);
    ctx.fillStyle = node.ghost ? c.accent : c.text;
    ctx.globalAlpha = a * glow(i) * 0.3;
    const typed = node.ghost ? Math.min(1, Math.max(0, (scan - x) / (w * 0.08) + 0.5)) : 1;
    ctx.fillRect(x - bw / 2 + 7, y - 2.5, (bw - 14) * (0.4 + random(i) * 0.5) * typed, 5);
  });

  // The agent's scan
  const beam = ctx.createLinearGradient(scan - 150, 0, scan, 0);
  beam.addColorStop(0, `${c.accent}00`);
  beam.addColorStop(1, `${c.accent}55`);
  ctx.fillStyle = beam;
  ctx.globalAlpha = a * 0.8;
  ctx.fillRect(scan - 150, 0, 150, h);

  // Data leaking from the ghosts
  NODES.forEach((node, i) => {
    if (!node.ghost) return;
    for (let k = 0; k < 3; k++) {
      const p = (t * 0.16 + random(i * 3 + k)) % 1;
      const [x, y] = points[i];
      ctx.beginPath();
      ctx.arc(x + (w + 20 - x) * p * p, y - Math.sin(p * Math.PI) * 60, 2.4, 0, TAU);
      ctx.fillStyle = c.accent;
      ctx.globalAlpha = a * 0.8 * (1 - p);
      ctx.fill();
    }
  });
};

export default { 'ghost-fields': ghostFields };
