# 弓箭手 (`archer`) — 技能完整規格

> 基礎計算變數：`P = ATK_base + PAtk_gear`，`M = ATK_base + MAtk_gear`。

## 1. 普通攻擊 — `basic`（基本箭矢）
- **類型 / 冷卻 / 優先級 / 目標**：`OFFENSIVE` / `phys` / CD `0` / Priority `8` / 單體敵人（無重弩或彈匣為空時使用）
- **公式**：`Math.floor(applyFateBlessing(p, Math.round(3 + 0.5 * P)) * bardDmgMultiplier)`（初始 `10`）→ `phys`。

## 2. 主動技能 1 — `a_rain`（封鎖箭雨）
- **類型 / 冷卻 / 優先級 / 目標**：`AOE_OFFENSIVE` / `phys` / CD `1` / Priority `7` / 全部可攻擊敵人
- **多段公式**：總計 `10` 支箭，單箭基礎 `Math.max(1, Math.round(0.5 * P))`（初始 `7`），乘以 `applyFateBlessing` 與 `bardDmgMultiplier`。依序輪詢存活可攻擊敵人 `currentLiving[i % currentLiving.length]`；若途中全敵死亡，剩餘箭矢計入 `missCount`。
- **命中率**：`Math.min(1.0, 0.50 + 0.10 * Math.min(5, target.flawMarks || 0))`。
- **箭刺陷阱（`this.arrowTrap`）**：只要 `missCount > 0` 即建立／覆寫房間級陷阱 `{ turns: 2, atk: P }`（與 `missCount` 數量無關）。每名存活敵人行動前觸發 `Math.max(1, Math.round(0.25 * trap.atk))`（初始 `4`）`phys` 傷害，若因此擊殺敵人則跳過該敵人行動；持續 2 回合（當回合敵方階段 + 下回合敵方階段）。
- **來源**：`game/stats.js:72`、`game/Room.js:6094-6193, 7230-7258, 7763-7769`

## 3. 主動技能 2 — `a_shot`（標記射擊）
- **類型 / 冷卻 / 優先級 / 目標**：`OFFENSIVE` / `mag` / CD `2` / Priority `8` / 單體敵人
- **公式**：`skillValue = Math.round(6 + Math.max(P, M))`（初始 `20`，取物魔攻較高者！）→ `applyFateBlessing` × `bardDmgMultiplier` → `mag`。
- **破綻印記（`monster.flawMarks`）**：無條件 `+1`（上限 `5`，繞過效果抗性，永久持續至敵人死亡）。每層效果：
  1. 敵人承傷 `+10%`（非方程，`Room.js:5491`）。
  2. `a_rain` 命中率 `+10%`（`Room.js:6119`）。
  3. 敵人效果抗性 `-10%`（`boss-resistance.js:30-32`）。
  4. 舊 Boss 路徑敵人攻擊失誤率 `+10%`（`Room.js:7489-7509`，新 `enemy-mechanics.js` 未套用）。
- **來源**：`game/stats.js:72`、`game/Room.js:6076-6093`

## 4. 重弩變體技能（裝備 `a_crossbow` 時替換）
- **`basic__crossbow`（弩箭齊射）**：CD `0` / Priority `8` / 單體敵人。當 `ammo.length > 0` 依序射出全部彈藥並清空彈匣：
  - 總量公式 `crossbowAllocations`（`stats.js:83-94`）：`n=1: [17,2]`、`n=2: [21,3]`、`n=3: [19,5]`（初始 14 攻合計 `45 / 63 / 89`）。各箭依彈種取攻擊力（`pierce` 用 `P`、`elemental` 用 `M`、`burst` 用 `ATK_base`），以最大餘數法分配整數傷害。
  - `pierce`（穿甲箭）：`phys`，**`penetration: 1`（無視 100% 物抗，仍算防禦）**。
  - `elemental`（元素箭）：`mag`，`penetration: 0`。
  - `burst`（爆裂箭）：`true` 傷害，並對自身直接扣減等量 `actual` HP（穿盾可致死）。
  - 目標提前死亡時中止剩餘子彈但仍清空彈匣。
- **`a_reload`（戰術上膛，替換 1 技）**：`DEFENSE` / CD `0` / Priority `3`（滿彈禁用）。隨機裝填 1 發（40% `pierce` / 40% `elemental` / 20% `burst`），啟用當回合 `isCrouchedThisRound = true`（20% 減傷、閃避歸零）。
- **`a_frenzy_reload`（極速狂熱裝填，替換 2 技）**：`DEFENSE` / CD `3` / Priority `3`（滿彈禁用）。裝填 `min(missing, max(1, missing - acidLayers))` 發隨機彈藥並啟用 `isCrouchedThisRound = true`。
