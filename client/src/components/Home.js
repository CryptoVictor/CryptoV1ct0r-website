import React, { useEffect, useMemo, useState } from 'react';
import { Link } from './Link';
import { FaArrowRight, FaDownload } from './icons';
import { useLanguage, usePosts } from '../contexts/LanguageContext';
import DecryptText from './DecryptText';
import Showcase from './Showcase';
import { homeColors } from './homeColors';
import profile from './profile';
import { postPath } from '../routes';
import experience from './experienceData';
import projects from './projectsData';
import publications from './publicationsData';
import scenes from './homeScenes';
import resumes from './resumes';

const paper = publications[0];
const jobs = experience.filter(({ entries }) => !entries);

// State of the opening (Unlock.js), which the HTML plays before React arrives:
// "closed", "unlocking" while the doors move, and then "unlocked". Other pages have none.
const openingState = () => (typeof document === 'undefined' ? null : document.documentElement.getAttribute('data-opening'));
let firstVisit = true;

// One screen per part of the site, each with its own colors
const createItems = t => [
  {
    id: 'intro',
    title: t.home,
    fade: false, // the scene already dims what sits behind the name
    ...homeColors
  },
  {
    id: 'career',
    title: t.experience,
    dark: { bg: '#2e0f1a', text: '#fff2f4', muted: '#deb0ba', accent: '#ff8fa3' },
    light: { bg: '#fae4e8', text: '#30101a', muted: '#74495a', accent: '#a8243f' }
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
  // If the doors opened before React arrived, the name is already on the screen and stays as it is
  const [seen] = useState(() => firstVisit && ['unlocking', 'unlocked'].includes(openingState()));
  const [typing, setTyping] = useState(() => openingState() !== 'closed');
  const [paused, setPaused] = useState(() => ['closed', 'unlocking'].includes(openingState()));

  useEffect(() => {
    firstVisit = false;
    const update = () => {
      setTyping(openingState() !== 'closed');
      setPaused(openingState() !== 'unlocked');
    };
    if (paused) update(); // it may have moved on since the first render
    window.addEventListener('unlocking', update);
    window.addEventListener('unlocked', update);
    return () => {
      window.removeEventListener('unlocking', update);
      window.removeEventListener('unlocked', update);
    };
  }, []);

  const visuals = {
    intro: () => null,
    career: () => (
      <ol className="showcase-visual home-career">
        {jobs.map(({ id, title, logo, [language]: { role, period } }) => (
          <li key={id}>
            <Link to={`/experience#${id}`}>
              <img src={logo} alt={`Logo ${title}`} width="200" height="200" />
              <span><strong>{title}</strong>{role}</span>
              <small>{period}</small>
            </Link>
          </li>
        ))}
      </ol>
    ),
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
      <Link to={postPath(post)} className="showcase-visual home-cover">
        <img src={post.image} alt={post.title} />
      </Link>
    )
  };

  const texts = {
    intro: () => (
      <>
        <p className="home-prompt" aria-hidden="true">$ whoami</p>
        <h1><DecryptText text="CryptoVictor" start={typing} instant={seen} /></h1>
        <p className="home-name">{profile.name}</p>
        <p className="home-actions">
          <a className="paper-button outline" href={resume.file} download={resume.name} title={t.downloadResume}>{t.resume} <FaDownload size={12} /></a>
        </p>
      </>
    ),
    career: () => (
      <>
        <h2 className="experience-title">{t.experience}</h2>
        <p>{t.experienceIntro}</p>
        <p className="home-actions"><Link className="paper-button" to="/experience">{t.seeExperience} <FaArrowRight size={12} /></Link></p>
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
          <Link className="paper-button" to={postPath(post)}>{t.readPost} <FaArrowRight size={12} /></Link>
          <Link className="paper-button outline" to="/blog">{t.allPosts}</Link>
        </p>
      </>
    )
  };

  return (
    <Showcase
      items={items}
      scenes={scenes}
      label={t.home}
      showCount={false}
      paused={paused} // nobody sees it behind the doors
      renderVisual={({ id }) => visuals[id]()}
      renderText={({ id }) => texts[id]()}
    />
  );
};

export default Home;
