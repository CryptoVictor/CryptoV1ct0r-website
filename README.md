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
- **About me:** bio, prizes and awards.
- **Everywhere:** Portuguese and English, dark and light mode, phone layout, and still backgrounds for people who prefer reduced motion.

## Running it

You need [Node.js](https://nodejs.org/) and npm.

```bash
npm install
npm start      # builds the site and serves it at http://localhost:3000
```

| Command | What it does |
|---|---|
| `npm start` | Builds the site and starts the Express server on port 3000 |
| `npm run build` | Only builds, into `client/dist` |
| `npm run dev-client` | Parcel development server, rebuilds on every change |

Every push to `master` is deployed by Vercel.

## Stack

React 18, React Router 6, Parcel 1, Express (local server) and Canvas 2D for the animations, with no animation library.

## Where things are

Everything is in `client/src`.

| Path | What it holds |
|---|---|
| `components/App.js` | Routes, menu and footer |
| `components/Showcase.js` | Full screen page used by Home, Projects, Publications, Blog and About me |
| `components/AnimatedCanvas.js` | The canvas behind the pages; the drawings are in the `*Scenes.js` files, `postThemes.js` and `Background.js` |
| `components/*Data.js` | Texts of projects, publications, posts and bio |
| `components/docs` | Resume in each language |
| `translations.js` | Menu, buttons and other short texts, in both languages |
| `contexts` | Active language and dark mode |

## Adding content

**A blog post**
1. Add it to the top of `components/postsData.js` (English) with the next `post-N` id.
2. Add the Portuguese version to `components/postsDataPt.js` with the same id. Without it, the post is shown in English.
3. Optional: give it its own colors and background in `components/postThemes.js`.

**A project:** add it to `components/projectsData.js`, its image to `components/imgs/projects`, and a background with the same id to `components/projectScenes.js`. With a `repo` link, the page shows a button to the code.

**A publication:** add it to `components/publicationsData.js` and a background with the same id to `components/publicationScenes.js`.

**A new resume:** replace the PDF in `components/docs`, keeping the file name.

## License

Copyright (c) 2026 Victor Garcia. Distributed under the MIT license, see [LICENSE.txt](LICENSE.txt).
