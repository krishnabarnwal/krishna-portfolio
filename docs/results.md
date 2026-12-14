# Local release verification · 14 December 2026

> Historical local evidence for the build before the framework security update. See [release checks](../RELEASE_CHECKLIST.md) for launch status.

The tested application revision is cf44ef4. The documentation checkpoint adds handover material. Tests ran on Windows with Node 25.7.0, npm 11.10.1, webpack, Next.js 16.3.1 and local loopback servers. Telemetry was disabled. Browser access to external services was restricted. These results do not establish behavior on a public deployment.

## Execution record

| Check | Initial run | After the navigation fix |
|---|---|---|
| Clean install | 231 packages from the existing npm cache | Same dependency tree and lockfile |
| Strict TypeScript and ESLint | Both passed | Both passed |
| Unit, content and algorithm tests | 20 passed, zero failed or skipped | 20 passed, zero failed or skipped |
| Build | Passed with reserved production origin | Passed with and without origin |
| Chromium production | 41 passed, one failed | 42 passed, zero failures or skips |
| Chromium development | 39 passed, one failed, two skipped | 40 passed, zero failures, two recording skips |

The first run failed motion.spec.ts line 4 in both modes. Back from Work after the homepage fragment landed at 516 px with a required value above 745 px. A native hash link bypassed framework history management. Restoring Next Link for fragments passed a separate development retry. The final runs were fresh whole suites, with no increase in timeouts or relaxed assertions. The two development skips generate the journey and Lab recordings only on production. The initial development server picked up the source edit after the failed case. Use the fresh run for final coverage.

## Browser scope

- Bundled Chromium 151 ran both suites. These cover navigation, JavaScript-disabled reading, direct visits, cases, simulations, keyboard and touch, both themes, reduced motion, stored preferences, clipboard feedback, print, image failure, WebGL loss and recovery, six experiments and presentation controls.
- Chrome 159.0.8154.58 ran a separate production smoke pass across all 17 pages. It checked experiment readiness, a portrait canvas, theme persistence, menu dismissal, print page count, history and denied clipboard feedback. No recorded page or console errors.
- Edge exited at startup with a closed Playwright target. Retrying the installed Edge channel ended with Windows pipe error 0x6D. No page result. Firefox build 1538 and Playwright WebKit build 2336 lacked executables. The distribution CDN was outside the permitted network. Safari requires separate Apple hardware testing. See [physical checks](devices.md).
- The local site can be presented with a running server and dependencies already installed. Browser tests restricted outside connections. The shell, local evidence, interactions and print were exercised under that constraint. There is no guarantee of offline cold installation, external demos, mail delivery or offline page reload without the server.

## Identity, security and routing

The fixture supplied a reserved origin, never a public destination. Its sitemap contained 17 pages with corresponding canonicals, descriptions, structured data, social images, one main heading and working local assets. The matrix checked 37 distinct href values including external links, fragments and mail. Local document targets and project assets were checked. External responses remain unverified. Unknown pages, an invalid case, the journal and the design system returned 404. The build without SITE_URL passed 17 route checks with no console errors, noindex, no canonical or public schema, a disallow rule and no sitemap entries.

The printout contains the SDE Intern target, updated email, 2025–2029 degree, first-year YGPA 9.05, semester SGPAs 8.96 and 9.13, completed Codomax internship starting September 2026, ACES, all eight participation records and dated coding figures of 40 self-reported LeetCode solves, 174 CodeChef solves and rating 1304. The print PDF stayed outside the repository.

See [accessibility](accessibility.md), [security](security.md) and [performance](performance.md). The private QA archive retains individual results and earlier measurements.

## Final mobile Lighthouse runs

The homepage row uses the median of three runs for each metric. Other routes have one observation each.

| Route | Performance | Accessibility | LCP s | CLS | TBT ms | KiB |
|---|---:|---:|---:|---:|---:|---:|
| / | 88 | 100 | 2 | 0 | 440 | 329 |
| /work | 85 | 100 | 1.2 | 0 | 590 | 270 |
| /about | 92 | 100 | 1.2 | 0.009 | 350 | 265 |
| /lab | 88 | 100 | 0.9 | 0 | 460 | 248 |
| /contact | 90 | 100 | 0.9 | 0.003 | 400 | 246 |
| /resume | 86 | 100 | 0.9 | 0.001 | 550 | 233 |
| /experience | 86 | 100 | 0.9 | 0.001 | 550 | 232 |
| /work/sentinelx-ai | 84 | 100 | 1.2 | 0 | 630 | 288 |
| /work/bhumi-raksha | 81 | 100 | 0.9 | 0 | 790 | 243 |
| /work/autora | 84 | 100 | 1.1 | 0 | 620 | 255 |
| /work/studentos | 86 | 100 | 0.9 | 0 | 550 | 242 |
| /lab/decision-engine | 92 | 100 | 0.9 | 0.046 | 340 | 258 |
| /lab/network-explorer | 89 | 100 | 0.9 | 0.046 | 420 | 258 |
| /lab/risk-simulator | 88 | 100 | 0.9 | 0.044 | 470 | 259 |
| /lab/algorithm-visualizer | 88 | 100 | 0.9 | 0.001 | 480 | 259 |
| /lab/pathfinding | 90 | 100 | 0.9 | 0.001 | 420 | 259 |
| /lab/scheduling-engine | 92 | 100 | 0.9 | 0 | 350 | 245 |

The largest blocking time was on Bhumi-Raksha AI. Profile its initial diagram layout and script startup on target hardware before assigning cause. All routes stayed below 0.1 CLS and 2.5 s LCP.

## Earlier measurements before the history fix

| Route | Performance | Accessibility | LCP s | CLS | TBT ms | KiB |
|---|---:|---:|---:|---:|---:|---:|
| / | 83 | 100 | 2.1 | 0 | 670 | 329 |
| /work | 85 | 100 | 1.2 | 0 | 610 | 270 |
| /about | 85 | 100 | 1.2 | 0 | 600 | 265 |
| /lab | 86 | 100 | 0.9 | 0 | 560 | 248 |
| /contact | 90 | 100 | 0.9 | 0.003 | 420 | 246 |
| /resume | 88 | 100 | 0.9 | 0.001 | 460 | 233 |
| /experience | 84 | 100 | 0.9 | 0.001 | 670 | 232 |
| /work/sentinelx-ai | 84 | 100 | 1.2 | 0 | 620 | 288 |
| /work/bhumi-raksha | 80 | 100 | 0.9 | 0 | 840 | 243 |
| /work/autora | 85 | 100 | 1.1 | 0 | 610 | 255 |
| /work/studentos | 84 | 100 | 0.9 | 0 | 630 | 242 |
| /lab/decision-engine | 87 | 100 | 0.9 | 0.046 | 490 | 258 |
| /lab/network-explorer | 87 | 100 | 0.9 | 0.046 | 530 | 258 |
| /lab/risk-simulator | 91 | 100 | 0.9 | 0.044 | 370 | 259 |
| /lab/algorithm-visualizer | 87 | 100 | 0.9 | 0.001 | 520 | 259 |
| /lab/pathfinding | 84 | 100 | 0.9 | 0.001 | 670 | 259 |
| /lab/scheduling-engine | 85 | 100 | 0.9 | 0 | 580 | 245 |
