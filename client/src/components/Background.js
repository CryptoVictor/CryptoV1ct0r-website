import React, { useEffect, useRef } from 'react';
import { useDarkMode } from '../contexts/DarkModeContext';

const TAU = Math.PI * 2;
const PHI = (1 + Math.sqrt(5)) / 2;
const FRAME_MS = 1000 / 30;
const CONTENT_WIDTH = 780; // reading column, kept dimmer than the margins
const FOOTER_HEIGHT = 100;
const MORPH_SECONDS = 14; // how long each shape stays before the next one

const PALETTES = {
  dark: { ink: '#c9d1ff', accent: '#7c8aff', warm: '#ffc46b', cool: '#5fd4e6', alpha: 1 },
  light: { ink: '#39407a', accent: '#3545f4', warm: '#c26a00', cool: '#00809a', alpha: 0.85 }
};

const FORMULAS = [
  'cos π + i sin π = −1',
  'iħ ∂ψ/∂t = Ĥψ',
  '|ψ⟩ = α|0⟩ + β|1⟩',
  'E = mc²',
  'Δx · Δp ≥ ħ/2',
  'Gμν + Λgμν = 8πG/c⁴ · Tμν',
  'S = k log W',
  '∇ · B = 0',
  'φ = (1 + √5) / 2',
  'ζ(s) = Σ 1/nˢ',
  'a² + b² = c²',
  '(|00⟩ + |11⟩) / √2'
];

/* ---------- geometry ---------- */

// Joins every pair of vertices separated by the shortest distance
const wireframe = vertices => {
  const dist = (a, b) => Math.hypot(...a.map((v, i) => v - b[i]));
  const pairs = [];
  vertices.forEach((a, i) => {
    for (let j = i + 1; j < vertices.length; j++) pairs.push([i, j, dist(a, vertices[j])]);
  });
  const min = Math.min(...pairs.map(p => p[2]));
  const radius = Math.hypot(...vertices[0]);
  return {
    vertices: vertices.map(v => v.map(c => c / radius)),
    edges: pairs.filter(p => p[2] < min * 1.01)
  };
};

const signs = n => Array.from({ length: 2 ** n }, (_, i) =>
  Array.from({ length: n }, (_, bit) => ((i >> bit) & 1 ? 1 : -1)));
const cyclic = ([a, b, c]) => [[a, b, c], [c, a, b], [b, c, a]];

const TESSERACT = wireframe(signs(4));
const POLYHEDRA = [
  wireframe(signs(2).flatMap(([a, b]) => cyclic([0, a, b * PHI]))), // icosahedron
  wireframe([...signs(3), ...signs(2).flatMap(([a, b]) => cyclic([0, a / PHI, b * PHI]))]), // dodecahedron
  wireframe([1, -1].flatMap(s => cyclic([s, 0, 0]))) // octahedron
];

const rotate = (v, i, j, angle) => {
  const r = v.slice();
  r[i] = v[i] * Math.cos(angle) - v[j] * Math.sin(angle);
  r[j] = v[i] * Math.sin(angle) + v[j] * Math.cos(angle);
  return r;
};

/* ---------- drawing ---------- */

// Every shape is drawn around (0, 0) with radius r; `a` is its opacity
const path = (ctx, points, color, alpha, width = 1) => {
  ctx.beginPath();
  points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.strokeStyle = color;
  ctx.globalAlpha = alpha;
  ctx.lineWidth = width;
  ctx.stroke();
};

const dot = (ctx, x, y, r, color, alpha) => {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  ctx.fillStyle = color;
  ctx.globalAlpha = alpha;
  ctx.fill();
};

const ellipse = (ctx, rx, ry, color, alpha) => {
  ctx.beginPath();
  ctx.ellipse(0, 0, rx, ry, 0, 0, TAU);
  ctx.strokeStyle = color;
  ctx.globalAlpha = alpha;
  ctx.lineWidth = 1;
  ctx.stroke();
};

const drawEdges = (ctx, points, edges, color, dotColor, a) => {
  edges.forEach(([i, j]) => {
    const depth = (points[i][2] + points[j][2]) / 2;
    path(ctx, [points[i], points[j]], color, a * (0.5 + depth * 0.3), 1.2);
  });
  points.forEach(p => dot(ctx, p[0], p[1], 1.8, dotColor, a * (0.65 + p[2] * 0.3)));
};

// Shows one item at a time, fading between them
const morph = (t, count, draw) => {
  const phase = (t / MORPH_SECONDS) % count;
  const local = phase % 1;
  draw(Math.floor(phase), Math.min(1, local * 8, (1 - local) * 8));
};

const drawTesseract = (ctx, r, t, c, a) => {
  const points = TESSERACT.vertices.map(v => {
    let p = rotate(v, 0, 3, t * 0.3);
    p = rotate(p, 1, 2, t * 0.2);
    p = rotate(p, 0, 2, 0.5);
    const k = 1.55 / (2 - p[3]);
    return [p[0] * k * r, p[1] * k * r, p[2]];
  });
  drawEdges(ctx, points, TESSERACT.edges, c.accent, c.cool, a);
};

const drawPolyhedron = (ctx, r, t, c, a) => morph(t, POLYHEDRA.length, (index, fade) => {
  const { vertices, edges } = POLYHEDRA[index];
  const points = vertices.map(v => {
    const p = rotate(rotate(v, 0, 2, t * 0.35), 1, 2, t * 0.22);
    return [p[0] * r, p[1] * r, p[2]];
  });
  drawEdges(ctx, points, edges, c.cool, c.warm, a * fade);
});

const CURVES = [
  // Golden spiral
  (u, t) => {
    const angle = u * TAU * 2.5;
    const radius = PHI ** ((angle - TAU * 2.5) / (Math.PI / 2));
    return [radius * Math.cos(angle + t * 0.15), radius * Math.sin(angle + t * 0.15)];
  },
  // Lissajous
  (u, t) => [Math.sin(3 * u * TAU + t * 0.4), Math.sin(4 * u * TAU)],
  // Rose
  (u, t) => {
    const radius = Math.cos(5 * u * TAU);
    return [radius * Math.cos(u * TAU + t * 0.1), radius * Math.sin(u * TAU + t * 0.1)];
  }
];

const drawCurve = (ctx, r, t, c, a) => morph(t, CURVES.length, (index, fade) => {
  const at = u => CURVES[index](u, t).map(v => v * r);
  path(ctx, Array.from({ length: 301 }, (_, i) => at(i / 300)), c.warm, a * fade * 0.6, 1.3);
  dot(ctx, ...at((t * 0.08) % 1), 3, c.warm, a * fade);
});

const PLANETS = [
  { orbit: 0.3, size: 2, color: 'ink' },
  { orbit: 0.5, size: 3.2, color: 'cool' },
  { orbit: 0.74, size: 2.6, color: 'warm' },
  { orbit: 1.05, size: 4.6, color: 'accent', ring: true }
];

const drawPlanets = (ctx, r, t, c, a) => {
  ctx.rotate(-0.3);
  const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 0.26);
  glow.addColorStop(0, c.warm);
  glow.addColorStop(1, `${c.warm}00`);
  dot(ctx, 0, 0, r * 0.26, glow, a * 0.5);
  dot(ctx, 0, 0, r * 0.08, c.warm, a);
  PLANETS.forEach(({ orbit, size, color, ring }, i) => {
    const angle = i * 2 + t * 0.12 * orbit ** -1.5; // Kepler's third law
    const x = Math.cos(angle) * orbit * r;
    const y = Math.sin(angle) * orbit * r * 0.4;
    ellipse(ctx, orbit * r, orbit * r * 0.4, c.ink, a * 0.3);
    dot(ctx, x, y, size, c[color], a);
    if (ring) {
      ctx.save();
      ctx.translate(x, y);
      ellipse(ctx, size * 2, size * 0.7, c[color], a * 0.8);
      ctx.restore();
    }
  });
};

const GALAXY = Array.from({ length: 260 }, (_, i) => {
  const d = Math.sqrt(Math.random());
  return {
    d,
    angle: (i % 2) * Math.PI + d * 5 + (Math.random() - 0.5) * 0.9,
    size: 0.5 + Math.random() * 1.1,
    color: ['ink', 'accent', 'cool'][i % 3]
  };
});

const drawGalaxy = (ctx, r, t, c, a) => {
  ctx.rotate(-0.4);
  const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 0.4);
  glow.addColorStop(0, c.accent);
  glow.addColorStop(1, `${c.accent}00`);
  dot(ctx, 0, 0, r * 0.4, glow, a * 0.4);
  GALAXY.forEach(({ d, angle, size, color }) => {
    const theta = angle + t * 0.07;
    dot(ctx, Math.cos(theta) * d * r * 1.15, Math.sin(theta) * d * r * 0.55, size, c[color], a * (1 - d * 0.55));
  });
};

// Bloch sphere: the state of a single qubit
const drawBloch = (ctx, r, t, c, a) => {
  const theta = Math.PI / 2 + Math.sin(t * 0.3) * 1.1;
  const phi = t * 0.6;
  const x = Math.sin(theta) * Math.sin(phi) * r;
  const y = -Math.cos(theta) * r + Math.sin(theta) * Math.cos(phi) * r * 0.3;
  ellipse(ctx, r, r, c.ink, a * 0.5);
  ellipse(ctx, r, r * 0.3, c.ink, a * 0.35);
  ellipse(ctx, r * 0.3, r, c.ink, a * 0.2);
  path(ctx, [[0, -r], [0, r]], c.ink, a * 0.3);
  path(ctx, [[0, 0], [x, y]], c.accent, a, 2);
  dot(ctx, x, y, 4, c.accent, a);
  ctx.fillStyle = c.ink;
  ctx.globalAlpha = a * 0.8;
  ctx.font = '14px Georgia, serif';
  ctx.fillText('|0⟩', 0, -r - 12);
  ctx.fillText('|1⟩', 0, r + 14);
};

// side: -1 is the left margin, 1 is the right one; y is a fraction of the visible height
const SHAPES = [
  { draw: drawGalaxy, side: -1, y: 0.24 },
  { draw: drawTesseract, side: -1, y: 0.55 },
  { draw: drawCurve, side: -1, y: 0.85 },
  { draw: drawPlanets, side: 1, y: 0.24 },
  { draw: drawBloch, side: 1, y: 0.55 },
  { draw: drawPolyhedron, side: 1, y: 0.85 }
];

// Gaps between the shapes, where the formulas drift
const FORMULA_ROWS = [0.11, 0.395, 0.7];

/* ---------- scene ---------- */

const createScene = () => {
  const stars = Array.from({ length: 170 }, () => ({
    x: Math.random(),
    y: Math.random(),
    size: 0.5 + Math.random() * 1.2,
    phase: Math.random() * TAU
  }));
  const formulas = Array.from({ length: 6 }, (_, i) => ({
    text: i * 2,
    side: i % 2 ? 1 : -1,
    x: Math.random(),
    y: FORMULA_ROWS[i % 3],
    life: i / 6
  }));
  let width = 0;
  let height = 0;
  let links = [];

  const resize = (w, h) => {
    width = w;
    height = h;
    links = [];
    stars.slice(0, 80).forEach((s, i) => {
      for (let j = i + 1; j < 80; j++) {
        const d = Math.hypot((s.x - stars[j].x) * w, (s.y - stars[j].y) * h);
        if (d < 85) links.push([s, stars[j]]);
      }
    });
  };

  const draw = (ctx, t, dt, c) => {
    const visible = height - FOOTER_HEIGHT;
    const margin = (width - CONTENT_WIDTH) / 2;
    const wide = margin > 130;
    const base = c.alpha;
    ctx.clearRect(0, 0, width, height);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Stars and constellations
    links.forEach(([p, q]) => path(ctx, [[p.x * width, p.y * height], [q.x * width, q.y * height]], c.accent, base * 0.22));
    stars.forEach(s => dot(ctx, s.x * width, s.y * height, s.size, c.ink, base * (0.5 + 0.35 * Math.sin(t * 1.2 + s.phase))));

    // Shooting star crossing the sky every 9 seconds
    const flight = (t % 9) / 1.2;
    if (flight < 1) {
      const seed = Math.floor(t / 9);
      const x = ((seed * 0.37) % 0.8 + flight * 0.25) * width;
      const y = ((seed * 0.23) % 0.4) * height + flight * width * 0.1;
      const tail = ctx.createLinearGradient(x, y, x - 110, y - 44);
      tail.addColorStop(0, c.ink);
      tail.addColorStop(1, `${c.ink}00`);
      path(ctx, [[x, y], [x - 110, y - 44]], tail, base * Math.sin(flight * Math.PI), 1.8);
    }

    // Shapes
    const radius = wide
      ? Math.min(margin * 0.36, visible * 0.105, 115)
      : Math.min(width * 0.17, visible * 0.11);
    SHAPES.forEach(({ draw: drawShape, side, y }, i) => {
      const offset = wide ? margin / 2 : width * 0.2;
      ctx.save();
      ctx.translate(side < 0 ? offset : width - offset, y * visible + Math.sin(t * 0.4 + i * 1.7) * 8);
      drawShape(ctx, radius, t, c, base * 0.75);
      ctx.restore();
    });

    // Formulas drifting upwards
    ctx.font = `italic ${wide ? 16 : 13}px Georgia, "Times New Roman", serif`;
    formulas.forEach(f => {
      f.life += dt / 16;
      if (f.life >= 1) {
        f.life = 0;
        f.text = (f.text + 1) % FORMULAS.length;
        f.x = Math.random();
      }
      const area = wide ? margin : width / 2;
      const half = Math.min(ctx.measureText(FORMULAS[f.text]).width / 2 + 10, area / 2);
      const x = half + f.x * (area - half * 2);
      ctx.fillStyle = c.ink;
      ctx.globalAlpha = base * 0.7 * Math.sin(f.life * Math.PI);
      ctx.fillText(FORMULAS[f.text], f.side < 0 ? x : width - x, f.y * visible + 6 - f.life * 12);
    });

    // Fade whatever sits behind the text
    ctx.globalCompositeOperation = 'destination-out';
    ctx.globalAlpha = 1;
    if (wide) {
      const fade = ctx.createLinearGradient(margin - 40, 0, width - margin + 40, 0);
      fade.addColorStop(0, 'rgba(0,0,0,0)');
      fade.addColorStop(0.08, 'rgba(0,0,0,0.75)');
      fade.addColorStop(0.92, 'rgba(0,0,0,0.75)');
      fade.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = fade;
    } else {
      ctx.fillStyle = 'rgba(0,0,0,0.72)';
    }
    ctx.fillRect(0, 0, width, height);
    ctx.globalCompositeOperation = 'source-over';
  };

  return { resize, draw };
};

const Background = () => {
  const { isDarkMode } = useDarkMode();
  const canvasRef = useRef(null);
  const paletteRef = useRef(null);
  const redrawRef = useRef(null);
  paletteRef.current = isDarkMode ? PALETTES.dark : PALETTES.light;

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const scene = createScene();
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let last = 0;
    let time = 5;

    const render = dt => {
      time += dt;
      scene.draw(ctx, time, dt, paletteRef.current);
    };

    const loop = now => {
      frame = requestAnimationFrame(loop);
      const elapsed = now - last;
      if (elapsed < FRAME_MS - 2) return;
      last = now;
      render(Math.min(elapsed / 1000, 0.1));
    };

    // Stays still for people who asked their system for less motion
    const start = () => {
      cancelAnimationFrame(frame);
      if (reducedMotion.matches) render(0);
      else frame = requestAnimationFrame(loop);
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const { clientWidth: w, clientHeight: h } = canvas;
      canvas.width = w * ratio;
      canvas.height = h * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      scene.resize(w, h);
      render(0);
    };

    redrawRef.current = () => render(0);
    resize();
    start();
    window.addEventListener('resize', resize);
    if (reducedMotion.addEventListener) reducedMotion.addEventListener('change', start);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      if (reducedMotion.removeEventListener) reducedMotion.removeEventListener('change', start);
    };
  }, []);

  useEffect(() => {
    redrawRef.current();
  }, [isDarkMode]);

  return <canvas ref={canvasRef} className="space-background" aria-hidden="true" />;
};

export default Background;
