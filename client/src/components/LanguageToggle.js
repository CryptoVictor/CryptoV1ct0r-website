import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { basePath, localize } from '../routes';

const FlagBR = () => (
  <svg viewBox="0 0 28 20" aria-hidden="true">
    <rect width="28" height="20" fill="#009c3b" />
    <path d="M14 2.4 25.6 10 14 17.6 2.4 10Z" fill="#ffdf00" />
    <circle cx="14" cy="10" r="4.5" fill="#002776" />
    <path d="M9.7 8.9Q14.4 8.3 18.2 11.6" fill="none" stroke="#fff" strokeWidth="0.9" />
  </svg>
);

const FlagUS = () => (
  <svg viewBox="0 0 28 20" aria-hidden="true">
    <rect width="28" height="20" fill="#fff" />
    {[0, 2, 4, 6, 8, 10, 12].map(i => (
      <rect key={i} y={(i * 20) / 13} width="28" height={20 / 13} fill="#b22234" />
    ))}
    <rect width="12" height={(7 * 20) / 13} fill="#3c3b6e" />
    {[1.8, 4.2, 6.6, 9].map(y => [1.8, 4.6, 7.4, 10.2].map(x => (
      <circle key={`${x}-${y}`} cx={x} cy={y} r="0.6" fill="#fff" />
    )))}
  </svg>
);

const options = [
  { code: 'pt', label: 'Português (Brasil)', Flag: FlagBR },
  { code: 'en', label: 'English (US)', Flag: FlagUS }
];

const LanguageToggle = () => {
  const { language, t } = useLanguage();
  const { pathname, hash } = useLocation();

  return (
    <div className="language-toggle" role="group" aria-label={t.language}>
      {options.map(({ code, label, Flag }) => (
        <Link
          key={code}
          className={`flag-button${language === code ? ' active' : ''}`}
          to={localize(basePath(pathname), code) + hash}
          hrefLang={code === 'pt' ? 'pt-BR' : 'en'}
          title={label}
          aria-label={label}
          aria-current={language === code ? 'true' : undefined}
        >
          <Flag />
        </Link>
      ))}
    </div>
  );
};

export default LanguageToggle;
