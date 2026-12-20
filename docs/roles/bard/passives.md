# 吟遊詩人 (`bard`) — 被動技能規格

## 吟遊之道
- **規格**：定位敘述，無獨立戰鬥被動公式。
- **隱藏遺留成長（`Room.js:3159-3162`）**：每場戰鬥勝利仍會執行 `p.bardHealGroupBonus += 2; p.bardHealSingleBonus += 2`，但現行 `b_heal` 已不再讀取這兩個欄位。
