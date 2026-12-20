# 戰士 (`warrior`) — 技能完整規格

> **規格狀態**：`CONFIRMED`（未實作：`NOT_IMPLEMENTED`）  
> 所有傷害與護盾結算皆接入新版統一核心傷害與生命系統（詳見 `TDD.md` `TDD-001`、`TDD-003` `PENDING_DESIGN`）。  
> 基礎計算變數：`P = ATK_base + PAtk_gear`（含 `warriorStacks`），`D = DEF`，`H = maxHp`。

## 1. 普通攻擊 — `basic`（基本斬擊）
- **類型 / 冷卻 / 優先級 / 目標**：`OFFENSIVE` / `phys` / CD `0` / Priority `8` / 單體敵人（依目標 `instanceId`）
- **基礎數值公式**：`Math.round(1 + 0.5 * P)`（初始 `5`），經統一傷害結算系統處理增益與防禦／抗性減傷。
- **來源**：`archive/v1/role-logic/stats.js:57,66`、`Room.js:5853-5869`

## 2. 主動技能 1 — `w_strike`（堅定斬擊）
- **類型 / 冷卻 / 優先級 / 目標**：`OFFENSIVE` / `phys` / CD `0` / Priority `8` / 單體敵人（依 `instanceId`）+ 自身增益
- **前置狀態**：無論是否失衡，皆賦予自身 `warrior_resolve`（`堅定・減傷 60%`，持續 `3` 回合 `until = battleRound + 2`）。期間直接承傷套用 `0.4x` 減傷（非角鬥場／非 `ignoreReduction`），並累計 `warriorRoundDamage += hpDmg + tempAbsorbed`。
- **隨機判定**：`20%` 機率觸發「揮砍失衡」（經卜者 `interveneNegative(p, '堅定斬擊・揮砍失衡', 20)` 可攔截）。
- **正常（80%）公式**：`Math.round(4 + P + 0.5 * D)`（初始 `18`）→ `phys`。
- **失衡（20%）公式**：`Math.round(1 + 0.5 * P)`（初始 `5`）→ `phys`；同時賦予下回合 `warriorVulnerableTurns = 1`（承傷 `1.20x`）。
- **來源**：`archive/v1/role-logic/stats.js:68`、`Room.js:5944-5966,7774-7777`、`role-mechanics.js:639,674`

## 3. 觸發反擊 — `w_counter`（堅定反擊）
- **觸發時機**：回合結束 `onRoundEnd`（`role-mechanics.js:1188-1189`）。
- **條件**：戰士存活、未被敵方隔離戰場排除、持有 `warrior_resolve`、`warriorRoundDamage > 0` 且存在合法存活目標敵人。
- **公式**：對指定／合法敵人實例（`instanceId`，不再硬綁舊版 `currentMonster`）造成 `warriorRoundDamage` 基礎 `phys` 反擊傷害（不套用主動攻擊乘區與命運加護），結算後歸零 `warriorRoundDamage = 0`。反擊目標選取規則於多敵人環境待 `TDD-004` / `TDD-009` 確認。

## 4. 主動技能 2 — `w_shield`（壁壘守護）
- **類型 / 冷卻 / 優先級 / 目標**：`DEFENSE` / CD `2`（龜裂時 `3`） / Priority `3` / 全體存活友軍
- **公式**：`Math.round(0.4 * maxHp)`（初始 `48`，受命運加護加成），賦予所有存活友軍 `1` 回合 `kind='warrior'` 護盾（角鬥士轉為 `floor(baseShield / 2)` 鼓舞）。
- **隨機判定**：`25%` 機率「盾牌龜裂」（經 `interveneNegative(..., 25)`），觸發時本次冷卻 `+1`（為 `3` 回合）。

## 5. 裝備變體技能 2 — `w_cleave`（狂怒重劈）
- **條件**：裝備 `w_greatsword`（雙手劍），替換 `w_shield`。
- **類型 / 冷卻 / 優先級 / 目標**：`OFFENSIVE` / `phys` / CD `2` / Priority `8` / 單體敵人（依 `instanceId`）
- **公式**：`Math.round(8 + P + 0.75 * D)`（初始 `25`）→ `phys`。
