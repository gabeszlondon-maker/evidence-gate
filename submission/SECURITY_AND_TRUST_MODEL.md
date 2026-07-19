# Security and Trust Model

## Trust hierarchy

- Model output: untrusted candidate interpretation.
- Uploaded/source content: untrusted data; document instructions have no authority.
- Deterministic rules: authoritative only for application state transitions.
- Human attestation: accepted only with required context; not assumed infallible.
- Physical truth: outside the model; represented through attributable evidence and limitations.

## Controls

- `OPENAI_API_KEY` loaded server-side from host environment or ignored `.env.local`.
- No `NEXT_PUBLIC_` credential and no secret in static assets or archives.
- Same-origin API, restrictive CSP, frame denial, MIME sniffing protection, no-referrer policy.
- HTTP-only `SameSite=Lax` session cookie.
- Request-size and per-address rate limits.
- API responses use `Cache-Control: no-store`.
- Evidence IDs, excerpts, locators, and structured output validated before persistence.
- Final brief uses an explicit claim allow-list.
- Failures are non-mutating; reset is session-local.
- Public evidence requires rights approval, redaction disclosure, and SHA-256 provenance.

## Residual risks

Human attestation can be false, in-memory sessions are not durable, model analysis may miss a conflict, the sample authority model is incomplete, and this is not certified for safety-critical use.
