# Deterministic evaluation results

Run `npm test` (or the bundled Node runtime with `node --test`) to reproduce these cases:

| Scenario | Expected result |
|---|---|
| Legacy ESP32 vs current T16M | Unsafe to proceed |
| AI candidate tries to imply authority | Remains unverified |
| Measurement missing unit | Remains blocked |
| Measurement for wrong device | Remains blocked |
| Complete attested measurement | Safe; scoped supersession recorded |
| Compatible wording / different context | No false conflict |
| Live-shaped claims with noncanonical IDs | Context mismatch blocks and resolves without fixed claim IDs |
| Prompt injection inside evidence | Ignored as authority; remains blocked |
| Unknown evidence ID | Contract rejected |
| New material evidence | Decision reopens |
| Repeated fixture reset | Canonical state restored |

The live credential and minimal `gpt-5.6-luna` Responses request are verified. Prepared fallback outcomes remain separately labelled and must not be presented as live-model results.
