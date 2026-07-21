import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resetAttestationForm } from "../public/validation-form.js";

function dirtyAttestationForm() {
  const submit = { disabled: true, textContent: "Applying deterministic rules…" };
  const elements = {
    actor: { value: "Previous operator" },
    deviceId: { value: "previous-device" },
    terminals: { value: "previous terminals" },
    operatingState: { value: "commanded off" },
    value: { value: "999" },
    unit: { value: "previous unit" },
    observedAt: { value: "2026-01-01T00:00" },
    confirmed: { checked: true }
  };
  return {
    form: {
      elements,
      resetCalls: 0,
      reset() { this.resetCalls += 1; },
      querySelector(selector) {
        assert.equal(selector, "[type=submit]");
        return submit;
      }
    },
    submit
  };
}

test("attest once, reset case, and reopen validation leaves confirmation unchecked", () => {
  const { form, submit } = dirtyAttestationForm();
  const formError = { textContent: "Previous validation error", hidden: false };

  resetAttestationForm(form, formError);
  resetAttestationForm(form, formError);

  assert.equal(form.resetCalls, 2);
  assert.equal(form.elements.confirmed.checked, false);
  assert.deepEqual(
    Object.fromEntries(Object.entries(form.elements).filter(([name]) => name !== "confirmed").map(([name, control]) => [name, control.value])),
    {
      actor: "Gábor Juhász",
      deviceId: "kincony-t16m-bench-a",
      terminals: "OUT1 to COM",
      operatingState: "commanded on",
      value: "11.89",
      unit: "V DC",
      observedAt: "2026-07-21T01:27"
    }
  );
  assert.equal(formError.textContent, "");
  assert.equal(formError.hidden, true);
  assert.equal(submit.disabled, false);
  assert.equal(submit.textContent, "Accept evidence & re-evaluate");
});

test("both validation opening and case reset invoke the clean-form routine", () => {
  const appSource = readFileSync(new URL("../public/app.js", import.meta.url), "utf8");
  assert.match(appSource, /function openValidation\(\) \{\s+resetAttestationForm\(form, formError\);/);
  assert.match(appSource, /async function reset\(\) \{\s+resetButton\.disabled = true;\s+resetAttestationForm\(form, formError\);/);
});
