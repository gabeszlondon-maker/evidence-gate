# Architecture

Evidence Gate is a single Node.js application serving a no-login judge workspace and a server-only API. It intentionally uses no client framework or production dependency, reducing setup and deployment failure modes.

The server stores isolated sample state per HTTP-only session cookie. GPT-5.6 analysis is attempted through the Responses API with a strict JSON Schema. The response is validated against known evidence identifiers before candidate claims enter state. API, schema, or timeout failures fall back to a prepared result labelled `prepared_fallback`; no failure can grant verified status.

The deterministic rule engine owns all authoritative transitions:

```text
evidence → candidate claims → material conflict → blocked
blocked → complete human attestation → scoped supersession
scoped supersession → citation allow-list → safe to proceed
```

The OpenAI key is loaded only by `server.js` from `.env.local`. The browser receives only whether configuration exists, never the credential.
