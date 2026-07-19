import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { extname, join, relative, resolve } from "node:path";
import { spawnSync } from "node:child_process";

const root = resolve(process.cwd());
const reportDir = join(root, "submission", "reports");
mkdirSync(reportDir, { recursive: true });

const requiredDocs = [
  "README.md", "JUDGE_GUIDE.md", "DEVPOST_SUBMISSION_DRAFT.md", "VIDEO_SCRIPT.md",
  "VIDEO_SHOT_LIST.md", "VIDEO_RECORDING_CHECKLIST.md", "DEMO_RUNBOOK.md",
  "EVIDENCE_CAPTURE_FORM.md", "MEASUREMENT_RECORD_TEMPLATE.md", "ATTESTATION_TEMPLATE.md",
  "PROVENANCE_AND_RIGHTS_TEMPLATE.md", "DEPLOYMENT_GUIDE.md", "FINAL_QA_CHECKLIST.md",
  "SUBMISSION_CHECKLIST.md", "CODEX_USAGE_SUMMARY.md", "GPT_USAGE_SUMMARY.md",
  "ARCHITECTURE_OVERVIEW.md", "SECURITY_AND_TRUST_MODEL.md", "KNOWN_LIMITATIONS.md",
  "ASSET_MANIFEST.md", "FEEDBACK_SESSION_PLACEHOLDER.md", "TOMORROW_PHYSICAL_EVIDENCE.md",
  "TUESDAY_FINALIZATION.md", "RED_TEAM_REVIEW.md", "RENAME_IMPACT_REPORT.md",
  "DEVPOST_COPYPASTE.md", "VIDEO_REHEARSAL_REPORT.md", "EVIDENCE_SWAP_DRY_RUN.md",
  "RECOVERY_GUIDE.md", "VISUAL_QA_REPORT.md", "TODAY_AUTH_HANDOFF.md"
];
const archiveNames = [
  "Evidence-Gate-source.zip",
  "Evidence-Gate-production.zip",
  "Evidence-Gate-submission-materials.zip",
  "Evidence-Gate-complete-handoff.zip",
  "Evidence-Gate-evidence-free-source-backup.zip",
  "Evidence-Gate-deployable-production-backup.zip"
];
const skipDirectories = new Set([".git", "node_modules", "work", "dist"]);
const textExtensions = new Set([".js", ".json", ".html", ".css", ".md", ".txt", ".svg", ".yml", ".yaml", ".example"]);

function run(label, command, args) {
  const result = spawnSync(command, args, { cwd: root, encoding: "utf8", shell: false });
  return {
    label,
    status: result.status === 0 ? "PASS" : "FAIL",
    exit_code: result.status ?? 1,
    output: `${result.stdout || ""}${result.stderr || ""}`.trim()
  };
}

function walk(directory) {
  const result = [];
  for (const entry of readdirSync(directory)) {
    if (skipDirectories.has(entry) || entry === ".env.local" || entry === ".env") continue;
    const full = join(directory, entry);
    if (statSync(full).isDirectory()) result.push(...walk(full));
    else result.push(full);
  }
  return result;
}

const tests = run("deterministic tests", process.execPath, ["--test", "tests/rules.test.js"]);
const build = run("production build", process.execPath, ["scripts/build.js"]);
const evidence = run("evidence validator", process.execPath, ["scripts/validate-evidence.js"]);
const evidenceMatch = evidence.output.match(/FAIL \((\d+) issue/);

const sourceFindings = {
  forbidden_retired_name: [],
  stale_working_product_name: [],
  absolute_local_paths: [],
  suspected_secrets: [],
  accidental_git_metadata: []
};
const retiredName = ["TRUTH", "MODE"].join("");
const retiredPattern = new RegExp(retiredName, "i");
const staleWorkingName = new RegExp(["Terelia", "Garden", "Project"].join(" "), "i");
const personalPathPattern = new RegExp(["C:", "Users", "Oliv.r"].join("\\\\"), "i");
const secretPrefix = ["s", "k"].join("");
const secretPattern = new RegExp(`${secretPrefix}-[A-Za-z0-9_-]{20,}`);

for (const full of walk(root)) {
  const rel = relative(root, full).replaceAll("\\", "/");
  if (rel.split("/").includes(".git")) sourceFindings.accidental_git_metadata.push(rel);
  if (!textExtensions.has(extname(full).toLowerCase()) && !["LICENSE", ".gitignore"].includes(rel)) continue;
  const value = readFileSync(full, "utf8");
  if (retiredPattern.test(value)) sourceFindings.forbidden_retired_name.push(rel);
  if (rel !== "submission/RENAME_IMPACT_REPORT.md" && staleWorkingName.test(value)) sourceFindings.stale_working_product_name.push(rel);
  if (personalPathPattern.test(value)) sourceFindings.absolute_local_paths.push(rel);
  if (secretPattern.test(value)) sourceFindings.suspected_secrets.push(rel);
}

const missingDocs = requiredDocs.filter((name) => {
  const path = join(root, "submission", name);
  return !existsSync(path) || statSync(path).size === 0;
});
const submissionText = requiredDocs
  .map((name) => join(root, "submission", name))
  .filter(existsSync)
  .map((path) => readFileSync(path, "utf8"))
  .join("\n");
const activeSubmissionText = requiredDocs
  .filter((name) => name !== "RENAME_IMPACT_REPORT.md")
  .map((name) => join(root, "submission", name))
  .filter(existsSync)
  .map((path) => readFileSync(path, "utf8"))
  .join("\n");
const unresolved = {
  final_product_name: activeSubmissionText.includes("[FINAL PRODUCT NAME]"),
  youtube_url: submissionText.includes("[YOUTUBE VIDEO URL") || submissionText.includes("[VIDEO URL]"),
  deployment_url: submissionText.includes("[PUBLIC DEMO URL"),
  repository_url: submissionText.includes("[REPOSITORY URL"),
  feedback_session_id: submissionText.includes("[FEEDBACK SESSION ID")
};

const archiveResults = archiveNames.map((name) => {
  const path = join(root, "outputs", name);
  if (!existsSync(path)) return { name, status: "MISSING", forbidden_entries: [] };
  const listing = run(`archive ${name}`, "tar", ["-tf", path]);
  const entries = listing.output.split(/\r?\n/).filter(Boolean);
  const forbidden = entries.filter((entry) => /(^|\/)(\.git|node_modules|\.env\.local)(\/|$)|(^|\/)work(\/|$)/i.test(entry));
  return { name, status: listing.status === "PASS" && forbidden.length === 0 ? "PASS" : "FAIL", entry_count: entries.length, forbidden_entries: forbidden };
});

const blockingFindings = Object.values(sourceFindings).reduce((sum, values) => sum + values.length, 0) + missingDocs.length + archiveResults.filter((item) => item.status === "FAIL").length;
const todayBlockers = [unresolved.final_product_name, unresolved.deployment_url, unresolved.repository_url, unresolved.feedback_session_id].filter(Boolean).length + archiveResults.filter((item) => item.status === "MISSING").length;
const physicalEvidencePending = evidenceMatch ? Number(evidenceMatch[1]) > 0 : evidence.exit_code !== 0;
const status = tests.status === "PASS" && build.status === "PASS" && blockingFindings === 0
  ? (todayBlockers > 0 ? "NEEDS_USER_INPUT" : physicalEvidencePending || unresolved.youtube_url ? "NEEDS_PHYSICAL_EVIDENCE_ONLY" : "PASS")
  : "FAIL";

const report = {
  generated_at: new Date().toISOString(),
  status,
  functional_p0_frozen: true,
  checks: { tests, build, evidence },
  evidence_issue_count: evidenceMatch ? Number(evidenceMatch[1]) : null,
  missing_required_documents: missingDocs,
  source_findings: sourceFindings,
  unresolved_placeholders: unresolved,
  archives: archiveResults
};
writeFileSync(join(reportDir, "submission-check.json"), `${JSON.stringify(report, null, 2)}\n`);

const lines = [
  "# Submission Check Report", "", `Overall: **${status}**`, "",
  `- Deterministic tests: ${tests.status}`,
  `- Production build: ${build.status}`,
  `- Evidence validation: ${evidence.status}${report.evidence_issue_count === null ? "" : ` (${report.evidence_issue_count} expected issue(s))`}`,
  `- Required documents missing: ${missingDocs.length}`,
  `- Forbidden retired-name references: ${sourceFindings.forbidden_retired_name.length}`,
  `- Stale working-product-name references: ${sourceFindings.stale_working_product_name.length}`,
  `- Personal absolute paths: ${sourceFindings.absolute_local_paths.length}`,
  `- Suspected secrets: ${sourceFindings.suspected_secrets.length}`,
  `- Accidental Git metadata: ${sourceFindings.accidental_git_metadata.length}`,
  "", "## Unresolved user inputs", "",
  ...Object.entries(unresolved).filter(([, value]) => value).map(([key]) => `- ${key.replaceAll("_", " ")}`),
  "", "## Archives", "",
  ...archiveResults.map((item) => `- ${item.name}: ${item.status}${item.entry_count ? ` (${item.entry_count} entries)` : ""}`),
  "", "Expected authentic-evidence gaps are reported, never waived. See the evidence validator output in the JSON report."
];
writeFileSync(join(reportDir, "submission-check.md"), `${lines.join("\n")}\n`);

process.stdout.write(`${lines.join("\n")}\n`);
process.exitCode = status === "FAIL" ? 1 : 0;
