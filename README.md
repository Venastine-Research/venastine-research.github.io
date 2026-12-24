# venastine-research.github.io

The website of Venastine Research, served by GitHub Pages at
https://venastine-research.github.io and built with [Astro](https://astro.build).

## Working on it

Needs Node.js 22 or newer.

```bash
npm ci          # install the exact versions in package-lock.json
npm run dev     # local server with live reload
npm run build   # static site into dist/
```

Every push to `main` builds and deploys the site through
`.github/workflows/deploy.yml`. In the repository's Settings > Pages, the
source must be **GitHub Actions**.

## Layout

- `src/pages/`: one file per page (`index.astro`, `contribute.astro`, `404.astro`).
- `src/layouts/Base.astro`: the shared head, navigation and footer.
- `src/components/`: the two drawings, rendered to SVG at build time.
- `src/styles/global.css`: colours, type and layout.
- `public/fonts/`: Duskwalkers, with its licence beside it.

The site ships two scripts, `public/copy.js` (the Copy buttons) and
`public/motion.js` (the home page animations), and a Content-Security-Policy
that forbids inline scripts and styles, so keep styles in `global.css` and
scripts in files. The drawings are rendered at build time, and `motion.js`
animates them when it runs; without it, or when a visitor asks for reduced
motion, the build-time drawings stay as they are.

## Writing a post

Blog posts live in `src/content/blog/`, one Markdown file per post.

1. Copy `src/content/blog/_template.md` to `src/content/blog/<slug>/index.md`
   (or `<slug>.md` if the post has no pictures). The slug becomes the address,
   `/blog/<slug>/`.
2. Fill in the front matter at the top: `title`, `description`, `date`, and
   `tags`. `author` defaults to Yahya Hammad.
3. Write in Markdown. Put pictures in the post's folder and link them as
   `![what it shows](./picture.png)`; they are resized when the site is built.
4. Keep `draft: true` while you work. `npm run dev` shows drafts with a Draft
   label, and the live site never does. Set `draft: false` and merge to publish.

The Blog link in the navigation and the RSS feed at `/rss.xml` appear once at
least one post is not a draft. Code blocks are highlighted with Prism at build
time, so posts need no script and the CSP stays strict. Embeds from other sites
(videos, tweets) are blocked by the CSP; link to them instead.

`src/content/blog/sample-post/` is a draft that shows every kind of formatting.
Delete it once a real post exists.

Docs can be added later, for example with Starlight under `/docs`.

## Licence

Apache-2.0, see `LICENSE` and `NOTICE`. Duskwalkers is under the SIL Open Font
License 1.1: keep `OFL.txt` beside the font file.
