export const canonicalAttestationDefaults = Object.freeze({
  actor: "Gábor Juhász",
  deviceId: "kincony-t16m-bench-a",
  terminals: "OUT1 to COM",
  operatingState: "commanded on",
  value: "11.89",
  unit: "V DC",
  observedAt: "2026-07-21T01:27"
});

export function resetAttestationForm(form, formError) {
  form.reset();

  for (const [name, value] of Object.entries(canonicalAttestationDefaults)) {
    form.elements[name].value = value;
  }

  form.elements.confirmed.checked = false;
  formError.textContent = "";
  formError.hidden = true;

  const submit = form.querySelector("[type=submit]");
  submit.disabled = false;
  submit.textContent = "Accept evidence & re-evaluate";
}
