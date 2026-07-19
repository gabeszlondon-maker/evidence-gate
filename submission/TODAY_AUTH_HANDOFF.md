# Today Authentication Handoff

Two account actions are blocking publication; all local preparation is complete.

## GitHub

1. Use the prepared GitHub sign-in tab.
2. Sign in and create an empty public repository named `evidence-gate`.
3. Do not initialize it with GitHub-generated files.
4. Confirm the included MIT license is acceptable for original application code.
5. Send Codex the repository HTTPS URL.

Codex can then push the already initialized two-commit repository, verify a clean remote clone, and insert the URL.

## Render

After the repository is pushed, use the prepared Render sign-in tab and sign in with the GitHub account. Tell Codex when the dashboard is ready. Codex can then create the Blueprint, configure the existing server-side secret without displaying it, deploy, and perform the public workflow, private-window, mobile, and secret checks.

## Feedback

Type `/feedback` in the primary Codex build task now. Submit the form and send Codex the returned Session ID. Codex will validate and insert it; the identifier must not be invented.

## Devpost

Open the competition entry and save a draft using `DEVPOST_COPYPASTE.md`. Leave only repository, live-demo, YouTube, and feedback fields unresolved until their verified values exist.
