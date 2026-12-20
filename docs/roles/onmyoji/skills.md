# 陰陽師 (`onmyoji`) — 技能完整規格

> 基礎計算變數：`M = ATK_base + MAtk_gear`；符咒核心邏輯位於 `game/onmyoji.js:1-69` 與 `game/Room.js:5853-5942, 6740-6840`。

## 1. 普通攻擊 — `basic`（引符術，CD 0 / Priority 8）
- **傷害**：`Math.floor(applyFateBlessing(p, Math.round(4 + 0.5 * M)) * bardDmgMultiplier)`（初始 `10`）→ `mag`。
- **朱砂御筆（`onm_brush`）被動（`Room.js:5912-5941`）**：裝備時 `25%` 機率（敵符 < 10）隨機貼上 1 張五種符咒（`source='normal'`）；若抽中 `drain`（抽髓符），立即依場上所有 `drain` 張數造成 `augmentOmenDamage(max(1, floor(maxHp * 0.05)) * drainCount)` 傷害。

## 2. 主動技能 1 — `onm_talisman`（五鬼攝魂符，CD 0 / Priority 7）
- **傷害**：`Math.floor(applyFateBlessing(p, Math.round(8 + M)) * bardDmgMultiplier)`（初始 `20`）→ `mag`。
- **貼符（目標存活且 `talismans.length < 10`）**：等機率（各 20%，繞過效果抗性）附加以下五種符咒之一：
  1. **`blind`（敵霸符）**：敵人物抗與魔抗各 `-20` 百分點（`boss-resistance.js:34-36`）。
  2. **`seal`（封勁符）**：目標當前回合攻擊不造成傷害（`sealedThisRound`）。
  3. **`corrode`（蝕體符）**：每張使目標非方程承傷 `+25%`（`Room.js:5490`）。
  4. **`confuse`（惑心符）**：目標出手時將 50%–100% 傷害反噬自身。
  5. **`drain`（抽髓符）**：貼上當下立即觸發 `augmentOmenDamage(max(1, floor(maxHp * 0.05)) * drainCount)` 扣血。

## 3. 主動技能 2 — `onm_detonate`（急急如律令・百符引爆，CD 1 / Priority `-1`）
- **特殊優先級（`Room.js:5565, 5580`）**：**優先級 `-1`**，保證在當回合延遲符咒老化／脫落（`resolvePendingTalismans`）之前執行！
- **公式（`Room.js:6788-6810`）**：
  - 0 張符咒：造成 `0` 傷害。
  - `N = Math.min(10, totalCharms)` 張：`base = skillValue(p, 'onm_detonate', { stacks: N }) + (has('onm_mirror') ? 2 * N * statMultiplier(p) : 0)` → `Math.floor(applyFateBlessing(p, base) * bardDmgMultiplier)` → `applyResistanceDamage(raw, 'mag')`。
  - 結算後呼叫 `clearTalismans(monster)` 清空全部符咒。

## 4. 主動隊長技 — `onm_all_talismans`（萬符歸宗，每戰 1 次 / Priority 7）
- **傷害（`Room.js:6823-6840`）**：對主目標造成 `onm_talisman` 同等魔法傷害（初始 `20`）。
- **群體貼符（`onmyoji.js:57-69`）**：對每名存活且可參與戰鬥之敵人隨機附加 `2..5` 張 `source='leader'` 符咒（每敵總上限 10 張）；若有貼中 `drain` 立即結算該敵 `5% * drainCount` 抽髓扣血。
- **開戰壓制被動（`Room.js:2086-2093`）**：陰陽師為隊長時，開戰第 1 回合使深淵 Boss 隨從暈眩。
