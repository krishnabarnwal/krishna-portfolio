# KRISHNA. Portfolio 2.0

**Krishna Kumar Barnwal** · Full-Stack Developer | AI & Intelligent Systems
B.Tech Computer Science and Engineering, ABES Engineering College · Seeking an SDE internship

![Portfolio homepage with Krishna’s portrait, orbital geometry and selected-work navigation](docs/homepage.jpg)

I build interfaces that explain how a system reached a decision. This portfolio pairs four case studies with six small experiments. Try changing a decision threshold, then compare the result with the explanation beside it.

## Explore the work

| Case study | Engineering question | Evidence |
|---|---|---|
| [SentinelX AI](src/content/cases.ts) | How does an asset connect to a finding and a report? | [Simulated public demo](https://sentinelx-ai-beige.vercel.app/) and redacted captures. Local assessment requires authorization. |
| [Autora](https://github.com/krishnabarnwal/Autora) | When should an editorial agent skip a cycle? | [Dashboard](https://autora-chi.vercel.app/) and historical records. A disconnected service may limit the demo. |
| [Bhumi-Raksha AI](https://github.com/krishnabarnwal/bhumi-raksha-ai) | How do weighted factors change a map’s risk score? | College-level SIH 2026, BUGS SLAYER. I led the team and contributed to the prototype. The terrain view is illustrative. |
| StudentOS-AI | How can fixed commitments constrain a student’s schedule? | In development. The proposed architecture and standalone scheduling experiment are labeled separately. |

### Engineering Lab

Open **/lab**, choose an experiment and use Presentation mode for a guided walkthrough. The examples run locally with fictional or illustrative data.

- **Decision engine** compares weighted scores, exclusions and history.
- **Network explorer** filters a fictional inventory and simulates a posture change.
- **Risk simulator** explains factor contributions and compares two scenarios.
- **Algorithm visualizer** replays five sorts and two searches with operation counts.
- **Pathfinding** compares BFS, DFS, Dijkstra and A* on an editable weighted grid.
- **Scheduling engine** fits tasks around fixed commitments and explains unscheduled work.

## Architecture

Next.js App Router, React and strict TypeScript serve the public routes. Tailwind CSS, CSS modules, SVG, Motion and Lucide supply the visual system. The signature portrait has a responsive WebP base and an optional Three.js layer. The renderer loads only on eligible desktops and redraws on demand. Core reading, project links and the printable résumé remain available without WebGL.

| Directory | Responsibility |
|---|---|
| `src/app` | Layout, navigation destinations, error handling, SEO and routes |
| `src/content` | Typed identity, project summaries, evidence and skill links |
| `src/features` | Portrait, case studies, personal pages, experiments and navigation |
| `src/ui`, `src/styles` | Reusable controls, typography, layout and theme tokens |
| `public` | Reviewed photos, project imagery and social previews |
| `tests` | Node correctness tests and Playwright browser journeys |
| `scripts`, `docs` | Social card generation, project notes and handoff guides |

## Run locally

Use Node 24 LTS with npm 11 for the target deployment. Local verification used Node 25.7.0 on Windows. Run from the directory containing package.json.

```sh
npm ci
npm run dev -- --hostname 127.0.0.1
```

Visit [localhost:3000](http://localhost:3000). No account or API key is required. On Windows, use npm.cmd and npx.cmd if PowerShell blocks the scripts.

### Verify and build

```sh
npm run typecheck
npm run lint
npm test
npx playwright install chromium
npm run test:e2e
npm run build
npm run start -- --hostname 127.0.0.1 --port 3000
```

For production regressions set `TEST_PRODUCTION=1` before running the browser suite. It starts its own loopback server. Alternatively set `TEST_BASE_URL` to your running local instance. Test output goes to test-results. Keep those files outside deployment.

## Accessibility and performance

Skip navigation, visible focus, keyboard-operable galleries, theme persistence, reduced motion, descriptive controls, text alternatives and print styles are part of the core experience. Physical devices and actual screen readers still need manual testing. See [manual checks](docs/devices.md).

Before the dependency security update, three local mobile Lighthouse runs on the Windows production build gave median performance 88, accessibility 100, LCP 2.0 s, CLS 0 and TBT 440 ms. Performance and blocking time remain outside target. These are simulated lab results. See the [trace comparison](docs/performance.md) and [route measurements](docs/results.md).

## Security and privacy

No API key or visitor account is required. The Lab runs locally and the theme preference stays on the device. Project demos use illustrative data or reviewed captures. See [dependency review and policy](docs/security.md) for remaining development advisories and [maintenance](docs/maintenance.md) for update steps.

## Deployment

Use the Next.js preset, Node 24 and the checked-in lockfile. Keep SITE_URL unset for development and previews. Only an approved production build should use the canonical HTTPS origin. Review [deployment and rollback](DEPLOYMENT.md) and [release checks](RELEASE_CHECKLIST.md) before promotion. No verified public portfolio URL is listed yet.

## Contact and rights

[Email](mailto:krishnaaaaa005@gmail.com) · [LinkedIn](https://www.linkedin.com/in/krishna-kumar-barnwal/) · [GitHub](https://github.com/krishnabarnwal)

No open-source license has been selected. Please obtain permission before reusing personal photographs, original artwork or project materials.
