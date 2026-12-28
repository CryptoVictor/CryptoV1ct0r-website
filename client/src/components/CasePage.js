import React, { useLayoutEffect, useMemo } from 'react';
import { FaArrowLeft, FaArrowRight } from './icons';
import { useDarkMode } from '../contexts/DarkModeContext';
import { Link } from './Link';
import AnimatedCanvas from './AnimatedCanvas';
import createArticleScene from './articleScene';
import usePageColors from './usePageColors';
import './showcase.css';

const COLUMN = 980;

export const CaseSection = ({ title, text, steps, children }) => (
  <section className="case-section">
    <h2>{title}</h2>
    <div>
      {text && text.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      {steps && (
        <ol className="case-steps">
          {steps.map(([name, detail]) => <li key={name}><strong>{name}</strong>{detail}</li>)}
        </ol>
      )}
      {children}
    </div>
  </section>
);

// A page to be read from top to bottom about one project or paper, unlike the full screens
// of the lists. `facts` is [label, value]; `newer` and `older` are { to, label, title }.
const CasePage = ({ item, scene, back, meta, title, subtitle, lead, visual, facts, actions, newer, older, children }) => {
  const { isDarkMode } = useDarkMode();
  const colors = item[isDarkMode ? 'dark' : 'light'];
  const createScene = useMemo(() => createArticleScene(scene, COLUMN), [scene]);
  usePageColors(colors);
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [item]);

  return (
    <>
      <AnimatedCanvas createScene={createScene} theme={colors} />
      <article className="case">
        <Link className="post-back" to={back.to}><FaArrowLeft size={12} /> {back.label}</Link>
        <header className="case-header">
          <div>
            <p className="case-meta">{meta}</p>
            <h1>{title}</h1>
            {subtitle && <p className="case-subtitle">{subtitle}</p>}
            <p className="case-lead">{lead}</p>
            <p className="home-actions">{actions}</p>
          </div>
          {visual}
        </header>
        <dl className="case-facts">
          {facts.filter(([, value]) => value).map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
        {children}
        {(newer || older) && (
          <nav className="post-nav" aria-label={back.label}>
            {newer && <Link to={newer.to}><small><FaArrowLeft size={11} /> {newer.label}</small>{newer.title}</Link>}
            {older && <Link className="older" to={older.to}><small>{older.label} <FaArrowRight size={11} /></small>{older.title}</Link>}
          </nav>
        )}
      </article>
    </>
  );
};

export default CasePage;
