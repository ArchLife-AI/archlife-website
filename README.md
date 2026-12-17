# archlife-website

Public ArchLife website, live at <https://archlife.in>.

## Purpose

React Router single-page site for ArchLife's public surface: company overview,
essays, manifesto, canon and book pages, the Systems & Governance Scorecard,
and the SolaEiMara, MANthan, Sensorium, and Healthcare landings. It is a
marketing and publications site, not a product application. Copy changes follow
[docs/public-claims-policy.md](docs/public-claims-policy.md).

The scorecard at `/governance` fetches published evaluation reports directly
from the repositories' `eval-reports` branches. It labels missing, invalid, and
older-than-14-day and unavailable reports explicitly; displayed counts are
test-runner counts for their cited commits, not accuracy or clinical-safety
benchmarks. `generated_at` must use a UTC ISO 8601 timestamp ending in `Z`.

## Local development and tests

Requires Node.js and npm; dependencies are pinned by `package-lock.json`.

```sh
npm ci         # clean install from the lockfile
npm run dev    # React Router dev server
npm run build  # static client build in build/client
npm test       # Vitest unit and smoke suites
```

## Deployment

Vercel runs `npm run build` and serves `build/client`, per `vercel.json`, which
also holds redirects and SPA rewrites. Pushes to `main` deploy automatically.

## License

MIT, see [LICENSE](LICENSE). © 2026 SolaEiMara ArchLife Private Limited.
