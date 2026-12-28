import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Link, NavLink } from './Link';
import { FaMoon, FaSun } from './icons';
import { useDarkMode } from '../contexts/DarkModeContext';
import { useLanguage } from '../contexts/LanguageContext';
import LanguageToggle from './LanguageToggle';

const Header = () => {
  const { isDarkMode, toggleDarkMode } = useDarkMode();
  const { language, t } = useLanguage();
  const { pathname } = useLocation();
  const inAbout = /\/experience\/?$/.test(pathname); // the experience page is part of About me
  const menuRef = useRef(null);
  const [marker, setMarker] = useState(null);
  const headerRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false); // the panel of small screens

  useEffect(() => setIsOpen(false), [pathname]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const close = event => {
      if (event.key === 'Escape' || (event.type === 'pointerdown' && !headerRef.current.contains(event.target))) setIsOpen(false);
    };
    window.addEventListener('keydown', close);
    window.addEventListener('pointerdown', close);
    return () => {
      window.removeEventListener('keydown', close);
      window.removeEventListener('pointerdown', close);
    };
  }, [isOpen]);

  // Slides the marker under the active tab; the posts belong to the blog
  useEffect(() => {
    const place = () => {
      const link = menuRef.current && menuRef.current.querySelector('a.active');
      setMarker(link ? { left: link.offsetLeft, width: link.offsetWidth } : null);
    };
    place();
    window.addEventListener('resize', place);
    if (document.fonts) document.fonts.ready.then(place);
    return () => window.removeEventListener('resize', place);
  }, [pathname, language]);

  return (
    <div className="header" ref={headerRef}>
      <Link className="header-brand" to="/">&gt;_ CryptoVictor</Link>
      <nav id="menu" className={`menu${isOpen ? ' open' : ''}`} ref={menuRef} onClick={() => setIsOpen(false)}>
        {marker && <span className="menu-marker" style={{ transform: `translateX(${marker.left}px)`, width: marker.width }} />}
        <NavLink className="normal-link" to="/" end>{t.home}</NavLink>
        <NavLink className="normal-link" to="/projects">{t.projects}</NavLink>
        <NavLink className="normal-link" to="/publications">{t.publications}</NavLink>
        <NavLink className="normal-link" to="/blog">{t.blog}</NavLink>
        <NavLink className={({ isActive }) => `normal-link${isActive || inAbout ? ' active' : ''}`} to="/about">{t.about}</NavLink>
      </nav>
      <div className="header-actions">
        <LanguageToggle />
        <button
          className="theme-toggle"
          onClick={toggleDarkMode}
          title={isDarkMode ? t.lightMode : t.darkMode}
          aria-label={isDarkMode ? t.lightMode : t.darkMode}
        >
          {isDarkMode ? <FaSun /> : <FaMoon />}
        </button>
        <button className="menu-button" onClick={() => setIsOpen(!isOpen)} aria-expanded={isOpen} aria-controls="menu" aria-label={t.menu}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d={isOpen ? 'M5 5 19 19M19 5 5 19' : 'M3 6H21M3 12H21M3 18H21'} /></svg>
        </button>
      </div>
    </div>
  );
};

export default Header;
