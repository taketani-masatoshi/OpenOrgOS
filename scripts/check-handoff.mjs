// Run: node scripts/check-handoff.mjs < docs/development/handoffs/issue-123.md
import { readFileSync } from "node:fs";

const lines = readFileSync(0, "utf8").split(/\r?\n/);
const errors = [];
function required(label, value) {
  const text = value?.replaceAll("`", "").trim();
  if (!text || /<[^>]+>/.test(text)) errors.push(label);
}
for (const label of ["作業ブランチ", "最終確認コミット", "目的", "完了条件", "変更してよい範囲", "実行したコマンドと結果"]) {
  const prefix = "- " + label + ":";
  required(label, lines.find(line => line.startsWith(prefix))?.slice(prefix.length));
}
const index = lines.indexOf("## 次の一手");
const step = index < 0 ? "" : lines.slice(index + 1).find(line => line.trim());
required("次の一手", step?.match(/^1\. (.+)$/)?.[1]);
if (errors.length) {
  console.error("未記入または書式不一致: " + errors.join("、"));
  process.exitCode = 1;
} else {
  console.log("引継ぎの必須項目を確認しました。");
}
