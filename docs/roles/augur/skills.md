# 卜者 (`augur`) — 技能完整規格

> 基礎計算變數：`M = ATK_base + MAtk_gear`。

## 1. 普通攻擊 — `basic`（水晶折光，CD 0 / Priority 8）
- **傷害**：`Math.floor(applyFateBlessing(p, Math.round(5 + 0.5 * M)) * bardDmgMultiplier)`（初始 `10`）→ `mag`。
- **星芒破障**：有效魔法傷害 > 0 時，設定 `m.augurResistanceBreak = 2`（敵方效果抗性 `-15%`，不疊加）。
- **償還命債**：FIFO 償還 `8 + (amethyst > 0 ? 4 + (amethyst - 1) * 2 : 0)` 點命債（來源 `'skill'`，觸發 `aug_forbidden_tome` 真傷）。

## 2. 主動技能 1 — `aug_bind`（命運繫結，CD 1 / Priority 1）
- **目標**：其他存活隊友（無則自己），執行當下重新驗證存活。
- **效果**：切換 `observedTargetId`、重置 `augurCardState = 'empty'`、標記 `augurBindingBoostRound = battleRound`（當回合命運加護 `20%→25%`、正位 `+15→+20pp`、逆位減幅上限 `20→25pp`；不重置 `augurIntervenedThisRound`）。

## 3. 主動技能 2 — `aug_reckon`（命運清算・凶兆逆位，CD 2 / Priority 7）
- **傷害**：`Math.floor(applyFateBlessing(p, Math.round(5 + M)) * bardDmgMultiplier)`（初始 `15`）→ `mag`。
- **敵方減益**（目標存活時）：有效魔傷賦予 `augurResistanceBreak = 2`；無條件（繞過抗性）賦予 `reversedOmenRemaining = 2`，使目標受到所有傷害（含方程與 DOT）乘以 `1 + (has('aug_forbidden_tome') ? 18 : 10) / 100`（`floor`）。
- **清債與雙補**：償還最多 `25` 點命債（觸發魔典）；若實際償還 `>= 15`，治療自身與被觀測隊友 `applyFateBlessing(p, Math.round(5 + 0.5 * M))`（`directHp: true` 不再被自身命債吸收）。
