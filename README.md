# RN Docs

React Native developer documentation: components, hooks, APIs, React, JavaScript, CSS, and practical references.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production static build (GitHub Pages)

`npm run build` writes `out/` with `basePath` `/react-native-documentation` so CSS/JS load on GitHub Pages.

```bash
npm run build
```

Confirm `out/index.html` references assets like:

`/react-native-documentation/_next/static/chunks/...css`

Deploy:

```bash
npm run deploy:gh-pages
```

or:

```bash
npx gh-pages -d out -b gh-pages -r https://github.com/sushantAtakare/react-native-documentation.git
```

Local `npm run dev` still runs at `http://localhost:3000/` without a base path.

For a root-path static preview only (not for GitHub Pages):

```bash
npm run build:local
npm start
```

Published site URL:

`https://sushantAtakare.github.io/react-native-documentation/`

Repository:

`https://github.com/sushantAtakare/react-native-documentation`

## Why the live URL showed README.md

GitHub Pages was publishing the **`main`** branch (source + README). There was **no `gh-pages` branch** containing `index.html`, so GitHub rendered `README.md` as the site.

Correct setup:

| Piece | Must be |
| --- | --- |
| GitHub Pages source | Branch **`gh-pages`**, folder **`/` (root)** |
| `gh-pages` contents | Built site from `out/` (`index.html`, `_next/`, …) |
| `main` | Source code only (do not put the site root README as the Pages homepage) |

## GitLab CI/CD → GitHub Pages

Intended flow:

1. Push / merge into **GitLab `main`** (not GitHub alone)
2. GitLab runs `.gitlab-ci.yml`
3. `build` job: `npm ci` → `npm run build:gh-pages` → verify `out/index.html`
4. `pages_github` job: push `out/` to GitHub branch `gh-pages`
5. GitHub Pages serves that branch

### Important: two remotes

Pushing to **GitHub** does **not** start a GitLab pipeline.

You need the same project on GitLab with:

- Remote pointing at your GitLab project (example):

```bash
git remote add gitlab https://gitlab.com/<your-group>/react-native-documentation.git
git push gitlab main
```

- Or set GitLab as the primary remote you push to for releases.

### Required GitLab CI/CD variables

GitLab → **Settings → CI/CD → Variables**

| Variable | Required | Notes |
| --- | --- | --- |
| `GH_PAGES_TOKEN` | **Yes** | GitHub PAT with permission to push to this repo (`contents: write`). Mask + protect. |
| `GH_PAGES_REPO` | Optional | Defaults to `sushantAtakare/react-native-documentation` |

Never commit tokens.

### GitHub Pages settings (required once)

1. Open [repository Settings → Pages](https://github.com/sushantAtakare/react-native-documentation/settings/pages)
2. **Source**: Deploy from a branch
3. **Branch**: `gh-pages`
4. **Folder**: `/ (root)`
5. Save

Until this points at `gh-pages` with a real `index.html`, the public URL will keep showing README or a 404.

### First deployment checklist

1. Confirm GitLab has the latest source on `main` (including `.gitlab-ci.yml`).
2. Add `GH_PAGES_TOKEN` in GitLab CI/CD variables.
3. Push or re-run the pipeline on GitLab `main`.
4. Open GitLab → **CI/CD → Pipelines** → confirm `build` then `pages_github` are green.
5. On GitHub, confirm branch `gh-pages` exists and contains `index.html` (not only README).
6. Set Pages source to `gh-pages` / root (step above).
7. Hard-refresh `https://sushantAtakare.github.io/react-native-documentation/`

### Manual one-time deploy (optional, without GitLab)

If GitLab is not connected yet, from a machine with GitHub push access:

```bash
npm run build:gh-pages
# then publish the contents of out/ to the gh-pages branch
```

Example using a temporary orphan branch (run from repo root after build):

```bash
git checkout --orphan gh-pages-deploy
git rm -rf .
# copy generated site (PowerShell: Copy-Item -Recurse out\* .)
cp -R out/. .
touch .nojekyll
git add -A
git commit -m "Deploy static site to GitHub Pages"
git push -u origin HEAD:gh-pages --force
git checkout main
```

Then set GitHub Pages to `gh-pages` / root.

### Troubleshooting

| Symptom | Cause / fix |
| --- | --- |
| Site shows README | Pages is on `main`, or `gh-pages` has no `index.html` |
| Deploy job fails “Missing GH_PAGES_TOKEN” | Add the GitLab variable |
| Pipeline never runs | You pushed to GitHub only — push to **GitLab** `main` |
| CSS/JS 404 | Build without `GITHUB_PAGES=true` — use `npm run build:gh-pages` |
| 404 after deploy | Wait a few minutes; confirm Pages branch is `gh-pages` |

## Stack

- Next.js App Router (static export)
- Tailwind CSS
- Lucide React
- Local documentation content (no backend)
