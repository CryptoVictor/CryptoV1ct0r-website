import React from 'react';
import { FaArrowRight, FaExternalLinkAlt } from './icons';
import { useLanguage } from '../contexts/LanguageContext';
import { publicationPath } from '../routes';
import { Link } from './Link';
import Showcase from './Showcase';
import publications from './publicationsData';
import scenes from './publicationScenes';

const PublicationText = ({ paper }) => {
  const { language, t } = useLanguage();
  const { venue, details, description, stats } = paper[language];

  return (
    <>
      <p className="showcase-meta"><strong>{venue}</strong> • {details}</p>
      <h2 className="paper-title">{paper.title}<small>{paper.subtitle}</small></h2>
      <p className="paper-authors">{paper.authors.join(', ')}</p>
      <p>{description[0]}</p>
      <dl className="paper-stats">
        {stats.map(([value, label]) => <div key={value}><dt>{value}</dt><dd>{label}</dd></div>)}
      </dl>
      <p className="home-actions">
        <Link className="paper-button" to={publicationPath(paper)}>{t.seeAttack} <FaArrowRight size={12} /></Link>
        <a className="paper-button outline" href={paper.url} target="_blank" rel="noopener noreferrer">{t.readPaper} <FaExternalLinkAlt size={12} /></a>
      </p>
    </>
  );
};

const Publications = () => {
  const { t } = useLanguage();

  return (
    <Showcase
      items={publications}
      scenes={scenes}
      label={t.publications}
      heading={`${t.publications} – Victor Garcia dos Santos`}
      renderVisual={({ Visual }) => <Visual />}
      renderText={paper => <PublicationText paper={paper} />}
    />
  );
};

export default Publications;
