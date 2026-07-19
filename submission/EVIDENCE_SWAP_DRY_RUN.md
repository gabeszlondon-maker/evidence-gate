# Evidence-Swap Dry Run

The rehearsal uses non-authentic, test-only files under ignored `work/`. It never writes to the final evidence tree and is excluded from every archive.

## Command

```powershell
node scripts/evidence-swap-dry-run.js
```

## Proven sequence

1. Copy required files into predefined evidence paths.
2. Populate provenance, citation, measurement, decision, and attestation fields.
3. Run the same evidence validator against the isolated staging root.
4. Run the live workflow after real evidence is installed.
5. Run deterministic tests.
6. Build production.
7. Redeploy and smoke-test.

## Timing

- Automated file/metadata/validator rehearsal: recorded in `submission/reports/evidence-swap-dry-run.json`.
- Expected Monday operator time after all real files exist: **45–75 minutes** for copying, metadata completion, hashes, validator corrections, live workflow, tests, build, and redeploy trigger.
- Physical capture and rights decisions are outside this estimate.

Passing the isolated dry run proves mechanics only. It does not authenticate any evidence or permit a safe state in the final build.
