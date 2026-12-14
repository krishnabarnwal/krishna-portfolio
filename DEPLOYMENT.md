# Launch and rollback runbook

This is a local release candidate. No account, remote, license, domain or deployment was created.

## 1. Publish the clean release

Use the reviewed single-commit snapshot only. Check that the destination is empty and the owner is correct. Keep historical objects and private handover files separate. Never force-push. No license has been granted for reuse of photographs.

## 2. Prepare hosting

Confirm the Vercel team and project name. Suggested names in preference order are krishnabarnwal, krishna-barnwal and krishna-portfolio. No name is reserved or verified. Check the account’s free plan eligibility, usage, team and repository restrictions. Stop if any charge, purchase or paid plan would be needed.

Use the Next.js preset, project root, **Node 24.x**, bundled npm 11, npm ci and npm run build. Keep default framework output. Preserve optional native packages and Webpack flags. Local testing used Node 25.7.0. Repeat on the target runtime before promotion. Do not export a static-only site. The image optimizer and response headers require Next. Consult [Vercel Node runtimes](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions), [package managers](https://vercel.com/docs/package-managers) and [plan terms](https://vercel.com/docs/plans/hobby).

Importing a Git repository can start a deployment immediately. Obtain the owner’s hosting approval first. Use protected preview access where available. If preview access cannot be restricted as desired, stop for the owner's decision. Noindex controls discovery, not access.

## 3. Configure identity

Leave SITE_URL unset in development and preview. For production only, use the exact assigned HTTPS origin without a subpath, user information, query or fragment. Do not reuse the reserved test origin. Rebuild after setting it. No production API keys, trackers or form endpoint are required. PLAYWRIGHT_EXECUTABLE_PATH is local only. Keep the PDF draft outside public and the repository. Use .vercelignore for CLI uploads and review the Git snapshot independently.

## 4. Verify before and after promotion

- Save the commit, build ID, existing domain settings, environment scope and current working deployment ID. Verify the owner has authorized public deployment and the actual destination.
- Review a protected preview. Inspect desktop and mobile, cold loads, both themes, WebGL and fallback, gallery keyboard focus, direct refresh, back navigation, each Lab experiment and Presentation mode. Check printable HTML and email copying. Confirm preview indexing is off.
- Smoke-test the actual production HTTPS origin using all 17 paths listed in docs/results.md. Check redirects, security headers, response status, console, navigation, image optimization, font requests, external demo states and unknown-path 404 recovery. Test all six experiments without granting unrelated permissions.
- Confirm each production title, canonical, Open Graph and Twitter image, Person and WebSite data and owner profile links. Verify robots allows crawling and sitemap.xml contains exactly 17 canonical pages. The journal and component gallery must return 404. Verify preview and development indexing remains off.
- Run at least three cold mobile homepage Lighthouse audits on the live URL. Save performance, accessibility, best practices, SEO, LCP, CLS, TBT and bytes plus the tool and device settings. Compare all routes. Label these lab results. Field metrics require real visitors and sufficient data.
- Only after successful public verification, add the live link to the README. With account approval, add the precise HTTPS URL-prefix property to Search Console, complete the selected ownership challenge and submit sitemap.xml. Inspect representative URLs. Submission does not guarantee indexing.

## Rollback

Stop promotion on a critical defect, data exposure, unapproved content or wrong domain. Reassign the previous verified deployment to production and restore its environment and DNS configuration. For a first deployment with no stable predecessor, withdraw public access. Verify HTTPS, contact, cache behavior and indexing again. Fix in a new commit, repeat preview checks and obtain permission for the next promotion.
