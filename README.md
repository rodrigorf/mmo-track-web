# MMO Track Web

Landing page for [MMO Track](https://play.google.com/store/apps/details?id=com.rodrigoreisf.mmotrack), an Android app that lets MMO players track their progress across multiple games, earn XP and coins, and unlock avatars and achievements.

This repository contains only the website, not the mobile app. It has two pages:

| Route | Content |
|---|---|
| `/` | App overview, screenshots, features and Google Play link |
| `/privacy` | Privacy policy |

## Tech stack

React 18, TypeScript, Vite, Tailwind CSS and React Router.

## Getting started

Requires Node.js 20.19+ (20.x) or 22.12+.

```bash
git clone https://github.com/rodrigorf/mmo-track-web.git
cd mmo-track-web
npm install
npm run dev
```

Then open http://localhost:5173. No environment variables are needed.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build for production into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |

## Project structure

```
public/          App screenshots
src/
  main.tsx       Entry point and routes
  App.tsx        Landing page
  Privacy.tsx    Privacy policy page
  index.css      Tailwind imports
vercel.json      Rewrites all routes to index.html
```

## Deployment

The site is a static single-page app. `vercel.json` configures Vercel to serve `index.html` for every route, so direct links such as `/privacy` work. On another host, set up an equivalent rewrite.
