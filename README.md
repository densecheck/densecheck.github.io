# DenseCheck website

The static website for [DenseCheck](https://densecheck.github.io), built with
Astro and managed with Deno.

## Local development

Install [Deno 2](https://docs.deno.com/runtime/getting_started/installation/),
then run:

```sh
deno install
deno task dev
```

Astro will print the local address for the development server. Changes in `src/`
appear immediately.

## Production build

```sh
deno task build
deno task preview
```

The static site is written to `dist/`.

## Publishing

The workflow in `.github/workflows/deploy.yml` builds and deploys the site when
`main` is pushed. In the GitHub repository, open **Settings → Pages** and set
**Source** to **GitHub Actions** once.

## Where to edit

- `src/pages/index.astro` contains the home page content.
- `src/styles/global.css` contains the visual design.
- `src/layouts/BaseLayout.astro` contains shared metadata and page structure.
- `astro.config.mjs` contains the public site URL and Astro build settings.
