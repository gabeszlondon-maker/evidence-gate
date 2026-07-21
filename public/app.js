import { deriveConflictOrigin } from "./conflict-origin.js";
import { sourceExcerptPresentation } from "./source-modal.js";
import { resetAttestationForm } from "./validation-form.js";

const app = document.querySelector("#app");
const resetButton = document.querySelector("#reset-button");
const guideButton = document.querySelector("#guide-button");
const guidePanel = document.querySelector("#guide-panel");
const sourceDialog = document.querySelector("#source-dialog");
const validationDialog = document.querySelector("#validation-dialog");
const auditDialog = document.querySelector("#audit-dialog");
const form = document.querySelector("#attestation-form");
const formError = document.querySelector("#form-error");
const toast = document.querySelector("#toast");
let state = null;

const escapeHtml = (value) => String(value ?? "").replace(/[&<>'"]/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[character]);
const formatDate = (value) => value ? new Intl.DateTimeFormat("en", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value)) : "Not recorded";

async function api(path, options = {}) {
  const response = await fetch(path, { ...options, headers: { "Content-Type": "application/json", ...(options.headers || {}) } });
  const payload = await response.json();
  if (!response.ok) {
    const error = new Error(payload.error || "Request failed.");
    error.payload = payload;
    throw error;
  }
  return payload;
}

function showToast(message) {
  toast.textContent = message;
  toast.hidden = false;
  setTimeout(() => { toast.hidden = true; }, 3500);
}

function evidenceCard(item) {
  const icons = { note: "N", manual: "M", photo: "P", measurement: "V" };
  const labels = { legacy: "Legacy evidence", accepted: "Current evidence", superseded: "Superseded" };
  return `<article class="evidence-card">
    <div class="evidence-type"><span class="type-icon" aria-hidden="true">${icons[item.kind] || "E"}</span><span class="status-label">${escapeHtml(labels[item.status] || item.status)}</span></div>
    <h3>${escapeHtml(item.title)}</h3>
    <p>${escapeHtml(item.version || "Version not recorded")}</p>
    <div class="meta">
      <div class="meta-row"><span>Source date</span><strong>${escapeHtml(formatDate(item.createdAt).split(",")[0])}</strong></div>
      <div class="meta-row"><span>Provenance</span><strong>${escapeHtml(item.rightsLabel)}</strong></div>
    </div>
    <button class="text-button" data-source="${escapeHtml(item.id)}" type="button">View source excerpt</button>
  </article>`;
}

function originEvidence(entry, eyebrow) {
  const labelChips = entry.labels.map((label) => `<span class="origin-label">${escapeHtml(label)}</span>`).join("");
  return `<article class="origin-source">
    <p class="eyebrow">${escapeHtml(eyebrow)}</p>
    <h3>${escapeHtml(entry.controller)}</h3>
    <p>${escapeHtml(entry.title)}</p>
    <div class="origin-labels" aria-label="Evidence classification">${labelChips}</div>
    <span class="locator">${escapeHtml(entry.locator)}</span>
    ${entry.evidenceId ? `<button class="text-button" data-source="${escapeHtml(entry.evidenceId)}" type="button">View original source citation</button>` : ""}
  </article>`;
}

function conflictOriginPanel() {
  const origin = deriveConflictOrigin(state);
  const validationLabels = origin.validation.labels.map((label) => `<span class="origin-label">${escapeHtml(label)}</span>`).join("");
  return `<section class="origin-panel" aria-labelledby="origin-title">
    <div class="origin-heading"><div><p class="eyebrow">READ-ONLY CONTEXT</p><h2 id="origin-title">Origin of the conflict</h2></div><span class="chip">Derived from project evidence</span></div>
    <div class="origin-grid">
      ${originEvidence(origin.legacy, "LEGACY SOURCE BELONGS TO")}
      ${originEvidence(origin.current, "CURRENT CONTROLLER")}
    </div>
    <div class="origin-validation ${origin.validation.missing ? "is-missing" : "is-present"}">
      <div><p class="eyebrow">CURRENT OUT1-TO-COM PHYSICAL VALIDATION</p><strong>${escapeHtml(origin.validation.label)}</strong><p>${escapeHtml(origin.validation.detail)}</p>${validationLabels ? `<div class="origin-labels">${validationLabels}</div>` : ""}</div>
      ${origin.validation.evidenceId ? `<button class="text-button" data-source="${escapeHtml(origin.validation.evidenceId)}" type="button">View attestation citation</button>` : ""}
    </div>
    <div class="origin-explanation"><strong>Why the legacy instruction cannot be automatically reused</strong><p>${escapeHtml(origin.explanation)}</p></div>
  </section>`;
}

function runRecord() {
  if (!state.analysisRun) return "";
  const run = state.analysisRun;
  return `<div class="run-record ${run.mode === "prepared_fallback" ? "fallback" : ""}" role="status">
    <span aria-hidden="true">${run.mode === "prepared_fallback" ? "↻" : "✦"}</span>
    <strong>${escapeHtml(run.label)}</strong>
    <span>${escapeHtml(run.schemaVersion)} · ${escapeHtml(run.requestedModel)}</span>
  </div>`;
}

function renderReview() {
  app.innerHTML = `
    <section class="gate gate-review" aria-labelledby="gate-title">
      <span class="gate-icon" aria-hidden="true">!</span>
      <div class="gate-copy"><h2 id="gate-title">Review required</h2><p>Three sources are ready. Analyze them before approving an instruction for the current controller.</p></div>
      <div class="gate-proof"><strong>Evidence unreviewed</strong><span>No state has been verified</span></div>
    </section>
    <div class="section-head"><div><p class="eyebrow">EVIDENCE INBOX</p><h2>Three sources shape this decision</h2><p>Each source keeps its device context, date, and exact excerpt.</p></div><span class="chip">3 ready</span></div>
    <section class="evidence-grid" aria-label="Project evidence">${state.evidence.map(evidenceCard).join("")}</section>
    ${conflictOriginPanel()}
    <div class="primary-row"><p>GPT-5.6 is attempted server-side. If unavailable, the product uses an unmistakably labelled prepared analysis and keeps deterministic authority in code.</p><button class="button button-primary" id="analyze-button" type="button">Analyze current evidence →</button></div>`;
  document.querySelector("#analyze-button").addEventListener("click", analyze);
  bindSourceButtons();
}

function claimCard(claim, evidence, kind) {
  return `<article class="claim-card ${kind}">
    <div class="claim-top"><span class="chip ${kind === "current" ? "chip-red" : ""}">${kind === "current" ? "Current controller" : "Legacy controller"}</span><span class="status-label">AI-extracted candidate</span></div>
    <h3>${escapeHtml(evidence.title)}</h3>
    <p class="claim-value">${escapeHtml(claim.value)}</p>
    <blockquote class="excerpt">${escapeHtml(claim.source_excerpt)}</blockquote>
    <span class="locator">${escapeHtml(claim.source_locator)}</span>
    <button class="text-button" data-source="${escapeHtml(evidence.id)}" type="button">Inspect source</button>
  </article>`;
}

function renderConflict() {
  const legacyClaim = state.claims.find((claim) => claim.evidence_id === "ev-legacy-note");
  const currentClaim = state.claims.find((claim) => claim.evidence_id === "ev-current-manual");
  const legacyEvidence = state.evidence.find((item) => item.id === legacyClaim.evidence_id);
  const currentEvidence = state.evidence.find((item) => item.id === currentClaim.evidence_id);
  const conflict = state.conflicts[0];
  app.innerHTML = `
    <section class="gate gate-blocked" aria-labelledby="gate-title">
      <span class="gate-icon" aria-hidden="true">×</span>
      <div class="gate-copy"><h2 id="gate-title">Unsafe to proceed</h2><p>The legacy and current sources belong to different controller contexts, and the current decision still requires deterministic validation.</p></div>
      <div class="gate-proof"><strong>Blocked by rule 3</strong><span>Unresolved high-risk conflict</span></div>
    </section>
    ${runRecord()}
    <div class="section-head"><div><p class="eyebrow">CONTEXT CONFLICT DETECTED</p><h2>One decision. Two different controller architectures.</h2><p>The sources are preserved in their original controller context.</p></div><span class="chip chip-red">High risk</span></div>
    <section class="conflict-layout" aria-label="Conflicting claims">
      ${claimCard(legacyClaim, legacyEvidence, "legacy")}
      ${claimCard(currentClaim, currentEvidence, "current")}
    </section>
    ${conflictOriginPanel()}
    <div class="consequence"><span class="consequence-icon" aria-hidden="true">!</span><div><strong>Why this matters</strong><p>${escapeHtml(conflict.consequence)}</p></div></div>
    <section class="validation-card" aria-labelledby="validation-title">
      <div><p class="eyebrow">NEXT REQUIRED ACTION</p><h3 id="validation-title">Validate current output behavior</h3><p>${escapeHtml(state.validationTask.requiredObservation)}</p><div class="task-list"><span class="chip">Current T16M</span><span class="chip">OUT1 / COM</span><span class="chip">Off + on state</span><span class="chip">Human attestation</span></div></div>
      <button class="button button-danger" id="validate-button" type="button">Add validation evidence →</button>
    </section>`;
  document.querySelector("#validate-button").addEventListener("click", openValidation);
  bindSourceButtons();
}

function renderResolved() {
  const measurement = state.validationResult;
  const legacy = state.evidence.find((item) => item.id === "ev-legacy-note");
  app.innerHTML = `
    <section class="gate gate-safe" aria-labelledby="gate-title">
      <span class="gate-icon" aria-hidden="true">✓</span>
      <div class="gate-copy"><h2 id="gate-title">Safe to proceed</h2><p>Current T16M output behavior was validated at ${escapeHtml(measurement.value)} ${escapeHtml(measurement.unit)} for ${escapeHtml(measurement.terminals)} in the ${escapeHtml(measurement.operatingState)} state.</p></div>
      <div class="gate-proof"><strong>Evidence sufficient</strong><span>Next safe action unlocked</span></div>
    </section>
    ${runRecord()}
    <div class="section-head"><div><p class="eyebrow">PROJECT TRUTH UPDATED</p><h2>The change was earned by attested evidence</h2><p>The old note remains visible, but no longer governs this decision.</p></div><span class="chip chip-green">Conflict resolved</span></div>
    ${conflictOriginPanel()}
    <section class="before-after" aria-label="Before and after resolution">
      <div><p class="eyebrow">BEFORE</p><h3>Conflicting controller instructions</h3><p>No current measurement. High-risk work remained blocked.</p></div>
      <div><p class="eyebrow">AFTER</p><h3>Current behavior attested</h3><p>${escapeHtml(measurement.value)} ${escapeHtml(measurement.unit)} at ${escapeHtml(measurement.terminals)} · ${escapeHtml(measurement.operatingState)}.</p></div>
    </section>
    <section class="brief-card" aria-labelledby="brief-title">
      <p class="eyebrow">CURRENT BUILD INSTRUCTION</p><h2 id="brief-title">Valve 1 · T16M</h2>
      <p class="instruction">${escapeHtml(state.brief.currentInstruction)}</p>
      <div class="citations">${state.brief.sourceCitations.map((citation, index) => `<button class="citation-button" data-source="${escapeHtml(citation.evidenceId)}" type="button">[${index + 1}] ${escapeHtml(citation.locator)}</button>`).join("")}</div>
      <div class="legacy-row"><div><strong>Old instruction superseded for this decision</strong><p>${escapeHtml(legacy.title)} · preserved in history, excluded from current guidance</p></div><span class="chip">Scoped legacy</span></div>
    </section>
    <div class="primary-row"><p>${escapeHtml(state.brief.limitations[0])}</p><div><button class="button button-quiet" id="audit-button" type="button">View audit trail</button> <button class="button button-safe" id="brief-button" type="button">Instruction ready ✓</button></div></div>`;
  document.querySelector("#audit-button").addEventListener("click", openAudit);
  document.querySelector("#brief-button").addEventListener("click", () => showToast("Citation allow-list passed. The current instruction is ready."));
  bindSourceButtons();
}

function render() {
  if (!state) return;
  if (["unsafe_to_proceed", "needs_validation", "conflict_detected"].includes(state.projectState)) renderConflict();
  else if (state.projectState === "safe_to_proceed") renderResolved();
  else renderReview();
}

async function analyze() {
  const button = document.querySelector("#analyze-button");
  button.disabled = true;
  button.textContent = "Reading sources…";
  const steps = ["Aligning claims…", "Checking decision risk…"];
  let index = 0;
  const timer = setInterval(() => { button.textContent = steps[index++ % steps.length]; }, 900);
  try {
    state = await api("/api/analysis-runs", { method: "POST", body: "{}" });
    render();
    showToast(state.analysisRun.mode === "prepared_fallback" ? "Prepared fallback loaded. This was not a live API response." : "Live structured analysis completed.");
  } catch (error) {
    showToast(`${error.message} Your project state has not changed.`);
    button.disabled = false;
    button.textContent = "Retry analysis";
  } finally { clearInterval(timer); }
}

function openValidation() {
  resetAttestationForm(form, formError);
  validationDialog.showModal();
}

async function attest(event) {
  event.preventDefault();
  const submit = form.querySelector("[type=submit]");
  submit.disabled = true;
  submit.textContent = "Applying deterministic rules…";
  const data = Object.fromEntries(new FormData(form));
  data.confirmed = form.elements.confirmed.checked;
  data.observedAt = new Date(data.observedAt).toISOString();
  try {
    state = await api("/api/attestations", { method: "POST", body: JSON.stringify(data) });
    validationDialog.close();
    render();
    showToast("New evidence accepted. Conflict resolved by deterministic rules.");
    document.querySelector("#gate-title")?.focus?.();
  } catch (error) {
    const missing = error.payload?.missing?.length ? ` Missing: ${error.payload.missing.join(", ")}.` : "";
    formError.textContent = error.message + missing;
    formError.hidden = false;
  } finally {
    submit.disabled = false;
    submit.textContent = "Accept evidence & re-evaluate";
  }
}

function bindSourceButtons() {
  document.querySelectorAll("[data-source]").forEach((button) => button.addEventListener("click", () => openSource(button.dataset.source)));
}

function openSource(id) {
  const item = state.evidence.find((evidence) => evidence.id === id);
  if (!item) return;
  const presentation = sourceExcerptPresentation(item);
  const excerptMarkup = presentation.translationText
    ? `<p class="eyebrow">${escapeHtml(presentation.originalLabel)}</p>
       <blockquote class="source-quote source-quote-original" lang="${escapeHtml(presentation.originalLanguage)}"><em>„${escapeHtml(presentation.originalText)}”</em></blockquote>
       <p class="eyebrow source-translation-label">${escapeHtml(presentation.translationLabel)}</p>
       <blockquote class="source-quote" lang="${escapeHtml(presentation.translationLanguage)}">${escapeHtml(presentation.translationText)}</blockquote>`
    : `<p class="eyebrow">${escapeHtml(presentation.originalLabel)}</p><blockquote class="source-quote">${escapeHtml(presentation.originalText)}</blockquote>`;
  document.querySelector("#source-title").textContent = item.title;
  document.querySelector("#source-content").innerHTML = `
    <div class="source-meta"><div><span>Device / revision</span><strong>${escapeHtml(item.version)}</strong></div><div><span>Evidence status</span><strong>${escapeHtml(item.status)}</strong></div><div><span>Source or observer</span><strong>${escapeHtml(item.authorOrActor)}</strong></div><div><span>Fixture provenance</span><strong>${escapeHtml(item.rightsLabel)}</strong></div></div>
    ${excerptMarkup}<p class="locator">${escapeHtml(item.locator)}</p>`;
  sourceDialog.showModal();
}

function openAudit() {
  document.querySelector("#audit-content").innerHTML = [...state.audit].reverse().map((item) => `<article class="audit-item"><span class="audit-dot" aria-hidden="true"></span><div><h3>${escapeHtml(item.type.replaceAll("_", " "))}</h3><p>${escapeHtml(item.reason)}</p><time datetime="${escapeHtml(item.createdAt)}">${escapeHtml(formatDate(item.createdAt))} · ${escapeHtml(item.actor)}</time></div></article>`).join("");
  auditDialog.showModal();
}

async function reset() {
  resetButton.disabled = true;
  resetAttestationForm(form, formError);
  try {
    state = await api("/api/demo/reset", { method: "POST", body: "{}" });
    render();
    showToast("Evidence case reset. No history from the prior run remains in this session.");
  } catch (error) { showToast(error.message); }
  finally { resetButton.disabled = false; }
}

guideButton.addEventListener("click", () => {
  const expanded = guideButton.getAttribute("aria-expanded") === "true";
  guideButton.setAttribute("aria-expanded", String(!expanded));
  guidePanel.hidden = expanded;
});
resetButton.addEventListener("click", reset);
form.addEventListener("submit", attest);
document.querySelectorAll("[data-close-dialog]").forEach((button) => button.addEventListener("click", () => document.querySelector(`#${button.dataset.closeDialog}`).close()));
document.querySelectorAll("dialog").forEach((dialog) => dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); }));

api("/api/project-state").then((payload) => { state = payload; render(); }).catch((error) => { app.innerHTML = `<section class="gate gate-blocked"><span class="gate-icon">!</span><div class="gate-copy"><h2>Project unavailable</h2><p>${escapeHtml(error.message)} Your project state has not changed.</p></div></section>`; });
