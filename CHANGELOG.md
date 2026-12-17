# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-12-17

First public release of the archlife-website repository. Entries below are drawn
from the repository git history; merged pull requests are cited by PR number and
direct commits by short hash.

### Added

- Public ArchLife website as a React Router single-page app, live at
  <https://archlife.in>: company overview, articles/essays, manifesto, canon and
  book pages, and the SolaEiMara, MANthan, Sensorium, and Healthcare landings
  (README; `f26c274`, `b4d61b2`). It is a marketing and publications site, not a
  product application.
- Canon and manifesto content: 11 deep-canon essays with `/canon/*` routes, the
  `/manifesto` page, and essay artwork (`02a23de`, `7f1618b`).
- Healthcare AI governance publications: the Four Gaps gap analysis v1.0 and the
  Delhi Declaration second edition on `/articles/four-gaps` and
  `/articles/delhi-declaration` (`52278fb`).
- Public-philosophy notes on the articles page, with Deep Canon essay links on the
  canon page (`28c3ef3`).
- Close reading of the draft National Health Research Policy on
  `/articles/nhrp-draft` (`e8ffe81`).
- MANthan landing page at `archlife.in/manthan` (`1b5c35d`).
- Link/route regression smoke suite (Vitest) (`5600e6f`).
- Public claims policy and public claims evidence register in `docs/`, gating
  public copy in pull requests (`89e5bce`, `2d9c4e9`).
- Reduced-motion guard for the Lenis smooth scroll (`c08ab45`).
- MIT `LICENSE` (copyright 2026 SolaEiMara ArchLife Private Limited) (PR #1).
- GitHub Actions CI introduced in PR #2: on pushes to `main` and on pull
  requests, runs `npm ci`, typecheck, Vitest, and the production build on
  `ubuntu-24.04` with Node.js 22. Weekly Dependabot updates for npm and GitHub
  Actions also introduced in PR #2.

### Changed

- Rebuilt the site foundation and all pages: sandbox scaffolding stripped,
  dependencies pruned, fonts and art self-hosted, pages rebuilt with design
  tokens and a lighter flow (`f26c274`, `b4d61b2`).
- Closed the v0.dev sandbox leak in production: dev error overlay, favicon,
  four sandbox iframe hooks, and the dev-server heartbeat now no-op outside
  development (`3e8c3d6`).
- Warmed the public hero and unified CTA verbs; homepage closing Mirror link now
  points to the landing page rather than the live host (`2aee49d`, `0ba19c4`).
- Closed the 28 Aug marketing-site audit with notices, honest nav, and
  public-register copy (`40d6b09`).
- Standardized on npm as the canonical package manager: removed the unused
  `bun.lock` and kept `package-lock.json` as the maintained lockfile; expanded
  the README into a purpose, local dev, test, deployment, and license overview
  and fixed a literal escape typo in it (PR #1).

### Fixed

- Sensorium and Mirror CTAs now point at their canonical/live hosts, and the
  footer prints the incorporated CIN instead of "pending" (`7cae109`,
  `f5a292c`).
- `/manthan` serves the in-site MANthan landing page via an SPA rewrite to
  `/index.html`; the earlier permanent redirect to `manthan.archlife.in` was
  removed once the landing page shipped (`62cf314`, `1b5c35d`).
- Essay and manifesto routes added to the SPA rewrites in `vercel.json`
  (`7f1618b`); deep-canon essays and manifesto routes restored after the rebuild
  (`02a23de`).
- Lenis smooth scroll no longer locks scrolling on touch devices (`f9f983e`).
- Stale `__create` disallow removed from `robots.txt` (`97ac56e`).
- Remaining external images (cloudfront paintings) self-hosted (`584d40d`).
- Vitest cache added to `.gitignore` (`fa88b67`, `e646a2f`).
- ArchLife discovery and 404 routes published (`1151b4a`); MedEvolv taxonomy
  aligned across ArchLife (`87028f9`); navigation accessibility improved
  (`785a777`); ArchLife release checks restored (`206f259`).
