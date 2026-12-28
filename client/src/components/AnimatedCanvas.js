import React, { useEffect, useRef } from 'react';

const FRAME_MS = 1000 / 30;

// Canvas behind the page, or inside it with another `className`. `createScene` returns { resize(w, h), draw(ctx, time, dt, theme) };
// `theme` may change at any time and is handed to the next frame.
const AnimatedCanvas = ({ createScene, theme, className = 'space-background' }) => {
  const canvasRef = useRef(null);
  const themeRef = useRef(theme);
  const redrawRef = useRef(null);
  themeRef.current = theme;

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const scene = createScene();
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let last = 0;
    let time = 5;
    let visible = true;

    const render = dt => {
      time += dt;
      scene.draw(ctx, time, dt, themeRef.current);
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
      if (!visible) return;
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

    redrawRef.current = () => reducedMotion.matches && render(0);
    resize();
    start();
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting === visible) return;
      visible = entry.isIntersecting;
      start();
    });
    observer.observe(canvas);
    window.addEventListener('resize', resize);
    if (reducedMotion.addEventListener) reducedMotion.addEventListener('change', start);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      if (reducedMotion.removeEventListener) reducedMotion.removeEventListener('change', start);
    };
  }, [createScene]);

  useEffect(() => {
    redrawRef.current();
  }, [theme]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
};

export default AnimatedCanvas;
