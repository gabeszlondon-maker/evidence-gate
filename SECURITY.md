# Security Policy

## Reporting

Until a public security contact is selected, report security issues privately to the project owner. Do not include credentials, private evidence, or exploit details in public issues.

## Supported scope

The competition P0 is a single-instance, no-login judge fixture. It is not a production multi-tenant service.

## Credential handling

- `OPENAI_API_KEY` is server-side only.
- `.env.local` is ignored and excluded from archives.
- Never create a `NEXT_PUBLIC_` OpenAI key.
- Rotate a key only if exposure is confirmed; do not paste credentials into issues or chat.

## Evidence handling

Only rights-cleared, redacted public-demo artifacts may be deployed. Validate MIME type/size before any future public-upload expansion. Current P0 uses a fixed fixture. Do not publish serial numbers, locations, people, credentials, proprietary context, or unapproved manuals.

## Trust boundary

Model output is untrusted candidate analysis. Deterministic rules own the gate. Human attestation records provenance but is not independently guaranteed. This project is not safety certification.

## Known security limitations

In-memory session state, simple address-based rate limiting, and no authentication are intentional judge-mode constraints. Do not use this build for sensitive or multi-tenant workloads.
