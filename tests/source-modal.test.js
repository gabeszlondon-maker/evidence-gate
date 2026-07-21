import test from "node:test";
import assert from "node:assert/strict";
import { sourceExcerptPresentation } from "../public/source-modal.js";

test("legacy modal preserves the original Hungarian excerpt and supplies a separate English translation", () => {
  const item = {
    id: "ev-legacy-note",
    excerpt: "Relé GND menjen ESP32 GND-re. Relé IN menjen a kiválasztott ESP32 GPIO pinre."
  };
  const before = structuredClone(item);
  const presentation = sourceExcerptPresentation(item);

  assert.equal(presentation.originalLabel, "Exact supporting excerpt — original Hungarian");
  assert.equal(presentation.originalText, item.excerpt);
  assert.equal(presentation.originalLanguage, "hu");
  assert.equal(presentation.translationLabel, "English translation");
  assert.equal(presentation.translationText, "Connect the relay module’s GND pin to an ESP32 GND pin. Connect the relay module’s IN pin to the selected ESP32 GPIO pin.");
  assert.equal(presentation.translationLanguage, "en");
  assert.deepEqual(item, before);
});

test("non-legacy modal keeps the existing single-excerpt presentation", () => {
  const presentation = sourceExcerptPresentation({ id: "ev-current-manual", excerpt: "Current T16M excerpt." });
  assert.equal(presentation.originalLabel, "Exact supporting excerpt");
  assert.equal(presentation.originalText, "Current T16M excerpt.");
  assert.equal(presentation.translationText, null);
});
