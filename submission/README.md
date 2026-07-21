# Evidence Gate

> An evidence gate that stops obsolete hardware instructions from becoming physical mistakes.

**Tagline:** AI finds the conflict. Evidence unlocks the action.  
**Demonstration project:** Terelia Garden · Wrong Wire  
**Competition category:** Work and Productivity  
**Status:** Authentic evidence integrated and production workflow manually verified on the live Render deployment.

## Final production state

- Final production commit: `322bba49fc28a836b2c3436a5057afe49570d065`
- Tests: **21/21 PASS**
- Post-live evidence validator: **PASS**
- Production build: **PASS — 42 files**
- Production URL: <https://evidence-gate.onrender.com>
- Render deployment: **Live**
- Manual production workflow QA: **PASS**
- Legacy source localization/source-modal QA: **PASS**
- The OpenAI workflow was not rerun for the localization-only release.
- The legacy PDF and its SHA-256 remain unchanged.
- Prepared analysis, citations, evidence classifications, and workflow logic remain unchanged.

The T16M actuator-cycle firmware remains a **CONTROLLED RECONSTRUCTION**. It is not a byte-identical historical recovery and is not physically validated pilot firmware.

## One-sentence explanation

Evidence Gate turns mixed project artifacts into cited candidate claims, blocks a hardware decision when current evidence conflicts or is incomplete, and unlocks a scoped instruction only after deterministic rules accept human-attested evidence.

## Problem

Hardware prototypes change faster than their notes, chats, manuals, and photos. An instruction that was correct for last week's controller can remain in the team's context after the physical system changes. A fluent model can make old and current sources sound equally convincing. In physical work, a plausible wrong instruction can create rework, damage, or unsafe action.

## The Wrong Wire scenario

The demo asks one question: **Can we approve today's Valve 1 wiring instruction?** A legacy ESP32 relay note describes one power path. The current T16M documentation and controller identity describe a different device context. GPT-5.6 extracts candidate claims and exact source locators. Application rules detect an unresolved high-risk context mismatch and set **Unsafe to proceed**. The system requests an OUT1-to-COM measurement. Only after a person confirms the device, terminals, operating state, reading, unit, actor, and time can the rule engine resolve the case, scope the old note as superseded, and expose a cited current instruction.

The repository contains the attested T16M physical observations, their measurement metadata and provenance, the original legacy ESP32-C3 source export, and a rights-clean current-source summary. The controlled actuator-cycle firmware limitation remains explicit.

## Complete workflow

1. Reset the isolated sample session.
2. Review the legacy note, current manual excerpt, and controller identity evidence.
3. Run live server-side `gpt-5.6-luna` structured analysis.
4. Store model output as **candidate / unverified** claims only.
5. Apply deterministic context, risk, and evidence-sufficiency rules.
6. Keep the decision **Unsafe to proceed** while a material conflict or required validation remains open.
7. Submit the requested physical observation and complete human attestation.
8. Accept or reject the observation using deterministic metadata and context checks.
9. Record scoped supersession without erasing the legacy source.
10. Validate every final statement against an evidence allow-list.
11. Show **Safe to proceed**, cited current guidance, and an append-only audit trail.
12. Reopen the decision if new material evidence arrives.

## Three authority layers

| Layer | May do | May not do |
|---|---|---|
| GPT-5.6 candidate analysis | Extract claims, align context, propose relations, explain possible consequence, identify missing proof | Set `VERIFIED`, set `SAFE`, invent a measurement, silently supersede evidence |
| Deterministic application rules | Block high-risk decisions, validate required metadata, scope supersession, enforce citation allow-list, reopen on new evidence | Interpret arbitrary prose as physical truth |
| Human evidence and attestation | Supply physical observations and confirm provenance and conditions | Bypass missing required fields or incompatible device context |

## Technical architecture

The dependency-light Node.js server serves the workspace and a same-origin API. It loads `OPENAI_API_KEY` only server-side, calls the Responses API with a strict JSON Schema, validates known evidence IDs, stores candidate claims, and passes them to a deterministic state engine. Session state is isolated by an HTTP-only cookie. API failures are non-mutating.

```text
Evidence packet → GPT-5.6 structured candidates → schema validation
                                                   ↓
Human attestation → deterministic state engine → citation allow-list
                                                   ↓
                                      cited instruction + audit trail
```

See `ARCHITECTURE_OVERVIEW.md` and `SECURITY_AND_TRUST_MODEL.md`.

## GPT-5.6

The normal runtime uses `gpt-5.6-luna` through the Responses API for normalized claim extraction, context alignment, candidate conflict analysis, missing-evidence identification, and cited explanation. The returned model ID, schema version, run time, and mode are recorded. Structured output is rejected if it references unknown evidence or omits source excerpts or locators.

## Codex

Codex helped translate the jury-first strategy into the evidence schema, deterministic authority boundary, state engine, server integration, accessible three-state interface, adversarial tests, evidence validator, security scans, production packaging, and submission materials. `CODEX_USAGE_SUMMARY.md` contains concrete implementation examples without claiming fabricated commits or feedback identifiers.

## Deterministic evidence gate

- No AI promotion: model claims begin unverified.
- High-risk unresolved conflict or context mismatch blocks the decision.
- Missing device, terminals, state, value, unit, actor, time, or confirmation keeps validation open.
- A legacy claim cannot silently override current context-matched evidence.
- Supersession records old claim, new evidence, actor/rule, reason, and decision scope.
- Every final citation must map to an allowed claim and known locator.
- New material evidence reopens a resolved decision.
- API, schema, or parsing failure leaves the last valid state unchanged.

## Why the model cannot certify truth

Language-model output is an interpretation of supplied data, not a physical observation. Image reading can be wrong, documents can be stale, and prompt-injection text can be embedded in evidence. The application therefore treats model output as a proposal. Physical evidence becomes accepted only through complete, context-matched human attestation and deterministic transition rules.

## Fallback behavior

If live analysis times out, fails schema validation, or is unavailable, the UI may load a saved structured replay labelled **Prepared analysis fallback — not a live API response**. Fallback data remains candidate-only and cannot bypass the gate. The hosted normal path must be live before submission.

## Installation

Requirements: Node.js 20 or later. The application has no runtime package dependencies.

```bash
cp .env.example .env.local
# Add OPENAI_API_KEY to .env.local. Never commit it.
npm test
npm start
```

Open `http://127.0.0.1:4173`.

## Environment

| Variable | Required | Notes |
|---|---|---|
| `OPENAI_API_KEY` | Yes for live analysis | Server-only encrypted host variable; never `NEXT_PUBLIC_` |
| `OPENAI_MODEL` | Recommended | `gpt-5.6-luna` |
| `PORT` | Host-provided | Defaults to `4173` locally |

## Evidence validation

```bash
npm run validate:evidence
```

The validator reports missing evidence, remaining placeholder markers, missing provenance, missing citations, incomplete measurement metadata, and invalid post-live analysis provenance. The final post-live run passes with zero issues.

## Tests and build

```bash
npm test
npm run build
npm run submission:check
```

Twenty-one deterministic scenarios cover blocking, no AI promotion, missing metadata, wrong device, complete attestation, compatible wording, live-shaped noncanonical claim IDs, adversarial evidence, unknown evidence IDs, reopening, reset, validation phases, the bilingual legacy-source modal, and clean attestation-form state after reset.

## Deployment

Production is live on Render at <https://evidence-gate.onrender.com> from commit `322bba49fc28a836b2c3436a5057afe49570d065`. Build with `npm run build`; start with `cd dist && node server.js`; health check `/api/health`. Configure secrets in the host, never in the archive. See `DEPLOYMENT_GUIDE.md`.

## Security

The server uses same-origin APIs, HTTP-only session cookies, CSP, security headers, request-size limits, rate limiting, no-store API responses, known-evidence validation, and secret scans. Public evidence must be rights-cleared and redacted. The prototype stores session state in memory and is intended for a single-instance judge fixture.

## Demo reset

Choose **Reset case**. The endpoint restores the canonical evidence case only for the current session and records a fresh reset event. No confirmation is required because judge sessions are disposable.

## Current limitations

- Decision-support prototype, not certified safety or engineering approval.
- One focused decision and one evidence case.
- Human attestation can still be wrong.
- Model extraction can miss or overstate relations.
- In-memory state is not a production database.
- The actuator-cycle firmware is a controlled reconstruction, not byte-identical historical firmware or physically validated pilot firmware.
- `safe_to_proceed` is a scoped deterministic workflow state, not certified physical safety or engineering approval.

## Competition disclosure

Application code was created after the strategy phase during the competition period. Earlier workspace content consisted of jury-first strategy documents. No fake Git history, user-adoption claim, or safety certification is included. Production and QA claims in this guide are limited to the verified final state recorded above.

## Evidence record status

The required legacy note, current-source summary, controller photo, off/on measurement images, decision record, provenance manifest, citations, measurement metadata, attestation, and live-derived prepared fallback are present. The legacy source remains scoped as `LEGACY_EVIDENCE` and `SUPERSEDED` only for the T16M Valve One decision.
