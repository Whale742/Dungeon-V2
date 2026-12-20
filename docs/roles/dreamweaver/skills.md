# 織夢術士 (`dreamweaver`) — 技能完整規格

> 基礎計算變數：`M = ATK_base + MAtk_gear`；織夢施加之夢境狀態持續回合 `turns = 1 + (has('dw_history') ? 1 : 0)`。

## 1. 普通攻擊 — `basic`（恍惚編織）
- **類型 / 冷卻 / 優先級 / 目標**：`OFFENSIVE` / `mag` / CD `0` / Priority `8` / 單體敵人
- **傷害公式**：`Math.floor(applyFateBlessing(p, Math.round(4 + 0.6 * M)) * bardDmgMultiplier)`（初始 `10`）→ `mag`。
- **被動「潛意識混淆」（`role-mechanics.js:795-803`）**：目標存活時以 `50%`（裝備 `dw_spindle` 為 `75%`，經卜者 `intervenePositive` 與敵方效果抗性）隨機附加四者之一（各 25%，持續 `turns`）：
  - `mirror`（鏡像夢境）：`applyResistanceDamage` 互換物理與魔法抗性（穿透前）。
  - `dissociate`（解離痛楚）：非方程承傷 `Math.floor(rawDmg * 1.1)`（與 `sage_exposed` 共用 `||` 不疊加）。
  - `nightmare_weak`（萎靡夢魘）：`maxHp` 與 `hp` 縮為 `Math.max(1, Math.round(* 0.9))`（重施僅刷新回合不重複縮減；到期依比例還原 `originalMaxHp`）。
  - `frenzy_backfire`（狂亂夢遊）：負面反噬，Boss 攻擊 `Math.floor(baseDamageCalc * 1.1)`。

## 2. 主動技能 1 — `dw_butterfly`（清醒夢・薛丁格之蝶）
- **類型 / 冷卻 / 優先級 / 目標**：`BUFF` / CD `2` / Priority `4` / 存活友軍或敵人
- **效果（`role-mechanics.js:606-631, 804-812`）**：施放時擲骰 `60% dream_heal / 40% nightmare`（織夢為隊長時強制對敵 `nightmare`、對友 `dream_heal`）；對敵過效果抗性，對角鬥士友軍若為 `nightmare` 則被免疫。
  - `dream_heal`：受擊傷害改為 `0` 並以原傷等量治療（上限 `maxHp`，不含超量）。
  - `nightmare`：原傷轉為無視防抗的真實傷害；友軍受噩夢傷害後，若織夢裝備 `dw_loom` 觸發全隊回復 `Math.floor(p.maxHp * 0.05 * count * equipMult)`。

## 3. 主動技能 2 — `dw_false_dream`（偽造殘夢 / 虛構歷史）
- **類型 / 冷卻 / 優先級 / 目標**：`DEBUFF` / CD `3` / Priority `7` / 單體敵人（過效果抗性）
- **效果（`role-mechanics.js:813-823`）**：等機率（各 25%）改寫模擬樓層或人數（`shallow` 同區第 1 層 / `deep` 同區第 5 層 / `lone` 存活人數 -3 下限 1 / `horde` 存活人數 +3），依樓層難度倍率與人數公式重算 `maxHp`、等比 `hp` 與 `attack`，到期還原 `originalMaxHp` 與 `originalAttack`。
