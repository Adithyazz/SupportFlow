# SupportFlow – Lighthouse Performance Report

## Test summary

| Item | Result |
|---|---|
| Test date | 2 December 2026 |
| Application | SupportFlow |
| Test URL | `http://localhost:4173/` |
| Build context | Vite production build served locally with the preview server |
| Lighthouse mode | Navigation |
| Report type | Local production-build baseline (not a hosted deployment audit) |

## Lighthouse category scores

| Category | Score |
|---|---:|
| Performance | **95** |
| Accessibility | **94** |
| Best Practices | **96** |
| SEO | **91** |

## Performance metrics

| Metric | Measured value | Assessment |
|---|---:|---|
| First Contentful Paint (FCP) | **1.7 s** | Good |
| Largest Contentful Paint (LCP) | **2.8 s** | Needs improvement |
| Total Blocking Time (TBT) | **0 ms** | Good |
| Cumulative Layout Shift (CLS) | **0.005** | Good |
| Speed Index | **1.7 s** | Good |

LCP is the main metric to investigate in a future optimization pass. The other recorded performance metrics are in the good range. Do not claim that every metric passed the recommended threshold: LCP at 2.8 seconds is above the 2.5-second “good” threshold.

## Evidence

- [Lighthouse category scores](evidence/lighthouse-scores-2026-12-02.webp)
- [Lighthouse performance metrics](evidence/lighthouse-metrics-2026-12-02.webp)

## Notes and limitations

- These results were captured from the locally served Vite production build at `localhost:4173`; they are not evidence of a publicly hosted deployment.
- Lighthouse results can vary between runs because of machine load, browser conditions, and network settings. Treat this as a dated baseline, not a guaranteed score.
- Keep the screenshots with this report so the recorded values can be verified.
- A future optimization pass should focus on identifying the Largest Contentful Paint element and reducing its load/render time, then rerun Lighthouse under the same conditions for comparison.
