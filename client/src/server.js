// Entry of the build only: turns an address into HTML (see scripts/prerender.js)
import React from 'react';
import { renderToStaticMarkup, renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import App from './components/App';
import Unlock, { unlockScript } from './components/Unlock';

export { LANGUAGES, localize, paths } from './routes';
export { SITE, headTags, pageOf } from './seo';

// The opening of the home page, played by the HTML itself
export const opening = `${renderToStaticMarkup(<Unlock />)}<script>${unlockScript}</script>`;

export const render = location => renderToString(<StaticRouter location={location}><App /></StaticRouter>);
