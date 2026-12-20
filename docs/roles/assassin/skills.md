# 刺客 (`assassin`) — 技能完整規格

> 基礎計算變數：`P = ATK_base + PAtk_gear`；暴擊率 `assassinCritRate(p, mult) = min(1, round((0.5 + (has('s_blade') ? 0.3 * mult : 0)) * 100) / 100)`。  
> **首戰首回合保底暴擊**：`battleCount === 1 && battleRound === 1 && !p.hasDealtFirstBattleCrit && !p.cannotCrit` 必定暴擊（適用 `basic`、`s_stab`、`follow_up`）。

## 1. 普通攻擊 — `basic`（雙匕切削）
- **類型 / 冷卻 / 優先級 / 目標**：`OFFENSIVE` / `phys` / CD `0` / Priority `8` / 單體敵人（施放破隱）
- **公式**：`Math.floor(applyFateBlessing(p, Math.round(2 + 0.5 * P)) * (crit ? 2 : 1) * bardDmgMultiplier)`（初始 `10` / 暴擊 `20`）→ `phys`。結算後清除 `cannotCrit`。
- **暴擊疊層**：有效暴擊（`finalDamage > 0`）獲得 `+1 stealthStacks`。

## 2. 主動技能 1 — `s_stab`（暗影刺殺）
- **類型 / 冷卻 / 優先級 / 目標**：`OFFENSIVE` / `phys` / CD `1`（暴擊時重置為 `0`） / Priority `8` / 單體敵人（破隱）
- **公式**：`Math.floor(applyFateBlessing(p, Math.round(3 + 2 * P)) * (crit ? 2 : 1) * bardDmgMultiplier)`（初始 `35` / 暴擊 `70`）→ `phys`。
- **來源**：`game/stats.js:79`、`game/Room.js:6237-6254, 7173-7174`

## 3. 主動技能 2 — `s_smoke`（暗影爆襲）
- **類型 / 冷卻 / 優先級 / 目標**：`OFFENSIVE` / `phys` / CD `2` / Priority `8` / 單體敵人（破隱）
- **消耗**：消耗全部 `p.stealthStacks`（設為 `0`）。
- **公式**：`Math.floor(applyFateBlessing(p, Math.round(6 + 1.5 * P + S * (7 + 0.5 * P))) * bardDmgMultiplier)`（初始 P=16：`30 + 15 * S`）。**不可暴擊**。
- **來源**：`game/stats.js:79`、`game/Room.js:6255-6264`

## 4. 觸發追擊 — `FOLLOW_UP`（暗影追擊）
- **觸發時機**：其他任意隊友行動結束後（`Room.js:1568-1602, 7117`）；角鬥場中或 `currentMonster.hp <= 0` 時略過。
- **條件**：刺客存活、隱身中（`isAssassinHidden(p)`）、未暈眩且 `followUpsThisRound < cap`（`cap = 2 + min(2, max(0, s_blade_count - 1))`）。
- **機率**：`50%` 觸發（不受卜者干涉）；`50%` 暴擊（可受卜者 `intervenePositive` 加成）。
- **公式**：`Math.floor(skillValue(p, 'basic') * (crit ? 2 : 1) * bardMultiplier)`（**不套用 `applyFateBlessing`**）→ `phys`。暴擊且造成傷害時 `+1 stealthStacks`。**不破除隱身**。

## 5. 主動隊長技 — `leader_assassin_execute`（絕命處決）
- **類型 / 次數 / 優先級 / 目標**：`OFFENSIVE` / `phys` / 每場戰鬥 1 次 / Priority `8` / 單體敵人（破隱）
- **實際公式（`Room.js:6813`）**：`Math.floor(applyFateBlessing(p, this.skillValue(p, 's_stab', {}, 40) + getEffectiveBonusAtk(p)) * 2 * bardDmgMultiplier)`（**V1 雙重加算 `bonusAtk` 現象**，見 `KNOWN_ISSUES.md`）。必定暴擊，造成傷害後亦獲得 `+1 stealthStacks`。
