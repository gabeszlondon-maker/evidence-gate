# Devpost Submission Draft

## Identity fields

- **Project name:** `Evidence Gate`
- **Tagline:** AI finds the conflict. Evidence unlocks the action.
- **Category:** Work and Productivity
- **Repository:** `[REPOSITORY URL]`
- **Live demo:** `[PUBLIC DEMO URL]`
- **Video:** `[YOUTUBE VIDEO URL]`
- **Codex feedback Session ID:** `[FEEDBACK SESSION ID]`

## Ultra-short version

Evidence Gate is an evidence gate for hardware teams: GPT-5.6 extracts cited candidate claims, deterministic rules block unresolved high-risk work, and only human-attested physical evidence unlocks the next instruction.

## Medium version

Hardware changes faster than project documentation. A note that was correct for one controller can become dangerous when reused for the next. Evidence Gate analyzes notes, manual excerpts, photos, and measurements with GPT-5.6, but never lets the model certify reality. Candidate claims remain unverified. Deterministic rules block the active decision when evidence conflicts or is incomplete, request the minimum physical validation, require complete human attestation, and release only a citation-validated instruction. The Terelia Garden Wrong Wire demo shows an old ESP32 relay instruction being excluded from a current T16M decision after evidence earns the transition from Unsafe to proceed to Safe to proceed.

## Full description

### Inspiration

An old wiring instruction can be correct historically and wrong for the controller on the bench today. General assistants are optimized to answer; they can blend both contexts into plausible guidance. We wanted a system optimized for a different question: **Has the team earned the right to act?**

### What it does

Evidence Gate creates a cited decision state from mixed hardware-project evidence. GPT-5.6 extracts normalized candidate claims, source excerpts, context, and possible relations. A separate deterministic engine checks active-decision risk, device context, missing proof, attestation completeness, supersession scope, and citation allow-lists. An unresolved high-risk case is blocked. A person supplies the requested observation and confirms its provenance. If the evidence satisfies the rules, the product records scoped supersession and unlocks a cited current instruction. New material evidence reopens the decision.

### How we built it

The P0 is a dependency-light Node.js application with a same-origin API and accessible browser workspace. OpenAI calls stay server-side. The Responses API uses `gpt-5.6-luna` and strict structured output. Known evidence IDs and source locators are validated before candidate claims enter state. Session state is isolated with an HTTP-only cookie. The rule engine owns every authoritative transition. Twenty-one deterministic scenarios exercise unsafe conflicts, no-AI-promotion, incomplete attestation, wrong-device evidence, compatible wording, dynamic model claim IDs, prompt injection, unknown evidence, reopening, reset, validation phases, source-modal presentation, and clean form state after reset.

### GPT-5.6

GPT-5.6 performs the interpretation that rules cannot: claim extraction, context alignment, candidate relation analysis, plain-language consequence, and missing-evidence identification. It cannot set `VERIFIED` or `SAFE`, invent a measurement, or silently supersede a source. Failed or malformed analysis is non-mutating. A saved replay is available only as an explicitly labelled failure mode.

### Codex

Codex helped convert official requirements and a red-team review into the narrow Work and Productivity wedge; design schemas and authority boundaries; implement the server, state engine, interface, and tests; identify a live-model claim-ID assumption during end-to-end testing; add an evidence validator and security scans; produce a clean build; and prepare judge, video, deployment, and submission materials. Final claims will cite the actual primary session and repository once those identifiers exist.

### Challenges

The hardest problem was separating semantic intelligence from authority. Model output needed to be useful without being able to promote itself into physical truth. A second challenge was making a hardware-specific conflict legible to a non-specialist in seconds. A third was preserving demo continuity without making a saved replay look live.

### Accomplishments

- A live `gpt-5.6-luna` structured path and explicit failure fallback.
- Deterministic blocked-to-resolved workflow with complete attestation.
- Scoped supersession and append-only audit history.
- Citation allow-list for the final instruction.
- Twenty-one passing deterministic scenarios.
- Resettable no-login judge fixture and production build.

Authentic physical evidence, public deployment, external users, and final video are not yet claimed.

### What we learned

Reliable AI for physical work needs an evidence and authorization model, not only a better prompt. A model can explain what might be true; the system must make missing proof visible and prevent interpretation from becoming authorization.

### What's next

Replace the reconstructed demo fixture with rights-cleared authentic evidence, deploy and rehearse the judge path, then evaluate the pattern on additional hardware decisions. Broader integrations or industries come only after the core evidence gate is validated.

### Technology list

Node.js 20+, semantic HTML/CSS/JavaScript, OpenAI Responses API, `gpt-5.6-luna`, strict JSON Schema, Node test runner, deterministic state engine, CSP/security headers, Render configuration.

### Category justification

The product makes hardware teams faster by preventing obsolete instructions from entering current work, reducing repeated investigation, assigning a precise validation step, and producing an auditable current instruction. That is a team decision workflow, not a consumer wiring adviser or developer SDK.
