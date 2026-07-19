# Judge Guide — Evidence Gate

**Evaluation time:** 3–5 minutes  
**Demo URL:** `[PUBLIC DEMO URL]`  
**Working repository:** `[REPOSITORY URL]`

## Fastest understanding

This is not a chat assistant. GPT-5.6 proposes cited candidate claims; deterministic rules decide whether work must stop; a human supplies and attests physical evidence before a scoped instruction becomes available.

## Local setup

```bash
npm test && npm start
```

Open `http://127.0.0.1:4173`.

## Exact demo sequence

1. Select **Reset sample**.
2. Confirm **Review required** and the visible reconstructed-fixture disclosure.
3. Select **Analyze current evidence**.
4. Observe the run record: **Live GPT-5.6 analysis** and model `gpt-5.6-luna`.
5. Confirm **Unsafe to proceed** and inspect the legacy and current source excerpts.
6. Select **Add validation evidence**.
7. Review the candidate observation; complete the attestation; select **Accept evidence & re-evaluate**.
8. Confirm **Safe to proceed**, three allow-listed citations, scoped legacy status, and the audit trail.
9. Select **Reset sample** to prove session-local repeatability.

## Expected transitions

`review_required → unsafe_to_proceed → validated_evidence → resolved → safe_to_proceed → review_required after reset/new evidence`

GPT-5.6 performs extraction and candidate analysis. Deterministic code performs blocking, attestation validation, supersession, citation validation, and reopening. The human must provide device identity, terminals, state, value, unit, actor, timestamp, conditions, and explicit confirmation.

## What to observe

- Model claims always say candidate/unverified.
- Red state names the rule, consequence, missing proof, and exact next action.
- Missing metadata does not change the state.
- The old note remains visible but is superseded only for the current decision.
- The final instruction cites only allowed current evidence.

## Fallback

If OpenAI is unavailable, choose the saved replay only when the UI labels it **Prepared analysis fallback — not a live API response**. It must never be described as live. Expected end-to-end runtime is under two minutes after page load.

## Troubleshooting

- `/api/health` must return HTTP 200.
- If analysis fails, retry once; confirm state did not change.
- If the fallback appears during judging, verify host billing/network/model access before claiming live behavior.
- Reset if a previous session is already resolved.
