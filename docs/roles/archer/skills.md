# 弓箭手 (`archer`) — 技能完整規格

> **規格狀態**：`CONFIRMED`（未實作：`NOT_IMPLEMENTED`）  
> 基礎計算變數：`P = ATK_base + PAtk_gear`，`M = ATK_base + MAtk_gear`。

## 1. 普通攻擊 — `basic`（基本箭矢）
- **類型 / 冷卻 / 優先級 / 目標**：`OFFENSIVE` / `phys` / CD `0` / Priority `8` / 單體敵人（依 `instanceId`）
- **公式**：`Math.round(3 + 0.5 * P)`（初始 `10`）→ `phys`（無重弩或彈匣為空時使用）。

## 2. 主動技能 1 — `a_rain`（封鎖箭雨）
- **類型 / 冷卻 / 優先級 / 目標**：`AOE_OFFENSIVE` / `phys` / CD `1` / Priority `7` / 全部可攻擊敵人實例
- **多段公式**：總計 `10` 支箭，單箭基礎 `Math.max(1, Math.round(0.5 * P))`（初始 `7`），依序輪詢存活可攻擊敵人實例；命中率 `Math.min(1.0, 0.50 + 0.10 * Math.min(5, target.flawMarks || 0))`。
- **箭刺陷阱（`arrowTrap`）**：只要 `missCount > 0` 即建立 2 回合陷阱；每名存活敵人行動前承受 `Math.max(1, Math.round(0.25 * P))`（初始 `4`）`phys`（走統一傷害系統），若擊殺則跳過該敵人行動。

## 3. 主動技能 2 — `a_shot`（標記射擊）
- **類型 / 冷卻 / 優先級 / 目標**：`OFFENSIVE` / `mag` / CD `2` / Priority `8` / 單體敵人（依 `instanceId`）
- **公式**：`Math.round(6 + Math.max(P, M))`（初始 `20`）→ `mag`。
- **破綻印記（`flawMarks`）**：無條件 `+1`（上限 `5`，掛載於該敵人實例 `instanceId` 直到陣亡）。每層：受非方程傷害 `+10%`、`a_rain` 命中 `+10%`、敵方效果抗性 `-10%`；敵方攻擊失誤率 `+10%` 是否於新版統一敵人 AI 全面套用待 `TDD-001` / `TDD-011` 確認。

## 4. 重弩變體技能（裝備 `a_crossbow` 時替換）
- **`basic__crossbow`（弩箭齊射）**：CD `0` / Priority `8`。1/2/3 發總量公式 `[17,2] / [21,3] / [19,5]`（初始 ATK 14 合計 `45/63/89`），以最大餘數法分配各彈：
  - `pierce`（穿甲箭）：取 `P`，`phys`，`penetration: 1`（依 V1 正式程式，無視 100% 物抗，仍算防禦）。
  - `elemental`（元素箭）：取 `M`，`mag`。
  - `burst`（爆裂箭）：取 `ATK_base`，`true` 傷害，並對自身造成等量反傷（自身傷害規則待 `TDD-002` / `TDD-003`）。
  - 目標提前死亡時中止剩餘子彈並清空彈匣。
- **`a_reload`（戰術上膛）**：`DEFENSE` / CD `0` / Priority `3`（滿彈禁用）。隨機裝填 1 發（40% 穿甲 / 40% 元素 / 20% 爆裂），當回合蹲伏（`isCrouchedThisRound = true`：20% 減傷、閃避率歸零）。
- **`a_frenzy_reload`（極速狂熱裝填）**：`DEFENSE` / CD `3` / Priority `3`（滿彈禁用）。補滿至 3 發（舊版 `alc_acid` 裝備減半腐蝕已移除），當回合蹲伏（20% 減傷、閃避率歸零）。
