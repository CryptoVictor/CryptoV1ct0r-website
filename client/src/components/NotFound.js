import React from 'react';
import { FaArrowLeft } from './icons';
import { useDarkMode } from '../contexts/DarkModeContext';
import { useLanguage } from '../contexts/LanguageContext';
import AnimatedCanvas from './AnimatedCanvas';
import { createScene } from './Background';
import { homeColors } from './homeColors';
import { Link } from './Link';
import usePageColors from './usePageColors';
import './showcase.css';

const Block = ({ x, name }) => (
  <g className="nf-block">
    <rect x={x} y="100" width="90" height="80" rx="14" />
    <text x={x + 45} y="145">{name}</text>
  </g>
);

// Drawn in SVG and CSS, so it also moves where canvas or JavaScript don't work
const BrokenChain = () => (
  <svg className="nf-art" viewBox="0 0 620 250" aria-hidden="true">
    <g className="nf-chain left">
      <path className="nf-link" d="M-30 140H10M100 140H128M218 140H232" />
      <Block x={10} name="#402" />
      <Block x={128} name="#403" />
      <path className="nf-spark" d="M240 132l12-10M242 141h15M240 150l11 10" />
    </g>
    <g className="nf-chain right">
      <path className="nf-link" d="M388 140H402M492 140H520M610 140H650" />
      <Block x={402} name="#405" />
      <Block x={520} name="#406" />
      <path className="nf-spark late" d="M380 132l-12-10M378 141h-15M380 150l-11 10" />
    </g>
    <rect className="nf-slot" x="265" y="100" width="90" height="80" rx="14" />
    <g className="nf-block nf-lost">
      <rect x="252" y="90" width="116" height="100" rx="18" />
      <text className="nf-code" x="310" y="154">404</text>
    </g>
  </svg>
);

const NotFound = () => {
  const { t } = useLanguage();
  const { isDarkMode } = useDarkMode();
  const colors = homeColors[isDarkMode ? 'dark' : 'light'];
  usePageColors(colors);

  return (
    <>
      <AnimatedCanvas createScene={createScene} theme={colors.universe} />
      <article className="not-found">
        <BrokenChain />
        <h1>{t.pageNotFound}</h1>
        <p>{t.pageNotFoundText}</p>
        <p className="home-actions">
          <Link className="paper-button" to="/"><FaArrowLeft size={12} /> {t.backHome}</Link>
        </p>
      </article>
    </>
  );
};

export default NotFound;
