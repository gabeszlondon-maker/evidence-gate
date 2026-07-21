import { createHash, randomUUID } from "node:crypto";

function hash(value) {
  return createHash("sha256").update(value).digest("hex");
}

export const preparedAnalysis = Object.freeze({
  run_summary: "The legacy ESP32 note and current T16M sources describe opposite output-switching behavior. The current controller has not yet been physically validated.",
  evidence_context: {
    device_id: "kincony-t16m-bench-a",
    version: "T16M current controller",
    ambiguities: ["No current, attested OUT1-to-COM measurement is present."]
  },
  claims: [
    {
      local_id: "claim-legacy-switching",
      subject_key: "valve-1-output",
      predicate_key: "switching_behavior",
      value: "relay switches the positive supply",
      unit: null,
      context: { mode: "energized", location: "ESP32 relay channel 1" },
      evidence_id: "ev-legacy-note",
      source_excerpt: "Valve 1: route +12 V through relay channel 1; ground returns directly to supply ground.",
      source_locator: "Legacy build note · lines 8–10",
      missing_context: []
    },
    {
      local_id: "claim-current-switching",
      subject_key: "valve-1-output",
      predicate_key: "switching_behavior",
      value: "current controller output uses OUT1 relative to COM",
      unit: null,
      context: { mode: "controlled output", location: "T16M OUT1 / COM" },
      evidence_id: "ev-current-manual",
      source_excerpt: "Connect the load between the selected OUT terminal and COM. Confirm output behavior for the installed controller revision.",
      source_locator: "T16M sample manual · p. 6, Output terminals",
      missing_context: ["attested physical reading"]
    },
    {
      local_id: "claim-controller-id",
      subject_key: "bench-controller",
      predicate_key: "device_identity",
      value: "KinCony T16M",
      unit: null,
      context: { mode: null, location: "bench controller label" },
      evidence_id: "ev-controller-photo",
      source_excerpt: "Device label and OUT1 / COM terminal markings are visible in the sample photograph.",
      source_locator: "Controller photo · label region",
      missing_context: []
    }
  ],
  candidate_relations: [
    {
      left_claim: "claim-legacy-switching",
      right_claim: "claim-current-switching",
      type: "contradicts",
      reason: "The sources prescribe different power paths for the same Valve 1 decision and refer to different controller architectures.",
      possible_consequence: "Using the old instruction can wire the current controller incorrectly.",
      risk_level: "high"
    }
  ],
  evidence_sufficiency: "partial"
});

export function createFixture() {
  const now = new Date().toISOString();
  const evidence = [
    {
      id: "ev-legacy-note",
      projectId: "terelia-valve-1",
      kind: "note",
      title: "Legacy ESP32 build note",
      deviceId: "esp32-relay-prototype",
      version: "ESP32-C3 Super Mini prototype · legacy",
      createdAt: "2025-11-08T09:30:00.000Z",
      observedAt: null,
      ingestedAt: now,
      authorOrActor: "Sample project record",
      contentHash: hash("legacy-esp32-note-v1"),
      storageRef: "sample://legacy-note",
      rightsLabel: "Reconstructed sample fixture",
      status: "legacy",
      excerpt: preparedAnalysis.claims[0].source_excerpt,
      locator: preparedAnalysis.claims[0].source_locator
    },
    {
      id: "ev-current-manual",
      projectId: "terelia-valve-1",
      kind: "manual",
      title: "Current T16M manual excerpt",
      deviceId: "kincony-t16m-bench-a",
      version: "Current controller",
      createdAt: "2026-07-18T12:00:00.000Z",
      observedAt: null,
      ingestedAt: now,
      authorOrActor: "Sample manufacturer excerpt",
      contentHash: hash("current-t16m-manual-sample-v1"),
      storageRef: "sample://t16m-manual",
      rightsLabel: "Reconstructed sample fixture",
      status: "accepted",
      excerpt: preparedAnalysis.claims[1].source_excerpt,
      locator: preparedAnalysis.claims[1].source_locator
    },
    {
      id: "ev-controller-photo",
      projectId: "terelia-valve-1",
      kind: "photo",
      title: "Current controller photograph",
      deviceId: "kincony-t16m-bench-a",
      version: "Current controller",
      createdAt: "2026-07-19T08:10:00.000Z",
      observedAt: "2026-07-19T08:10:00.000Z",
      ingestedAt: now,
      authorOrActor: "Sample project record",
      contentHash: hash("current-controller-photo-sample-v1"),
      storageRef: "sample://controller-photo",
      rightsLabel: "Illustrative sample fixture",
      status: "accepted",
      excerpt: preparedAnalysis.claims[2].source_excerpt,
      locator: preparedAnalysis.claims[2].source_locator
    }
  ];

  return {
    projectId: "terelia-valve-1",
    projectName: "Terelia Garden",
    fixtureLabel: "Sample project · reconstructed evidence",
    activeDecision: {
      id: "decision-valve-1-wiring",
      question: "Can we approve today’s Valve 1 wiring instruction?",
      riskLevel: "high",
      scope: "KinCony T16M · Valve 1 · OUT1 / COM"
    },
    projectState: "review_required",
    gate: "review_required",
    evidenceSufficiency: "insufficient",
    evidence,
    claims: [],
    conflicts: [],
    validationTask: null,
    validationResult: null,
    analysisRun: null,
    brief: null,
    audit: [{
      id: randomUUID(),
      type: "fixture_reset",
      previousState: null,
      resultingState: "review_required",
      actor: "system",
      reason: "Canonical sample fixture restored.",
      createdAt: now
    }]
  };
}
