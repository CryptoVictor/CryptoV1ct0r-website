import React, { useCallback, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaDownload } from 'react-icons/fa';
import { useDarkMode } from '../contexts/DarkModeContext';
import { useLanguage, usePosts } from '../contexts/LanguageContext';
import DecryptText from './DecryptText';
import Unlock from './Unlock';
import Showcase from './Showcase';
import { PALETTES } from './Background';
import projects from './projectsData';
import publications from './publicationsData';
import scenes from './homeScenes';
import resumeEn from './docs/Victor_Garcia_Resume.pdf';
import resumePt from './docs/Victor_Garcia_Curriculo.pdf';

const resumes = {
  en: { file: resumeEn, name: 'Victor_Garcia_Resume.pdf' },
  pt: { file: resumePt, name: 'Victor_Garcia_Curriculo.pdf' }
};

const paper = publications[0];

// The opening plays once per visit, and never for people who asked for less motion
let opened = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// One screen per part of the site, each with its own colors
const createItems = t => [
  {
    id: 'intro',
    title: t.home,
    fade: false, // the scene already dims what sits behind the name
    dark: { bg: '#0b0d22', text: '#f3f4ff', muted: '#b3b8df', accent: '#8f9bff', universe: PALETTES.dark },
    light: { bg: '#eceefd', text: '#14183a', muted: '#4c5280', accent: '#3545f4', universe: PALETTES.light }
  },
  {
    id: 'work',
    title: t.projects,
    dark: { bg: '#062a24', text: '#effdf8', muted: '#a3cdc0', accent: '#4fe0ae' },
    light: { bg: '#dcf3ea', text: '#0b2a22', muted: '#3d6156', accent: '#00705a' }
  },
  { id: 'research', title: t.publications, dark: paper.dark, light: paper.light },
  {
    id: 'writing',
    title: t.blog,
    dark: { bg: '#2a1a0c', text: '#fff6e8', muted: '#d6bd9c', accent: '#f0b45a' },
    light: { bg: '#f8ecd9', text: '#2c1c0b', muted: '#6e5637', accent: '#94530a' }
  }
];

const Home = () => {
  const { language, t } = useLanguage();
  const [post] = usePosts();
  const items = useMemo(() => createItems(t), [t]);
  const resume = resumes[language];
  const { isDarkMode } = useDarkMode();
  const [showUnlock, setShowUnlock] = useState(!opened);
  const [unlocked, setUnlocked] = useState(opened);
  const handleOpen = useCallback(() => {
    opened = true;
    setUnlocked(true);
  }, []);
  const handleDone = useCallback(() => setShowUnlock(false), []);

  const visuals = {
    intro: () => null,
    work: () => (
      <div className="showcase-visual home-projects">
        {projects.map(({ id, title, image, plate, fit = 'contain' }) => (
          <Link key={id} to={`/projects#${id}`} className={`showcase-image ${fit}`} style={{ background: plate }} title={title}>
            <img className={id} src={image} alt={title} />
          </Link>
        ))}
        <Link to="/projects" className="showcase-image home-more" aria-label={t.seeProjects}><FaArrowRight /></Link>
      </div>
    ),
    research: () => <paper.Visual />,
    writing: () => (
      <Link to={`/${post.id}`} className="showcase-visual home-cover">
        <img src={post.image} alt={post.title} />
      </Link>
    )
  };

  const texts = {
    intro: () => (
      <>
        <p className="home-prompt" aria-hidden="true">$ whoami</p>
        <h1><DecryptText text="CryptoVictor" start={unlocked} /></h1>
        <p className="home-mission">{t.mission}</p>
        <p className="home-actions">
          <a className="paper-button outline" href={resume.file} download={resume.name} title={t.downloadResume}>{t.resume} <FaDownload size={12} /></a>
        </p>
      </>
    ),
    work: () => (
      <>
        <h2>{t.projects}</h2>
        <p>{t.projectsIntro}</p>
        <p className="home-actions"><Link className="paper-button" to="/projects">{t.seeProjects} <FaArrowRight size={12} /></Link></p>
      </>
    ),
    research: () => (
      <>
        <p className="showcase-meta"><strong>{t.publications}</strong> • {paper[language].venue}</p>
        <h2 className="paper-title">{paper.title}</h2>
        <p>{paper[language].description[0]}</p>
        <p className="home-actions"><Link className="paper-button" to="/publications">{t.seePublication} <FaArrowRight size={12} /></Link></p>
      </>
    ),
    writing: () => (
      <>
        <p className="showcase-meta"><strong>{t.latestPost}</strong> • {post.date}</p>
        <h2 className="paper-title blog-title">{post.title}</h2>
        <p>{post.subtitle}</p>
        <p className="home-actions">
          <Link className="paper-button" to={`/${post.id}`}>{t.readPost} <FaArrowRight size={12} /></Link>
          <Link className="paper-button outline" to="/blog">{t.allPosts}</Link>
        </p>
      </>
    )
  };

  return (
    <>
      {showUnlock && (
        <Unlock colors={items[0][isDarkMode ? 'dark' : 'light']} onOpen={handleOpen} onDone={handleDone} />
      )}
      <Showcase
        items={items}
        scenes={scenes}
        label={t.home}
        showCount={false}
        renderVisual={({ id }) => visuals[id]()}
        renderText={({ id }) => texts[id]()}
      />
    </>
  );
};

export default Home;
