# 卜者 (`augur`) — 技能完整規格

> **規格狀態**：`CONFIRMED`（未實作：`NOT_IMPLEMENTED`）  
> 基礎計算變數：`M = ATK_base + MAtk_gear`。

## 1. 普通攻擊 — `basic`（水晶折光，CD 0 / Priority 8）
- **傷害**：`Math.round(5 + 0.5 * M)`（初始 `10`）→ `mag`。
- **星芒破障**：有效魔法傷害 > 0 時，對該敵人實例（`instanceId`）賦予 2 回合效果抗性 `-15%`（不疊加）。
- **償還命債**：FIFO 償還 `8 + (amethyst > 0 ? 4 + (amethyst - 1) * 2 : 0)` 點命債（觸發 `aug_forbidden_tome` 真傷）。

## 2. 主動技能 1 — `aug_bind`（命運繫結，CD 1 / Priority 1）
- 切換 `observedTargetId`、重置 `augurCardState = 'empty'`、標記當回合強化（命運加護 `20%→25%`、正位 `+15→+20pp`、逆位減幅上限 `20→25pp`；不重置當回合干涉次數）。

## 3. 主動技能 2 — `aug_reckon`（命運清算・凶兆逆位，CD 2 / Priority 7）
- **傷害**：`Math.round(5 + M)`（初始 `15`）→ `mag`。
- **敵方減益（掛載於目標 `instanceId`）**：有效魔傷賦予 `augurResistanceBreak = 2`；無條件賦予 2 回合 `reversedOmen`（目標受到傷害 `+10%`，裝備 `aug_forbidden_tome` 為 `+18%`；**不放大智者方程式傷害 DEC-16**）。
- **清債與雙補**：償還最多 `25` 點命債（觸發魔典）；若實際償還 `>= 15`，治療自身與被觀測隊友 `Math.round(5 + 0.5 * M)`（隨 `M` 成長，`directHp: true` 不再被自身命債吸收）。
