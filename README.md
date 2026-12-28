# Remix of Travel Guide Blog

Remixed project

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://salesandservice-sample.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/e143d3d3-5a8f-41eb-a682-f70fa32f30fe).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Deploy to Cloudflare Workers from GitHub

Use the repository root as the root directory, `npm run build` as the build
command, and `npx wrangler deploy` as the deploy command. The checked-in
`wrangler.jsonc` explicitly deploys `dist` as a static site, without requiring
Wrangler's automatic Vite framework setup or a Vite major-version upgrade.
Its single-page application fallback supports direct visits to `/book`,
service pages, and blog articles.

To validate locally without uploading or publishing:

```sh
bun install --frozen-lockfile
npm run build
bunx wrangler deploy --dry-run
```
