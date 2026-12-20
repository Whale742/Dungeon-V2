# 聖騎士 (`paladin`) — 戰鬥演出規格

- **正式入口**：`playPhase6Paladin`（`core-role-effects.js:108-132`）、`playPhase6Timed`（lines 261-271）、`createPhase6Incoming`（lines 303-320）。
- **使用素材**：`combat-fx/paladin/holy-shield.png`、`combat-fx/common/{sword-slash.png (.phase6-gold), impact-spark.png, arcane-energy-link.png}`。
- **音效**：`sword-slash-light.mp3`、`healing.mp3` + 合成 `physical_hit`、`shield_cast`。
- **時間軸**：攻擊飛出金色弧線斬擊（210ms）→ 命中後金色能量鏈返飛（180ms）生成聖盾；`pal_grace` 受擊攔截時於受守護友軍顯示聖盾並將能量鏈導入聖騎士。
