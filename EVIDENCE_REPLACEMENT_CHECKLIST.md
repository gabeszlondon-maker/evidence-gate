# Authentic Evidence Replacement Checklist

**Product freeze:** P0 functionality is frozen. Tomorrow's work is a data, provenance, citation, and copy replacement only. Do not change deterministic rules, state transitions, API boundaries, or interface behavior.

## Current placeholder inventory and final destinations

All destinations are relative to the repository root.

| Evidence role | Placeholder currently used | Final replacement path | Required format | Preferred dimensions / quality | Required metadata |
|---|---|---|---|---|---|
| Legacy ESP32 wiring note | `lib/fixture.js` (`preparedAnalysis` and `ev-legacy-note`) | `sample-data/terelia-valve-1/evidence/legacy/legacy-esp32-note.pdf` | One PDF containing only the rights-cleared note or excerpt | 300 DPI scan; crop to relevant page; text readable at 100%; under 5 MB | `ev-legacy-note`, original date, author/owner, prototype revision, source system, rights status, redactions, SHA-256, approval for public demo |
| Current T16M manual excerpt | `lib/fixture.js` (`preparedAnalysis` and `ev-current-manual`) | `sample-data/terelia-valve-1/evidence/manual/t16m-manual-excerpt.pdf` | One rights-cleared PDF excerpt | 300 DPI or native vector PDF; include page number and section heading; under 5 MB | `ev-current-manual`, document title, publisher/owner, revision, page/section, retrieval date, rights status, redactions, SHA-256, approval for public demo |
| Current controller identity | `lib/fixture.js` (`ev-controller-photo`, currently a description rather than an image) | `sample-data/terelia-valve-1/evidence/hardware/current-controller.jpg` | sRGB JPEG | Preferred 2400×1800; minimum 1600×1200; model label and `OUT1`/`COM` terminals legible; redact serial/location | `ev-controller-photo`, photographer/owner, captured time, device ID, hardware revision, visible terminal region, rights status, redactions, SHA-256, approval for public demo |
| OUT1-to-COM off-state observation | `public/index.html` illustrative 12.2 V meter display; `lib/fixture.js` has no authentic measurement file | `sample-data/terelia-valve-1/evidence/measurement/out1-com-off.jpg` | sRGB JPEG | Preferred 2400×1800; minimum 1600×1200; meter display, leads/terminals, and controller identity legible | `ev-attested-measurement-off`, actor, device ID, terminals, commanded state, value, unit, meter mode/range, observed time, conditions, procedure reference, rights/redactions, SHA-256 |
| OUT1-to-COM on-state observation | `public/index.html` illustrative 12.2 V meter display; `lib/fixture.js` uses a typed sample value | `sample-data/terelia-valve-1/evidence/measurement/out1-com-on.jpg` | sRGB JPEG | Preferred 2400×1800; minimum 1600×1200; same framing requirements as off state | `ev-attested-measurement-on`, actor, device ID, terminals, commanded state, value, unit, meter mode/range, observed time, conditions, procedure reference, rights/redactions, SHA-256 |
| Measurement attestation | `public/index.html` prefilled reconstructed attestation form | `sample-data/terelia-valve-1/evidence/measurement/measurement-metadata.json` | UTF-8 JSON | Not applicable | Fields listed in **Measurement metadata contract** below; `confirmed` must be `true` |
| Active decision record | `lib/fixture.js` hard-coded `activeDecision` | `sample-data/terelia-valve-1/evidence/decision/valve-1-decision.md` | UTF-8 Markdown | Not applicable | Decision ID, exact question, owner, decision date, current device/revision, component, risk level, scope, approval status |
| Provenance manifest | Placeholder rights labels and `sample://` references in `lib/fixture.js` | `sample-data/terelia-valve-1/evidence/provenance/evidence-manifest.json` | UTF-8 JSON | Not applicable | One complete manifest entry for every evidence ID; contract below |
| Citation map | Placeholder excerpts/locators in `lib/fixture.js` | `sample-data/terelia-valve-1/evidence/provenance/citations.json` | UTF-8 JSON | Not applicable | Evidence ID, claim key, exact excerpt, page/line/region locator, and final public label |
| Prepared failure replay | `lib/fixture.js` `preparedAnalysis` | `sample-data/terelia-valve-1/evidence/analysis/prepared-analysis.json` | Strict UTF-8 JSON matching `evidence-analysis.v1` | Not applicable | Generate only after one successful live run on the authentic files; include model ID, run time, schema version, evidence hashes, and the permanent label `Prepared analysis fallback — not a live API response` |
| Fixture disclosure | `sample-data/terelia-valve-1/README.md` says reconstructed/illustrative | Update the same file after all validation passes | UTF-8 Markdown | Not applicable | State authentic vs reconstructed status per artifact; do not make an all-authentic claim if any item remains reconstructed |

## Final empty folder structure

```text
sample-data/terelia-valve-1/evidence/
├── legacy/
├── manual/
├── hardware/
├── measurement/
├── decision/
├── provenance/
└── analysis/
```

`.gitkeep` files preserve these otherwise empty directories and are ignored by the validator.

## Metadata contracts

### `evidence-manifest.json`

```json
{
  "fixture_id": "terelia-valve-1",
  "artifacts": [
    {
      "evidence_id": "ev-legacy-note",
      "path": "legacy/legacy-esp32-note.pdf",
      "title": "Original title",
      "source_owner": "Person or organization",
      "rights_status": "owned|licensed|permission_granted",
      "approved_for_public_demo": true,
      "created_at_or_observed_at": "ISO-8601 timestamp",
      "device_id": "device identifier",
      "revision": "hardware or document revision",
      "redactions": ["what was removed, or none"],
      "sha256": "64 lowercase hexadecimal characters"
    }
  ]
}
```

Required evidence IDs: `ev-legacy-note`, `ev-current-manual`, `ev-controller-photo`, `ev-attested-measurement-off`, `ev-attested-measurement-on`, and `ev-active-decision`.

### `citations.json`

```json
{
  "citations": [
    {
      "evidence_id": "ev-current-manual",
      "claim_key": "current-output-connection",
      "excerpt": "Exact rights-cleared supporting text",
      "locator": "Page 6 · Output terminals",
      "public_label": "Current T16M manual"
    }
  ]
}
```

Every required evidence ID must have at least one exact citation. Image citations use a stable region description such as `controller label · upper-left region`.

### `measurement-metadata.json`

```json
{
  "actor": "Full name",
  "actor_role": "Role",
  "device_id": "kincony-t16m-bench-a",
  "terminals": "OUT1 to COM",
  "unit": "V DC",
  "meter_mode": "DC voltage / selected range",
  "observed_at": "ISO-8601 timestamp",
  "test_conditions": "Power, load, firmware, and ambient conditions",
  "procedure_ref": "Approved procedure identifier",
  "confirmed": true,
  "readings": {
    "commanded_off": { "value": 0.0, "evidence_id": "ev-attested-measurement-off" },
    "commanded_on": { "value": 12.2, "evidence_id": "ev-attested-measurement-on" }
  }
}
```

Use the actual readings; the numbers above are structural examples only.

## Tomorrow: exact PowerShell commands

Run from the repository root. Replace only the six source paths on the right with the files supplied tomorrow.

```powershell
$evidenceRoot = Join-Path (Get-Location) 'sample-data\terelia-valve-1\evidence'
Copy-Item -LiteralPath 'C:\AUTHENTIC_EVIDENCE\legacy-esp32-note.pdf' -Destination (Join-Path $evidenceRoot 'legacy\legacy-esp32-note.pdf')
Copy-Item -LiteralPath 'C:\AUTHENTIC_EVIDENCE\t16m-manual-excerpt.pdf' -Destination (Join-Path $evidenceRoot 'manual\t16m-manual-excerpt.pdf')
Copy-Item -LiteralPath 'C:\AUTHENTIC_EVIDENCE\current-controller.jpg' -Destination (Join-Path $evidenceRoot 'hardware\current-controller.jpg')
Copy-Item -LiteralPath 'C:\AUTHENTIC_EVIDENCE\out1-com-off.jpg' -Destination (Join-Path $evidenceRoot 'measurement\out1-com-off.jpg')
Copy-Item -LiteralPath 'C:\AUTHENTIC_EVIDENCE\out1-com-on.jpg' -Destination (Join-Path $evidenceRoot 'measurement\out1-com-on.jpg')
Copy-Item -LiteralPath 'C:\AUTHENTIC_EVIDENCE\valve-1-decision.md' -Destination (Join-Path $evidenceRoot 'decision\valve-1-decision.md')
Copy-Item -LiteralPath 'C:\AUTHENTIC_EVIDENCE\evidence-manifest.json' -Destination (Join-Path $evidenceRoot 'provenance\evidence-manifest.json')
Copy-Item -LiteralPath 'C:\AUTHENTIC_EVIDENCE\citations.json' -Destination (Join-Path $evidenceRoot 'provenance\citations.json')
Copy-Item -LiteralPath 'C:\AUTHENTIC_EVIDENCE\measurement-metadata.json' -Destination (Join-Path $evidenceRoot 'measurement\measurement-metadata.json')
```

Then replace only the placeholder data, excerpts, locators, rights labels, `sample://` references, and illustrative meter copy identified by the validator. Preserve all P0 rules and state transitions.

```powershell
node scripts\validate-evidence.js
node --test tests\rules.test.js
$env:NODE_USE_SYSTEM_CA = '1'
node server.js
```

In a second terminal, open `http://127.0.0.1:4173`, then run: **Reset sample → Analyze current evidence → Add validation evidence → attest both current readings → inspect Safe to proceed, citations, and audit trail**.

After the live run succeeds:

```powershell
node scripts\validate-evidence.js
node --test tests\rules.test.js
node scripts\build.js
```

Expected outcomes: evidence validator exits `0`; all deterministic tests pass; live run record says `live_openai` with `gpt-5.6-luna`; model claims remain unverified; rule engine creates both `unsafe_to_proceed` and `safe_to_proceed`; production build completes without secret or placeholder warnings.

## Tuesday public hosting

1. Use a Node 20+ service with one instance for the judge fixture.
2. Build command: `npm run build`.
3. Start command: `cd dist && node server.js`.
4. Set encrypted server variables: `OPENAI_API_KEY`, `OPENAI_MODEL=gpt-5.6-luna`, and the platform-provided `PORT`. Never upload `.env.local`.
5. Health check: `GET /api/health`; require HTTP 200, `openaiConfigured: true`, and `fallbackAvailable: true`.
6. Confirm the public URL requires no login and the browser receives no secret-bearing environment variable.
7. Run five private-window rehearsals of reset → live analysis → attestation → cited brief. A prepared replay is acceptable only as an explicitly labelled failure mode, not as the normal hosted path.
8. Keep the service live through the judging window and preserve the exact deployed build archive.

## Stop conditions

Do not build if the validator reports any category. Do not publish an artifact without explicit public-demo rights. Do not change P0 logic to make authentic evidence pass; correct the evidence, metadata, citations, or fixture mapping instead.
