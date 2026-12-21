# Portfolio Audit — Remediation Record

Source: staff-level engineering audit of `chore/misc-updates` (staff/principal
reviewer perspective — the repo as hiring-signal evidence). Findings were
evidence-based (PORTFOLIO-AUD-001..023); severity scale P0 critical →
P3 informational.

**Verdict summary:** CONDITIONAL PASS at audit time — excellent engineering
baseline with one production P0 (CV link 404 for ~2.5 months). All P0–P6 plan
items shipped across 19 atomic commits; verification: 83/83 unit tests
(~90% stmts coverage), 34 e2e (17 specs × Chromium + WebKit, incl. 5 axe
scans), all quality gates green, npm audit 39 → 0 vulns, Lighthouse median
perf 0.85 (a11y/bp/seo 1.00, LCP 2.8s, TBT 400ms, CLS 0, 291 KiB).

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
- `b7c6973` fix(lint): `react.version: "detect"` hoisted to a global
  flat-config settings object — silences the per-file warning outside src
- `b31b8d6` docs: playbook CI-engine claim corrected, `bundle:check` added
  to the AGENTS.md verify block, this record created
- `28c2fcb` docs: record the CI-caught defects in AGENTS.md, playbook,
  README + this file

## Defects caught by CI post-PR (all fixed)

- `5231b0f` fix(repo): **case-only renames never reached the index** —
  `git mv` on case-insensitive Windows left
  `React_wordmark_light.svg`/`Supabase_wordmark_light.svg` tracked under
  their old capitalized names, so imports resolved locally but failed
  `vite:import-analysis` on Linux CI. Re-renamed via temp files; audited
  all of `src/images` + `public` for remaining index/disk case drift.
- `661fd03` fix(build): **`upgrade-insecure-requests` in the CSP meta
  broke all WebKit e2e** — WebKitGTK enforces UIR even on
  `http://localhost` (bugs.webkit.org/250776; Chromium exempts it), so
  every subresource HTTPS-upgraded and TLS-failed against the plain-HTTP
  server: 17/17 webkit specs timed out on an unmounted app. Directive
  removed — every asset is same-origin relative and Pages is https-only,
  so it bought nothing on prod. Landmine recorded in AGENTS.md, the
  playbook Future guidance, and the `csp-meta` plugin comment.
- `c49354f` + `e92947b` fix(e2e): **axe contrast flakes** — axe sampled
  `data-text` accent elements mid-fade and computed blended foregrounds
  (e.g. `#163d65` on `#0a0f1c` = 1.72). Two mechanisms, two fixes:
  `scan()` now freezes the infinite `gradientDrift` `::before` crossfade
  via `addStyleTag`, and `src/index.js` sets
  `MotionGlobalConfig.skipAnimations` under `navigator.webdriver` —
  fm springs are JS/rAF-driven so the getAnimations settle-poll never
  saw them. Playwright sets webdriver in both engines; users don't.

## Deliberately deferred (decision record)

- **React 19 / framer-motion 15 / eslint 10 / RTL 16 / playwright 1.66 /
  jsdom 31 / TS 7** — majors requiring dedicated migration + validation,
  not a bundled sweep.
- **DOMPurify** — all 3 `dangerouslySetInnerHTML` consumers render
  first-party static data; sanitizer would guard nothing.
- **Git pack ~97.5 MiB** (binary history) — rewrite cost > value.
- **Custom 404.html** — optional polish, not needed for anchor-only SPA.

## Known residual risks

- Unit suite can flake under heavy parallel load — mitigated: the
  full-app smoke test now carries a 60 s budget (`3831d63`).
- `Projects/index.js` unit coverage ~66% stmts / ~56% branch — e2e covers
  the user-facing paths; more unit tests optional.

## External audit remediation — 2026-12-21 (branch `fix/external-audit`)

An independent re-audit of merged commit `82a3bdb`
(`Portfolio_Audyt_2026-12-20.md` + evidence pack, ~500 lines) returned
CONDITIONAL PASS with 15 findings (0 critical/high). 13 were remediated
on this branch in 16 commits; REV-011 was already fixed on `main` by
`e92947b`/`c49354f` (the axe determinism work); REV-009 is a
repo-settings action, not code.

### Findings → commits

- `2c314fb` fix(a11y): active nav state uses solid `--color-primary` +
  `--color-on-primary` — the gradient's accent end failed AA in both
  themes, desktop pill and mobile row alike (REV-001)
- `d8d496c` fix(a11y): `aria-label` on icon-only nav links in the
  769–1099 px compact band (REV-002)
- `abc07c2` + `8721eea`: slide root is `tabIndex={-1}` so opening the
  modal via thumbnail restores focus to the labeled group, not `<body>`;
  e2e regression added (REV-003)
- `eb29d22` fix: `common/storage.js` `readStorage`/`writeStorage`
  wrappers in both providers + try/catch in the `index.html` bootstrap —
  blocked storage no longer white-screens the app (REV-005)
- `71915b5` test(content): language parity asserted per project field +
  deep key-tree parity across EN/PL/ES (REV-006)
- `2212f76` fix(a11y): `PortraitStopButton` occupies the play button's
  corner during playback — visible, keyboard-reachable stop (REV-004)
- `930b585` fix(scripts): `check-public-refs` prefix-matches only refs
  without a file extension — `x.bak` can no longer mask a missing `x`
  (REV-007)
- `29a49f1` fix(scripts): `bundle-size` exits 1 on missing `build/`
  (REV-008)
- `a58e88d` build: `engines.node >=22.19` — matches the strictest
  toolchain floor (lighthouse 13.9) (REV-010)
- `5ea8abc` fix(a11y): `smooth={!shouldReduceMotion}` on all four
  react-scroll sites (REV-012)
- `9a158e8` docs(types): `TranslationSet` completed, `Translations`
  declared, `useContent` return type corrected (REV-013)
- `586317b` ci: lighthouse reports uploaded as artifacts, `if: always()`
  (REV-014)
- `240545c` fix(ci): explicit `aggregationMethod: "median"` in
  `.lighthouserc.js` — LHCI's default `optimistic` would pass a
  2-of-3-runs regression (REV-015)
- `3831d63` test: 60 s budget for the full-app render smoke test
- `f3fb545` + this file: conventions + records updated

### Still open

- **REV-009** — enable branch protection on `main` in GitHub settings so
  a deploy can't land ahead of a failing CI (repo-settings action).
- **REV-011** — fixed on `main` before this audit's report was written
  (`c49354f`/`e92947b`); auditor's data matched our two-mechanism
  diagnosis. Keep watching CI for residual axe flakes.
- **INFO-01/02** — optional: measure the ~493 KiB modal-image prefetch
  hit, CSP `unsafe-inline` hardening.

## Re-audit follow-up — 2026-12-21, later (branch `fix/reaudit-followup`)

Independent re-audit of `ff69277` (PR #10 merge) confirmed 10/15 closed,
2 partial, 3 open — including two real defects in this remediation's own
fixes. Follow-up commits:

- `ci.yml` upload step was a **no-op**: `.lighthouseci` is a dot-dir and
  `upload-artifact@v4` skips hidden files by default — CI log showed
  "No files were found" + empty artifact list. Added
  `include-hidden-files: true` + `if-no-files-found: error` (REV-014).
- `keyPaths` treated arrays as leaves — deleting
  `features[0].subtitle` passed undetected (auditor's counterexample,
  verified 4 PASS → now 1 FAIL on mutation). Arrays now recurse via
  index paths (REV-006).
- Residual axe flake on `.sc-TtXNf` in auditor's nonstandard WPE-webkit:
  the settle poll only sees animations already running, so a fade
  mounting after the poll can still be sampled mid-blend. `scan()` now
  freezes `*, *::before, *::after` animation+transition — whole class
  instead of per-source (REV-011).
- `MotionConfig reducedMotion="user"` in `index.js` — every fm
  transform/layout animation now honors the OS reduced-motion
  preference (covers OrbitSection/About/ToolsShowcase entrances, not
  just the four scroll sites) (REV-012).

### Still open after follow-up

- **REV-009** — branch protection remains the owner's GitHub action.
- **INFO-01/02** — optional measurements.
- Re-audit §5 caveat noted: under `navigator.webdriver` e2e asserts the
  animation end-state, not the real animation path — accepted
  trade-off (Lighthouse median identical with/without automation: 96).
