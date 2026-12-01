# Storm Chasers website

The landing page, privacy policy and support page for the Storm Chasers app for iPhone and Android. It's a static [Astro](https://astro.build) site published with GitHub Pages.

## Pages

| Page | File |
| --- | --- |
| Home | `src/pages/index.astro` |
| Privacy policy | `src/pages/privacy.astro` |
| Support | `src/pages/support.astro` |

Store links, the developer name and the support email are in `src/site.ts`. Styles are in `src/styles/global.css` and use the app's own colors.

The privacy policy describes what the app does with data. When the app starts sending data somewhere new, or stops, update the policy and its date before that version is released.

## Running it

You need Node 22 or newer.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # static site in dist/
```

## Publishing

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages. In the repository's **Settings → Pages**, set **Source** to **GitHub Actions** once.

The workflow reads the site's address from the Pages settings, so the same build works at `https://<user>.github.io/<repo>/` and on a custom domain. To use a custom domain, add it under **Settings → Pages → Custom domain** and point its DNS at GitHub Pages.
