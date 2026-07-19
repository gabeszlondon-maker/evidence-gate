import { createHash } from "node:crypto";
import { copyFileSync, mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { spawnSync } from "node:child_process";
import { performance } from "node:perf_hooks";

const root = resolve(process.cwd());
const started = performance.now();
const stage = join(root, "work", `evidence-swap-dry-run-${Date.now()}`);
const evidence = join(stage, "sample-data", "terelia-valve-1", "evidence");
const reportPath = join(root, "submission", "reports", "evidence-swap-dry-run.json");
const required = [
  "legacy/legacy-esp32-note.pdf", "manual/t16m-manual-excerpt.pdf", "hardware/current-controller.jpg",
  "measurement/out1-com-off.jpg", "measurement/out1-com-on.jpg", "decision/valve-1-decision.md",
  "analysis/prepared-analysis.json"
];

for (const path of [...required, "provenance/evidence-manifest.json", "provenance/citations.json", "measurement/measurement-metadata.json"]) {
  mkdirSync(join(evidence, path, ".."), { recursive: true });
}
for (const path of required) writeFileSync(join(evidence, path), `NON_AUTHENTIC_TEST_ONLY\n${path}\n`, "utf8");

const ids = [
  ["ev-legacy-note", "legacy/legacy-esp32-note.pdf"],
  ["ev-current-manual", "manual/t16m-manual-excerpt.pdf"],
  ["ev-controller-photo", "hardware/current-controller.jpg"],
  ["ev-attested-measurement-off", "measurement/out1-com-off.jpg"],
  ["ev-attested-measurement-on", "measurement/out1-com-on.jpg"],
  ["ev-active-decision", "decision/valve-1-decision.md"]
];
const sha = (path) => createHash("sha256").update(`NON_AUTHENTIC_TEST_ONLY\n${path}\n`).digest("hex");
const artifacts = ids.map(([evidence_id, path]) => ({
  evidence_id, path, title: `NON_AUTHENTIC_TEST_ONLY ${evidence_id}`, source_owner: "test-harness",
  rights_status: "test_only_non_authentic", created_at_or_observed_at: "2000-01-01T00:00:00Z",
  device_id: "TEST_DEVICE", revision: "TEST_REVISION", redactions: "none-test-data",
  sha256: sha(path), approved_for_public_demo: true
}));
writeFileSync(join(evidence, "provenance", "evidence-manifest.json"), JSON.stringify({ fixture_id: "terelia-valve-1", artifacts }, null, 2));
writeFileSync(join(evidence, "provenance", "citations.json"), JSON.stringify({ citations: ids.map(([evidence_id]) => ({ evidence_id, claim_key: `test.${evidence_id}`, excerpt: "NON_AUTHENTIC_TEST_ONLY", locator: "test locator", public_label: "Test-only dry-run artifact" })) }, null, 2));
writeFileSync(join(evidence, "measurement", "measurement-metadata.json"), JSON.stringify({
  actor: "test-harness", actor_role: "dry-run", device_id: "TEST_DEVICE", terminals: "TEST_OUT1/TEST_COM",
  unit: "test_volts", meter_mode: "test_dc", observed_at: "2000-01-01T00:00:00Z",
  test_conditions: "NON_AUTHENTIC_TEST_ONLY", procedure_ref: "dry-run", confirmed: true,
  readings: { commanded_off: { value: 0, evidence_id: "ev-attested-measurement-off" }, commanded_on: { value: 1, evidence_id: "ev-attested-measurement-on" } }
}, null, 2));

mkdirSync(join(stage, "scripts"), { recursive: true });
copyFileSync(join(root, "scripts", "validate-evidence.js"), join(stage, "scripts", "validate-evidence.js"));
writeFileSync(join(stage, "package.json"), '{"type":"module"}\n');
const validation = spawnSync(process.execPath, ["scripts/validate-evidence.js"], { cwd: stage, encoding: "utf8" });
const elapsed = Math.round(performance.now() - started);
const report = {
  status: validation.status === 0 ? "PASS_TEST_ONLY" : "FAIL",
  non_authentic: true,
  final_evidence_tree_modified: false,
  staging_excluded_from_archives: true,
  elapsed_milliseconds: elapsed,
  expected_real_swap_minutes_after_files_exist: "45-75",
  validator_exit_code: validation.status
};
mkdirSync(join(root, "submission", "reports"), { recursive: true });
writeFileSync(reportPath, `${JSON.stringify(report, null, 2)}\n`);
process.stdout.write(`Evidence swap dry run: ${report.status} (${elapsed} ms). Test-only staging remains under ignored work/.\n`);
process.exitCode = validation.status === 0 ? 0 : 1;
