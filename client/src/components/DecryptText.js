import React, { useEffect, useState } from 'react';

const GLYPHS = '01#$%&@/<>{}[]=+*ABCDEF';
const TICK_MS = 45;
const TICKS_PER_LETTER = 2;
const TAIL = 3; // letters still encrypted next to the cursor

const glyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];

// Types `text` once `start` is true: each letter shows up encrypted and then settles
const DecryptText = ({ text, start }) => {
  const [tick, setTick] = useState(0);
  const end = (text.length + TAIL) * TICKS_PER_LETTER;

  useEffect(() => {
    if (!start) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTick(end);
      return undefined;
    }
    let count = 0;
    const timer = setInterval(() => {
      count += 1;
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
