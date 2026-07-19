# Clean Repository Setup

Root Git metadata in the working environment is protected. Do not modify it. Use the verified source archive in a new empty directory.

```bash
mkdir evidence-gate
cd evidence-gate
# Extract Evidence-Gate-source.zip here.
git init
git branch -M main
git add .
git status --short
git commit -m "Build competition-ready evidence gate P0"
git remote add origin [REPOSITORY URL]
git push -u origin main
```

Before `git add`, run:

```bash
npm run submission:check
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
