# Monday — Authentic Evidence and Rebuild Only

Estimated focused time: **3–4 hours**, assuming the controller, meter, source note, manual excerpt, and rights decisions are available before starting.

1. Use the phone-friendly `EVIDENCE_CAPTURE_FORM.md`; capture controller identity/revision and both required terminal states.
2. Export the legacy note and manual excerpt with exact page/section locators.
3. Confirm rights, owner, redaction, device, terminals, meter mode, unit, conditions, timestamps, and actor.
4. Complete decision, provenance manifest, citations, measurement metadata, and attestation from observed facts only.
5. Copy files using `EVIDENCE_REPLACEMENT_CHECKLIST.md`; do not change rules or product behavior.
6. Run `npm run validate:evidence` until it passes with zero issues.
7. Run the live Wrong Wire workflow twice; confirm live GPT-5.6 candidate analysis, deterministic block, attestation, safe state, scoped supersession, audit trail, and reset.
8. Save one successful authentic-evidence structured analysis as the explicitly labelled prepared fallback.
9. Run `npm test`, `npm run build`, and `npm run submission:check`.
10. Redeploy the evidence-only update, smoke-test the existing public URL, and capture final evidence-based screenshots.

Stop if any rights, device identity, terminal, operating state, value, unit, uncertainty, or provenance field remains ambiguous. Do not substitute a guessed value to meet the schedule.
