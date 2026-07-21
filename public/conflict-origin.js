function evidenceLabels(evidence) {
  const metadata = `${evidence?.rightsLabel || ""} ${evidence?.storageRef || ""}`.toLowerCase();
  const labels = [];

  if (metadata.includes("reconstructed")) labels.push("Reconstructed evidence");
  if (metadata.includes("sample") || evidence?.storageRef?.startsWith("sample://")) labels.push("Sample evidence");
  if (!labels.length) labels.push("Real evidence");

  return labels;
}

function controllerName(state, controllerEvidence) {
  const identityClaim = state.claims?.find((claim) => claim.evidence_id === controllerEvidence?.id && claim.predicate_key === "device_identity");
  if (identityClaim?.value) return identityClaim.value;
  return state.activeDecision?.scope?.split("·")[0]?.trim() || controllerEvidence?.version || "Current controller";
}

function legacyName(legacyEvidence) {
  return legacyEvidence?.version?.split("·")[0]?.trim() || legacyEvidence?.title || "Legacy controller";
}

export function deriveConflictOrigin(state) {
  const legacyEvidence = state.evidence?.find((item) => item.status === "legacy");
  const controllerEvidence = state.evidence?.find((item) => item.kind === "photo" && item.status === "accepted");
  const measurementEvidence = state.validationResult
    ? state.evidence?.find((item) => item.id === state.validationResult.evidenceId)
    : null;
  const legacyController = legacyName(legacyEvidence);
  const currentController = controllerName(state, controllerEvidence);
  const validationMissing = !state.validationResult || state.validationResult.status !== "accepted";
  const explanation = validationMissing
    ? `The legacy instruction was written for the ${legacyController}, while this decision concerns the ${currentController}. Those controller contexts and output paths are different, and no current OUT1-to-COM physical observation has been attested, so the legacy instruction cannot be automatically reused.`
    : `The legacy instruction was written for the ${legacyController}, while this decision concerns the ${currentController}. It was not automatically reused: the current controller required its own attested OUT1-to-COM physical observation.`;

  return {
    legacy: {
      controller: legacyController,
      evidenceId: legacyEvidence?.id || null,
      title: legacyEvidence?.title || "Legacy source",
      locator: legacyEvidence?.locator || "Source locator unavailable",
      labels: evidenceLabels(legacyEvidence)
    },
    current: {
      controller: currentController,
      evidenceId: controllerEvidence?.id || null,
      title: controllerEvidence?.title || "Current controller source",
      locator: controllerEvidence?.locator || "Source locator unavailable",
      labels: evidenceLabels(controllerEvidence)
    },
    validation: {
      missing: validationMissing,
      label: validationMissing ? "Missing before attestation" : "Attested physical validation present",
      detail: validationMissing
        ? "No accepted current OUT1-to-COM physical observation exists in project state."
        : `${state.validationResult.value} ${state.validationResult.unit} across ${state.validationResult.terminals} · ${state.validationResult.operatingState}.`,
      evidenceId: measurementEvidence?.id || null,
      locator: measurementEvidence?.locator || null,
      labels: measurementEvidence ? evidenceLabels(measurementEvidence) : []
    },
    explanation
  };
}
