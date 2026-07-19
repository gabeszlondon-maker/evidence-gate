import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const root = resolve(process.cwd());
const args = Object.fromEntries(process.argv.slice(2).map((item) => {
  const index = item.indexOf("=");
  return index > 2 && item.startsWith("--") ? [item.slice(2, index), item.slice(index + 1)] : [item.slice(2), ""];
}));

const targets = {
  feedback: ["submission/DEVPOST_COPYPASTE.md", "submission/DEVPOST_SUBMISSION_DRAFT.md", "submission/FEEDBACK_SESSION_PLACEHOLDER.md"],
  repository: ["submission/DEVPOST_COPYPASTE.md", "submission/DEVPOST_SUBMISSION_DRAFT.md", "submission/JUDGE_GUIDE.md", "submission/README.md", "REPOSITORY_SETUP.md"],
  demo: ["submission/DEVPOST_COPYPASTE.md", "submission/DEVPOST_SUBMISSION_DRAFT.md", "submission/JUDGE_GUIDE.md", "submission/README.md", "submission/DEPLOYMENT_GUIDE.md"],
  youtube: ["submission/DEVPOST_COPYPASTE.md", "submission/DEVPOST_SUBMISSION_DRAFT.md"]
};

function validUrl(value, expectedHost = null) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && (!expectedHost || url.hostname === expectedHost || url.hostname.endsWith(`.${expectedHost}`));
  } catch { return false; }
}

const validators = {
  feedback: (value) => /^[A-Za-z0-9][A-Za-z0-9_-]{7,127}$/.test(value),
  repository: (value) => validUrl(value, "github.com"),
  demo: (value) => validUrl(value),
  youtube: (value) => validUrl(value, "youtube.com") || validUrl(value, "youtu.be")
};
const patterns = {
  feedback: /\[FEEDBACK SESSION ID[^\]]*\]/g,
  repository: /\[REPOSITORY URL[^\]]*\]/g,
  demo: /\[PUBLIC DEMO URL[^\]]*\]/g,
  youtube: /\[YOUTUBE VIDEO URL[^\]]*\]/g
};

let updates = 0;
for (const [kind, value] of Object.entries(args)) {
  if (!targets[kind]) throw new Error(`Unsupported identifier type: ${kind}`);
  if (!validators[kind](value)) throw new Error(`Invalid ${kind} format.`);
  for (const relativePath of targets[kind]) {
    const path = join(root, relativePath);
    if (!existsSync(path)) continue;
    const before = readFileSync(path, "utf8");
    const after = before.replace(patterns[kind], value);
    if (after !== before) {
      writeFileSync(path, after, "utf8");
      updates += 1;
    }
  }
}
process.stdout.write(`Validated identifier fields updated in ${updates} document(s).\n`);
