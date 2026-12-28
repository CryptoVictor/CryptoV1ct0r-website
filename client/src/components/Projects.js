import React from 'react';
import { FaArrowRight, FaGithub, FaGitlab } from './icons';
import { useLanguage } from '../contexts/LanguageContext';
import { projectPath } from '../routes';
import { Link } from './Link';
import Showcase from './Showcase';
import projects from './projectsData';
import scenes from './projectScenes';

export const ProjectVisual = ({ project }) => (
  <div className={`showcase-visual showcase-image ${project.fit || 'contain'}`} style={{ background: project.plate }}>
    <img className={project.id} src={project.image} alt={`${project.title} (${project.partner})`} />
  </div>
);

export const RepoLink = ({ project }) => {
  const { t } = useLanguage();
  if (!project.repo) return null;

  return (
    <a className="paper-button outline" href={project.repo} target="_blank" rel="noopener noreferrer">
      {project.repo.includes('gitlab.com') ? <FaGitlab /> : <FaGithub />} {t.seeRepo}
    </a>
  );
};

const Projects = () => {
  const { language, t } = useLanguage();

  return (
    <Showcase
      items={projects}
      scenes={scenes}
      label={t.projects}
      heading={`${t.projects} – Victor Garcia dos Santos`}
      renderVisual={project => <ProjectVisual project={project} />}
      renderText={project => (
        <>
          <h2>{project.title}</h2>
          <p className="showcase-meta"><strong>{project.partner}</strong> • {project[language].period}</p>
          {project[language].description.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          <p className="home-actions">
            <Link className="paper-button" to={projectPath(project)} aria-label={`${t.readCase}: ${project.title}`}>{t.readCase} <FaArrowRight size={12} /></Link>
            <RepoLink project={project} />
          </p>
        </>
      )}
    />
  );
};

export default Projects;
