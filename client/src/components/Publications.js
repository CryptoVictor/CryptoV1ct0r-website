import React from 'react';
import { FaExternalLinkAlt } from 'react-icons/fa';
import { useLanguage } from '../contexts/LanguageContext';
import Showcase from './Showcase';
import publications from './publicationsData';
import scenes from './publicationScenes';

const Publications = () => {
  const { language, t } = useLanguage();

  return (
    <Showcase
      items={publications}
      scenes={scenes}
      label={t.publications}
      renderVisual={({ Visual }) => <Visual />}
      renderText={paper => {
        const { venue, details, description, stats } = paper[language];
        return (
          <>
            <p className="showcase-meta"><strong>{venue}</strong> • {details}</p>
            <h2 className="paper-title">{paper.title}<small>{paper.subtitle}</small></h2>
            <p className="paper-authors">{paper.authors.join(', ')}</p>
            {description.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            <dl className="paper-stats">
              {stats.map(([value, label]) => <div key={value}><dt>{value}</dt><dd>{label}</dd></div>)}
            </dl>
            <p className="paper-links">
              <a className="paper-button" href={paper.url} target="_blank" rel="noopener noreferrer">{t.readPaper} <FaExternalLinkAlt size={12} /></a>
              <a href={`https://doi.org/${paper.doi}`} target="_blank" rel="noopener noreferrer">DOI: {paper.doi}</a>
            </p>
          </>
        );
      }}
    />
  );
};

export default Publications;
