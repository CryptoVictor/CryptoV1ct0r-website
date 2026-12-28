# CryptoVictor

Personal website of Victor Garcia: projects, research, blog and a bit of my story.

**Live at [cryptovictor.dev](https://www.cryptovictor.dev/)**

## How it started, how it is going

| January 2025 | December 2026 |
|---|---|
| ![First version of the website](docs/website-2025.png) | ![Current version of the website](docs/website-2026.png) |

I created it because I have always wanted a place to show my projects and share more about myself and my opinions. The first version was a single white page; now every screen has its own colors and its own animated background.

![Projects, Publications, Blog and About me](docs/pages.jpg)

## What is inside

- **Home:** a key opens a padlock, the name is decrypted as it is typed, and one screen introduces each part of the site.
- **Projects:** one page for all of them. The colors and the background of the whole site change with the project on screen.
- **Publications:** my research, with an interactive demo of the attack described in the paper.
- **Blog:** posts about books, hackathons and life, each one with its own scene.
- **About me:** bio, prizes and awards, and a button to the experience page (jobs, education and volunteering).
- **Everywhere:** English at the root and Portuguese under `/pt`, dark and light mode, phone layout, and still backgrounds for people who prefer reduced motion.

## Running it

You need [Node.js](https://nodejs.org/) and npm.

```bash
npm install
npm start      # builds the site and serves it at http://localhost:3000
```

| Command | What it does |
|---|---|
| `npm start` | Builds the site and starts a local server on port 3000 |
| `npm run indexnow` | Tells Bing and other search engines about the published pages |
| `npm run build` | Only builds, into `client/dist`, with one HTML file per page |
| `npm run dev-client` | Parcel development server, rebuilds on every change |

Every push to `master` is deployed by Vercel.

The build ends with `scripts/prerender.js`, which writes the complete HTML of every page, `sitemap.xml`, `robots.txt`, `ads.txt` and `404.html`, so search engines and AI crawlers can read the site without running JavaScript.

## Stack

React 18, React Router 6, Parcel 1 and Canvas 2D for the animations, with no animation library.

## Where things are

Everything is in `client/src`.

| Path | What it holds |
|---|---|
| `components/App.js` | Routes, menu and footer |
| `components/Showcase.js` | Full screen page used by Home, Projects, Publications, Blog and About me |
| `components/AnimatedCanvas.js` | The canvas behind the pages; the drawings are in the `*Scenes.js` files, `postThemes.js` and `Background.js` |
| `components/*Data.js` | Texts of projects, publications, posts and bio |
| `components/docs` | Resume in each language |
| `routes.js` | Every address of the site, in both languages |
| `seo.js` | Title, description and structured data (Schema.org) of each page |
| `components/profile.js` | Name, summary and official profiles, used by the pages and by `seo.js` |
| `components/icons.js` | The icons the site uses |
| `translations.js` | Menu, buttons and other short texts, in both languages |
| `contexts` | Active language and dark mode |

## Adding content

**A blog post**
1. Add it to the top of `components/postsData.js` (English) with the next `post-N` id and a `slug`, which becomes its address (`/blog/slug`).
2. Add the Portuguese version to `components/postsDataPt.js` with the same id. Without it, the post is shown in English.
3. Optional: give it its own colors and background in `components/postThemes.js`.

**A project:** add it to `components/projectsData.js`, its image to `components/imgs/projects`, and a background with the same id to `components/projectScenes.js`. With a `repo` link, the page shows a button to the code.

**A publication:** add it to `components/publicationsData.js` and a background with the same id to `components/publicationScenes.js`.

**A new resume:** replace the PDF in `components/docs`, keeping the file name, and update `components/experienceData.js`.

## License

Copyright (c) 2026 Victor Garcia. Distributed under the MIT license, see [LICENSE.txt](LICENSE.txt).
