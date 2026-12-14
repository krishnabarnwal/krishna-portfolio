# Homepage performance investigation

> Historical local evidence for the build before the framework security update. See [release checks](../RELEASE_CHECKLIST.md) for launch status.

**Use the local build for rehearsal. Hold publication for an explicit decision.** Median performance was 88 against 95 and blocking time was 440 ms against under 200 ms. LCP of 2.0 s and CLS of zero met their targets. The content appeared quickly, but the main thread can still delay input during startup.

## Controlled comparison

Isolated archives of 55cd7b5 and a2c630e and the working Phase 10 build used clean cached installs, Node 25.7.0 on Windows, a reserved HTTPS metadata origin and loopback production servers. Lighthouse 13.8.0 simulated mobile throttling in headless Chromium 151. The older builds ran in order 8, 9, 9, 8, 8, 9 in fresh browser processes. The candidate used three successive Lighthouse navigations in one browser with normal storage resets, then the remaining routes. The comparison is approximate. Process warmth, CPU scheduling, and a shared machine limit attribution. The browser regression suites started after Lighthouse. The first comparison harness tried an obsolete trace field and stopped before saving results. It was corrected to read Trace. All recorded scores follow.

Initial Phase 10 was 2db36ca. The last four rows show cf44ef4 after the browser history fix. Each median is calculated by column. CPU benchmark is Lighthouse’s relative host index. The four rightmost columns sum raw trace event durations, which may overlap or run on different threads. Simulated TBT is a separate calculation.

| Phase / run | Perf | A11y | LCP s | CLS | TBT ms | KiB | CPU benchmark | Layout ms | Update layout tree ms | Evaluate script ms | Image decode ms |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 8 / 1 | 89 | 100 | 1.9 | 0 | 420 | 324 | 951.5 | 259.7 | 27.734 | 116.957 | 51.777 |
| 8 / 2 | 88 | 100 | 1.9 | 0 | 470 | 324 | 854 | 272.64 | 25.872 | 122.158 | 42.911 |
| 8 / 3 | 88 | 100 | 1.9 | 0 | 450 | 324 | 855.5 | 262.788 | 27.282 | 120.521 | 42.298 |
| **8 median** | 88 | 100 | 1.9 | 0 | 450 | 324 | 855.5 | 262.788 | 27.282 | 120.521 | 42.911 |
| 9 / 1 | 84 | 100 | 2 | 0 | 590 | 329 | 879.5 | 267.208 | 28.728 | 118.14 | 40.759 |
| 9 / 2 | 88 | 100 | 2 | 0 | 440 | 329 | 835.5 | 277.284 | 26.939 | 125.366 | 43.978 |
| 9 / 3 | 84 | 100 | 1.9 | 0 | 620 | 329 | 850 | 277.191 | 27.374 | 122.339 | 43.399 |
| **9 median** | 84 | 100 | 2 | 0 | 590 | 329 | 850 | 277.191 | 27.374 | 122.339 | 43.399 |
| 10 initial / 1 | 88 | 100 | 2.1 | 0 | 430 | 329 | 841 | 273.416 | 28.221 | 121.266 | 39.324 |
| 10 initial / 2 | 83 | 100 | 1.8 | 0 | 670 | 329 | 856 | 281.73 | 23.957 | 115.022 | 43.785 |
| 10 initial / 3 | 82 | 100 | 2.1 | 0 | 670 | 329 | 843.5 | 253.872 | 47.123 | 115.538 | 41.819 |
| **10 initial median** | 83 | 100 | 2.1 | 0 | 670 | 329 | 843.5 | 273.416 | 28.221 | 115.538 | 41.819 |
| 10 / 1 | 88 | 100 | 2 | 0 | 450 | 329 | 871 | 264.645 | 28.06 | 124.795 | 39.783 |
| 10 / 2 | 89 | 100 | 1.8 | 0 | 440 | 329 | 922 | 232.429 | 50.778 | 113.78 | 42.757 |
| 10 / 3 | 88 | 100 | 2.1 | 0 | 440 | 329 | 928 | 255.962 | 24.799 | 120.065 | 48.092 |
| **10 median** | 88 | 100 | 2 | 0 | 440 | 329 | 922 | 255.962 | 28.06 | 120.065 | 42.757 |

## What the traces explain

The historical Phase 8 result was 99 with LCP 2.0 s, CLS 0, TBT 40 ms and 324 KiB. Phase 9 historically scored 85.5 with 390–720 ms TBT. Rerunning even the older code produced 450 ms median TBT. That makes a simple code-only explanation untenable. The comparable median increased a further 140 ms in Phase 9 and then fell 150 ms in the final candidate. Its median CPU benchmark of 922 also exceeded Phase 9’s 850. A three-run sample cannot separate timing variability from a real regression.

In the first Phase 10 build, run two, Lighthouse attributed long tasks of about 489 ms to the document and 370 ms to a framework chunk. The trace includes a 140.6 ms layout involving 178 dirty objects, compared with 134.8 ms and 194 objects in Phase 9 run one. The initial layout and font replacement, framework evaluation and React startup occur close together. Script parsing, hydration and React commits cannot be given independent causal shares from these traces. The corrected build’s second run still had a 488 ms document task, a 361 ms JS chunk task and a 121.9 ms layout with 180 dirty objects. Relative to Phase 9, final median script evaluation fell about 2 ms and layout fell 21 ms. These event totals alone do not explain the much larger simulated blocking time difference.

Script transfer was roughly 153,279, 156,271 and 156,396 bytes across the three builds. Header and static metadata changes add no recurring client task. Mobile LCP was the responsive phone.webp portrait. Decode totals were close and the initial mobile trace did not download the Three.js renderer. Removing the signature portrait would target the wrong bottleneck.

## Changes retained

- Grouped 36 topographic paths into three and 48 terrain strokes into two. Initial HTML fell from 95,133 to 82,350 bytes and path elements from 180 to 101. Compressed transfer still rounded to 329 KiB.
- Kept framework navigation for application routes and used native links only for external destinations. Native fragment links disrupted Back navigation in both test environments, so the final revision restores framework handling for fragments. Limited pointer handling to active states and avoided redundant synchronization outside the viewport.
- Kept the responsive image and conditional desktop scene. The scene defers startup, limits pixel ratio to 1.5 and redraws on input, resize or recovery. Scroll state only changes at the navigation threshold. Idle continuous animation and resize polling were not supported as causes by this review.

## Release recommendation

Preserve the functionality and rehearse locally. Before accepting the residual delay, repeat interleaved runs on an idle target machine with identical browser restarts. Record a slow-device interaction during startup and use a React profiling build separately to isolate commits. Test a smaller initial client boundary for the below-fold demo against keyboard, immediate interaction and no-script navigation. Keep this experiment separate from the candidate. After approval, repeat against HTTPS with cold and warm caches. No field measurements or hosting performance are implied.
