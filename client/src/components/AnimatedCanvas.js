import React, { useEffect, useRef } from 'react';

const FRAME_MS = 1000 / 30;
const SLOW_FRAMES = 15; // in a row, before giving up some quality

// Canvas behind the page, or inside it with another `className`. `createScene` returns { resize(w, h), draw(ctx, time, dt, theme) };
// `theme` may change at any time and is handed to the next frame.
// `paused` holds the first frame. Slow devices get fewer pixels and then a still picture; without canvas the page goes on without it.
const AnimatedCanvas = ({ createScene, theme, paused = false, className = 'space-background' }) => {
  const canvasRef = useRef(null);
  const themeRef = useRef(theme);
  const redrawRef = useRef(null);
  const startRef = useRef(null);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;
  themeRef.current = theme;

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext && canvas.getContext('2d');
    if (!ctx) return undefined;
    const scene = createScene();
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let last = 0;
    let time = 5;
    let visible = true;
    let maxRatio = 2;
    let slow = 0;
    let tooSlow = false;
    const isStill = () => tooSlow || reducedMotion.matches;

    const render = dt => {
      time += dt;
      scene.draw(ctx, time, dt, themeRef.current);
    };

    const loop = now => {
      frame = requestAnimationFrame(loop);
      const elapsed = now - last;
      if (elapsed < FRAME_MS - 2) return;
      last = now;
      const before = performance.now();
      render(Math.min(elapsed / 1000, 0.1));
      const late = performance.now() - before > 24 || (elapsed > 90 && elapsed < 1000);
      slow = late ? slow + 1 : Math.max(0, slow - 2);
      if (slow < SLOW_FRAMES) return;
      slow = 0;
      if (maxRatio > 1) {
        maxRatio = 1;
        resize();
      } else {
        tooSlow = true;
        start();
      }
    };

    // Stays still for people who asked their system for less motion
    const start = () => {
      cancelAnimationFrame(frame);
      if (!visible || pausedRef.current) return;
      if (isStill()) render(0);
      else frame = requestAnimationFrame(loop);
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, maxRatio);
      const { clientWidth: w, clientHeight: h } = canvas;
      canvas.width = w * ratio;
      canvas.height = h * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      scene.resize(w, h);
      render(0);
    };

    // Some scenes follow an element of the page, so a still picture is redrawn as the page moves
    const redraw = () => {
      if (!isStill() || !visible) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => render(0));
    };
    redrawRef.current = redraw;
    startRef.current = start;
    resize();
    start();
    const observer = window.IntersectionObserver && new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting === visible) return;
      visible = entry.isIntersecting;
      start();
    });
    if (observer) observer.observe(canvas);
    window.addEventListener('scroll', redraw, { passive: true });
    window.addEventListener('resize', resize);
    if (reducedMotion.addEventListener) reducedMotion.addEventListener('change', start);
    return () => {
      cancelAnimationFrame(frame);
      if (observer) observer.disconnect();
      window.removeEventListener('scroll', redraw);
      window.removeEventListener('resize', resize);
      if (reducedMotion.removeEventListener) reducedMotion.removeEventListener('change', start);
    };
  }, [createScene]);

  useEffect(() => {
    if (startRef.current) startRef.current();
  }, [paused]);

  useEffect(() => {
    if (redrawRef.current) redrawRef.current();
  }, [theme]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
};

export default AnimatedCanvas;
