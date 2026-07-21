export const PRE_LIVE_PHASE = "pre-live";
export const POST_LIVE_PHASE = "post-live";
export const SUBMISSION_PHASE = "submission";

export const CORE_REQUIRED_EVIDENCE_FILES = Object.freeze([
  "legacy/legacy-esp32-note.pdf",
  "manual/t16m-manual-excerpt.pdf",
  "hardware/current-controller.jpg",
  "measurement/out1-com-off.jpg",
  "measurement/out1-com-on.jpg",
  "decision/valve-1-decision.md"
]);

export function parseEvidenceValidationPhase(args = []) {
  const option = args.find((argument) => argument.startsWith("--phase="));
  const phase = option ? option.slice("--phase=".length) : POST_LIVE_PHASE;
  if (![PRE_LIVE_PHASE, POST_LIVE_PHASE, SUBMISSION_PHASE].includes(phase)) {
    throw new Error(`Unsupported evidence validation phase: ${phase}`);
  }
  return phase;
}

export function requiredEvidenceFilesForPhase(phase) {
  if (![PRE_LIVE_PHASE, POST_LIVE_PHASE, SUBMISSION_PHASE].includes(phase)) {
    throw new Error(`Unsupported evidence validation phase: ${phase}`);
  }
  return phase === PRE_LIVE_PHASE
    ? [...CORE_REQUIRED_EVIDENCE_FILES]
    : [...CORE_REQUIRED_EVIDENCE_FILES, "analysis/prepared-analysis.json"];
}
