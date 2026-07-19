# Rename Impact Report: Evidence Gate

Prepared before applying the final competition identity on 2026-07-19.

## Approved identity mapping

| Context | Before | After |
|---|---|---|
| Generic software product | Terelia Garden Project or `[FINAL PRODUCT NAME]` | Evidence Gate |
| Product tagline | Earlier working copy | AI finds the conflict. Evidence unlocks the action. |
| Demonstration project | Terelia Garden Project / Valve 1 | Terelia Garden / Valve 1 |
| Use case | Wrong Wire | Wrong Wire, unchanged |
| Package/service slug | `terelia-garden-project` | `evidence-gate` |
| Generated archive prefix | `Terelia-Garden-Project-` | `Evidence-Gate-` |

## UI locations

- `public/index.html`: browser title, product header/accessible label, footer identity, judge-guide wording, and demo-project eyebrow.
- `lib/fixture.js`: project display name only; fixture ID and rule inputs remain unchanged.
- `server.js`: health/service metadata only.

## Package, configuration, and automation

- `package.json`: package name and description.
- `render.yaml`: service name/slug.
- `scripts/submission-check.js`: final-name placeholder check and expected archive names.
- `scripts/create-submission-archives.ps1`: generated archive names.
- `LICENSE`: project attribution label; ownership and license text otherwise unchanged.

## Primary documentation

- `README.md`, `docs/architecture.md`, `docs/safety-boundaries.md`.
- `REPOSITORY_SETUP.md`, `SECURITY.md`, deployment instructions where the generic product is named.

## Submission documentation

- `submission/README.md`, `JUDGE_GUIDE.md`, `DEVPOST_SUBMISSION_DRAFT.md`, `VIDEO_SCRIPT.md`, `VIDEO_RECORDING_CHECKLIST.md`, `FINAL_QA_CHECKLIST.md`, `SUBMISSION_CHECKLIST.md`, `TUESDAY_FINALIZATION.md`, architecture diagrams, and generated QA reports.
- All `[FINAL PRODUCT NAME]` placeholders become `Evidence Gate`.
- Terelia Garden remains where it names the real demonstration project or Valve 1 scenario.

## Strategy/reference documents

- Public-facing material in `outputs/docs/` is updated where it uses the working name as the generic product identity.
- Historical implementation reasoning is preserved; no claims, scores, or decision rules are rewritten.

## Generated artifacts

- Production build contents are rebuilt.
- Source, production, submission-materials, handoff, evidence-free-source, and deployable-production archives use the `Evidence-Gate-` prefix.
- Prior generated archives are removed from the public output set after new archives pass secret/name/path inspection.

## Explicitly unchanged

- Wrong Wire scenario, fixture ID, evidence IDs, API schema, state names, deterministic rules, test assertions, and evidence-folder paths.
- `Terelia Garden` references that clearly identify the demonstration project.
- Authentic evidence fields remain empty; no measurements, provenance, rights, citations, feedback ID, URLs, or deployment success are invented.

## Verification gates

1. No retired-name references.
2. No generic use of the old working product identity.
3. `Evidence Gate` appears consistently in UI, documentation, metadata, configuration, reports, and archives.
4. `Terelia Garden` appears only as demonstration-project context.
5. Deterministic tests and production build remain passing.
