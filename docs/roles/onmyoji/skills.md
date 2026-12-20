# 陰陽師 (`onmyoji`) — 技能完整規格

> **規格狀態**：`CONFIRMED`（未實作：`NOT_IMPLEMENTED`）  
> 基礎計算變數：`M = ATK_base + MAtk_gear`；每名敵人實例（`instanceId`）獨立維護符咒陣列（上限 10 張）。

## 1. 普通攻擊 — `basic`（引符術，CD 0 / Priority 8）
- **傷害**：`Math.round(4 + 0.5 * M)`（初始 `10`）→ `mag`。
- **朱砂御筆（`onm_brush`）被動**：裝備時 `25%` 機率（該敵人實例符咒 < 10 且存活）隨機貼上 1 張五種符咒；抽中 `drain` 時立即觸發 `5% maxHp * drainCount` 扣血（走統一傷害系統）。

## 2. 主動技能 1 — `onm_talisman`（五鬼攝魂符，CD 0 / Priority 7）
- **傷害**：`Math.round(8 + M)`（初始 `20`）→ `mag`。
- **貼符（目標實例存活且 < 10 張，繞過效果抗性）**：等機率（各 20%）附加五種符咒之一：
  1. `blind`（敵霸符）：物抗與魔抗各 `-20` 百分點。
  2. `seal`（封勁符）：目標當回合攻擊不造成傷害。
  3. `corrode`（蝕體符，屬易傷類非裝備減半）：每張使目標非方程承傷 `+25%`（保留，DEC-12 明確不移除易傷類效果）。
  4. `confuse`（惑心符）：目標出手時將 50%–100% 傷害反噬自身。
  5. `drain`（抽髓符）：貼上當下立即觸發 `max(1, floor(maxHp * 0.05)) * drainCount` 扣血。

## 3. 主動技能 2 — `onm_detonate`（急急如律令・百符引爆，CD 1 / Priority `-1`）
- **特殊優先級**：**Priority `-1`**，保證於當回合延遲符咒老化（Priority `0` 屏障）前執行。
- **公式**：0 張為 0 傷；`N = Math.min(10, totalCharms)` 張為 `skillValue(p, 'onm_detonate', { stacks: N }) + (has('onm_mirror') ? 2 * N : 0)`（已移除裝備腐蝕 DEC-12）→ `mag`；結算後清空該敵人實例全部符咒。
