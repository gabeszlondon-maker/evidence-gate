import { randomUUID } from "node:crypto";

export const preparedAnalysis = Object.freeze({
  run_summary: "The legacy source documents an ESP32-C3 Super Mini plus relay-module learner prototype, while the active decision concerns a KinCony T16M. The source contexts differ and cannot establish a transferable physical wiring instruction.",
  evidence_context: {
    device_id: "kincony-t16m-bench-a",
    version: "T16M current controller",
    ambiguities: ["The source set does not provide technical interpretation sufficient for final T16M physical wiring approval."]
  },
  claims: [
    {
      local_id: "claim-legacy-relay-control",
      subject_key: "esp32-relay-prototype",
      predicate_key: "relay_input_connection",
      value: "relay input connects to a selected ESP32 GPIO",
      unit: null,
      context: { mode: "learner prototype", location: "ESP32-C3 Super Mini and relay module" },
      evidence_id: "ev-legacy-note",
      source_excerpt: "Relé GND menjen ESP32 GND-re. Relé IN menjen a kiválasztott ESP32 GPIO pinre.",
      source_locator: "Original chat export · page 8 of 10 · section 7, Relé bekötés pumpa nélkül",
      missing_context: []
    },
    {
      local_id: "claim-current-architecture",
      subject_key: "kincony-t16m",
      predicate_key: "controller_architecture",
      value: "ESP32-S3 controller with 16 MOSFET output channels",
      unit: null,
      context: { mode: "official product specification", location: "KinCony T16M" },
      evidence_id: "ev-current-manual",
      source_excerpt: "The KinCony T16M is identified as an ESP32-S3 controller with 16 MOSFET output channels.",
      source_locator: "Project-authored primary-source summary · page 1 · Supported statements",
      missing_context: ["final physical wiring interpretation"]
    },
    {
      local_id: "claim-controller-id",
      subject_key: "bench-controller",
      predicate_key: "device_identity",
      value: "KinCony T16M",
      unit: null,
      context: { mode: null, location: "bench controller label" },
      evidence_id: "ev-controller-photo",
      source_excerpt: "Visible controller markings include KinCony and T16M Smart Controller; the channel map and INPUT/OUTPUT terminal region are visible.",
      source_locator: "Full frame · lower-center controller body and terminal legend",
      missing_context: []
    }
  ],
  candidate_relations: [
    {
      left_claim: "claim-legacy-relay-control",
      right_claim: "claim-current-architecture",
      type: "different_context",
      reason: "The sources describe different controller architectures; the legacy relay instruction is not a T16M physical wiring instruction.",
      possible_consequence: "Automatically reusing the legacy instruction can produce an unsupported T16M wiring decision.",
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
      createdAt: "2026-05-14T00:00:00.000Z",
      observedAt: null,
      ingestedAt: now,
      authorOrActor: "ChatGPT assistant instruction",
      contentHash: "b141b1848887665d3662b9e94144a0eafbf959f78ae4517b1a22f00434257fb9",
      storageRef: "evidence://legacy/legacy-esp32-note.pdf",
      rightsLabel: "Original conversation export · LEGACY_EVIDENCE",
      status: "legacy",
      excerpt: preparedAnalysis.claims[0].source_excerpt,
      locator: preparedAnalysis.claims[0].source_locator
    },
    {
      id: "ev-current-manual",
      projectId: "terelia-valve-1",
      kind: "manual",
      title: "Current T16M official-source summary",
      deviceId: "kincony-t16m-bench-a",
      version: "Current controller",
      createdAt: "2026-07-21T00:00:00.000Z",
      observedAt: null,
      ingestedAt: now,
      authorOrActor: "Evidence Gate project from official KinCony sources",
      contentHash: "931b5408e84fe91701f5bf934faa19f42d19a6d37bd7ab155f1c202133366a84",
      storageRef: "evidence://manual/t16m-manual-excerpt.pdf",
      rightsLabel: "Project-authored official-primary-source summary",
      status: "accepted",
      excerpt: preparedAnalysis.claims[1].source_excerpt,
      locator: preparedAnalysis.claims[1].source_locator
    },
    {
      id: "ev-controller-photo",
      projectId: "terelia-valve-1",
      kind: "photo",
      title: "Current KinCony T16M controller photograph",
      deviceId: "kincony-t16m-bench-a",
      version: "Current controller",
      createdAt: "2026-07-21T01:28:02.006667+02:00",
      observedAt: "2026-07-21T01:28:02.006667+02:00",
      ingestedAt: now,
      authorOrActor: "Gábor Juhász",
      contentHash: "52c568d3e2497924264a0b1df0295a4a6e311ba96c5b44c0bbc519a31e4be65e",
      storageRef: "evidence://hardware/current-controller.jpg",
      rightsLabel: "Authentic physical evidence · owned and approved for public demo",
      status: "accepted",
      excerpt: preparedAnalysis.claims[2].source_excerpt,
      locator: preparedAnalysis.claims[2].source_locator
    }
  ];

  return {
    projectId: "terelia-valve-1",
    projectName: "Evidence Gate",
    fixtureLabel: "Evidence Gate · mixed-source case record",
    activeDecision: {
      id: "decision-valve-1-wiring",
      question: "Can we approve today's Valve 1 wiring instruction?",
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
      reason: "Canonical evidence case restored.",
      createdAt: now
    }]
  };
}
