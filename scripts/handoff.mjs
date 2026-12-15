// Show the active task without reading worktree diffs or tenant data.
import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const branch = execFileSync("git", ["branch", "--show-current"], { cwd: root, encoding: "utf8" }).trim();
const dir = new URL("../docs/development/handoffs/", import.meta.url);
let count = 0;
for (const file of readdirSync(dir, { withFileTypes: true })) {
  if (!file.isFile() || !/^(?:issue-\d+|local-[\w-]+)\.md$/.test(file.name)) continue;
  const body = readFileSync(new URL(file.name, dir), "utf8").replaceAll("\r\n", "\n");
  const name = body.match(/^- 作業ブランチ:\s*(.+)$/m)?.[1].replaceAll("`", "").trim();
  if (!branch || name !== branch) continue;
  const next = body.split(/^## 次の一手$/m)[1]?.split(/^## /m)[0].trim();
  console.log(branch, file.name, next || "次の一手が未記入です");
  count++;
}
if (count !== 1) {
  console.error("現在のブランチの引継ぎが " + count + " 件です。作業前に対象を確認してください。");
  process.exitCode = 1;
}
