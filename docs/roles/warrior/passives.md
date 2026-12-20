# 戰士 (`warrior`) — 被動技能規格

## 不屈鬥志（`warriorStacks`）
- **觸發時機**：`p8RecordDamage(p, result, context)`（`game/role-mechanics.js:632-638`）。
- **條件**：`context.kind !== 'sage_confusion'` 且 `(result.hpDmg || 0) + (result.tempAbsorbed || 0) + (result.bloodsongAbsorbed || 0) > 0`。
- **公式**：`p.warriorStacks = Math.min(15, (p.warriorStacks || 0) + (context.hpEvents || 1))`。
- **效果**：每層直接加算至 `ATK_base`（`game/stats.js:30`），最高 `+15`。
- **邊界行為**：即使傷害完全被護盾吸收（`hpEvents === 0`），因 `context.hpEvents || 1` 回退為 `1`，實際程式碼仍會給予 `+1` 層（與 `ROLE_DETAILS` 舊文案矛盾，見 `KNOWN_ISSUES.md`）。
