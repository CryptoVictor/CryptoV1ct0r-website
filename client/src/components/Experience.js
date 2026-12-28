import React, { useMemo } from 'react';
import { FaDownload } from './icons';
import { useDarkMode } from '../contexts/DarkModeContext';
import { useLanguage } from '../contexts/LanguageContext';
import AnimatedCanvas from './AnimatedCanvas';
import Showcase from './Showcase';
import experience from './experienceData';
import scenes, { createArt } from './experienceScenes';
import profile from './profile';
import resumes from './resumes';

const Art = ({ item }) => {
  const { isDarkMode } = useDarkMode();
  const createScene = useMemo(() => createArt(item), [item]);

  return (
    <div className="showcase-visual experience-art">
      <AnimatedCanvas className="experience-canvas" createScene={createScene} theme={item[isDarkMode ? 'dark' : 'light']} />
    </div>
  );
};

const Experience = () => {
  const { language, t } = useLanguage();
  const items = useMemo(() => experience.map(item => ({ ...item, title: item.title || t[item.id] })), [t]);
  const resume = resumes[language];

  return (
    <Showcase
      items={items}
      scenes={scenes}
      label={t.experience}
      heading={`${t.experience} – ${profile.name}`}
      renderVisual={item => <Art item={item} />}
      renderText={item => (item.entries ? (
        <>
          <h2 className="experience-title">{item.title}</h2>
          <ul className="experience-points with-logos">
            {item.entries.map(entry => (
              <li key={entry.organization}>
                <img src={entry.logo} alt={`Logo ${entry.organization}`} width="200" height="200" loading="lazy" />
                <strong>{entry.organization}</strong>
                {entry[language].role}
                {entry[language].period && <small>{entry[language].period}</small>}
              </li>
            ))}
          </ul>
          {item.id === 'education' && (
            <p className="home-actions">
              <a className="paper-button" href={resume.file} download={resume.name} title={t.downloadResume}>{t.resume} <FaDownload size={12} /></a>
            </p>
          )}
        </>
      ) : (
        <>
          <div className="experience-company">
            <img src={item.logo} alt={`Logo ${item.title}`} width="200" height="200" />
            <h2 className="experience-title">{item.title}</h2>
          </div>
          <p className="experience-role">{item[language].role}</p>
          <p className="showcase-meta">{item[language].period}</p>
          <ul className="experience-points">
            {item[language].points.map(point => <li key={point}>{point}</li>)}
          </ul>
        </>
      ))}
    />
  );
};

export default Experience;
