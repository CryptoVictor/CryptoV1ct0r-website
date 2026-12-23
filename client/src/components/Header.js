import React from 'react';
import { NavLink } from 'react-router-dom';
import { FaMoon, FaSun } from 'react-icons/fa';
import { useDarkMode } from '../contexts/DarkModeContext';
import { useLanguage } from '../contexts/LanguageContext';
import LanguageToggle from './LanguageToggle';

const Header = () => {
  const { isDarkMode, toggleDarkMode } = useDarkMode();
  const { t } = useLanguage();

  return (
    <div className="header">
      <div className="menu">
        <NavLink className="normal-link" to="/" end>{t.home}</NavLink>
        <NavLink className="normal-link" to="/blog">{t.blog}</NavLink>
      </div>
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
