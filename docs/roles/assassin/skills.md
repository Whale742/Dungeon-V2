# 刺客 (`assassin`) — 技能完整規格

> **規格狀態**：`CONFIRMED`（未實作：`NOT_IMPLEMENTED`）  
> 基礎計算變數：`P = ATK_base + PAtk_gear`；暴擊率 `Math.min(1, 0.5 + (has('s_blade') ? 0.3 : 0))`（已移除裝備腐蝕折半 DEC-12）。  
> **首戰首回合保底暴擊**：`battleCount === 1 && battleRound === 1 && !hasDealtFirstBattleCrit && !cannotCrit` 必定暴擊（適用 `basic`、`s_stab`、`follow_up`）。

## 1. 普通攻擊 — `basic`（雙匕切削）
- **類型 / 冷卻 / 優先級 / 目標**：`OFFENSIVE` / `phys` / CD `0` / Priority `8` / 單體敵人（依 `instanceId`，破隱）
- **公式**：`Math.round(2 + 0.5 * P)`（初始 `10` / 暴擊 `20`）→ `phys`；有效暴擊（`finalDamage > 0`）`+1 stealthStacks`；結算後清除 `cannotCrit`。

## 2. 主動技能 1 — `s_stab`（暗影刺殺）
- **類型 / 冷卻 / 優先級 / 目標**：`OFFENSIVE` / `phys` / CD `1`（暴擊重置為 `0`） / Priority `8` / 單體敵人（依 `instanceId`，破隱）
- **公式**：`Math.round(3 + 2 * P)`（初始 `35` / 暴擊 `70`）→ `phys`；有效暴擊 `+1 stealthStacks` 並將冷卻重置為 `0`。

## 3. 主動技能 2 — `s_smoke`（暗影爆襲）
- **類型 / 冷卻 / 優先級 / 目標**：`OFFENSIVE` / `phys` / CD `2` / Priority `8` / 單體敵人（依 `instanceId`，破隱）
- **消耗**：消耗全部 `stealthStacks`（歸 `0`）。
- **公式**：`Math.round(6 + 1.5 * P + S * (7 + 0.5 * P))`（初始 P=16：`30 + 15 * S`）。**不可暴擊**。

## 4. 觸發追擊 — `follow_up`（暗影追擊）
- **觸發時機**：其他任意隊友行動結束後（角鬥場隔離期間或目標實例已陣亡時略過）。
- **目標**：追擊觸發該次行動的目標敵人實例（`instanceId`）。
- **條件**：存活、隱身中、未暈眩且 `followUpsThisRound < cap`（`cap = 2 + Math.min(2, Math.max(0, s_blade_count - 1))`）。
- **機率**：`50%` 觸發（不受卜者干涉）；`50%` 暴擊（可受卜者 `intervenePositive` 加成）。
- **公式**：取 `basic` 基礎公式（暴擊 `2x`，不套用 `applyFateBlessing`）→ 統一傷害結算系統 `phys`。暴擊且造成傷害 `+1 stealthStacks`，**不破隱**。
