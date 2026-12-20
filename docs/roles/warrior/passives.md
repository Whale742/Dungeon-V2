# 戰士 (`warrior`) — 被動技能規格

## 不屈鬥志（`warriorStacks`）— `CONFIRMED`
- **觸發時機**：承受傷害事件後（`role-mechanics.js:632-638`）。
- **條件**：傷害來源非 `sage_confusion`（依新版傷害來源分類 `TDD-002` 管控）且實際承受量 `(hpDmg + tempAbsorbed + bloodsongAbsorbed) > 0`（包含完全由護盾吸收之傷害事件，依 V1 正式程式行為定案）。
- **公式**：`warriorStacks = Math.min(15, warriorStacks + (hpEvents || 1))`。
- **效果**：每層直接加算至 `ATK_base`（上限 `+15`）。
