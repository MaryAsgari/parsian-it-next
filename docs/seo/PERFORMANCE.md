# Performance (PageSpeed Insights)

## 2026-12-17: /fa/ home page, mobile (Lighthouse 13.8, emulated Moto G Power, slow 4G)

| Metric | Value |
|---|---|
| Performance score | 92 |
| Accessibility / Best practices / SEO | 96 / 96 / 100 |
| FCP | 1.2 s |
| LCP | 1.2 s |
| TBT | 210 ms |
| CLS | 0 |
| Speed Index | 5.7 s |

Field data (CrUX): none yet ("No Data"), because traffic is below the threshold.

## Opportunities PSI listed (lab, estimates)
- Render-blocking requests: about 250 ms.
- Cache lifetimes: about 190 KiB. Fixing this needs server or CDN cache headers. It is an infrastructure change, so it waits for owner approval.
- Unused JavaScript: about 79 KiB. Unused CSS: about 24 KiB. Legacy JavaScript: about 22 KiB.
- Main-thread work: 3.4 s, with 6 long tasks. There are 8 non-composited animations, mostly the hero and marquee motion. These animations explain the high Speed Index.
- Some images lack explicit width and height.
- Accessibility: some contrast failures, and heading levels are skipped in places.

## Next
- Re-run when the PSI API quota allows (the anonymous API returned 429 from the cloud environment), or use pagespeed.web.dev.
- Candidates that need no infrastructure changes:
  - Set width and height on the images that lack them.
  - Lazy-start the hero and marquee animations.

## 2026-12-20 follow-up (local Lighthouse 12, mobile, container CPU)
- The container is much slower than PSI's machines (local score 66 vs PSI 92), so use it only to find issues, not to report scores.
- Unsized images: only the footer Zibal trust badge (third-party image; its size is not known from here). All other images are `next/image` with `fill` or have explicit CSS width and height. CLS is 0, so no fix is needed for layout shift.
- Unused JS (~79 KiB) is in shared framework chunks; render-blocking CSS is the single global stylesheet (~40 KiB). Neither has a safe quick fix without splitting the global CSS or removing site-wide motion, which changes the design.
- The 8 non-composited animations are the scroll-reveal headings (h2) on the home page.
- Decision: no performance code changes now. Revisit when CrUX field data exists or if PSI mobile drops below 90.
