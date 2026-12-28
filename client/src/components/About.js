import React from 'react';
import { Link } from './Link';
import { FaArrowRight, FaGraduationCap, FaMedal, FaTrophy } from './icons';
import { useLanguage } from '../contexts/LanguageContext';
import Showcase from './Showcase';
import about from './aboutData';
import scenes from './aboutScenes';
import profile from './profile';

const items = [about];
const icons = { trophy: FaTrophy, medal: FaMedal, admission: FaGraduationCap };

const About = () => {
  const { language, t } = useLanguage();
  const { bio, awardsTitle, awards } = about[language];

  return (
    <Showcase
      items={items}
      scenes={scenes}
      label={t.about}
      renderVisual={() => <img className="showcase-visual about-photo" src={profile.photo} alt={`${profile.name} (CryptoVictor)`} />}
      renderText={() => (
        <>
          <h1 className="about-title">{about.title}</h1>
          {bio.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          <p className="home-actions"><Link className="paper-button" to="/experience">{t.experience} <FaArrowRight size={12} /></Link></p>
          <h2 className="about-subtitle">{awardsTitle}</h2>
          <ul className="about-awards">
            {awards.map(({ type, event, name, url }) => {
              const Icon = icons[type];
              return (
              <li key={event}>
                <Icon />
                <span>
                  {url ? <a href={url} target="_blank" rel="noopener noreferrer">{event}</a> : event}
                  <small>{name}</small>
                </span>
              </li>
              );
            })}
          </ul>
        </>
      )}
    />
  );
};

export default About;
