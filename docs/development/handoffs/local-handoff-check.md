# 引継ぎ記録の検査

- 作業ブランチ: dev/handoff-check-20261215
- 最終確認コミット: f32aeae8
- 最終担当: Codex
- 目的: 作業を渡す前に記入漏れを検出する。
- 完了条件: 記入済みは終了値0、必須項目の空欄は終了値1。
- 変更してよい範囲: scripts/check-handoff.mjs とこのファイル
- 実行したコマンドと結果: node scripts/check-handoff.mjs < docs/development/handoffs/local-handoff-check.md で正常終了。空の入力は拒否。
- 制約: 書式のみ検証。実際のテスト結果やコミットの存在は別途確認する。

## 次の一手

1. Claude Code または利用可能な担当が、次の一手だけ空の場合も終了値1になることを確認する。
