# 戰士 (`warrior`) — 技能完整規格

> 基礎計算變數：`P = ATK_base + PAtk_gear`（含 `warriorStacks`），`D = DEF`，`H = maxHp`。  
> 所有傷害在套用 `applyFateBlessing` 後乘以 `bardDmgMultiplier`（無條件捨去）再進入 `applyResistanceDamage`。

## 1. 普通攻擊 — `basic`（基本斬擊）
- **類型 / 冷卻 / 優先級 / 目標**：`OFFENSIVE` / `phys` / CD `0` / Priority `8` / 單體敵人
- **公式**：`base = applyFateBlessing(p, Math.round(1 + 0.5 * P))`（初始 `5`）→ `raw = Math.floor(base * bardDmgMultiplier)` → `applyResistanceDamage(raw, 'phys')`
- **來源**：`game/stats.js:57,66`、`game/Room.js:5853-5869`

## 2. 主動技能 1 — `w_strike`（堅定斬擊）
- **類型 / 冷卻 / 優先級 / 目標**：`OFFENSIVE` / `phys` / CD `0` / Priority `8` / 單體敵人 + 自身增益
- **前置狀態**：無論是否失衡，皆賦予自身 `warrior_resolve`（`堅定・減傷 60%`，持續 `3` 回合 `until = battleRound + 2`）。期間直接承傷 `Math.floor(damage * 0.4)`（非角鬥場／非 `ignoreReduction`），並於 `p8RecordDamage` 累計 `p.warriorRoundDamage += result.hpDmg + result.tempAbsorbed`。
- **隨機判定**：`20%` 機率觸發「揮砍失衡」（經卜者 `interveneNegative(p, '堅定斬擊・揮砍失衡', 20)` 可攔截）。
- **正常（80%）公式**：`base = applyFateBlessing(p, Math.round(4 + P + 0.5 * D))`（初始 `18`）→ `Math.floor(base * bardDmgMultiplier)` → `phys`。
- **失衡（20%）公式**：`base = applyFateBlessing(p, Math.round(1 + 0.5 * P))`（初始 `5`）→ `Math.floor(base * bardDmgMultiplier)` → `phys`；同時設定 `p.warriorVulnerableNextTurn = true`（下回合轉為 `warriorVulnerableTurns = 1`，承傷 `Math.floor(dmg * 1.20)`）。
- **來源**：`game/stats.js:68`、`game/Room.js:5944-5966,7774-7777`、`game/role-mechanics.js:639,674`

## 3. 觸發反擊 — `w_counter`（堅定反擊）
- **觸發時機**：回合結束 `p8EndRound`（`game/role-mechanics.js:1188-1189`）。
- **條件**：戰士存活、未被 `enemyArena` 隔離、`currentMonster.hp > 0`、持有 `warrior_resolve` 且 `p.warriorRoundDamage > 0`。
- **公式**：對 `currentMonster` 造成 `p.warriorRoundDamage` 點 `phys` 傷害（經 `applyResistanceDamage`，不套用 `bardDmgMultiplier` 與 `applyFateBlessing`），結算後歸零 `p.warriorRoundDamage = 0`。
- **目標死亡處理**：若 `currentMonster.hp <= 0` 則略過反擊。

## 4. 主動技能 2 — `w_shield`（壁壘守護）
- **類型 / 冷卻 / 優先級 / 目標**：`DEFENSE` / CD `2`（龜裂時 `3`） / Priority `3` / 全體存活友軍
- **公式**：`baseShield = applyFateBlessing(p, Math.round(0.4 * p.maxHp))`（初始 `48`），對所有存活友軍呼叫 `p8GrantShield(ally, baseShield, 1, 'warrior')`（持續 `1` 回合；角鬥士轉為 `floor(baseShield / 2)` 鼓舞）。
- **隨機判定**：`25%` 機率「盾牌龜裂」（經 `interveneNegative(p, '壁壘守護・盾牌龜裂', 25)`），觸發時設定 `p.shieldCrackedThisTurn = true`，冷卻階段寫入 `cd + 1 = 3`（`Room.js:7175-7177`）。
- **備註**：舊版 `this.warriorShieldTurn`（90%/40% 減傷）已不再由 `w_shield` 設定，僅殘留讀取碼。
- **來源**：`game/stats.js:68`、`game/Room.js:5968-5981,7175-7177`

## 5. 裝備變體技能 2 — `w_cleave`（狂怒重劈）
- **條件**：裝備 `w_greatsword`（雙手劍），替換 `w_shield`。
- **類型 / 冷卻 / 優先級 / 目標**：`OFFENSIVE` / `phys` / CD `2` / Priority `8` / 單體敵人
- **公式**：`raw = Math.floor(applyFateBlessing(p, Math.round(8 + P + 0.75 * D)) * bardDmgMultiplier)`（初始 `25`）→ `phys`。
- **來源**：`game/constants.js:974-992`、`game/stats.js:68`、`game/Room.js:5982-5990`
