# T16M OUT1-to-COM measurement attestation

**Record ID:** `tm-t16m-out1-com-2026-07-21-a`  
**Evidence type:** Human-verified physical observation  
**Actor:** Gábor Juhász  
**Actor role:** Project owner and test operator  
**Approval owner:** Gábor Juhász  
**Approval date:** 2026-07-21  
**Timezone:** UTC+02:00  
**Device ID:** `kincony-t16m-bench-a`

I, Gábor Juhász, performed and directly verified the observations recorded on 2026-07-21. I confirm that the photographed device is the KinCony T16M identified as `kincony-t16m-bench-a`; no hardware-revision marking is visible on the accessible exterior, so the revision is not established.

The voltage observations were taken across T16M `OUTPUT 1` and the `INPUT −` reference that I confirmed is connected to PSU `COM/0 V`. During the recording, the OUT1 solenoid valve and OUT2 pump were disconnected and both outputs were unloaded. The meter was a UNI-T UT139C in DC-voltage Auto Range mode.

I confirm these displayed observations:

| Commanded state | Visible output indicators | Displayed value | Evidence file |
|---|---|---:|---|
| OUT1 off | OUT1 dark; OUT2 illuminated | 1.546 V DC | `out1-com-off.jpg` |
| OUT1 on | OUT1 illuminated; OUT2 dark | 1.189 V DC | `out1-com-on.jpg` |

I confirm that the recorded device, terminals, operating states, values, units, time, conditions, and linked evidence files reflect what was observed during the continuous source recording. I made the recording, hold the usage rights, and authorize its public use in the Build Week demo. I approve removal of exact location metadata and require no further redaction.

The UNI-T UT139C has no current calibration certificate. Measurement uncertainty is therefore not established, and this attestation is not certified engineering approval. The readings must not be interpreted as proof of actuator load capability, production suitability, or the electrical cause of the observed values.

**Electronic confirmation received:** `Elfogadom ès igazolom.`  
**Confirmation recorded:** 2026-07-21T08:49:26+02:00
