# Deployment Guide

No public deployment is claimed in this document. Replace URL placeholders only after external verification.

## Primary method — Render

The repository includes `render.yaml`.

- Runtime: Node.js
- Node version: 20 or later
- Build command: `npm run build`
- Output directory: `dist`
- Start command: `cd dist && node server.js`
- Health route: `/api/health`
- Instance count: one for the judge fixture
- Public URL: `[PUBLIC DEMO URL]`

### Encrypted environment variables

- `OPENAI_API_KEY` — secret, server only
- `OPENAI_MODEL=gpt-5.6-luna`
- `PORT` — supplied by Render

Do not upload `.env.local`, add a `NEXT_PUBLIC_` key, or put a key in Render build logs.

### Steps

1. Create a Render Blueprint from the clean repository.
2. Confirm the service root is the repository root.
3. Add `OPENAI_API_KEY` as a secret in the service environment.
4. Deploy and wait for `/api/health` HTTP 200.
5. Verify `openaiConfigured: true` and `fallbackAvailable: true`.
6. Open in a private browser and run reset → live analysis → attestation → cited brief five times.
7. Confirm each normal run says `live_openai` and `gpt-5.6-luna`.
8. Confirm different private sessions do not share state.
9. Inspect browser source/network: no key, no local path, no private evidence.
10. Save the verified URL as `[PUBLIC DEMO URL]` in submission files.

## Today authentication handoff and final verification

1. Sign in to Render on the prepared tab using the GitHub account that owns the new `evidence-gate` repository.
2. Create the Render Blueprint from `render.yaml` and confirm the repository root.
3. Add the existing `OPENAI_API_KEY` only as an encrypted server-side secret.
4. Verify `/api/health` returns HTTP 200 with `openaiConfigured: true` and `fallbackAvailable: true`.
5. Confirm the page visibly says `Reconstructed demo fixture — authentic evidence replacement pending.`
6. Run reset → live analysis → attestation → cited brief → audit → reset.
7. Confirm `Live GPT-5.6 analysis` and `gpt-5.6-luna`; separately verify that failure mode says `Prepared analysis fallback — not a live API response`.
8. Test a fresh/private window and mobile width; verify sessions do not share state.
9. Inspect public HTML, JavaScript, and network responses for secrets, local paths, private evidence, and secret-bearing headers.
10. Insert the public URL only after all checks pass.

## Backup method — Railway

Create a Node service from the same repository. Use `npm run build` and `cd dist && node server.js`; add the same encrypted variables; health check `/api/health`; keep one replica. Repeat every verification step above. Do not switch platforms during video recording unless the primary route is irrecoverable.

## Rollback

1. Keep the last verified source and production-build archive plus SHA-256.
2. If a deployment fails, restore the last verified commit/archive, retain the existing secret variable, and redeploy.
3. Run health, live analysis, state transition, citation, and reset checks.
4. Never roll back to a build whose evidence manifest or UI claims differ from the video.

## Failure policy

Fallback is demo continuity, not deployment success. A deployment where normal runs use prepared replay is not ready for judging.
