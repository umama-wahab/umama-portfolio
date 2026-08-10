# Umama Wahab — Portfolio

A single-page portfolio (Hero → About → Experience → Education → Projects → Contact) with individual case study pages per project, built with **Next.js, React, and Tailwind CSS**, exported as a fully static site.

Design system: warm editorial palette (bone white, oat beige, terracotta, sage), Fraunces + IBM Plex Sans/Mono typography, restrained fade-in-only motion.

---

## 1. Install dependencies

You'll need [Node.js](https://nodejs.org) 18 or newer installed.

```bash
npm install
```

## 2. Run locally

```bash
npm run dev
```

Then open `http://localhost:3000`.

## 3. Build for production

```bash
npm run build
```

This generates a fully static site in the `out/` folder (via Next.js's static export) — no server required.

## 4. Deploy to GitHub Pages

**Option A — automatic (recommended):** this repo already includes `.github/workflows/deploy.yml`, a GitHub Actions workflow that builds and deploys automatically on every push to `main`.

1. Push this project to a GitHub repository.
2. In the repo, go to **Settings → Pages**, and under **Build and deployment → Source**, choose **GitHub Actions**.
3. Push to `main` (or run the workflow manually from the **Actions** tab). The site will publish automatically.

**If your repository is *not* named `<your-username>.github.io`** (i.e. it's a project page, not a user page), your site will be served from a subpath like `https://<username>.github.io/<repo-name>/`. To make links resolve correctly:

- Open `.github/workflows/deploy.yml` and uncomment the `NEXT_PUBLIC_BASE_PATH` line, setting it to `/<repo-name>`.

**Option B — manual build:**

```bash
NEXT_PUBLIC_BASE_PATH=/your-repo-name npm run build
```

Then push the contents of the `out/` folder to a `gh-pages` branch (or configure Pages to serve from `/out` on your chosen branch).

---

## Editing content

Everything below is plain text/data — no need to touch styling to update content.

| What | Where |
|---|---|
| Hero headline, intro | `components/Hero.tsx` |
| Bio + skills list | `components/About.tsx` |
| Work experience | `components/Experience.tsx` |
| Education / CGPA | `components/Education.tsx` |
| Project data (all 6 projects, case study copy) | `lib/projects.ts` |
| Contact links | `components/Contact.tsx` and `components/Footer.tsx` |
| Page titles / SEO metadata | `app/layout.tsx` (site-wide) and `app/projects/[slug]/page.tsx` (per project) |

## Adding real project screenshots

Each project card and case study page currently shows a placeholder preview block. To add real screenshots:

1. Add your image files to `public/projects/` (e.g. `public/projects/orbit.png`).
2. In `components/Projects.tsx` and `app/projects/[slug]/page.tsx`, replace the placeholder `<div>` (search for `preview`) with an `<img>` or Next.js `<Image>` tag pointing to `/projects/orbit.png`, etc.

## Replacing the resume

Swap `public/assets/umama-wahab-resume.pdf` with a new file of the same name — every "Resume" link across the site points to that exact path, so no other changes are needed.

## Tech stack

- Next.js 14 (App Router, static export)
- React 18
- Tailwind CSS
- No backend, no database — fully static, deployable anywhere that serves static files (GitHub Pages, Vercel, Netlify, etc.)
