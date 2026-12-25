import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import Showcase from './Showcase';
import projects from './projectsData';
import scenes from './projectScenes';

const Projects = () => {
  const { language, t } = useLanguage();

  return (
    <Showcase
      items={projects}
      scenes={scenes}
      label={t.projects}
      renderVisual={project => (
        <div className={`showcase-visual showcase-image ${project.fit || 'contain'}`} style={{ background: project.plate }}>
          <img className={project.id} src={project.image} alt={project.title} />
        </div>
      )}
      renderText={project => (
        <>
          <h2>{project.title}</h2>
          <p className="showcase-meta"><strong>{project.partner}</strong> • {project[language].period}</p>
          {project[language].description.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
        </>
      )}
    />
  );
};

export default Projects;
