export const EVIDENCE_KINDS = ["note", "manual", "photo", "measurement", "decision", "ai_output"];
export const EVIDENCE_STATUSES = ["unreviewed", "accepted", "rejected", "legacy", "superseded"];
export const CLAIM_TRUTH_STATUSES = ["unverified", "verified", "legacy", "superseded"];
export const PROJECT_STATES = [
  "review_required",
  "analysis_failed",
  "needs_validation",
  "conflict_detected",
  "unsafe_to_proceed",
  "evidence_proposed",
  "validated_evidence",
  "resolved",
  "safe_to_proceed"
];

export const analysisSchema = {
  type: "object",
  additionalProperties: false,
  required: ["run_summary", "evidence_context", "claims", "candidate_relations", "evidence_sufficiency"],
  properties: {
    run_summary: { type: "string" },
    evidence_context: {
      type: "object",
      additionalProperties: false,
      required: ["device_id", "version", "ambiguities"],
      properties: {
        device_id: { type: ["string", "null"] },
        version: { type: ["string", "null"] },
        ambiguities: { type: "array", items: { type: "string" } }
      }
    },
    claims: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["local_id", "subject_key", "predicate_key", "value", "unit", "context", "evidence_id", "source_excerpt", "source_locator", "missing_context"],
        properties: {
          local_id: { type: "string" },
          subject_key: { type: "string" },
          predicate_key: { type: "string" },
          value: { type: ["string", "number", "boolean", "null"] },
          unit: { type: ["string", "null"] },
          context: {
            type: "object",
            additionalProperties: false,
            required: ["mode", "location"],
            properties: {
              mode: { type: ["string", "null"] },
              location: { type: ["string", "null"] }
            }
          },
          evidence_id: { type: "string" },
          source_excerpt: { type: "string" },
          source_locator: { type: "string" },
          missing_context: { type: "array", items: { type: "string" } }
        }
      }
    },
    candidate_relations: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["left_claim", "right_claim", "type", "reason", "possible_consequence", "risk_level"],
        properties: {
          left_claim: { type: "string" },
          right_claim: { type: "string" },
          type: { type: "string", enum: ["supports", "contradicts", "duplicates", "different_context"] },
          reason: { type: "string" },
          possible_consequence: { type: "string" },
          risk_level: { type: "string", enum: ["low", "medium", "high"] }
        }
      }
    },
    evidence_sufficiency: { type: "string", enum: ["insufficient", "partial", "sufficient"] }
  }
};

export function validateAnalysis(result, evidenceIds) {
  if (!result || typeof result !== "object") return { ok: false, error: "Analysis is not an object." };
  if (!Array.isArray(result.claims) || !Array.isArray(result.candidate_relations)) return { ok: false, error: "Claims or relations are missing." };
  if (!["insufficient", "partial", "sufficient"].includes(result.evidence_sufficiency)) return { ok: false, error: "Evidence sufficiency is invalid." };
  const localIds = new Set();
  for (const claim of result.claims) {
    if (!claim.local_id || localIds.has(claim.local_id)) return { ok: false, error: "Claim identifiers must be unique." };
    if (!evidenceIds.has(claim.evidence_id)) return { ok: false, error: "Analysis referenced unknown evidence." };
    if (!claim.source_excerpt || !claim.source_locator) return { ok: false, error: "Every claim requires an excerpt and locator." };
    localIds.add(claim.local_id);
  }
  for (const relation of result.candidate_relations) {
    if (!localIds.has(relation.left_claim) || !localIds.has(relation.right_claim)) return { ok: false, error: "Relation referenced an unknown claim." };
  }
  return { ok: true };
}

export function validateAttestation(input) {
  const required = ["actor", "deviceId", "terminals", "operatingState", "value", "unit", "observedAt", "confirmed"];
  const missing = required.filter((key) => input?.[key] === undefined || input?.[key] === null || input?.[key] === "" || (key === "confirmed" && input?.[key] !== true));
  if (missing.length) return { ok: false, missing };
  const numericValue = Number(input.value);
  if (!Number.isFinite(numericValue)) return { ok: false, missing: ["valid numeric value"] };
  return { ok: true, value: numericValue };
}

export function validateEvidenceRecord(record) {
  return Boolean(record?.id && EVIDENCE_KINDS.includes(record.kind) && record.title && record.contentHash && EVIDENCE_STATUSES.includes(record.status));
}
