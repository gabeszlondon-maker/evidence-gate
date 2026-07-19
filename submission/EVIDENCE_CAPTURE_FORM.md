# Tomorrow Evidence Capture Form — Phone-Friendly

Complete one row per asset. Leave unknown values blank; never infer them.

| Item | Target filename | Destination | Done |
|---|---|---|---|
| Legacy note | `legacy-esp32-note.pdf` | `sample-data/terelia-valve-1/evidence/legacy/` | ☐ |
| Manual excerpt | `t16m-manual-excerpt.pdf` | `sample-data/terelia-valve-1/evidence/manual/` | ☐ |
| Controller photo | `current-controller.jpg` | `sample-data/terelia-valve-1/evidence/hardware/` | ☐ |
| Meter off photo | `out1-com-off.jpg` | `sample-data/terelia-valve-1/evidence/measurement/` | ☐ |
| Meter on photo | `out1-com-on.jpg` | `sample-data/terelia-valve-1/evidence/measurement/` | ☐ |
| Decision record | `valve-1-decision.md` | `sample-data/terelia-valve-1/evidence/decision/` | ☐ |

## Capture each physical image

- Date/time: ____________________
- Actor/photographer: ____________________
- Device ID: ____________________
- Hardware revision: ____________________
- Source owner: ____________________
- Rights: ☐ owned ☐ licensed ☐ permission granted
- Redactions applied: ____________________
- Citation ID: ____________________
- Approval owner/date: ____________________ / ____________________

## Mandatory visible elements

- Controller: model identity plus `OUT1` and `COM`; no readable serial/location.
- Meter: display, unit/mode, relevant leads/terminals, enough controller context to link the reading.
- Legacy note/manual: title/context, relevant excerpt, page/line/section locator.

## Photo standard

Landscape JPEG, sRGB, preferred 2400×1800, minimum 1600×1200, sharp at 100%, glare-free, no filters. PDFs should be native vector or 300 DPI, relevant pages only, under 5 MB.

## Measurement fields

- Procedure reference: ____________________
- Test conditions: ____________________
- Meter mode/range: ____________________
- Terminals: ____________________
- Commanded off value/unit: ____________________
- Commanded on value/unit: ____________________
- Uncertainty/tolerance: ____________________
- Actor/role: ____________________ / ____________________

Attestation: “I performed or directly verified these observations and confirm the device, terminals, operating states, values, units, time, conditions, and evidence files recorded here.”

Signature/name: ____________________  Date: ____________________

After copying files: `npm run validate:evidence`
