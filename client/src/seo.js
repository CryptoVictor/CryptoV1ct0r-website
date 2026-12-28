// Title, description, addresses and structured data of every page. The build writes them in
// the HTML (scripts/prerender.js) and Head.js keeps them right while people navigate.
import { postsIn } from './contexts/LanguageContext';
import translations from './translations';
import { LANGUAGES, basePath, languageOf, localize, postPath, projectPath, publicationPath } from './routes';
import profile from './components/profile';
import about from './components/aboutData';
import experience from './components/experienceData';
import pages from './components/projectPages';
import projects from './components/projectsData';
import publications from './components/publicationsData';
import { homeColors } from './components/homeColors';
import { themeOf } from './components/postThemes';
import shareImage from './components/imgs/share.png';

export const SITE = 'https://cryptovictor.dev';
const PERSON_ID = `${SITE}/#person`;
const WEBSITE_ID = `${SITE}/#website`;
const LOCALES = { en: 'en', pt: 'pt-BR' };

const absolute = path => (/^https?:/.test(path) ? path : `${SITE}${path === '/' ? '/' : path}`);

const shorten = (text, max = 158) => {
  if (text.length <= max) return text;
  return `${text.slice(0, max - 1).replace(/\s+\S*$/, '').replace(/[,;:.–—-]+$/, '')}…`;
};

const isoDate = date => date.split('/').reverse().join('-');

const inteli = {
  '@type': 'CollegeOrUniversity',
  name: 'Inteli',
  alternateName: 'Instituto de Tecnologia e Liderança',
  url: 'https://www.inteli.edu.br/'
};

const personRef = { '@type': 'Person', '@id': PERSON_ID, name: profile.name, url: `${SITE}/` };

const person = language => ({
  ...personRef,
  alternateName: profile.alternateNames,
  description: profile.summary[language],
  image: absolute(profile.photo),
  jobTitle: profile.jobTitle[language],
  affiliation: inteli,
  alumniOf: { '@type': 'HighSchool', name: 'Colégio Farias Brito' },
  knowsAbout: profile.knowsAbout,
  award: about[language].awards.filter(({ type }) => type !== 'admission').map(({ event, name }) => `${name} (${event})`),
  sameAs: Object.values(profile.links)
});

const website = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: `${SITE}/`,
  name: 'CryptoVictor',
  alternateName: profile.name,
  inLanguage: Object.values(LOCALES),
  about: { '@id': PERSON_ID },
  publisher: { '@id': PERSON_ID }
};

const texts = {
  en: {
    home: 'Victor Garcia dos Santos (CryptoVictor)',
    about: ['About Victor Garcia dos Santos (CryptoVictor)', 'The story of Victor Garcia dos Santos (CryptoVictor), from learning to code at 14 to quantum computing research at Inteli, with his prizes and awards.'],
    experience: ['Experience of Victor Garcia dos Santos', 'Work and education of Victor Garcia dos Santos (CryptoVictor): quantum computing research at Inteli, and blockchain engineering at Nexus, Picnic, Panorama Block and DUX.'],
    projects: ['Projects by Victor Garcia dos Santos', 'Projects Victor Garcia dos Santos (CryptoVictor) built with his teams, from an assistive device for daily routines to a streaming telemetry platform.'],
    publications: ['Publications by Victor Garcia dos Santos', 'Research papers by Victor Garcia dos Santos (CryptoVictor), including Ghost Field Exfiltration, an attack on LLM-based browser extensions, from SBSeg 2026.'],
    blog: ['Blog of CryptoVictor', 'Posts by Victor Garcia dos Santos (CryptoVictor) about books, hackathons, technology and life.'],
    missing: 'Page not found'
  },
  pt: {
    home: 'Victor Garcia dos Santos (CryptoVictor)',
    about: ['Sobre Victor Garcia dos Santos (CryptoVictor)', 'A história de Victor Garcia dos Santos (CryptoVictor), de aprender a programar aos 14 anos à pesquisa em computação quântica no Inteli, com seus prêmios.'],
    experience: ['Experiência de Victor Garcia dos Santos', 'Trabalho e formação de Victor Garcia dos Santos (CryptoVictor): pesquisa em computação quântica no Inteli e engenharia blockchain na Nexus, Picnic, Panorama Block e DUX.'],
    projects: ['Projetos de Victor Garcia dos Santos', 'Projetos que Victor Garcia dos Santos (CryptoVictor) construiu com suas equipes, de um dispositivo assistivo para o dia a dia a uma plataforma de telemetria de streaming.'],
    publications: ['Publicações de Victor Garcia dos Santos', 'Artigos de Victor Garcia dos Santos (CryptoVictor), entre eles o Ghost Field Exfiltration, um ataque a extensões de navegador com LLM, do SBSeg 2026.'],
    blog: ['Blog do CryptoVictor', 'Textos de Victor Garcia dos Santos (CryptoVictor) sobre livros, hackathons, tecnologia e a vida.'],
    missing: 'Página não encontrada'
  }
};

const article = paper => ({
  '@type': 'ScholarlyArticle',
  headline: paper.title,
  name: `${paper.title}: ${paper.subtitle}`,
  author: paper.authors.map(name => (name === profile.name ? personRef : { '@type': 'Person', name })),
  datePublished: paper.date,
  inLanguage: 'en',
  pageStart: paper.pages[0],
  pageEnd: paper.pages[1],
  isPartOf: { '@type': 'CreativeWork', name: 'Simpósio Brasileiro de Cibersegurança (SBSeg 2026)' },
  publisher: { '@type': 'Organization', name: 'Sociedade Brasileira de Computação (SBC)', url: 'https://www.sbc.org.br/' },
  identifier: { '@type': 'PropertyValue', propertyID: 'DOI', value: paper.doi },
  sameAs: [`https://doi.org/${paper.doi}`, paper.url]
});

// What is particular to each address; `null` when it doesn't exist
const describe = (path, language) => {
  const text = texts[language];
  const t = translations[language];
  const url = absolute(localize(path, language));
  const list = (items, toPath, name) => ({
    '@type': 'ItemList',
    itemListElement: items.map((item, i) => ({ '@type': 'ListItem', position: i + 1, url: absolute(localize(toPath(item), language)), name: item[name] }))
  });

  if (path === '/') {
    return { title: text.home, description: `${profile.name} (CryptoVictor): ${profile.summary[language]}`, colors: homeColors, type: 'WebPage', extra: { about: { '@id': PERSON_ID } }, nodes: [person(language)] };
  }
  if (path === '/about') {
    return { title: text.about[0], description: text.about[1], colors: about, image: profile.photo, og: 'profile', type: 'ProfilePage', extra: { mainEntity: { '@id': PERSON_ID } }, nodes: [person(language)] };
  }
  if (path === '/experience') {
    return { title: text.experience[0], description: text.experience[1], colors: experience[0], parent: ['/about', t.about, t.experience], type: 'WebPage', extra: { about: { '@id': PERSON_ID } }, nodes: [person(language)] };
  }
  if (path === '/projects') {
    return { title: text.projects[0], description: text.projects[1], colors: projects[0], type: 'CollectionPage', extra: { mainEntity: list(projects, projectPath, 'title') } };
  }
  if (path === '/publications') {
    return { title: text.publications[0], description: text.publications[1], colors: publications[0], type: 'CollectionPage', extra: { mainEntity: list(publications, publicationPath, 'title') } };
  }
  if (path === '/blog') {
    const posts = postsIn(language);
    return { title: text.blog[0], description: text.blog[1], colors: themeOf(posts[0].id), type: 'CollectionPage', extra: { mainEntity: list(posts, postPath, 'title') } };
  }

  const project = projects.find(item => projectPath(item) === path);
  if (project) {
    const { lead, sections } = pages[project.id][language];
    const description = [project[language].description[0], ...sections.flatMap(({ text = [], steps = [] }) => [...text, ...steps.map(step => step.join(': '))])].join(' ');
    return {
      title: `${project.title} (${project.partner}) – ${profile.name}`,
      description: shorten(`${lead} ${project[language].description[0]}`),
      image: project.image,
      colors: project,
      parent: ['/projects', t.projects, project.title],
      type: 'WebPage',
      extra: {
        mainEntity: {
          '@type': project.repo ? 'SoftwareSourceCode' : 'CreativeWork',
          '@id': `${url}#project`,
          name: project.title,
          description,
          image: absolute(project.image),
          contributor: personRef,
          ...(project.repo && { codeRepository: project.repo })
        }
      }
    };
  }

  const paper = publications.find(item => publicationPath(item) === path);
  if (paper) {
    return {
      title: `${paper.title} – ${profile.name}`,
      description: shorten(paper[language].description[0]),
      colors: paper,
      og: 'article',
      parent: ['/publications', t.publications, paper.title],
      type: 'WebPage',
      extra: { mainEntity: { ...article(paper), '@id': `${url}#article`, description: paper[language].description.join(' ') } }
    };
  }

  const post = postsIn(language).find(item => postPath(item) === path);
  if (post) {
    return {
      title: `${post.title} – CryptoVictor`,
      description: shorten(post.subtitle),
      image: post.image,
      colors: themeOf(post.id),
      og: 'article',
      parent: ['/blog', t.blog, post.title],
      type: 'WebPage',
      extra: {
        mainEntity: {
          '@type': 'BlogPosting',
          '@id': `${url}#post`,
          headline: post.title,
          description: post.subtitle,
          image: absolute(post.image),
          datePublished: isoDate(post.date),
          inLanguage: LOCALES[language],
          author: personRef,
          publisher: personRef
        }
      }
    };
  }

  return null;
};

export const pageOf = pathname => {
  const language = languageOf(pathname);
  const path = basePath(pathname);
  const page = describe(path, language);
  if (!page) return { language, path, found: false, title: `${texts[language].missing} – CryptoVictor`, colors: homeColors };

  const url = absolute(localize(path, language));
  const home = absolute(localize('/', language));
  const webPage = {
    '@type': page.type,
    '@id': `${url}#page`,
    url,
    name: page.title,
    description: page.description,
    inLanguage: LOCALES[language],
    isPartOf: { '@id': WEBSITE_ID },
    ...page.extra
  };
  const breadcrumbs = page.parent && {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: translations[language].home, item: home },
      { '@type': 'ListItem', position: 2, name: page.parent[1], item: absolute(localize(page.parent[0], language)) },
      { '@type': 'ListItem', position: 3, name: page.parent[2] }
    ]
  };

  return {
    language,
    path,
    url,
    found: true,
    title: page.title,
    description: page.description,
    image: absolute(page.image || shareImage),
    largeImage: !page.image,
    colors: page.colors,
    og: page.og || 'website',
    alternates: LANGUAGES.map(code => [LOCALES[code], absolute(localize(path, code))]).concat([['x-default', absolute(path)]]),
    jsonLd: { '@context': 'https://schema.org', '@graph': [website, webPage, ...(page.nodes || [personRef]), breadcrumbs].filter(Boolean) }
  };
};

const escape = text => String(text).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// The tags that change from page to page; `data-seo` lets Head.js find and replace them
export const headTags = page => {
  const meta = (name, content, key = 'name') => `<meta ${key}="${name}" content="${escape(content)}" data-seo>`;
  const title = `<title data-seo>${escape(page.title)}</title>`;
  if (!page.found) return [title, meta('robots', 'noindex')].join('\n');

  const og = (name, content) => meta(`og:${name}`, content, 'property');
  return [
    title,
    meta('description', page.description),
    meta('author', profile.name),
    `<link rel="canonical" href="${page.url}" data-seo>`,
    ...page.alternates.map(([code, href]) => `<link rel="alternate" hreflang="${code}" href="${href}" data-seo>`),
    og('type', page.og),
    og('site_name', 'CryptoVictor'),
    og('title', page.title),
    og('description', page.description),
    og('url', page.url),
    og('image', page.image),
    og('locale', page.language === 'pt' ? 'pt_BR' : 'en_US'),
    og('locale:alternate', page.language === 'pt' ? 'en_US' : 'pt_BR'),
    meta('twitter:card', page.largeImage ? 'summary_large_image' : 'summary'),
    meta('twitter:site', '@CryptoV1ct0r'),
    meta('twitter:creator', '@CryptoV1ct0r'),
    `<script type="application/ld+json" data-seo>${JSON.stringify(page.jsonLd).replace(/</g, '\\u003c')}</script>`
  ].join('\n');
};
