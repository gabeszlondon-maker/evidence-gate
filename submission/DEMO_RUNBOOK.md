# Demo Runbook

## Full two-minute run

| Time | Action | Expected exact UI text / proof |
|---|---|---|
| 0:00 | Open `[PUBLIC DEMO URL]` | `Review required`; `Sample project`; authentic fixture disclosure after replacement |
| 0:05 | Select **Reset sample** | Toast: `Sample project reset. No history from the prior run remains in this session.` |
| 0:12 | Point to three evidence cards | Legacy note, current manual, current controller; exact rights/provenance labels |
| 0:20 | Select **Analyze current evidence** | Progress: `Reading sources…`, `Aligning claims…`, `Checking decision risk…` |
| 0:32 | Wait for live response | Run record: `Live GPT-5.6 analysis`; `evidence-analysis.v1`; `gpt-5.6-luna` |
| 0:42 | Point to gate | `Unsafe to proceed`; `Blocked by rule 3`; model claims remain `AI-extracted candidate` |
| 0:55 | Open each source | Exact excerpt and locator; authentic provenance label |
| 1:05 | Select **Add validation evidence** | `Validation required`; objective, device, terminals, states, metadata, stop conditions |
| 1:15 | First submit with one required field absent | Error names missing field; red gate remains visible; project state unchanged |
| 1:25 | Restore authentic metadata and confirm attestation | `I performed or verified this measurement…` |
| 1:35 | Select **Accept evidence & re-evaluate** | `Applying deterministic rules…`; then `Safe to proceed` |
| 1:46 | Point to before/after and legacy row | `Project truth updated`; `Old instruction superseded for this decision` |
| 1:55 | Open citations and audit | Three source citations; `brief allow list passed`; scoped supersession event |
| 2:00 | End or reset | `Reset sample` returns to `Review required` |

Before authentic replacement, the initial screen and every captured screenshot must say **Reconstructed demo fixture — authentic evidence replacement pending.** After replacement, remove that warning only when the validator passes and the manifest accurately describes all assets.

## Reopening check — QA only

Use the deterministic test `new material evidence reopens an already resolved decision`. The current judge UI does not expose a P0 control for injecting new material evidence; do not add one for the video. Show `09_reopened_case.png` or the test result only with an accurate caption.

## Emergency 60-second demo

- 0:00–0:08: problem and decision.
- 0:08–0:20: reset and live analysis.
- 0:20–0:32: Unsafe banner, candidate labels, deterministic rule.
- 0:32–0:45: authentic measurement and attestation.
- 0:45–0:55: Safe banner, scoped supersession, citations.
- 0:55–1:00: audit and closing line.

## Offline fallback demo

1. Disconnect/disable the live route only if the network is actually unavailable.
2. Select analysis; show the run record **Prepared analysis fallback — not a live API response**.
3. Say: “This is a saved structured replay for continuity; it is not a live model call.”
4. Continue through deterministic blocking and attestation.
5. Do not claim GPT-5.6 availability, current model behavior, or live multimodal extraction from this run.

Target offline runtime: 75 seconds. Restore live operation before judging.
