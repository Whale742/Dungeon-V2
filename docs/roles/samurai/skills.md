# 武士 (`samurai`) — 技能完整規格

> 基礎計算變數：`P = ATK_base + PAtk_gear`，`D = DEF`。  
> 主動裝備增傷乘區（`role-mechanics.js:892-893`）：`mult = 1 + 0.10 * count(sa_oboro) * corrosion + (has('sa_murasame') ? (1 - p.hp / p.maxHp) * 0.25 * corrosion : 0)`。

## 1. 普通攻擊 — `basic`（普通攻擊）
- **類型 / 冷卻 / 優先級 / 目標**：`OFFENSIVE` / `phys` / CD `0` / Priority `8` / 單體敵人
- **公式**：`Math.floor(applyFateBlessing(p, Math.round(3 + 0.5 * P)) * bardDmgMultiplier * mult)`（初始 `10`）→ `phys`。造成有效傷害（`hit > 0`）時附加 `+1` 殘心（即使致死亦先加層再觸發死亡轉移）。

## 2. 主動技能 1 — `sa_cut`（一刀兩斷）
- **類型 / 冷卻 / 優先級 / 目標**：`OFFENSIVE` / `phys` / CD `1` / Priority `8` / 主目標 + 其餘全部可攻擊敵人 50% 濺射
- **武魂判定**：
  - `soul === 0`：本回合狂刀招架率升至 `70%`（`p.parryChance = 0.7`）。
  - `soul > 0`：`Math.min(0.7, 0.3 + 0.05 * soul)` 機率（經卜者 `intervenePositive`）觸發「武魂爆發」（傷害 `*2`，標記暴擊）。
- **公式**：主目標 `raw = Math.floor(applyFateBlessing(p, Math.round(2 + P)) * bardDmgMultiplier * mult * (burst ? 2 : 1))`（初始 `15`），有效命中附加 `+1` 殘心；其餘可攻擊敵人受 `Math.floor(raw * 0.5)` 物理傷害（不加殘心）。

## 3. 主動技能 2 — `sa_tsubame`（秘劍・燕返）
- **條件 / 冷卻 / 優先級 / 目標**：`soul >= 4` / CD `0` / Priority `8` / 全體可攻擊敵人
- **多段連斬（`role-mechanics.js:894-919`）**：鎖定施放當下 `N = soul` 段，逐段對當前存活可攻擊敵人結算：
  - `B = Math.round(1 + 0.08 * P)`（初始 `2`），`R = Math.round(4 + 0.30 * P)`（初始 `8`）。
  - 該敵人身上有此武士殘心時基礎為 `B + R`（`10`），否則 `B`（`2`）。
  - 乘以 `applyFateBlessing * bardDmgMultiplier * mult`，以 **`penetration: 1`（無視 100% 物理抗性，仍算防禦）** 造成物理傷害。
  - 每段所有目標結算完後，各受擊有殘心目標消耗 `1` 層殘心並立即執行 `transferZanshinDeaths()`。
- **結束清空**：清除全場屬於此武士的剩餘殘心（`soul = 0`，不影響其他武士的殘心）。

## 4. 被動反擊 — `sa_counter`（狂刀反擊）
- **招架觸發（`p8Incoming`，`role-mechanics.js:661-669`）**：每回合首次受 `enemy_direct`（`raw > 0`）時以 `parryChance`（基礎 `40%`，0 魂 `sa_cut` 為 `70%`，經卜者 `intervenePositive`）觸發 `kyoutou = true`：
  - 立即給殘心最高之敵人（平手隨機，上限 8）`+1` 殘心；若裝備 `sa_haori` 且未裝備 `sa_murasame`，另依同一快照給殘心最低敵人 `+1` 殘心。
  - 當回合後續所有 `enemy_direct` 皆計入 `parriedCount++`，傷害歸 `0`（裝備 `sa_murasame` 時改為 `Math.floor(raw * 0.5)` 且跳過防禦減傷！）。
- **回合末全體反擊（`p8EndRound`，`role-mechanics.js:1190-1193`）**：存活且 `parriedCount > 0` 時，對全體可攻擊敵人造成物理傷害（不套用 `mult`／`applyFateBlessing`／`bardDmgMultiplier`，不加殘心）：
  - 裝備 `sa_murasame`：`20 + parriedCount * 2`
  - 裝備 `sa_haori`：固定 `5`
  - 預設：`Math.round(2 + 0.5 * P + 0.25 * D + parriedCount)`
