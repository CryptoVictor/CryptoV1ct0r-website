// Entry of the build only: turns an address into HTML (see scripts/prerender.js)
import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import App from './components/App';

export { LANGUAGES, localize, paths } from './routes';
export { SITE, headTags, pageOf } from './seo';

export const render = location => renderToString(<StaticRouter location={location}><App /></StaticRouter>);
