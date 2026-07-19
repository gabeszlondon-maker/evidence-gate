# GPT-5.6 Runtime Record

Evidence Gate calls `gpt-5.6-luna` from the server-side Responses API. The model returns structured candidate claims, conflict candidates, source excerpts, context identifiers, and requested evidence. Its output is treated as untrusted analysis.

GPT-5.6 cannot set `VERIFIED`, `SAFE`, or `safe_to_proceed`. Deterministic code evaluates device context, unresolved high-risk conflicts, measurement requirements, attestation completeness, scoped supersession, and the citation allow-list. A clearly labelled prepared-analysis fallback is available when the API, network, timeout, or schema path fails.

The detailed competition record is maintained in `submission/GPT_USAGE_SUMMARY.md` in the handoff package.
