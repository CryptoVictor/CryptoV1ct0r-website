// Every address of the site. English lives at the root and Portuguese under /pt.
import projects from './components/projectsData';
import publications from './components/publicationsData';
import posts from './components/postsData';

export const LANGUAGES = ['en', 'pt'];

export const languageOf = pathname => (/^\/pt(\/|$)/.test(pathname) ? 'pt' : 'en');

// The address without the language and without a slash at the end: /pt/blog/ -> /blog
export const basePath = pathname => pathname.replace(/^\/pt(?=\/|$)/, '').replace(/\/+$/, '') || '/';

export const localize = (path, language) => {
  if (language !== 'pt') return path;
  return path.replace(/^\/(?=$|#|\?)/, '').replace(/^/, '/pt');
};

export const projectPath = ({ id }) => `/projects/${id}`;
export const publicationPath = ({ slug }) => `/publications/${slug}`;
export const postPath = ({ slug }) => `/blog/${slug}`;

export const paths = [
  '/',
  '/about',
  '/experience',
  '/projects',
  ...projects.map(projectPath),
  '/publications',
  ...publications.map(publicationPath),
  '/blog',
  ...posts.map(postPath)
];
