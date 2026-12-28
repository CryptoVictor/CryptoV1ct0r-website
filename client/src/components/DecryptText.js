import React, { useEffect, useState } from 'react';

const GLYPHS = '01#$%&@/<>{}[]=+*ABCDEF';
const TICK_MS = 45;
const TICKS_PER_LETTER = 2;
const TAIL = 3; // letters still encrypted next to the cursor

const glyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];

// Types `text` once `start` is true: each letter shows up encrypted and then settles.
// `instant` shows it ready
const DecryptText = ({ text, start, instant = false }) => {
  const end = (text.length + TAIL) * TICKS_PER_LETTER;
  const [tick, setTick] = useState(instant ? end : 0);

  useEffect(() => {
    if (!start || instant) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTick(end);
      return undefined;
    }
    const began = Date.now(); // by the clock, so a busy browser skips letters instead of falling behind
    const timer = setInterval(() => {
      const count = Math.min(end, Math.floor((Date.now() - began) / TICK_MS));
      setTick(count);
      if (count >= end) clearInterval(timer);
    }, TICK_MS);
    return () => clearInterval(timer);
  }, [start, end]);

  const position = Math.floor(tick / TICKS_PER_LETTER);
  const solved = Math.max(0, position - TAIL);
  const encrypted = Array.from(text.slice(solved, position), glyph).join('');

  return (
    <span className="decrypt" role="text" aria-label={text}>
      {/* Holds the final width, so nothing moves while typing */}
      <span className="decrypt-space" aria-hidden="true">{text}</span>
      <span className="decrypt-typed" aria-hidden="true">
        {text.slice(0, solved)}<i>{encrypted}</i><b className="decrypt-cursor" />
      </span>
    </span>
  );
};

export default DecryptText;
