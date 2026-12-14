# Accessibility review · local candidate

> Historical local evidence for the build before the framework security update. See [release checks](../RELEASE_CHECKLIST.md) for launch status.

All 17 pages had one main heading and loaded the inspected images with alt attributes. axe-core 4.14.1 found no violations in 34 desktop page/theme checks. Additional 390 px checks of Home, Work, Autora, Bhumi-Raksha, Pathfinding, Contact and Résumé found none. All 17 mobile Lighthouse accessibility scores were 100. Automated checks do not certify WCAG conformance.

Sampled text and control ratios were 8.25:1 and 4.07:1 in dark mode, and 6.40:1 and 4.03:1 in light mode. This sample does not cover every background.

## What still needs human judgment

- Contrast was indeterminate on overlapping graphics, status labels and blended surfaces. Sample the darkest and lightest points behind the text in both themes, including focus and hover. Aim for at least 4.5:1 for ordinary text and 3:1 for large text and essential control boundaries.
- The pathfinding wall square triggered an incomplete visible-label comparison. The accessibility tree describes its meaning and position, for example “Row 1 column 3 wall”. Check speech navigation and that moving focus after editing announces the updated state.
- Verify real announcements for step changes, completion, input errors, reset and clipboard feedback. Tree snapshots and role queries show what browsers expose. They cannot tell whether successive announcements are interrupted.

## Browser evidence

The initial dark-theme reflow sweep covered 320, 360, 390, 414, 640, 768, 1024, 1280, 1440, 1920 and 2560 CSS pixels on all routes, with a one-pixel tolerance. No document overflow was reported. Width 640 used a landscape viewport. Browser tests also exercised theme changes, keyboard gallery close and focus return, grid editing, presentation exit, clipboard denial, reduced motion, no scripts and loss of WebGL.

Print inspection showed one A4 page, four Unicode mappings and five URI annotations. The separate approval draft stays private. Print accessibility should be checked again in the target PDF viewer and actual Safari.

Use the [device checklist](devices.md) with NVDA and VoiceOver before sign-off. The separate evidence pack contains the matrix, individual accessibility-tree snapshots and mobile review details.
