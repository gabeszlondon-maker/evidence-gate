# Deployment and Demo Recovery Guide

## Broken public deployment

1. Check the hosting event log and `/api/health` without exposing environment values.
2. Confirm Node 20+, build command `npm run build`, start command `cd dist && node server.js`, and encrypted server-side `OPENAI_API_KEY`.
3. Redeploy the last verified production backup: `outputs/Evidence-Gate-deployable-production-backup.zip`.
4. Verify reconstructed-fixture disclosure, health, Reset sample, live analysis, deterministic block, attestation, safe state, audit trail, and fallback label.
5. If the primary host remains unavailable after 90 minutes, switch to the backup method in `DEPLOYMENT_GUIDE.md` and update the URL only after private-window verification.

## Local-demo fallback

```powershell
npm install
npm test
npm run build
npm start
```

Open `http://127.0.0.1:4173`, reset, and run the judge sequence. Keep `.env.local` outside every archive.

## Offline fallback

Start without API access and run the same sequence. The UI must display **Prepared analysis fallback**. Say: “This is the explicitly labelled prepared-analysis failure mode; it is not a live model response.” Deterministic authority remains unchanged.

## Tonight backup action

Copy `outputs/Evidence-Gate-complete-handoff.zip`, `outputs/Evidence-Gate-evidence-free-source-backup.zip`, `outputs/Evidence-Gate-deployable-production-backup.zip`, and `outputs/ARCHIVE_SHA256SUMS.txt` to one second physical drive or trusted cloud folder. Verify the copied hashes before deleting nothing locally.
