# apra.dev

Aram Aprahamian's personal site: a terminal-style homepage over a dithered black hole, project write-ups and a blog. Built with [Astro](https://astro.build) and deployed to GitHub Pages on every push to `main`.

## Run it

Requires Node 22.23.4 or newer.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
npm run check    # type-check
```

## Where things live

| Path | What |
| --- | --- |
| `src/content/projects/*.md` | One file per project page. Images go in `src/content/projects/img/`. |
| `src/content/blog/*.md` | Blog posts. |
| `src/home/content.js` | Work history and the project list shown on the homepage. |
| `src/home/combo.js` | The homepage's look: colours, fonts, layouts, background, dithering. Paste a new "Settings code" export from the homepage customizer here to restyle the whole site. |
| `src/home/*.js`, `site.css` | The homepage runtime (rendering, WebGL background, dithering, power-on opening). `npm run home` bundles it into `public/home/app.js`. |
| `src/pages/` | Routes: `/`, `/projects/`, `/projects/<slug>/`, `/blog/`, `/blog/<slug>/`, 404. Old URLs redirect from `astro.config.mjs`. |

The contact form sends through EmailJS; its public IDs are in `src/home/main.js`.
