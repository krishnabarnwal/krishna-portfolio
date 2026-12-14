# Release checklist

## Local preparation

- [x] Clean install, strict types, lint, 20 unit tests, production build and 42 Chromium browser tests passed on the patched release. All 17 local routes returned security headers and remained unindexed.

- [x] Separate clean snapshot, no private history, QA recordings, credentials or résumé download.
- [x] Review contact, portrait assets, masked case images and simulated experiment labels.
- [x] Review [production and development advisories](docs/security.md) and retain the lockfile.
- [x] Record the conditional performance acceptance for the previous local build. See [historical measurements](docs/performance.md).
- [ ] Recheck [physical devices and assistive technology](docs/devices.md) including keyboard focus, speech output and blended contrast.
- [ ] Check LeetCode and LinkedIn manually. Automated checks returned 403 and a redirect with a follow-up timeout respectively.

## Publication

- [ ] Confirm authenticated repository ownership and name availability. Publish only the clean release.
- [ ] Confirm free hosting eligibility and assigned domain. Configure production-only SITE_URL and leave previews unindexed.
- [ ] Verify all 17 HTTPS routes, CSP, asset requests, error handling, mobile navigation, printing, history, WebGL fallback and interactive presentations.
- [ ] Capture the deployed pages and repeat three mobile homepage audits plus route measurements. Record best practices and SEO separately.
- [ ] Verify robots, sitemap, canonicals and social cards. Add the confirmed URL to the README and presentation only after verification.

Follow the [deployment and rollback guide](DEPLOYMENT.md).
