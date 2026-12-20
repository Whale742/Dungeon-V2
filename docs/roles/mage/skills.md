# 法師 (`mage`) — 技能完整規格

> 基礎計算變數：`M = ATK_base + MAtk_gear`。

## 1. 普通攻擊 — `basic`（微光魔力）
- **類型 / 冷卻 / 優先級 / 目標**：`OFFENSIVE` / `mag` / CD `0` / Priority `8` / 單體敵人
- **公式**：`base = applyFateBlessing(p, Math.round(4 + 0.4 * M))`（初始 `10`）→ `Math.floor(base * bardDmgMultiplier)` → `applyResistanceDamage(raw, 'mag')`。
- **來源**：`game/stats.js:57,66`、`game/Room.js:5853-5869`

## 2. 主動技能 1 — `m_blast`（奧術爆破）
- **類型 / 冷卻 / 優先級 / 目標**：`OFFENSIVE` / `mag` / CD `2` / Priority `8` / 主目標 + 其餘全部可攻擊敵人
- **隨機判定**：單次擲骰 `25%` 觸發「法力走火」（經 `interveneNegative(p, '奧術爆破・法力走火', 25)`）。
- **正常（75%）**：
  - 主目標：`Math.floor(applyFateBlessing(p, Math.round(15 + 2 * M)) * bardDmgMultiplier)`（初始 `45`）→ `applyResistanceDamage(raw, 'mag')`。
  - 次要目標：`Math.floor(applyFateBlessing(p, Math.round(6 + 0.6 * M)) * bardDmgMultiplier)`（初始 `15`）→ **V1 實作細節（`Room.js:6024`）**：直接呼叫 `mitigateDirectDamage`，繞過 `flawMarks`、`corrode`、`triumph`、`reversedOmen`、`dream_butterfly`、`mirror` 與敵方護盾！
- **走火（25%）**：
  - 主目標：`Math.floor(applyFateBlessing(p, Math.round(4 + 0.4 * M)) * bardDmgMultiplier)`（初始 `10`）→ `applyResistanceDamage`。
  - 次要目標：`Math.floor(applyFateBlessing(p, Math.round(1 + 0.2 * M)) * bardDmgMultiplier)`（初始 `4`）→ 呼叫 `applyResistanceDamage`（與正常分支不一致）。
  - 自傷：`p.hp = Math.max(0, p.hp - 10)`（直接扣 HP，繞過護盾、防禦、邊界鎖血，可致死）。
- **嗜血法袍（`m_robe`）附加**：主目標存活且非 `untargetableThisRound` 時，額外扣減 `actualBonus = Math.min(monster.hp, Math.max(1, Math.floor(monster.maxHp * 0.10 * robeCount)))`（無視抗性與防禦），並對全體存活友軍執行 `applyHealWithOverheal(ally, actualBonus)`。
- **來源**：`game/stats.js:73`、`game/Room.js:5991-6048`

## 3. 主動技能 2 — `m_drain`（生命汲取）
- **類型 / 冷卻 / 優先級 / 目標**：`OFFENSIVE` / `mag` / CD `2` / Priority `8` / 單體敵人 + 自身治療
- **公式**：
  - `maxRoll = Math.round(5 + 3 * M)`（初始 `50`），隨機整數 `rawBase = Math.floor(Math.random() * maxRoll) + 1`（`1..maxRoll`）。
  - `raw = Math.floor(applyFateBlessing(p, rawBase) * bardDmgMultiplier)` → `applyResistanceDamage(raw, 'mag')`。
  - 吸血量：`baseHeal = Math.max(0, Math.round(Math.min(monsterHpBefore, dmg) * 0.2))` → `healAmt = applyFateBlessing(p, baseHeal)` → `applyHealCapped(p, healAmt)`（注意：`applyFateBlessing` 同時作用於傷害與治療兩次！）。
- **嗜血法袍（`m_robe`）附加**：同 `m_blast`，但 `Room.js:6064` 未檢查 `!monster.untargetableThisRound`。
- **來源**：`game/stats.js:73`、`game/Room.js:6049-6075`
