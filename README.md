# Evidence Gate

> Stop obsolete instructions from becoming real-world mistakes.

**Tagline:** AI finds the conflict. Evidence unlocks the action.

Evidence Gate turns mixed project artifacts into cited candidate claims, blocks an active hardware decision when the evidence conflicts, requests the minimum validation needed, and unlocks a current instruction only after complete human attestation and deterministic rule checks.

**Category:** Work and Productivity  
**Demo project:** Terelia Garden · The Wrong Wire  
**Current runtime status:** live `gpt-5.6-luna` analysis is the normal server-side path. A clearly labelled prepared-analysis fallback is retained only for API, schema, network, or timeout failure.

## Judge quick test — under two minutes

1. Open the app and choose **Reset sample**.
2. Select **Analyze current evidence**.
3. Confirm the page says **Unsafe to proceed** and inspect both source excerpts.
4. Choose **Add validation evidence**.
5. Review the sample candidate reading, check the human-attestation box, and accept the evidence.
6. Observe **Safe to proceed**, open the three citations, and inspect the append-only audit trail.

No account, API key, hardware, package installation, or external asset is required for the fallback demo.

## Why this is not an LLM wrapper

GPT-5.6 is responsible for hard-to-code interpretation: extracting normalized claims, aligning device context, proposing contradiction relations, explaining consequences, and identifying missing proof. It is never authoritative.

Deterministic application rules control:

- high-risk blocking;
- evidence completeness;
- human-attestation acceptance;
- scoped supersession;
- reopening after new evidence;
- the final citation allow-list.

No model call can transition directly to validated evidence, resolution, or safe-to-proceed status.

## Architecture

```text
Browser workspace
      │
      ▼
Node server API ──► Responses API / GPT-5.6 (candidate analysis only)
      │                         │
      │                         └─► strict schema validation
      ▼
Deterministic state engine ──► validation task
      │                              │
      │                    human attestation
      ▼                              │
Citation allow-list ◄────────────────┘
      │
      ▼
Cited current instruction + append-only audit trail
```

See [architecture](docs/architecture.md), [safety boundaries](docs/safety-boundaries.md), and [evaluation results](docs/eval-results.md).

## Local setup

Requirements: Node.js 20 or later.

```bash
cp .env.example .env.local
# Add OPENAI_API_KEY only in .env.local. Never commit this file.
npm start
```

Open `http://127.0.0.1:4173`.

The application has no runtime dependencies, so `npm install` is not required. If OpenAI is unavailable, the deterministic demo remains usable with an explicit fallback banner and run record.

### Environment variables

| Variable | Required | Purpose |
|---|---|---|
| `OPENAI_API_KEY` | For live analysis | Server-side OpenAI project credential |
| `OPENAI_MODEL` | Optional | Defaults to `gpt-5.6-luna`; no older silent substitution |
| `PORT` | Optional | Defaults to `4173` |

Never use `NEXT_PUBLIC_OPENAI_API_KEY` or ship the credential to browser code. Configure `OPENAI_API_KEY` as an encrypted environment variable in the hosting platform; do not deploy `.env.local`.

## Tests

```bash
npm test
```

The deterministic suite covers eleven scenarios: high-risk contradiction, no AI promotion, missing unit, wrong device, complete attestation, compatible wording, live-shaped context mismatch, adversarial prompt injection, unknown evidence, material-evidence reopening, and idempotent reset.

## API surface

| Method | Route | Purpose |
|---|---|---|
| `GET` | `/api/health` | Configuration-safe health status |
| `GET` | `/api/project-state` | Current derived decision state |
| `POST` | `/api/demo/reset` | Restore the canonical fixture |
| `POST` | `/api/analysis-runs` | Run strict live analysis or labelled fallback |
| `POST` | `/api/attestations` | Validate provenance and apply rules |
| `GET` | `/api/brief` | Return citation-validated instruction only |

Sessions are isolated with an HTTP-only cookie. Public endpoints include request-size limits, rate limiting, security headers, no-store API responses, and a restrictive Content Security Policy.

## Sample-data provenance

The included evidence is a reconstructed, illustrative fixture. It is not represented as an original Terelia record or authoritative manufacturer documentation. Replace it only with rights-cleared, sanitized assets and re-run all tests afterward.

## Known limitations

- This is decision support, not certified safety or engineering approval.
- User attestation may be wrong; the product records provenance but cannot observe reality independently.
- Live analysis quality still depends on the supplied evidence and model output; the prepared replay is failure continuity, not independent validation.
- No live-model evaluation result is claimed from the prepared fallback.
- One focused project and decision are implemented.
- Original hardware images and manufacturer documents are not bundled.

## Codex and GPT-5.6

Codex converted the jury-first strategy into schemas, rules, server endpoints, the three-state interface, adversarial tests, and the fallback boundary. The concrete build record is in [docs/codex-build-story.md](docs/codex-build-story.md).

GPT-5.6 is integrated server-side through the Responses API with strict structured output. Authentication and the minimal `gpt-5.6-luna` Responses test both succeed. The application never mislabels fallback data as live output.

## Repository notes

No application code predated this implementation. See [PREEXISTING_WORK.md](PREEXISTING_WORK.md). Root Git metadata could not be initialized because this execution environment protects `.git`; no fake commit history was created.

## License

Code is provided under the MIT License. Strategy documents and sample content should be reviewed separately before public distribution.
