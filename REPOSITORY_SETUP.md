# Clean Repository Setup

Root Git metadata in the working environment is protected and was not modified. A clean repository is already initialized at the ignored relative folder `work/repository-export/Evidence-Gate` with two truthful, current-time Build Week commits. A local clone passed all 11 tests and the production build.

```bash
cd work/repository-export/Evidence-Gate
git remote add origin [REPOSITORY URL]
git push -u origin main
```

## Maximum-five-minute GitHub procedure

1. Sign in on the prepared GitHub tab.
2. Create a **public**, empty repository named `evidence-gate`; do not add a README, `.gitignore`, or license in GitHub.
3. Confirm MIT is acceptable for original application code. If not, stop before publication and choose the license.
4. Copy the new repository HTTPS URL and provide it to Codex.
5. Codex will add the remote, push `main`, clone the remote into an ignored verification folder, rerun tests/build/scans, and insert the verified URL into submission files.

Before pushing, run:

```bash
git check-ignore .env.local
```

Expected: `.env.local` is ignored; no `.git`, `node_modules`, `work`, logs, archives, secrets, local absolute paths, or protected metadata are in the export.

## License recommendation

MIT is included for the original application code. The user must confirm ownership/authority before publication. Third-party manuals, photographs, trademarks, and evidence are governed by their own rights and must not be implied to fall under MIT.

## Required repository settings

- Public repository with verified license, or private repository shared with the official judging addresses.
- Default branch protection is optional under the deadline; avoid changes after video freeze.
- Add deployment environment secrets only in the hosting platform, not repository settings or Actions logs.
- Replace `[REPOSITORY URL]` only after the remote opens in a private browser.
