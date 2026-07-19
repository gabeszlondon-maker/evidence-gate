# GPT-5.6 Runtime Usage Summary

**Model:** `gpt-5.6-luna`  
**API:** Responses API  
**Output contract:** strict `evidence-analysis.v1`

GPT-5.6 receives a bounded packet containing the active decision and known evidence IDs, source metadata, excerpts, and locators. Evidence content is explicitly treated as untrusted data.

The model may:

- extract normalized candidate claims;
- align device, component, mode, and location context;
- propose support, contradiction, duplication, or different-context relations;
- explain possible consequence in plain language;
- identify ambiguities and missing evidence.

The model may not:

- set verified or safe state;
- invent or accept a physical measurement;
- bypass attestation fields;
- supersede a source silently;
- create a final instruction from unresolved claims.

The application validates JSON shape, known evidence IDs, unique claim IDs, source excerpts, locators, and relation references. Model, network, timeout, schema, or parsing failure leaves state unchanged. A prepared replay is explicitly labelled and retains candidate-only authority.
