# Manual device and assistive technology checklist

Record tester, device, OS, browser version, URL, revision, power mode and outcome per run. No physical devices or screen readers have been signed off.

- [ ] Repeat in Firefox and WebKit, then real Safari on macOS and iOS. Chromium-specific CDP, WebGL extensions and page.pdf tests need adapted equivalents.
- [ ] On a Windows laptop, Android Chrome, iPhone or iPad Safari and Mac Safari, load the homepage cold. Check the portrait, slow scrolling, pointer or touch, orientation changes and dynamic browser chrome. Watch idle GPU and battery use after switching tabs or scrolling offscreen. Try reduced motion, low power, reload and browser history.
- [ ] Open the mobile menu and a project gallery. Return focus with Escape or Close. Pinch zoom the screenshot, inspect its caption, return to Work, change theme and reload. Check 200% and 400% actual browser zoom at 1280px, enlargement, text spacing, forced colors, focus visibility and target spacing. Compare diagrams against text explanations.
- [ ] Run an experiment, edit data, rotate, pause, exit presentation and reset. Confirm controls stay reachable. Print the résumé on A4. Check links and contact actions with copy permission granted and refused.
- [ ] With NVDA and Firefox or Chrome, VoiceOver in Safari and TalkBack in Chrome, navigate by landmark and heading. Skip to main, follow Work, read SentinelX disclosure and gallery alternatives, then open the Lab. Change a control, step through the result, listen for one meaningful update, test errors and arrow-key grid navigation. Check announcements, focus order, Escape, résumé text order, email spelling and copy feedback.
- [ ] Verify visual contrast over photographs, blended surfaces, diagrams and interactive states with a contrast sampler. Resolve any automated review items. A clean automated report cannot establish WCAG conformance.

Use a trusted laptop or, once authorized, a protected preview. For Android, an authorized USB connection with browser port forwarding to localhost:3000 keeps the production server on loopback. Disconnect and revoke debugging afterwards. Avoid public Wi-Fi, development server exposure and router port forwarding.
