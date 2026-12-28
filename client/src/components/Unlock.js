import React from 'react';

// Opening of the site: a key opens the padlock that holds two doors together.
// It lives in the HTML of the home page, outside of React (see scripts/prerender.js), and every
// piece is a layer moved only by CSS transforms and opacity. That way it starts with the page and
// keeps running on the compositor even while JavaScript, ads or extensions hold the browser.
const Unlock = () => (
  <div id="unlock" className="unlock" aria-hidden="true">
    <div className="unlock-door left" />
    <div className="unlock-door right" />
    <div className="unlock-lock">
      <svg className="unlock-key" viewBox="0 0 200 320">
        <path d="M94 172h12v84H94z" />
        <path d="M106 180h15v10h-15zM106 197h10v9h-10z" />
        <path fillRule="evenodd" d="M100 250a30 30 0 1 1 0 60a30 30 0 1 1 0-60zm0 15a15 15 0 1 0 0 30a15 15 0 1 0 0-30z" />
      </svg>
      <svg className="unlock-shackle" viewBox="0 0 200 320"><path d="M62 104V66a38 38 0 0 1 76 0v38" /></svg>
      <svg className="unlock-body" viewBox="0 0 200 320">
        <rect x="36" y="92" width="128" height="104" rx="18" />
        <circle cx="100" cy="144" r="13" />
      </svg>
      <svg className="unlock-light" viewBox="0 0 200 320"><circle cx="100" cy="144" r="13" /></svg>
    </div>
  </div>
);

export default Unlock;

// Runs right after the markup above. Tells the page when the doors start to move ("unlocking")
// and when the opening is gone ("unlocked"). Any click, key or scroll skips it.
export const unlockScript = `(function () {
  var box = document.getElementById('unlock');
  var root = document.documentElement;
  var skips = ['pointerdown', 'keydown', 'wheel', 'touchmove'];
  function tell(state) {
    root.setAttribute('data-opening', state);
    var event = document.createEvent('Event');
    event.initEvent(state, false, false);
    window.dispatchEvent(event);
  }
  function done() {
    if (!box) return;
    if (root.getAttribute('data-opening') === 'closed') tell('unlocking');
    box.parentNode.removeChild(box);
    box = null;
    skips.forEach(function (name) { window.removeEventListener(name, done); });
    tell('unlocked');
  }
  root.setAttribute('data-opening', 'closed');
  if (getComputedStyle(box).display === 'none') return done();
  box.addEventListener('animationstart', function (e) { if (e.animationName === 'unlock-right') tell('unlocking'); });
  box.addEventListener('animationend', function (e) { if (e.animationName === 'unlock-right') done(); });
  skips.forEach(function (name) { window.addEventListener(name, done, { passive: true }); });
  setTimeout(done, 4000);
})();`;
