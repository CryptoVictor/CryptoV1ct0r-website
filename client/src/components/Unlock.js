import React, { useEffect, useState } from 'react';

const UNLOCK_MS = 2100; // key in, turn and shackle up; same timeline as showcase.css
const DOORS_MS = 900;

const cipher = Array.from({ length: 1400 }, () => Math.floor(Math.random() * 256).toString(16).padStart(2, '0')).join(' ');

// Opening of the site: a key opens the padlock that holds two doors together.
// Any click, key or scroll skips it. `onOpen` runs when the doors start to move.
const Unlock = ({ colors, onOpen, onDone }) => {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState(''); // only in the browser, so the noise stays out of the HTML

  useEffect(() => setText(cipher), []);

  useEffect(() => {
    if (open) {
      onOpen();
      const timer = setTimeout(onDone, DOORS_MS);
      return () => clearTimeout(timer);
    }
    const skip = () => setOpen(true);
    const events = ['pointerdown', 'keydown', 'wheel', 'touchmove'];
    const timer = setTimeout(skip, UNLOCK_MS);
    events.forEach(name => window.addEventListener(name, skip, { passive: true }));
    return () => {
      clearTimeout(timer);
      events.forEach(name => window.removeEventListener(name, skip));
    };
  }, [open]);

  return (
    <div
      className={`unlock${open ? ' open' : ''}`}
      style={{ '--door': colors.bg, '--ink': colors.text, '--metal': colors.accent }}
      aria-hidden="true"
    >
      <div className="unlock-door left"><p>{text}</p></div>
      <div className="unlock-door right"><p>{text.slice(1500)}{text}</p></div>
      <svg className="unlock-lock" viewBox="0 0 200 320">
        <g className="unlock-key">
          <path d="M94 172h12v84H94z" />
          <path d="M106 180h15v10h-15zM106 197h10v9h-10z" />
          <path fillRule="evenodd" d="M100 250a30 30 0 1 1 0 60a30 30 0 1 1 0-60zm0 15a15 15 0 1 0 0 30a15 15 0 1 0 0-30z" />
        </g>
        <path className="unlock-shackle" d="M62 104V66a38 38 0 0 1 76 0v38" />
        <rect className="unlock-body" x="36" y="92" width="128" height="104" rx="18" />
        <circle className="unlock-light" cx="100" cy="144" r="13" />
      </svg>
    </div>
  );
};

export default Unlock;
