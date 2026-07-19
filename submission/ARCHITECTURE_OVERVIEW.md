# Architecture Overview

## Components

1. **Judge workspace:** three states—Review required, Unsafe to proceed, Safe to proceed.
2. **Node API:** session isolation, validation, rate limits, security headers, static delivery.
3. **Evidence ingestion:** stable IDs, source metadata, hashes, rights labels, excerpts, locators.
4. **GPT-5.6 orchestrator:** bounded untrusted input, strict `evidence-analysis.v1` output.
5. **Schema boundary:** rejects unknown evidence IDs, missing excerpts, locators, or relations.
6. **Deterministic engine:** derives gate, task, attestation acceptance, supersession, reopening.
7. **Citation allow-list:** prevents unresolved, rejected, legacy-for-scope, or unknown claims from entering the brief.
8. **Audit history:** append-only events record actor/rule, reason, prior state, next state, and scope.

## Core sequence

```text
Reset → evidence packet → GPT candidates → schema check → deterministic block
      → required observation → human attestation → rule resolution
      → scoped supersession → citation allow-list → cited instruction
```

## Failure boundary

Network, model, timeout, refusal, malformed JSON, unknown evidence, and citation mismatch do not mutate the last valid state. Prepared replay is candidate analysis and is visibly labelled non-live.
