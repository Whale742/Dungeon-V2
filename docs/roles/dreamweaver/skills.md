# 織夢術士 (`dreamweaver`) — 技能完整規格

> **規格狀態**：`CONFIRMED`（未實作：`NOT_IMPLEMENTED`）  
> 基礎計算變數：`M = ATK_base + MAtk_gear`；織夢施加之夢境狀態持續回合 `turns = 1 + (has('dw_history') ? 1 : 0)`。

## 1. 普通攻擊 — `basic`（恍惚編織）
- **類型 / 冷卻 / 優先級 / 目標**：`OFFENSIVE` / `mag` / CD `0` / Priority `8` / 單體敵人（依 `instanceId`）
- **傷害公式**：`Math.round(4 + 0.6 * M)`（初始 `10`）→ `mag`。
- **被動「潛意識混淆」**：目標實例存活時以 `50%`（裝備 `dw_spindle` 為 `75%`，經卜者 `intervenePositive` 與敵方效果抗性）隨機附加四者之一（各 25%，掛載於該敵人實例 `instanceId`，持續 `turns`）：
  - `mirror`（鏡像夢境）：互換該敵人實例之物理與魔法抗性（穿透前）。
  - `dissociate`（解離痛楚）：非方程承傷 `+10%`；**不得與智者 `sage_exposed` 同時生效（DEC-17）**，具體覆蓋／優先規則待 `TDD-007`（`PENDING_DESIGN`）。
  - `nightmare_weak`（萎靡夢魘）：`maxHp` 與 `hp` 縮為 `90%`（重施僅刷新不重複縮減；到期依比例還原）。
  - `frenzy_backfire`（狂亂夢遊）：該敵人實例攻擊 `+10%`。

## 2. 主動技能 1 — `dw_butterfly`（清醒夢・薛丁格之蝶）
- **類型 / 冷卻 / 優先級 / 目標**：`BUFF` / CD `2` / Priority `4` / 任一存活友軍或敵人實例（**依陣營與獨立 `instanceId` 判斷，不再比對舊版 `currentMonster`**，DEC-11）
- **效果**：施放時擲骰 `60% dream_heal / 40% nightmare`（原隊長強制正面效果已移除 DEC-09）；對敵過效果抗性，對角鬥士友軍若為 `nightmare` 則免疫。
  - `dream_heal`：受擊傷害改為 `0` 並以原傷等量治療（上限 `maxHp`，不含超量）。
  - `nightmare`：原傷轉為無視防抗的真實傷害；友軍受噩夢傷害後，若織夢裝備 `dw_loom` 觸發全隊回復 `Math.floor(p.maxHp * 0.05 * count)`（已移除裝備腐蝕 DEC-12）。

## 3. 主動技能 2 — `dw_false_dream`（偽造殘夢）
- **類型 / 冷卻 / 優先級 / 目標**：`DEBUFF` / CD `3` / Priority `7` / 單體敵人實例（`instanceId`，過效果抗性）
- **效果**：等機率（各 25%）改寫該敵人實例之模擬樓層或人數（`shallow / deep / lone / horde`），依難度倍率重算 `maxHp`、等比 `hp` 與 `attack`，到期還原。
