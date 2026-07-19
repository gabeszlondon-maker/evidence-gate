# Devpost Ready-to-Paste Package

## 1. Product name

Evidence Gate

## 2. Tagline

AI finds the conflict. Evidence unlocks the action.

## 3. Category

Work and Productivity

## 4. Short description

Evidence Gate uses GPT-5.6 to find conflicts in hardware-project artifacts, then deterministic rules keep risky work blocked until cited, human-attested evidence earns the next action.

## 5. Full description

Hardware changes faster than project documentation. A note that was correct for an earlier controller can remain in the workspace after the physical system changes, and a fluent AI answer can blend old and current instructions into one confident mistake.

Evidence Gate separates three authority layers. GPT-5.6 extracts cited candidate claims and identifies possible conflicts. Deterministic code evaluates the active decision, device context, high-risk contradictions, required measurements, attestation completeness, supersession scope, and citation allow-list. A person supplies and attests the physical evidence. Only the rule engine can move the case to `safe_to_proceed`; model output cannot certify truth or set a safe state.

The Terelia Garden Wrong Wire demonstration starts with an obsolete ESP32 relay note conflicting with current KinCony T16M context. Evidence Gate blocks the Valve 1 instruction, requests a targeted OUT1-to-COM observation, validates the attestation, limits supersession to the current decision, and records an audit trail. New material evidence reopens the decision.

The current public candidate uses a visibly labelled reconstructed fixture. Authentic physical evidence will replace it after capture and validation; no reconstructed item is presented as authentic.

## 6. Inspiration

Prototype teams often have the right facts in the wrong time context: old notes, current manuals, photos, measurements, and chat instructions coexist. We wanted AI to help find the conflict without granting it authority over physical truth.

## 7. What it does

- Extracts structured, cited candidate claims with GPT-5.6.
- Detects conflicting controller context.
- Blocks high-risk instructions with deterministic rules.
- Requests the minimum missing physical evidence.
- Requires complete human attestation.
- Allows only citation-mapped current instructions.
- Records scoped supersession and an append-only audit trail.
- Reopens a decision when new material evidence arrives.
- Uses an explicitly labelled prepared fallback if the live API is unavailable.

## 8. How it was built

Evidence Gate is a dependency-light Node.js 20 application with a server-rendered static interface, server-side API routes, an OpenAI Responses API integration, structured analysis validation, deterministic state transitions, an in-memory judge session, evidence/provenance schemas, an evidence validator, and Node's built-in test runner. Deployment configuration targets Render.

## 9. GPT-5.6 use

`gpt-5.6-luna` performs server-side candidate claim extraction, source-context normalization, conflict identification, relation suggestions, and evidence requests. The response is schema-checked and passed to deterministic rules. GPT-5.6 cannot attest a measurement, verify provenance, approve a source, or set `VERIFIED`/`SAFE` states.

## 10. Codex use

Codex supported architecture, implementation, schema design, deterministic rules, adversarial tests, API integration, evidence validation, security checks, production builds, browser QA, deployment preparation, repository export, and submission packaging. Codex did not fabricate physical evidence, feedback identifiers, deployment success, or Git history.

## 11. Challenges

The main challenge was preserving the usefulness of model analysis while keeping authority outside the model. The implementation had to maintain visible provenance, block plausible but unsafe shortcuts, distinguish old from current device context, and remain demoable when the API is unavailable.

## 12. Accomplishments

- A complete Wrong Wire workflow with live GPT-5.6 candidate analysis.
- Deterministic blocking and safe-state ownership.
- Human-attestation and citation allow-list gates.
- Scoped supersession and reopening behavior.
- Explicit reconstructed-fixture and fallback labels.
- Deterministic tests, production build, evidence validator, and security/archive checks.

## 13. Learnings

For physical work, AI is most credible when it narrows uncertainty instead of pretending to remove it. Candidate analysis, human observation, and deterministic authorization need different visual and technical boundaries.

## 14. What is next

Replace the reconstructed Terelia Garden fixture with rights-cleared physical evidence, validate the full provenance package, add durable storage and authentication for post-competition use, and evaluate the rule/evidence model across more hardware-change scenarios.

## 15. Technology list

Node.js 20; JavaScript ES modules; HTML; CSS; OpenAI Responses API; `gpt-5.6-luna`; JSON-schema validation; Node test runner; Render; Git/GitHub.

## 16. Repository URL

`[REPOSITORY URL — CREATE/VERIFY TODAY]`

## 17. Live demo URL

`[PUBLIC DEMO URL — DEPLOY/VERIFY TODAY]`

## 18. YouTube URL

`[YOUTUBE VIDEO URL — TUESDAY]`

## 19. /feedback Session ID

`[FEEDBACK SESSION ID — USER MUST RUN /feedback TODAY]`

## 20. License

MIT for original application code, pending owner confirmation before repository publication. Third-party evidence and documentation retain their own rights.

## 21. Testing instructions

1. Install Node.js 20+ and run `npm install`.
2. Set server-side `OPENAI_API_KEY` in ignored `.env.local`.
3. Run `npm test` and `npm run build`.
4. Run `npm start`, open `http://127.0.0.1:4173`, and click **Reset sample**.
5. Click **Analyze current evidence**, inspect the unsafe state, click **Add validation evidence**, complete the reconstructed attestation, inspect the safe state and audit trail, then reset.
6. Run `npm run validate:evidence`; reconstructed-fixture findings remain expected until Monday's authentic evidence replacement.
