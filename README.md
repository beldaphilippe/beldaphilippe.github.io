## Documentation

```
portfolio/
├── astro.config.mjs        build config (site URL, integrations)
├── package.json            scripts + dependencies
├── public/                 copied as-is to the site root (favicon, cv.pdf, robots.txt)
└── src/
    ├── data/projects.js    CONTENT: the single source of truth for projects
    ├── styles/
    │   ├── theme.css       DESIGN TOKENS: Base16 palette + semantic variables
    │   └── global.css      reset, layout, sidebar and component styles
    ├── components/
    │   ├── Sidebar.astro   navigation + collapse/theme-toggle script
    │   └── ProjectCard.astro   one reusable card
    ├── layouts/
    │   └── BaseLayout.astro    the page shell: <head>, sidebar, <main><slot/></main>
    └── pages/              ROUTES: each file becomes a URL
        ├── index.astro             /
        ├── about.astro             /about/
        ├── contact.astro           /contact/
        └── projects/
            ├── index.astro         /projects/
            └── [slug].astro        /projects/<slug>/ (one per project)
```
