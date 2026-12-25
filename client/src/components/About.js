import React from 'react';
import { FaMedal, FaTrophy } from 'react-icons/fa';
import { useLanguage } from '../contexts/LanguageContext';
import Showcase from './Showcase';
import about from './aboutData';
import scenes from './aboutScenes';
import personalImg from './personalImg';

const items = [about];

const About = () => {
  const { language, t } = useLanguage();
  const { bio, awardsTitle, awards } = about[language];

  return (
    <Showcase
      items={items}
      scenes={scenes}
      label={t.about}
      renderVisual={() => <img className="showcase-visual about-photo" src={personalImg} alt="Victor Garcia" />}
      renderText={() => (
        <>
          <h2 className="about-title">{about.title}</h2>
          {bio.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          <h3 className="about-subtitle">{awardsTitle}</h3>
          <ul className="about-awards">
            {awards.map(({ type, event, name, url }) => (
              <li key={event}>
                {type === 'trophy' ? <FaTrophy /> : <FaMedal />}
                <span>
                  {url ? <a href={url} target="_blank" rel="noopener noreferrer">{event}</a> : event}
                  <small>{name}</small>
                </span>
              </li>
            ))}
          </ul>
        </>
      )}
    />
  );
};

export default About;
