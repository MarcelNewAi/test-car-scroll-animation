# alm-template-vite-react

Minimal infrastructure template for bilingual client websites built by ALM with Vite. Create client repositories from this GitHub template; do not clone this repository into an existing project.

## Requirements and commands

- Node.js 22.22 or newer
- npm

```bash
npm install
npm run dev
npm run build
npm run lint
```

Set `VITE_SITE_URL` to the production origin, such as `https://example.com`, before deployment. Client metadata and the sitemap fall back to `http://localhost:5173`; the sitemap generator prints a warning when that fallback is used. `SITE_URL` may be set as a build-only sitemap override and takes precedence over `VITE_SITE_URL`.

## Build prompts

Generated build instructions belong in `prompts/` and are run in this order:

1. `prompts/01-seo-setup.md`
2. `prompts/02-website-build.md`

Metadata is rendered into the document head by React on the client. Prompt 01 should consider Netlify prerendering when crawlers must receive route metadata in the initial HTML response.

## Brand tokens

All brand colours and the base font are defined in the single `@theme` block in `src/styles/globals.css`. Change brand values there only; components reference the generated Tailwind utilities.

## Locales

To add a locale:

1. Add its code to `locales` in `src/i18n/config.ts`.
2. Add a JSON dictionary with the same shape as `en.json` in `src/i18n/locales/`.
3. Add its dynamic loader to the typed record in `src/i18n/dictionaries.ts`.

The URL segment is the language source of truth. A client language switcher should write a valid locale to the `ALM_LOCALE` localStorage key so the choice survives a later visit to `/`.

## Sitemap

Add each app-relative page once to the exported `routes` list in `scripts/generate-sitemap.mjs`. The prebuild script generates every locale variant and its translation alternates in `public/sitemap.xml`.

## Netlify

1. Create a Netlify site from the generated client repository.
2. Set `VITE_SITE_URL` to the canonical production origin.
3. Deploy with the committed `netlify.toml`; it builds to `dist`, and `public/_redirects` provides the SPA fallback.
4. If initial-response metadata matters for the client, evaluate Netlify prerendering as part of prompt 01.

## Parity with `alm-template-nextjs`

| Concern | Next.js template | Vite template | Reason |
|---|---|---|---|
| Framework and build | Next.js 16 | Vite 8 | Deliberate framework choice |
| Routing | `app/[lang]/` segments | React Router 8 data mode at `/:lang` | Vite is a static client SPA |
| Locale resolution | Server proxy and `NEXT_LOCALE` cookie | Client `resolveLang()` and `ALM_LOCALE` localStorage | Vite has no application server runtime |
| Metadata | `generateMetadata` | Client-rendered `PageMeta` | Vite has no route metadata API |
| Metadata crawling | Server-rendered | Netlify prerendering may be needed | Head tags are added after client JavaScript runs |
| Tailwind integration | PostCSS plugin | `@tailwindcss/vite` | Official integration for each framework |
| Robots | `app/robots.ts` | `public/robots.txt` | Vite has no metadata route API |
| Sitemap | `app/sitemap.ts` | Prebuild Node script | Vite emits static build artifacts |
| SPA fallback | Not required | `public/_redirects` | Cold loads must reach the client router |
| Deployment output | `.next` | `dist` | Framework output directories differ |
| Environment | `SITE_URL` | `VITE_SITE_URL`, with `SITE_URL` sitemap override | Vite exposes only prefixed variables to client code |
| ESLint | 9 | 10 | Next's lint config remains on 9; the standalone Vite lint stack supports current ESLint 10 |
| TypeScript | 5.9.3 | 5.9.3 | Intentional parity and compatibility with the current TypeScript ESLint peer range |
| Node minimum | 22.13.0 | 22.22.0 | React Router 8 requires Node 22.22 or newer |
| Dependency overrides | Next-specific `sharp` and `postcss` overrides | None unless audit requires one | The affected Next transitive packages are absent |

The design token names, i18n module names and exports, public asset paths, and `prompts/` workflow remain aligned.

## Pinned dependencies

Dependencies are pinned to exact versions so repositories generated from the template begin from a reproducible, audited toolchain. TypeScript intentionally remains at 5.9.3 to match the sibling template and the supported `typescript-eslint` range; lift that pin only after both templates and the lint stack have been validated together on a newer TypeScript release. React Router 8 is intentional because v8 is now stable and its former `v8_*` future-flag behavior is the default.

Any future npm override must be documented here with its advisory ID and removed once the affected direct dependency resolves it.

## Deliberately not included

- Databases, authentication, analytics, tracking, or consent tooling
- Component libraries or animation libraries
- Example content or opinionated page design
- Dark mode controls
- A language-switcher component
- Helmet-based metadata libraries
