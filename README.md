# Evidence Gate

> Stop obsolete instructions from becoming real-world mistakes.

**AI finds the conflict. Evidence unlocks the action.**

Evidence Gate turns mixed project artifacts into cited candidate claims, blocks a hardware decision when current evidence conflicts or is incomplete, and unlocks a scoped instruction only after deterministic rules accept complete, human-attested evidence.

**Live application:** [evidence-gate.onrender.com](https://evidence-gate.onrender.com)

**Category:** Work and Productivity

**Demonstration case:** Terelia Garden · Wrong Wire

## Verified production state

- Authentic KinCony T16M evidence is integrated with measurement metadata, provenance, citations, and attestation.
- **19/19 deterministic tests passed.**
- The post-live evidence validator passed.
- The production build passed with **42 files**.
- The Render deployment is live.
- Manual production workflow QA passed.
- The legacy-source localization modal passed production QA: the original Hungarian excerpt is preserved and displayed with its English translation.
- Final application commit: `322bba49fc28a836b2c3436a5057afe49570d065`.

The T16M actuator-cycle firmware remains a **CONTROLLED RECONSTRUCTION**. It is not a byte-identical historical recovery and is not physically validated pilot firmware.

`safe_to_proceed` is a scoped deterministic workflow state for this evidence case. It is not a physical-safety certification, engineering approval, or model-generated verdict.

## Judge quick test

The current authentic case can be reviewed in about two minutes:

1. Open the [live application](https://evidence-gate.onrender.com) and select **Reset case**.
2. Confirm the initial state is **Review required** and the **Mixed-source case record** disclosure is visible.
3. Select **Analyze current evidence →**.
4. Confirm the run record says **Live GPT-5.6 analysis** and the deterministic result is **Unsafe to proceed** with a **High risk** conflict.
5. Inspect the **Legacy ESP32-C3 Super Mini prototype** and **KinCony T16M** sources. In the legacy modal, confirm the original Hungarian excerpt appears in italics and quotation marks, with the normal-weight English translation immediately below it.
6. Review **Origin of the conflict** and confirm that the legacy instruction belongs to a different controller context and cannot be automatically reused.
7. Select **Add validation evidence →**. Review the authentic T16M measurement candidate and its device, terminals, operating state, value, unit, actor, and time.
8. Complete the explicit human confirmation and select **Accept evidence & re-evaluate**.
9. Confirm **Safe to proceed**, open the allow-listed source citations, verify that the old instruction is superseded only for this decision, and select **View audit trail**.
10. Select **Reset case** and confirm the session returns to **Review required**.

The prepared-analysis fallback remains available only as a clearly labelled failure mode. It must not be described as a live API response.

## The Wrong Wire case

The demo asks: **Can we approve today's Valve 1 wiring instruction?**

A legacy ESP32-C3 relay instruction and the current KinCony T16M evidence refer to different controller architectures. GPT-5.6 extracts cited candidate claims and identifies the context-sensitive conflict. Deterministic application rules keep the decision blocked while the conflict or required physical validation remains unresolved.

The evidence record now contains the original legacy export, a rights-clean current-source summary, the current controller image, authentic OUT1-to-COM observations for the commanded-off and commanded-on states, measurement metadata, provenance, citations, human attestation, and the scoped decision record. The legacy source remains visible as `LEGACY_EVIDENCE` and is `SUPERSEDED` only for the T16M Valve One decision.

See the [case record](sample-data/terelia-valve-1/README.md), [evidence manifest](sample-data/terelia-valve-1/evidence/provenance/evidence-manifest.json), [citation record](sample-data/terelia-valve-1/evidence/provenance/citations.json), and [measurement metadata](sample-data/terelia-valve-1/evidence/measurement/measurement-metadata.json).

## Who has authority

### GPT-5.6

GPT-5.6 performs the hard-to-code language work: it extracts normalized claims, preserves source excerpts and locators, aligns device context, proposes conflict relations, explains possible consequences, and identifies missing proof. Its output is always a candidate analysis. It cannot set `VERIFIED`, `SAFE`, or `safe_to_proceed`.

### Deterministic application checks

Application code—not model confidence—controls:

- high-risk blocking;
- known-evidence and schema validation;
- required measurement metadata and context checks;
- complete-attestation acceptance;
- scoped supersession of the legacy instruction;
- the final citation allow-list;
- reopening after new material evidence.

An API, schema, or parsing failure cannot promote evidence or advance the last valid workflow state.

### Human attestation

A person must confirm the current device, terminals, commanded state, observed value, unit, actor, timestamp, conditions, and explicit confirmation. Attestation creates an accountable evidence record, but it does not make the person infallible and does not independently prove physical safety.

### Human product and safety decisions

Humans retained the decisions that matter: the scoped use case, evidence requirements, risk boundary, attestation contract, supersession scope, acceptable citations, UI disclosures, and the rule that model output can never certify itself. No model was allowed to approve the physical wiring or turn a candidate claim into verified evidence.

## Codex and the build

Codex accelerated implementation by translating the evidence-gate concept into schemas, deterministic rules, server endpoints, the three-state interface, the GPT-5.6 Responses API integration, adversarial regression tests, evidence validation, security checks, production packaging, and submission documentation. It also helped diagnose and strengthen a context-sensitive rule boundary found during live evaluation.

Codex accelerated engineering and testing; it did not replace human judgment about product scope, authentic measurements, provenance, attestation, or physical safety. See the [Codex build story](docs/codex-build-story.md) and [GPT-5.6 integration notes](docs/gpt-5.6-usage.md).

## Architecture

```text
Evidence packet → GPT-5.6 structured candidates → schema validation
                                                   ↓
Human attestation → deterministic state engine → citation allow-list
                                                   ↓
                                      cited instruction + audit trail
```

The Node.js server loads `OPENAI_API_KEY` only on the server, calls the Responses API with a strict JSON Schema, validates known evidence IDs, and passes candidate claims to the deterministic state engine. Browser sessions are isolated with an HTTP-only cookie. The fallback is explicitly labelled and keeps model claims unverified.

Read the [architecture](docs/architecture.md), [safety boundaries](docs/safety-boundaries.md), [evaluation results](docs/eval-results.md), and [complete evidence workflow guide](submission/README.md).

## Local setup

Requirements: Node.js 20 or later. The application has no runtime package dependencies.

```bash
cp .env.example .env.local
# Add OPENAI_API_KEY only to .env.local. Never commit it.
npm start
```

Open `http://127.0.0.1:4173`.

If OpenAI is unavailable, the application may use the explicitly labelled prepared-analysis fallback without allowing it to change deterministic authority.

### Environment variables

| Variable | Required | Purpose |
|---|---|---|
| `OPENAI_API_KEY` | For live analysis | Server-side OpenAI project credential |
| `OPENAI_MODEL` | Optional | Defaults to `gpt-5.6-luna`; no silent older-model substitution |
| `PORT` | Optional | Defaults to `4173` |

Never expose the credential through client-side code or a `NEXT_PUBLIC_` variable. Configure it as an encrypted hosting-platform environment variable; do not deploy `.env.local`.

## Validation, tests, and build

```bash
npm run validate:evidence
npm test
npm run build
```

The verified final run passed the post-live evidence validator, all 19 deterministic tests, and the 42-file production build. The test suite covers blocking, the no-AI-promotion boundary, incomplete and incompatible evidence, complete attestation, adversarial inputs, reopening, reset, validator phases, and the bilingual legacy-source modal.

## API surface

| Method | Route | Purpose |
|---|---|---|
| `GET` | `/api/health` | Configuration-safe health status |
| `GET` | `/api/project-state` | Current derived decision state |
| `POST` | `/api/demo/reset` | Restore the canonical evidence case for the current session |
| `POST` | `/api/analysis-runs` | Run strict live analysis or a labelled fallback |
| `POST` | `/api/attestations` | Validate provenance and apply deterministic rules |
| `GET` | `/api/brief` | Return the citation-validated instruction only |

Public endpoints use request-size limits, rate limiting, security headers, no-store API responses, and a restrictive Content Security Policy. See [SECURITY.md](SECURITY.md).

## Limitations

- Evidence Gate is a decision-support prototype, not certified safety or engineering approval.
- It implements one focused decision and one evidence case.
- Human attestation can be wrong; the application records provenance but cannot independently observe physical reality.
- Model extraction can miss or overstate a relationship.
- Session state is held in memory rather than a production database.
- The actuator-cycle firmware is a controlled reconstruction, not byte-identical historical firmware or physically validated pilot firmware.
- `safe_to_proceed` means only that this workflow's deterministic evidence requirements passed for the scoped decision.

## License

Application code is available under the [MIT License](LICENSE). Evidence and supporting source material retain their documented provenance and rights constraints.
