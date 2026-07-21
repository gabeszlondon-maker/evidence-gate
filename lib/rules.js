import { randomUUID } from "node:crypto";
import { validateAttestation } from "./schemas.js";

function event(type, previousState, resultingState, actor, reason, details = {}) {
  return { id: randomUUID(), type, previousState, resultingState, actor, reason, details, createdAt: new Date().toISOString() };
}

export function applyAnalysis(state, analysis, run) {
  const previousState = state.projectState;
  const claims = analysis.claims.map((claim) => ({
    ...claim,
    id: claim.local_id,
    extractionStatus: "candidate",
    truthStatus: "unverified",
    riskLevel: analysis.candidate_relations.some((r) => r.left_claim === claim.local_id || r.right_claim === claim.local_id) ? "high" : "medium",
    modelRunId: run.id
  }));
  const conflicts = analysis.candidate_relations
    .filter((relation) => relation.type === "contradicts")
    .map((relation) => ({
      id: randomUUID(),
      leftClaimId: relation.left_claim,
      rightClaimId: relation.right_claim,
      type: relation.type,
      reason: relation.reason,
      consequence: relation.possible_consequence,
      riskLevel: relation.risk_level,
      reviewStatus: "accepted",
      resolutionStatus: "unresolved"
    }));
  const legacyClaim = claims.find((claim) => state.evidence.find((item) => item.id === claim.evidence_id)?.status === "legacy");
  const currentClaim = claims.find((claim) => state.evidence.find((item) => item.id === claim.evidence_id)?.status === "accepted" && claim.evidence_id !== "ev-controller-photo");
  const contextMismatch = state.activeDecision.riskLevel === "high" && analysis.evidence_sufficiency !== "sufficient" && legacyClaim && currentClaim;
  if (!conflicts.length && contextMismatch) {
    conflicts.push({
      id: randomUUID(),
      leftClaimId: legacyClaim.id,
      rightClaimId: currentClaim.id,
      type: "context_mismatch_requires_validation",
      reason: "A legacy controller instruction and current-controller evidence both affect this high-risk decision, but no current attested observation resolves which instruction may govern it.",
      consequence: "Using the legacy instruction can wire the current controller incorrectly.",
      riskLevel: "high",
      reviewStatus: "accepted_by_context_rule",
      resolutionStatus: "unresolved"
    });
  }
  const highRiskConflict = conflicts.some((conflict) => conflict.riskLevel === "high" && conflict.resolutionStatus === "unresolved");
  const missingHighRiskValidation = state.activeDecision.riskLevel === "high" && analysis.evidence_sufficiency !== "sufficient";
  const blocked = highRiskConflict || missingHighRiskValidation;
  const nextState = blocked ? "unsafe_to_proceed" : analysis.evidence_sufficiency === "sufficient" ? "review_required" : "needs_validation";
  const validationTask = blocked ? {
    id: randomUUID(),
    decisionKey: state.activeDecision.id,
    requiredObservation: "Measure OUT1 relative to COM in the off and on states.",
    requiredContext: ["current device", "OUT1 / COM terminals", "operating state", "numeric value", "unit", "actor", "timestamp"],
    procedureText: "Using an approved test method, record OUT1-to-COM in both commanded states. Stop if the device identity or terminals cannot be confirmed.",
    riskControls: ["De-energize before changing connections.", "Use the team’s approved measurement procedure.", "Do not proceed if labels are unreadable."],
    status: "open"
  } : null;
  return {
    ...state,
    projectState: nextState,
    gate: blocked ? "blocked" : "review_required",
    evidenceSufficiency: analysis.evidence_sufficiency,
    claims,
    conflicts,
    validationTask,
    analysisRun: run,
    audit: [...state.audit, event("analysis_accepted", previousState, nextState, "rule-engine", highRiskConflict ? "Rules 3 and 6: unresolved high-risk contradiction or device-context mismatch blocks the active decision." : missingHighRiskValidation ? "Rule 4: required current validation is missing for a high-risk decision." : "Analysis stored without granting verified status.", { analysisMode: run.mode })]
  };
}

export function submitAttestation(state, input) {
  const check = validateAttestation(input);
  if (!check.ok) return { ok: false, error: "Required attestation metadata is incomplete.", missing: check.missing, state };
  if (!state.validationTask || state.validationTask.status !== "open") return { ok: false, error: "No open validation task exists.", missing: [], state };
  if (input.deviceId !== "kincony-t16m-bench-a" || !String(input.terminals).toUpperCase().includes("OUT1") || !String(input.terminals).toUpperCase().includes("COM")) {
    return { ok: false, error: "The attestation does not match the current device and required terminals.", missing: ["matching device and terminals"], state };
  }
  const previousState = state.projectState;
  const validationEvidenceId = "ev-attested-measurement";
  const validationResult = {
    id: randomUUID(),
    taskId: state.validationTask.id,
    evidenceId: validationEvidenceId,
    actor: input.actor,
    deviceId: input.deviceId,
    terminals: input.terminals,
    operatingState: input.operatingState,
    value: check.value,
    unit: input.unit,
    observedAt: input.observedAt,
    attestedAt: new Date().toISOString(),
    confirmed: true,
    status: "accepted"
  };
  const evidence = [...state.evidence, {
    id: validationEvidenceId,
    projectId: state.projectId,
    kind: "measurement",
    title: "Attested OUT1-to-COM measurement",
    deviceId: input.deviceId,
    version: "Current controller",
    createdAt: input.observedAt,
    observedAt: input.observedAt,
    ingestedAt: validationResult.attestedAt,
    authorOrActor: input.actor,
    contentHash: `attested:${validationResult.id}`,
    storageRef: "attestation://current-session",
    rightsLabel: "Human-attested current observation",
    status: "accepted",
    excerpt: `${check.value} ${input.unit} measured across ${input.terminals} in ${input.operatingState}.`,
    locator: "Attestation record · accepted observation"
  }];
  const legacyClaimIds = new Set(state.claims.filter((claim) => claim.evidence_id === "ev-legacy-note").map((claim) => claim.id));
  const claims = state.claims.map((claim) => legacyClaimIds.has(claim.id) ? { ...claim, truthStatus: "superseded" } : claim);
  claims.push({
    id: "claim-attested-output",
    local_id: "claim-attested-output",
    subject_key: "valve-1-output",
    predicate_key: "measured_output",
    value: check.value,
    unit: input.unit,
    context: { mode: input.operatingState, location: input.terminals },
    evidence_id: validationEvidenceId,
    source_excerpt: `${check.value} ${input.unit} measured across ${input.terminals} in ${input.operatingState}.`,
    source_locator: "Attestation record",
    missing_context: [],
    extractionStatus: "accepted",
    truthStatus: "verified",
    riskLevel: "high",
    modelRunId: null
  });
  const conflicts = state.conflicts.map((conflict) => ({ ...conflict, resolutionStatus: "resolved_by_attested_measurement" }));
  const currentClaim = claims.find((claim) => claim.evidence_id === "ev-current-manual");
  const controllerClaim = claims.find((claim) => claim.evidence_id === "ev-controller-photo");
  const allowedClaimIds = [currentClaim?.id, controllerClaim?.id, "claim-attested-output"].filter(Boolean);
  const sourceCitations = [
    currentClaim ? { claimId: currentClaim.id, evidenceId: "ev-current-manual", locator: currentClaim.source_locator || "T16M sample manual · p. 6" } : null,
    controllerClaim ? { claimId: controllerClaim.id, evidenceId: "ev-controller-photo", locator: controllerClaim.source_locator || "Controller photo · label region" } : null,
    { claimId: "claim-attested-output", evidenceId: validationEvidenceId, locator: "Attestation record" }
  ].filter(Boolean);
  const brief = {
    decision: state.activeDecision.question,
    currentInstruction: "Use only the current T16M OUT1 / COM path for the Valve 1 build. Follow the approved team procedure and the current device documentation before changing physical connections.",
    allowedClaimIds,
    sourceCitations,
    limitations: ["Decision support prototype; not a certified engineering approval.", "The attestation records provenance but cannot independently observe physical reality."],
    nextAction: "Release the current, cited instruction to the build owner."
  };
  return {
    ok: true,
    state: {
      ...state,
      projectState: "safe_to_proceed",
      gate: "safe",
      evidenceSufficiency: "sufficient",
      evidence,
      claims,
      conflicts,
      validationTask: { ...state.validationTask, status: "satisfied" },
      validationResult,
      brief,
      audit: [
        ...state.audit,
        event("attestation_accepted", previousState, "validated_evidence", input.actor, "Rule 7: complete human attestation accepted for the current device and terminals.", { evidenceId: validationEvidenceId }),
        event("scoped_supersession", "validated_evidence", "resolved", "rule-engine", "Rule 8: legacy ESP32 claims are superseded only for the T16M Valve 1 decision.", { oldClaimIds: [...legacyClaimIds], newClaimId: "claim-attested-output", scope: state.activeDecision.scope }),
        event("brief_allow_list_passed", "resolved", "safe_to_proceed", "rule-engine", "Rule 5: every current instruction citation maps to an allowed claim.", { allowedClaimIds: brief.allowedClaimIds })
      ]
    }
  };
}

export function introduceNewMaterialEvidence(state) {
  if (state.projectState !== "safe_to_proceed") return state;
  return {
    ...state,
    projectState: "review_required",
    gate: "review_required",
    brief: null,
    audit: [...state.audit, event("material_evidence_added", "safe_to_proceed", "review_required", "system", "Rule 10: new material evidence reopens the decision.")]
  };
}
