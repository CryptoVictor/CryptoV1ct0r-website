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
  const menuRef = useRef(null);
  const [marker, setMarker] = useState(null);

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
    <div className="header">
      <Link className="header-brand" to="/">&gt;_ CryptoVictor</Link>
      <nav className="menu" ref={menuRef}>
        {marker && <span className="menu-marker" style={{ transform: `translateX(${marker.left}px)`, width: marker.width }} />}
        <NavLink className="normal-link" to="/" end>{t.home}</NavLink>
        <NavLink className="normal-link" to="/experience">{t.experience}</NavLink>
        <NavLink className="normal-link" to="/projects">{t.projects}</NavLink>
        <NavLink className="normal-link" to="/publications">{t.publications}</NavLink>
        <NavLink className="normal-link" to="/blog">{t.blog}</NavLink>
        <NavLink className="normal-link" to="/about">{t.about}</NavLink>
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
      </div>
    </div>
  );
};

export default Header;
