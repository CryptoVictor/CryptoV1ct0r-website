import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { FaChevronDown } from './icons';
import { useDarkMode } from '../contexts/DarkModeContext';
import { useLanguage } from '../contexts/LanguageContext';
import AnimatedCanvas from './AnimatedCanvas';
import usePageColors from './usePageColors';
import './showcase.css';

const FADE_SECONDS = 0.7;

// Crossfades between the scenes of the items as `theme.active` changes
const createShowcaseScene = (items, scenes) => () => {
  const visibility = items.map(() => 0);
  let width = 0;
  let height = 0;

  const draw = (ctx, t, dt, { active, mode }) => {
    ctx.clearRect(0, 0, width, height);
    items.forEach((item, i) => {
      const target = i === active ? 1 : 0;
      const step = dt ? dt / FADE_SECONDS : 1;
      visibility[i] += Math.max(-step, Math.min(step, target - visibility[i]));
      if (visibility[i] > 0) {
        ctx.save();
        scenes[item.id](ctx, width, height, t, item[mode], visibility[i]);
        ctx.restore();
      }
    });

    if (items[active].fade === false) return;

    // Fade whatever sits behind the text
    ctx.globalCompositeOperation = 'destination-out';
    ctx.globalAlpha = 1;
    if (width > 900) {
      const fade = ctx.createLinearGradient(width * 0.4, 0, width * 0.56, 0);
      fade.addColorStop(0, 'rgba(0,0,0,0.1)');
      fade.addColorStop(1, 'rgba(0,0,0,0.8)');
      ctx.fillStyle = fade;
    } else {
      ctx.fillStyle = 'rgba(0,0,0,0.88)';
    }
    ctx.fillRect(0, 0, width, height);
    ctx.globalCompositeOperation = 'source-over';
  };

  return { resize: (w, h) => { width = w; height = h; }, draw };
};

// One full screen section per item; the whole site takes the colors of the one on screen.
// Items need { id, title, dark, light }, and `scenes` the background animation of each id.
// `heading` is the title of pages whose screens don't have an h1.
// `paused` holds the background still.
// `fade: false` keeps the animation at full strength behind the text.
const Showcase = ({ items, scenes, label, heading, showCount = true, paused, renderVisual, renderText }) => {
  const { isDarkMode } = useDarkMode();
  const { t } = useLanguage();
  const [active, setActive] = useState(0);
  const sectionsRef = useRef([]);
  const mode = isDarkMode ? 'dark' : 'light';
  const theme = useMemo(() => ({ active, mode }), [active, mode]);
  const createScene = useMemo(() => createShowcaseScene(items, scenes), [items, scenes]);

  // Starts at the top, or at the item of a link like /projects#baymax, and leaves the next page at the top as well
  useLayoutEffect(() => {
    const linked = items.findIndex(item => `#${item.id}` === window.location.hash);
    if (linked > 0) sectionsRef.current[linked].scrollIntoView();
    else window.scrollTo(0, 0);
    document.documentElement.classList.add('showcase-open');
    return () => {
      document.documentElement.classList.remove('showcase-open');
      window.scrollTo(0, 0);
    };
  }, []);

  // The active item is the one crossing the middle of the screen
  useEffect(() => {
    if (!window.IntersectionObserver) {
      document.documentElement.classList.add('plain'); // old browser: every item stays visible
      return undefined;
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) setActive(sectionsRef.current.indexOf(entry.target));
      });
    }, { rootMargin: '-50% 0px -49% 0px' });
    sectionsRef.current.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  usePageColors(items[active][mode]);

  const goTo = index => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    sectionsRef.current[index].scrollIntoView({ behavior: still ? 'auto' : 'smooth' });
  };

  return (
    <div className="showcase">
      <AnimatedCanvas createScene={createScene} theme={theme} paused={paused} />
      {heading && <h1 className="sr-only">{heading}</h1>}

      {items.length > 1 && (
        <nav className="showcase-nav" aria-label={label}>
          {items.map((item, i) => (
            <button
              key={item.id}
              className={i === active ? 'active' : ''}
              onClick={() => goTo(i)}
              aria-label={item.title}
              aria-current={i === active ? 'true' : undefined}
            >
              <span>{item.title}</span>
            </button>
          ))}
        </nav>
      )}

      {items.map((item, i) => (
        <section
          key={item.id}
          id={item.id}
          ref={element => { sectionsRef.current[i] = element; }}
          className={`showcase-item${i === active ? ' active' : ''}`}
        >
          {renderVisual(item)}
          <div className="showcase-text">
            {showCount && items.length > 1 && (
              <p className="showcase-count">
                <strong>{String(i + 1).padStart(2, '0')}</strong> / {String(items.length).padStart(2, '0')}
              </p>
            )}
            {renderText(item)}
          </div>
          {i < items.length - 1 && (
            <button className="showcase-next" onClick={() => goTo(i + 1)} aria-label={t.next} title={t.next}>
              <FaChevronDown />
            </button>
          )}
        </section>
      ))}
    </div>
  );
};

export default Showcase;
