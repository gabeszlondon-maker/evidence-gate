# Visual Browser QA Report

Date: 2026-07-19. Product functionality and deterministic rules remained frozen.

## Result

**Local reconstructed-fixture QA: PASS. Public QA: BLOCKED_AUTH until GitHub and Render sign-in.**

The exact-width layout checks found no horizontal scrolling and no elements clipped by hidden/scroll overflow. The configured local server preserved state and showed a retry path when the external model request could not complete in the restricted environment. A separate production build without a key completed the entire explicitly labelled prepared-fallback workflow in 0.9 seconds.

## Viewports

| Viewport | Horizontal overflow | Clipped elements | Reset visible | Warning visible | Result |
|---|---:|---:|---:|---:|---|
| 1440×900 desktop | no | 0 | yes | yes | PASS |
| 1280×720 recording | no | 0 | yes | yes | PASS |
| 768×1024 tablet | no | 0 | yes | yes | PASS |
| 390×844 mobile sanity | no | 0 | yes | yes | PASS |

Exact responsive geometry was measured in-browser. The temporary viewport override produced a known capture-surface scaling artifact, so distorted diagnostic images were moved into ignored `work/` and are not submission assets. Accurate screenshots were captured after returning to the verified 1280×720 recording viewport.

## State and trust checks

- Identity: `Evidence Gate` in product chrome; `Terelia Garden · Valve 1` only in demonstration context.
- Required disclosure: `Reconstructed demo fixture — authentic evidence replacement pending.` visible in every state.
- Candidate versus verified: candidate cards say `AI-extracted candidate`; safe state requires accepted attestation and deterministic re-evaluation.
- Unsafe/safe contrast: red and green treatments also include icons, headings, proof labels, and state text, so meaning is not color-only.
- Reset: visible in the top bar at every tested width and restores `Review required`.
- Citations: current instruction exposes three readable, allow-listed citation controls.
- Audit: dialog headings, rule actor, event detail, and timestamps are readable.
- Loading: button changes from `Reading sources…` through named checking steps.
- Model failure: leaves project state unchanged and exposes retry; the offline path says `Prepared analysis fallback — not a live API response`.
- Authenticity: reconstructed evidence remains named as reconstructed/illustrative; no physical artifact is represented as authentic.
- Name scan: no retired-name or stale generic working-name reference outside the historical rename-impact report.

## Screenshots

- `assets/visual-qa/qa-1280x720-recording.png` — initial recording viewport.
- `assets/visual-qa/qa-1280x720-offline-fallback.png` — unsafe state with explicit fallback label.
- `assets/visual-qa/qa-1280x720-safe-fallback.png` — reconstructed safe state with fallback label and disclosure.
- `assets/visual-qa/qa-1280x720-reset.png` — reset state.
- `assets/screenshots/01_initial_review.png` through `10_reset_demo.png` — refreshed Evidence Gate submission captures.

## Public checks still required after authentication

1. Verify `/api/health` and encrypted server-side key detection.
2. Run a live GPT-5.6 request and confirm the live badge.
3. Complete Wrong Wire, audit, reset, fresh/private-window, and mobile-width checks at the public URL.
4. Scan public HTML/JS and network responses for secret exposure.

No public URL or deployment success is claimed before those steps pass.
