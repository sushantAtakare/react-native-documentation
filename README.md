# RN Docs

Practical React Native documentation and implementation guides with complete, copy-pasteable source files.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production static build

```bash
npm run build
npm start
```

Static output is written to `out/`.

## GitHub Pages build

For project-site hosting under `/react-native-documentation`:

```bash
npm run build:gh-pages
```

This sets `GITHUB_PAGES=true`, enabling `basePath` and `assetPrefix` in `next.config.mjs`.

Published site URL:

`https://sushantAtakare.github.io/react-native-documentation/`

Repository:

`https://github.com/sushantAtakare/react-native-documentation`

## GitLab CI/CD to GitHub Pages

Pushing to the GitLab `main` branch runs `.gitlab-ci.yml`:

1. Install dependencies with `npm ci`
2. Build the static site with `GITHUB_PAGES=true`
3. Verify `out/index.html` exists
4. Deploy `out/` to the GitHub `gh-pages` branch

### Required GitLab CI/CD variables

In GitLab: **Settings → CI/CD → Variables**

| Variable | Required | Notes |
| --- | --- | --- |
| `GH_PAGES_TOKEN` | Yes | GitHub token with permission to push to `gh-pages`. Mask and protect it. |
| `GH_PAGES_REPO` | Optional | Defaults to `sushantAtakare/react-native-documentation` |

Never commit tokens to the repository.

### GitHub Pages settings

1. Open the GitHub repository **Settings → Pages**
2. Set **Source** to **Deploy from a branch**
3. Choose branch `gh-pages`
4. Choose folder `/ (root)`
5. Save

### Day-to-day workflow

1. Commit changes locally
2. Push to GitLab `main`
3. Open GitLab → **CI/CD → Pipelines** and confirm `build` then `pages_github` succeed
4. Refresh the GitHub Pages URL after the deploy job finishes

### Troubleshooting

- **Build fails**: open the `build` job log; fix compile errors and push again
- **Deploy fails with missing token**: add/update `GH_PAGES_TOKEN`
- **404 after deploy**: confirm Pages source is `gh-pages` / root and wait a few minutes for propagation
- **CSS/JS missing on Pages**: ensure the pipeline used `GITHUB_PAGES=true` so `basePath` matches the repo subpath
- **Stale site**: confirm the `pages_github` job pushed a new commit to `gh-pages`

## Stack

- Next.js App Router (static export)
- Tailwind CSS
- Lucide React
- Local documentation content (no backend)
