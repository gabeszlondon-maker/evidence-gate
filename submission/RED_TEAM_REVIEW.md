# Final Red-Team Review

Review date: 2026-07-19. Scope: frozen P0, submission material, deployment preparation, and demo reliability. No product feature was added.

## Findings and safe repairs

| Perspective | Risk | Disposition |
|---|---|---|
| Technical judge | Candidate analysis, rule decisions, and human attestations could blur together | README, judge guide, diagrams, and UI disclosure now name all three authority layers explicitly |
| Safety engineer | A green state could be read as certification | Security and limitations documents state that the system is decision support, not certification; model output cannot set VERIFIED or SAFE |
| Product-design judge | A reconstructed fixture could look like authentic evidence | Exact visible fixture warning added to every captured P0 state; authentic evidence remains mechanically blocked by the validator |
| Adversarial user | Prompt/model content could attempt to approve its own claim | Deterministic allow-list, context, attestation, and contradiction rules remain the only state-transition authority |
| Compliance reviewer | Draft URLs, feedback ID, final name, or physical evidence could be presented as complete | Submission check reports each unresolved value as `NEEDS_USER_INPUT`; drafts do not claim deployment or feedback completion |

## Remaining risks

- Authentic physical evidence, measurement values, rights, provenance, and citations do not yet exist and must be captured tomorrow.
- The reopening event is covered by deterministic tests but has no standalone interactive P0 control. The provided proof image is explicitly labelled as test proof, not as an app screen.
- The live demo depends on OpenAI API availability. The prepared-analysis route is visibly labelled fallback and never impersonates a live response.
- The judge fixture has no authentication and keeps state in memory. It is unsuitable for sensitive or multi-tenant use.
- Public deployment, public repository, final product name, video URL, and authentic feedback Session ID remain Tuesday user actions.
- The current UI still uses the temporary working name until the final name is selected.

## Demo failure controls

- Reset before every take and verify the fixture warning.
- Confirm `/api/health`, API availability, and live-model badge before recording.
- Keep the offline fallback runbook ready and show its fallback label if used.
- Do not record or publish any serial number, person, location, credential, or rights-restricted page.
- If any state transition differs from the runbook, stop, reset, and retake rather than narrating around it.

## Conclusion

Software P0 remains frozen and deterministic tests cover the critical authority boundaries. The build is submission-prepared, but it is not evidence-complete or publicly deployed. Those gaps are deliberately visible and cannot be cleared by model output.
