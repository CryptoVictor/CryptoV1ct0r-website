import React from 'react';
import { useParams } from 'react-router-dom';
import { FaExternalLinkAlt } from './icons';
import { useLanguage } from '../contexts/LanguageContext';
import { projectPath } from '../routes';
import CasePage, { CaseSection } from './CasePage';
import NotFound from './NotFound';
import { RepoLink } from './Projects';
import pages from './projectPages';
import projects from './projectsData';
import scenes from './projectScenes';

// The case study of a single project, at /projects/<id>
const Project = () => {
  const { projectId } = useParams();
  const { language, t } = useLanguage();
  const index = projects.findIndex(({ id }) => id === projectId);
  const project = projects[index];
  if (!project) return <NotFound />;

  const { stack, team, demo, [language]: page } = pages[project.id];
  const neighbor = (item, label) => item && { to: projectPath(item), label, title: item.title };

  return (
    <CasePage
      item={project}
      scene={scenes[project.id]}
      back={{ to: '/projects', label: t.allProjects }}
      meta={t.caseStudy}
      title={project.title}
      lead={page.lead}
      visual={(
        <div className={`showcase-image ${project.fit || 'contain'}`} style={{ background: project.plate }}>
          <img className={project.id} src={project.image} alt={`${project.title} (${project.partner})`} />
        </div>
      )}
      facts={[
        [t.partner, project.partner],
        [t.period, project[language].period],
        [t.team, team && t.people(team)],
        [t.stack, stack.join(' · ')]
      ]}
      actions={(
        <>
          {demo && <a className="paper-button" href={demo} target="_blank" rel="noopener noreferrer">{page.play ? t.play : t.seeDemo} <FaExternalLinkAlt size={12} /></a>}
          <RepoLink project={project} />
        </>
      )}
      newer={neighbor(projects[index - 1], t.previousProject)}
      older={neighbor(projects[index + 1], t.nextProject)}
    >
      {page.sections.map(section => <CaseSection key={section.title} {...section} />)}
    </CasePage>
  );
};

export default Project;
