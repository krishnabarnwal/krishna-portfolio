# Release security and privacy · 14 December 2026

Live npm advisory checks found critical issues in the earlier Next.js 16.3.1 release. The release snapshot uses Next.js 16.4.6 and Sharp 0.35.5. Sharp is pinned to a compatible patched release because resolving 0.35.6 produced an incomplete optional semver lock entry. The development tree also updates cross-spawn, postcss-selector-parser and zod.

The final lock contains 262 non-root entries with npm HTTPS sources and integrity fields. The registry bulk endpoint returned no advisories for the 66 production package names checked. Across 254 distinct package names including development dependencies it returned two moderate advisories for minimatch 10.2.6, GHSA-g3hv-75wg-m249 and GHSA-c859-jr93-m5j4. This is a development-only lint dependency. Use trusted inputs and update the lint stack when its supported ranges include a patched version. A forced upgrade to a new major was avoided. Repeat npm audit and npm audit --omit=dev on the build host. Registry results are point-in-time evidence.

The Windows install reported two extraneous optional packages with npm ls. Both @emnapi/runtime and @img/sharp-wasm32 match entries in the lock. The native image library loaded successfully. Check the installation again on the target Linux environment.

## Privacy and browser policy

The reviewed package contains a blank environment template. Use SITE_URL only for the verified canonical origin. Never commit deployment credentials, local environment overrides, private recordings, an unpublished PDF or contact information outside the approved professional channels.

The portfolio stores a theme choice locally. Lab inputs and simulated results stay in the browser. No live assessment or external model credential is needed. External links open third-party sites subject to their own policies. Email actions use the visitor’s mail client.

The production policy restricts connections to the site, forbids framing and object embeds, and disables camera, microphone and geolocation. Inline script and styling allowances support framework bootstrapping and theme initialization. Check stronger policies against hydration and caching before adopting them. Verify effective headers on the deployed site separately.
