# 鍊金術士 (`alchemist`) — 技能完整規格

> **規格狀態**：`alc_flask` 與 `alc_fate` 為 `CONFIRMED`；`basic` 之機率中毒數值為 `PENDING_DESIGN`（未實作：`NOT_IMPLEMENTED`）  
> 基礎計算變數：`M = ATK_base + MAtk_gear`。

## 1. 普通攻擊 — `basic`（`PENDING_DESIGN` — 移除腐蝕，中毒參數待確認）
- **類型 / 冷卻 / 優先級 / 目標**：`OFFENSIVE` / `mag` / CD `0` / Priority `8` / 單體敵人（依 `instanceId`）
- **保留之已確認效果**：
  - 魔法傷害：`Math.round(5 + 0.5 * M)`（初始 `10`）→ 經統一傷害結算系統處理 `mag`。
  - 藥水提煉被動：攻擊後 `15%` 機率獲得 1 瓶治療藥水（`grantAlchemistPotion`，原隊長 40% 加成已移除 DEC-09）。
- **已移除效果（DEC-12）**：移除敵方腐蝕（-5% maxHp / -5% ATK）與全隊腐蝕（裝備效果減半）。
- **待確認項目（`PENDING_DESIGN`）**：依 Phase 0.5 決策，本技能移除腐蝕後改為「僅保留機率中毒」；經核對 V1 正式程式 `archive/v1/role-logic/Room.js:5883-5911`，原程式並未於 `basic` 實作中毒機率與傷害數值，故**嚴禁自行填造**，中毒觸發機率、傷害公式與持續回合標記為 `PENDING_DESIGN` 待使用者確認。

## 2. 主動技能 1 — `alc_flask`（不穩定試劑瓶）— `CONFIRMED`
- **類型 / 冷卻 / 優先級 / 目標**：`AOE_OFFENSIVE` / `mag` / CD `0` / Priority `8` / 主目標（`instanceId`）+ 其餘全部可攻擊敵人實例
- **主目標與濺射傷害（走統一傷害結算系統 DEC-08）**：主目標 `Math.round(5 + M)`（初始 `15`）；其餘可攻擊敵人實例承受 `50%` 濺射傷害並獨立 `50%` 機率附加相同 DOT（過效果抗性）。
- **敵方四選一隨機 DOT（各 25%，隨 `M` 成長並快照）**：
  - `poison`（中毒）：`Math.round(3 + 0.5 * M)`（初始 8），`2` 回合
  - `burn`（燃燒）：`Math.round(5 + 0.5 * M)`（初始 10），`1` 回合
  - `fracture`（骨折）：`Math.round(2 + 0.3 * M)`（初始 5），`3` 回合
  - `chill`（寒冷）：`Math.round(3 + 0.3 * M)`（初始 6），`2` 回合
  - 疊加規則：刷新回合數並累加每跳傷害（細部狀態疊加規則待 `TDD-007`）。
- **友軍反噬 DOT（40%，經 `interveneNegative`）— `CONFIRMED`（DEC-19）**：
  - 依 Phase 0.5 確認並核對 `archive/v1/role-logic/Room.js:2021-2033`，維持**固定傷害數值**（不隨魔攻成長）與既有持續回合：
    - **中毒**：固定 `8` 傷害 / `2` 回合
    - **燃燒**：固定 `10` 傷害 / `1` 回合
    - **骨折**：固定 `5` 傷害 / `3` 回合
    - **寒冷**：固定 `6` 傷害 / `2` 回合
  - 裝備 `alc_burette`（精密滴管）時友軍反噬 DOT 傷害乘以 `0.5`（`Math.floor(val * 0.5)`）。角鬥士免疫；聖騎士原 `pal_grace` 狀態轉移已移除（DEC-10）。
- **藥水提煉被動**：`15%` 機率獲得 1 瓶治療藥水。

## 3. 主動技能 2 — `alc_fate`（命運煉成試劑）— `CONFIRMED`
- **類型 / 冷卻 / 優先級 / 目標**：`CLEANSE` / CD `2` / Priority `1` / 全體存活友軍
- **異常檢查**：淨化前先檢查施法者是否帶有負面狀態（DOT、流血、暈眩、無法暴擊、敵方減益等；已移除舊版腐蝕檢查）。
- **淨化**：清除全體存活友軍可淨化之負面狀態與 `alcVulnerableTurns`。
- **分支 A（無異常）**：全隊超量治療 `Math.round(5 + M)`（初始 `15`，受命運加護加成）。
- **分支 B（有異常）**：50% 成功／50% 失敗（經 `interveneNegative(50)`）：
  - 成功：全隊超量治療 `Math.round(20 + 2 * M)`（初始 `40`）。
  - 失敗：全隊超量治療 `Math.round(5 + 0.5 * M)`（初始 `10`），並於下回合賦予全隊 `alcVulnerableTurns = 1`（承傷 `1.20x`，角鬥士免疫）。
