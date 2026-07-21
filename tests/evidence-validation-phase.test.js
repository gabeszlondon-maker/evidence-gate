import test from "node:test";
import assert from "node:assert/strict";
import {
  CORE_REQUIRED_EVIDENCE_FILES,
  parseEvidenceValidationPhase,
  requiredEvidenceFilesForPhase
} from "../lib/evidence-validation-phase.js";

test("pre-live validation requires every core evidence file but not prepared analysis", () => {
  const phase = parseEvidenceValidationPhase(["--phase=pre-live"]);
  const required = requiredEvidenceFilesForPhase(phase);
  assert.deepEqual(required, [...CORE_REQUIRED_EVIDENCE_FILES]);
  assert.equal(required.includes("analysis/prepared-analysis.json"), false);
});

test("post-live validation adds prepared analysis without weakening core evidence requirements", () => {
  const phase = parseEvidenceValidationPhase(["--phase=post-live"]);
  const required = requiredEvidenceFilesForPhase(phase);
  assert.deepEqual(required.slice(0, CORE_REQUIRED_EVIDENCE_FILES.length), [...CORE_REQUIRED_EVIDENCE_FILES]);
  assert.equal(required.at(-1), "analysis/prepared-analysis.json");
});

test("post-live is the strict default and unsupported phases fail closed", () => {
  assert.equal(parseEvidenceValidationPhase([]), "post-live");
  assert.throws(() => parseEvidenceValidationPhase(["--phase=unknown"]), /Unsupported evidence validation phase/);
  assert.throws(() => requiredEvidenceFilesForPhase("unknown"), /Unsupported evidence validation phase/);
});
