# TowerLab

Website for TowerLab, a studio that makes Roblox Studio tools and plugins. The tools are aimed at people building Eternal Towers of Hell towers: less tedious work in the editor, and small utilities that make everyday building easier.

Built with Astro and Tailwind CSS. The site is static.

## Develop

```sh
npm install
npm run dev
```

`npm run build` writes the site to `dist/`. `npm run preview` serves that build locally.

## Pages

- `/` — landing, with a card for each plugin
- `/plugins/<slug>` — one page per plugin, from `src/data/plugins.ts`
- `/blog` — generated from markdown in `src/content/blog`

## Add a blog post

Add a file in `src/content/blog`, for example `src/content/blog/my-post.md`:

```md
---
title: Post title
description: One sentence for the blog index.
date: 2026-12-03
---

The post body. Markdown links to plugin pages work, such as [Box Selector](/plugins/box-selector).
```

The filename (without `.md`) is the URL slug. Posts are listed newest first.

## Deploy

Pushes to `prod` build the site and deploy it to GitHub Pages (`acdev.app`). Pushes to `main` do not deploy. `./deploy.sh` merges `main` into `prod` and pushes.

Coolify can build the included `Dockerfile`. The image compiles the Astro site and serves `dist/` with nginx on port 80. If Coolify does not pick the port up from `EXPOSE`, set the application port to 80.

## License

All Rights Reserved.
