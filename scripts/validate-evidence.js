import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { parseEvidenceValidationPhase, requiredEvidenceFilesForPhase } from "../lib/evidence-validation-phase.js";
import { validateAnalysis } from "../lib/schemas.js";

const root = resolve(process.cwd());
const evidenceRoot = join(root, "sample-data", "terelia-valve-1", "evidence");
const phase = parseEvidenceValidationPhase(process.argv.slice(2));
const report = {
  missing_evidence: [],
  placeholder_evidence_still_present: [],
  missing_provenance: [],
  missing_citations: [],
  missing_measurement_metadata: []
};

const requiredFiles = requiredEvidenceFilesForPhase(phase);
const requiredEvidenceIds = [
  "ev-legacy-note",
  "ev-current-manual",
  "ev-controller-photo",
  "ev-attested-measurement-off",
  "ev-attested-measurement-on",
  "ev-active-decision"
];
const placeholderPattern = /\b(placeholder|synthetic|reconstructed|illustrative|lorem ipsum)\b/i;

for (const path of requiredFiles) {
  const full = join(evidenceRoot, path);
  if (!existsSync(full) || !statSync(full).isFile() || statSync(full).size === 0) report.missing_evidence.push(path);
}

function walk(directory) {
  if (!existsSync(directory)) return [];
  const files = [];
  for (const entry of readdirSync(directory)) {
    if (entry === ".gitkeep") continue;
    const full = join(directory, entry);
    if (statSync(full).isDirectory()) files.push(...walk(full));
    else files.push(full);
  }
  return files;
}

for (const full of walk(evidenceRoot)) {
  const relativePath = relative(evidenceRoot, full).replaceAll("\\", "/");
  if (placeholderPattern.test(relativePath)) report.placeholder_evidence_still_present.push(relativePath);
  if (/\.(json|md|txt)$/i.test(full)) {
    const text = readFileSync(full, "utf8");
    if (placeholderPattern.test(text)) report.placeholder_evidence_still_present.push(`${relativePath}: placeholder wording`);
  }
}

const runtimeMarkers = [
  ["lib/fixture.js", /sample:\/\/|Reconstructed sample fixture|Illustrative sample fixture/],
  ["public/index.html", /reconstructed fixture|Illustrative multimeter display/]
];
for (const [path, pattern] of runtimeMarkers) {
  const full = join(root, path);
  if (existsSync(full) && pattern.test(readFileSync(full, "utf8"))) report.placeholder_evidence_still_present.push(`${path}: runtime placeholder marker`);
}

function readJson(path, category) {
  const full = join(evidenceRoot, path);
  if (!existsSync(full)) {
    report[category].push(`${path}: file missing`);
    return null;
  }
  try { return JSON.parse(readFileSync(full, "utf8")); }
  catch { report[category].push(`${path}: invalid JSON`); return null; }
}

const manifest = readJson("provenance/evidence-manifest.json", "missing_provenance");
if (manifest) {
  if (manifest.fixture_id !== "terelia-valve-1") report.missing_provenance.push("evidence-manifest.json: fixture_id must be terelia-valve-1");
  const entries = Array.isArray(manifest.artifacts) ? manifest.artifacts : [];
  const fields = ["path", "title", "source_owner", "rights_status", "created_at_or_observed_at", "device_id", "revision", "redactions", "sha256"];
  for (const id of requiredEvidenceIds) {
    const entry = entries.find((item) => item?.evidence_id === id);
    if (!entry) { report.missing_provenance.push(`${id}: manifest entry missing`); continue; }
    for (const field of fields) if (entry[field] === undefined || entry[field] === null || entry[field] === "") report.missing_provenance.push(`${id}: ${field} missing`);
    if (entry.approved_for_public_demo !== true) report.missing_provenance.push(`${id}: approved_for_public_demo must be true`);
    if (!/^[a-f0-9]{64}$/.test(String(entry.sha256 || ""))) report.missing_provenance.push(`${id}: sha256 must be 64 lowercase hexadecimal characters`);
    const artifactPath = entry.path ? join(evidenceRoot, entry.path) : null;
    if (artifactPath && existsSync(artifactPath) && statSync(artifactPath).isFile() && /^[a-f0-9]{64}$/.test(String(entry.sha256 || ""))) {
      const actualHash = createHash("sha256").update(readFileSync(artifactPath)).digest("hex");
      if (actualHash !== entry.sha256) report.missing_provenance.push(`${id}: sha256 does not match ${entry.path}`);
    }
  }
}

const citations = readJson("provenance/citations.json", "missing_citations");
if (citations) {
  const entries = Array.isArray(citations.citations) ? citations.citations : [];
  for (const id of requiredEvidenceIds) {
    const entry = entries.find((item) => item?.evidence_id === id);
    if (!entry) { report.missing_citations.push(`${id}: citation missing`); continue; }
    for (const field of ["claim_key", "excerpt", "locator", "public_label"]) if (!entry[field]) report.missing_citations.push(`${id}: ${field} missing`);
  }
}

const measurement = readJson("measurement/measurement-metadata.json", "missing_measurement_metadata");
if (measurement) {
  for (const field of ["actor", "actor_role", "device_id", "terminals", "unit", "meter_mode", "observed_at", "test_conditions", "procedure_ref"]) {
    if (!measurement[field]) report.missing_measurement_metadata.push(`${field} missing`);
  }
  if (measurement.confirmed !== true) report.missing_measurement_metadata.push("confirmed must be true");
  for (const state of ["commanded_off", "commanded_on"]) {
    const reading = measurement.readings?.[state];
    if (!reading || !Number.isFinite(Number(reading.value)) || !reading.evidence_id) report.missing_measurement_metadata.push(`readings.${state} incomplete`);
  }
}

function modelControlledStateKeys(value, path = "$") {
  if (!value || typeof value !== "object") return [];
  const found = [];
  for (const [key, child] of Object.entries(value)) {
    const childPath = `${path}.${key}`;
    if (["truthStatus", "projectState", "gate", "verified", "safe"].includes(key)) found.push(childPath);
    found.push(...modelControlledStateKeys(child, childPath));
  }
  return found;
}

if (phase !== "pre-live") {
  const prepared = readJson("analysis/prepared-analysis.json", "missing_evidence");
  if (prepared) {
    if (prepared.schema_version !== "evidence-analysis.v1") report.missing_provenance.push("prepared-analysis.json: schema_version must be evidence-analysis.v1");
    if (!String(prepared.label || "").includes("successful live OpenAI response")) report.missing_provenance.push("prepared-analysis.json: live-source label missing");
    if (prepared.source?.mode !== "live_openai") report.missing_provenance.push("prepared-analysis.json: source.mode must be live_openai");
    if (prepared.source?.requested_model !== "gpt-5.6-luna") report.missing_provenance.push("prepared-analysis.json: requested_model must be gpt-5.6-luna");
    if (prepared.source?.returned_model !== "gpt-5.6-luna") report.missing_provenance.push("prepared-analysis.json: returned_model must be gpt-5.6-luna");
    if (!/^resp_[A-Za-z0-9_-]+$/.test(String(prepared.source?.response_id || ""))) report.missing_provenance.push("prepared-analysis.json: valid response_id missing");
    if (!Number.isFinite(Date.parse(prepared.source?.completed_at || ""))) report.missing_provenance.push("prepared-analysis.json: valid completed_at missing");
    if (prepared.source?.model_claims_verified !== false) report.missing_provenance.push("prepared-analysis.json: model_claims_verified must remain false");
    const analysisValidation = validateAnalysis(prepared.analysis, new Set(requiredEvidenceIds));
    if (!analysisValidation.ok) report.missing_evidence.push(`prepared-analysis.json: ${analysisValidation.error}`);
    for (const stateKey of modelControlledStateKeys(prepared.analysis)) report.missing_evidence.push(`prepared-analysis.json: model-controlled state key forbidden at ${stateKey}`);
  }
}

let issueCount = 0;
process.stdout.write(`Evidence validation phase: ${phase}\n`);
for (const [category, issues] of Object.entries(report)) {
  process.stdout.write(`\n${category.replaceAll("_", " ").toUpperCase()}\n`);
  if (!issues.length) process.stdout.write("  none\n");
  else for (const issue of [...new Set(issues)].sort()) { process.stdout.write(`  - ${issue}\n`); issueCount += 1; }
}
process.stdout.write(`\nEvidence validation: ${issueCount === 0 ? "PASS" : `FAIL (${issueCount} issue${issueCount === 1 ? "" : "s"})`}\n`);
process.exitCode = issueCount === 0 ? 0 : 1;
