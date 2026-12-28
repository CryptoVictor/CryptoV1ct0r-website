import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { FaExternalLinkAlt } from './icons';
import { useLanguage } from '../contexts/LanguageContext';
import CasePage, { CaseSection } from './CasePage';
import NotFound from './NotFound';
import publications from './publicationsData';
import scenes from './publicationScenes';

const bibtex = ({ title, subtitle, authors, pages, doi, date, slug }) => `@inproceedings{santos${date.slice(0, 4)}${slug.replace(/-/g, '')},
  title     = {${title}: ${subtitle}},
  author    = {${authors.join(' and ')}},
  booktitle = {Anais Estendidos do Simpósio Brasileiro de Cibersegurança (SBSeg)},
  year      = {${date.slice(0, 4)}},
  pages     = {${pages.join('--')}},
  publisher = {SBC},
  doi       = {${doi}}
}`;

const Citation = ({ paper }) => {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const copy = () => navigator.clipboard.writeText(bibtex(paper)).then(() => setCopied(true));

  return (
    <>
      <pre className="case-citation">{bibtex(paper)}</pre>
      <p className="home-actions"><button className="paper-button outline" onClick={copy}>{copied ? t.copied : t.copyCitation}</button></p>
    </>
  );
};

// The page of a single paper, at /publications/<slug>
const Publication = () => {
  const { slug } = useParams();
  const { language, t } = useLanguage();
  const paper = publications.find(item => item.slug === slug);
  if (!paper) return <NotFound />;

  const { venue, page } = paper[language];
  const { Visual } = paper;

  return (
    <CasePage
      item={paper}
      scene={scenes[paper.id]}
      back={{ to: '/publications', label: t.allPublications }}
      meta={t.research}
      title={paper.title}
      subtitle={paper.subtitle}
      lead={page.lead}
      visual={<div className="case-demo"><Visual /></div>}
      facts={[[t.publishedAt, venue], [t.workshop, page.workshop], [t.pages, paper.pages.join('–')], ['DOI', <a href={`https://doi.org/${paper.doi}`} target="_blank" rel="noopener noreferrer">{paper.doi}</a>]]}
      actions={<a className="paper-button" href={paper.url} target="_blank" rel="noopener noreferrer">{t.readPaper} <FaExternalLinkAlt size={12} /></a>}
    >
      <CaseSection {...page.attack} />
      <CaseSection {...page.results}>
        <ul className="case-bars">
          {page.bars.map(([label, value]) => (
            <li key={label}><span>{label}</span><i><b style={{ width: `${value}%` }} /></i><strong>{value}%</strong></li>
          ))}
        </ul>
      </CaseSection>
      <CaseSection {...page.meaning} />
      <CaseSection title={t.authors}>
        <ul className="case-authors">
          {paper.authors.map((name, i) => <li key={name}><strong>{name}</strong>{paper.affiliations[i]}</li>)}
        </ul>
      </CaseSection>
      <CaseSection title={t.cite}><Citation paper={paper} /></CaseSection>
    </CasePage>
  );
};

export default Publication;
