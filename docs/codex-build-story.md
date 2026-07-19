# Codex build story

Codex translated the jury-first strategy into a narrow implementation, kept the OpenAI credential behind a hard security gate, diagnosed the live API quota failure without exposing the key, and then built the API-independent P0 around an honest prepared fallback.

Concrete implementation decisions include:

- separating structured model analysis from deterministic authority;
- turning attestation completeness into executable rules and tests;
- preserving the legacy claim through scoped supersession;
- making citation validation a prerequisite for the final brief;
- adding an adversarial evidence fixture that cannot override project rules;
- keeping reset session-local and idempotent;
- labelling saved analysis replay in both state and interface copy.

Commit links are omitted because this workspace’s root Git metadata is protected by the execution environment. Commands and test outputs remain reproducible locally.
