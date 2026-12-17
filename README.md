# archlife-website

Public ArchLife website, live at <https://archlife.in>.

## Purpose

React Router single-page site for ArchLife's public surface: company overview,
essays, manifesto, canon and book pages, and the SolaEiMara, MANthan, Sensorium,
and Healthcare landings. It is a marketing and publications site, not a product
application. Copy changes follow [docs/public-claims-policy.md](docs/public-claims-policy.md).

## Local development and tests

Requires Node.js and npm; dependencies are pinned by `package-lock.json`.

```sh
npm ci         # clean install from the lockfile
npm run dev    # React Router dev server
npm run build  # static client build in build/client
npm test       # Vitest smoke suite
```

## Deployment

Vercel runs `npm run build` and serves `build/client`, per `vercel.json`, which
also holds redirects and SPA rewrites. Pushes to `main` deploy automatically.

## License

MIT, see [LICENSE](LICENSE). © 2026 SolaEiMara ArchLife Private Limited.
