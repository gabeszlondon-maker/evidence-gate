import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync } from "node:fs";
import { join, relative, resolve } from "node:path";

const root = resolve(process.cwd());
const output = resolve(root, "dist");
if (!output.startsWith(root + "\\") && !output.startsWith(root + "/")) throw new Error("Refusing to build outside the workspace.");
rmSync(output, { recursive: true, force: true });
mkdirSync(output, { recursive: true });

const files = ["server.js", "package.json", ".env.example", "README.md", "LICENSE", "PREEXISTING_WORK.md", "EVIDENCE_REPLACEMENT_CHECKLIST.md"];
const directories = ["lib", "public", "docs", "sample-data"];
function copyTree(source, destination) {
  mkdirSync(destination, { recursive: true });
  for (const entry of readdirSync(source)) {
    const from = join(source, entry);
    const to = join(destination, entry);
    if (statSync(from).isDirectory()) copyTree(from, to);
    else copyFileSync(from, to);
  }
}
for (const file of files) copyFileSync(join(root, file), join(output, file));
for (const directory of directories) copyTree(join(root, directory), join(output, directory));

const forbiddenNames = new Set([".env.local", ".git"]);
const retiredName = ["TRUTH", "MODE"].join("");
const forbiddenText = new RegExp(`${retiredName}|${retiredName.toLowerCase()}|${retiredName[0]}${retiredName.slice(1).toLowerCase()}|sk-[A-Za-z0-9_-]{12,}`);
let count = 0;
function verify(directory) {
  for (const entry of readdirSync(directory)) {
    if (forbiddenNames.has(entry)) throw new Error(`Forbidden build entry: ${entry}`);
    const full = join(directory, entry);
    if (statSync(full).isDirectory()) verify(full);
    else {
      count += 1;
      const extension = entry.split(".").pop()?.toLowerCase();
      if (["js", "json", "html", "css", "md", "example"].includes(extension) || entry === "LICENSE") {
        const text = readFileSync(full, "utf8");
        if (forbiddenText.test(text)) throw new Error(`Forbidden public build content in ${relative(output, full)}`);
      }
    }
  }
}
verify(output);
if (!existsSync(join(output, "public", "index.html"))) throw new Error("Production entry point is missing.");
process.stdout.write(`Production build complete: ${count} files in dist\n`);
