# 法師 (`mage`) — 技能完整規格

> **規格狀態**：`CONFIRMED`（未實作：`NOT_IMPLEMENTED`）  
> 基礎計算變數：`M = ATK_base + MAtk_gear`。

## 1. 普通攻擊 — `basic`（微光魔力）
- **類型 / 冷卻 / 優先級 / 目標**：`OFFENSIVE` / `mag` / CD `0` / Priority `8` / 單體敵人（依 `instanceId`）
- **公式**：`Math.round(4 + 0.4 * M)`（初始 `10`）→ 經統一傷害結算系統處理 `mag`。

## 2. 主動技能 1 — `m_blast`（奧術爆破）
- **類型 / 冷卻 / 優先級 / 目標**：`OFFENSIVE` / `mag` / CD `2` / Priority `8` / 主目標（`instanceId`）+ 其餘全部可攻擊敵人實例
- **統一傷害結算（DEC-08）**：主目標與所有次要目標（無論正常或走火）**一律進入統一核心傷害結算系統**，不再於正常分支繞過易傷／狀態／敵方護盾。
- **隨機判定**：單次擲骰 `25%` 觸發「法力走火」（經 `interveneNegative(p, '奧術爆破・法力走火', 25)`）。
- **正常（75%）**：主目標 `Math.round(15 + 2 * M)`（初始 `45`）；其餘次要目標 `Math.round(6 + 0.6 * M)`（初始 `15`）。
- **走火（25%）**：主目標 `Math.round(4 + 0.4 * M)`（初始 `10`）；其餘次要目標 `Math.round(1 + 0.2 * M)`（初始 `4`）；自身承受 `10` 點自身傷害（傷害來源與護盾適用細節見 `TDD-002` / `TDD-003` `PENDING_DESIGN`）。
- **嗜血法袍（`m_robe`）附加**：見 `equipment.md`，依統一吸血與無效目標規則（DEC-13）結算。

## 3. 主動技能 2 — `m_drain`（生命汲取）
- **類型 / 冷卻 / 優先級 / 目標**：`OFFENSIVE` / `mag` / CD `2` / Priority `8` / 單體敵人（依 `instanceId`）+ 自身治療
- **傷害公式**：`maxRoll = Math.round(5 + 3 * M)`（初始 `50`），隨機整數 `1..maxRoll` → 經統一傷害結算系統處理 `mag`。
- **吸血公式（統一吸血規則 DEC-13）**：`吸血量 = 主目標實際損失生命 × 0.20`（不含護盾吸收、免疫、閃避或溢出傷害），再經 `applyFateBlessing` 治療自身（上限 `maxHp`）。
- **嗜血法袍（`m_robe`）附加**：遵循統一吸血規則與無效目標判定（`TDD-004` / `TDD-008` `PENDING_DESIGN`）。
