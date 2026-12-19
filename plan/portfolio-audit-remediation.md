# Portfolio Audit — Remediation Record

Source: staff-level engineering audit of `chore/misc-updates` (staff/principal
reviewer perspective — the repo as hiring-signal evidence). Findings were
evidence-based (PORTFOLIO-AUD-001..023); severity scale P0 critical →
P3 informational.

**Verdict summary:** CONDITIONAL PASS at audit time — excellent engineering
baseline with one production P0 (CV link 404 for ~2.5 months). All P0–P6 plan
items shipped across 12 atomic commits; verification: 83/83 unit tests
(~90% stmts coverage), 17/17 e2e chromium incl. 5 axe scans, all quality
gates green, npm audit 39 → 0 vulns, Lighthouse median perf 0.85
(a11y/bp/seo 1.00, LCP 2.8s, TBT 400ms, CLS 0, 291 KiB).

## Shipped (by commit)

- `dfd4dea` chore(repo): asset filenames unified to snake_case (git mv —
  history preserved; CV PDF keeps proper-name download convention)
- `a293f82` fix(content): CV filename trailing-underscore 404 (P0),
  wa.me `00` prefix, Currency Converter URLs after repo rename,
  manifest `purpose: "any maskable"` → `"any"`, README mojibake
- `4fde50a` feat(a11y): skip link (x3 langs), keyboard access to project
  modal ≤768px (WCAG 2.1.1), `aria-current` on nav links, `100vw`→`100%`,
  reduced-motion guards (gradientDrift, ImageContainer, TechCardFloat),
  play-button contrast, StarField `aria-hidden` + dark-theme-only
- `23218d1` feat(perf): `React.lazy` + Suspense project modal (~10 kB
  on-demand chunk) with IntersectionObserver prefetch
- `03984f7` build(vite): `codeSplitting` vendor chunk (~346 kB,
  cache-stable across deploys), build-only CSP `<meta>` plugin (dev HMR
  untouched) + static CSP in `cv.html`, vitest `pool: "vmThreads"`,
  Lighthouse `minScore` 0.6→0.7
- `8d8ffef` refactor: `--z-*` token scale (~34 literals replaced),
  `portraitStyles.js` extraction (300-line cap held), dead code removed
  (`LocationSpan`, unused typedefs, dead projects.js fields, stray `key`,
  dup comment, `Inter` font-stack entry); `Proȷects` U+0237 documented
  as intentional brand glyph
- `fe64894` feat: `ErrorBoundary` with localized fallback (class —
  `getDerivedStateFromError` has no hook equivalent)
- `f4c181b` feat(seo): JSON-LD Person/ProfilePage, `sitemap.xml`,
  `Sitemap:` in robots, `og:locale` + alternates
- `7f9c1f6` chore(deps): safe bumps only (react 18.3.1, vite 8.4.4,
  vitest 5.1.2, styled-components 6.7, @lhci/cli 0.18, …);
  `engines.node >=22`, package `name`/`description` synced with repo
- `8079490` ci(github): `permissions: contents: read`, `concurrency`
  cancel-in-progress, **`check:assets` gate** — validates every
  `import.meta.env.BASE_URL`/HTML/manifest/robots reference against
  `public/` (negative-tested: catches the exact AUD-001 regression class)
- `b6fd45e` docs: AGENTS.md updated for new gates + verified quirks
- `89700fd` docs(readme): synced test count (83/14) and lighthouse
  budget (0.7) with reality

## Deliberately deferred (decision record)

- **React 19 / framer-motion 15 / eslint 10 / RTL 16 / playwright 1.66 /
  jsdom 31 / TS 7** — majors requiring dedicated migration + validation,
  not a bundled sweep.
- **DOMPurify** — all 3 `dangerouslySetInnerHTML` consumers render
  first-party static data; sanitizer would guard nothing.
- **Git pack ~97.5 MiB** (binary history) — rewrite cost > value.
- **Custom 404.html** — optional polish, not needed for anchor-only SPA.

## Known residual risks

- Unit suite can flake under heavy parallel load (App.test 30s timeout
  hit once while e2e ran concurrently; green in isolation). CI is
  sequential — not reproduced there.
- `Projects/index.js` unit coverage ~66% stmts / ~56% branch — e2e covers
  the user-facing paths; more unit tests optional.
