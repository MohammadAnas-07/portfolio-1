# Mohammad Anas — Portfolio

Personal portfolio of Mohammad Anas, AI Engineer / Backend Developer.

Live: https://mohammad-anas.vercel.app

## Stack

- **Vite + React 19 + TypeScript** (strict mode)
- **Tailwind CSS v4** via `@tailwindcss/vite`. All design tokens (colours, type scale, spacing, breakpoints, motion curves) live in the `@theme` block of `src/index.css`.
- **Inter Tight** (variable), self-hosted with `@fontsource-variable/inter-tight`. No font CDN.
- **Vercel Serverless Function** (`api/github.ts`) for live GitHub numbers.
- ESLint, Prettier and Vitest. No UI component library and no animation library.

## Run it

Requires Node 20.19 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
```

Other scripts:

| Script                 | What it does                                                |
| ---------------------- | ----------------------------------------------------------- |
| `npm run build`        | Type-check and build to `dist/`                             |
| `npm run preview`      | Serve the production build                                  |
| `npm run typecheck`    | `tsc` only                                                  |
| `npm run lint`         | ESLint, fails on any warning                                |
| `npm run format`       | Prettier                                                    |
| `npm test`             | Vitest unit tests (streaks, stats parsing, count-up)        |
| `npm run stats:update` | Refresh the GitHub fallback data (needs a token, see below) |

On Windows, tests pass when run from PowerShell opened in `C:\...` (capital drive letter). From a lowercase `c:\...` path, as some editors open it, Vitest loads twice and fails with `Cannot read properties of undefined (reading 'config')`.

## Project structure

```
api/github.ts               Vercel function: GitHub GraphQL -> JSON
scripts/update-github-stats.mjs
public/                     resume.pdf, favicons + site.webmanifest, 404.html (static, with its
                            own font copy in fonts/), project screenshots, og image, robots, sitemap
src/
  data/                     All content: site.ts, projects.ts, skills.ts,
                            certifications.ts, github-fallback.json
  sections/                 One component per page section
  components/               Header, Footer, mobile contact bar, cards, heatmap, icons
  hooks/                    useDragScroll, useGithubStats, useActiveSection, useReveal
  lib/                      GitHub parsing + streaks, helpers
```

Components only render data. To change any text, edit the files in `src/data/`.

## Environment variable

| Name           | Where                                 | Purpose                                        |
| -------------- | ------------------------------------- | ---------------------------------------------- |
| `GITHUB_TOKEN` | Vercel project settings (server only) | Read-only GitHub token used by `api/github.ts` |

Copy `.env.example` to `.env` only if you want to run the update script locally. Never commit the real token. A classic token with no scopes, or a fine-grained token with read-only public access, is enough.

## How the GitHub stats work

1. The page calls `/api/github`.
2. `api/github.ts` queries the GitHub GraphQL API for user `MohammadAnas-07`: the contribution calendar for the last 12 months, commits, pull requests, public repository count, total stars (summed over all public repos, paginated) and followers. The token is read from `process.env.GITHUB_TOKEN` on the server and never reaches the browser.
3. The response is cached by Vercel's CDN with `Cache-Control: s-maxage=3600, stale-while-revalidate=86400`.
4. The browser validates the JSON (`src/lib/github.ts`). Current and longest streaks are computed from the calendar, using the last calendar day as "today".
5. If the function fails, times out after 6 seconds, returns something invalid, or does not exist (plain `npm run dev` has no `/api`), the page uses `src/data/github-fallback.json`. That file holds real last-known values and the section shows its "Last updated" date. The section never renders empty, and nothing is hardcoded.

To refresh the fallback:

```bash
GITHUB_TOKEN=xxxx npm run stats:update
```

The contribution graph is a custom SVG (`src/components/ContributionHeatmap.tsx`): five green levels, month labels, a Less/More legend, a tooltip on hover or focus, and arrow-key navigation from a single tab stop. On small screens it scrolls horizontally.

## Design

The look follows `design/design.md`: one light theme, flat colour blocks (ink, paper, blue, pink, red, orange), huge uppercase type, tight em-based spacing and quick out-expo and overshoot motion. Hover effects apply only on fine pointers, and all motion is turned off under `prefers-reduced-motion`.

Contrast: on orange, red and pink blocks all text is ink, because paper text there is below 4.5:1. Paper text is only used on blue and ink.

## Deploy

Vercel builds it with `npm run build` and serves `dist/`. `vercel.json` pins the Vite framework preset because this project was first created as a plain static site. The function in `api/` deploys automatically. Add `GITHUB_TOKEN` in Project Settings → Environment Variables.

## Contact

- Email: ansarianas53665@gmail.com
- GitHub: https://github.com/MohammadAnas-07
- LinkedIn: https://linkedin.com/in/mohammad-anas-790556236
