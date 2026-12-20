# 吟遊詩人 (`bard`) — 技能完整規格

> 基礎計算變數：`M = ATK_base + MAtk_gear`，`H = p.maxHp`。

## 1. 普通攻擊 — `basic`（音波震盪）
- **類型 / 冷卻 / 優先級 / 目標**：`OFFENSIVE` / `mag` / CD `0` / Priority `8` / 單體敵人
- **公式**：`Math.floor(applyFateBlessing(p, Math.round(1 + 1.0 * M)) * bardDmgMultiplier)`（初始 `10`）→ `mag`。

## 2. 主動技能 1 — `b_heal`（治癒頌歌）
- **類型 / 冷卻 / 優先級 / 目標**：`HEAL` / CD `1` / Priority `5` / 全體存活友軍 + 指定 1 名存活友軍
- **乘區**：`harpMult = 1 + 0.10 * count(b_harp)`；`bardLeaderBonus = (leaderRole === 'bard') ? 1.10 : 1.0`。
- **隨機判定**：`20%` 機率「走音」（經 `interveneNegative(p, '治癒頌歌・走音', 20)`）。
- **正常（80%）**：
  - 全隊治療：`Math.round(applyFateBlessing(p, Math.round(1 + 0.3 * H)) * harpMult * bardLeaderBonus)`（初始 `22`）→ `applyHealWithOverheal`。
  - 指定單體額外治療：`Math.round(applyFateBlessing(p, Math.round(0.4 * H)) * harpMult * bardLeaderBonus)`（初始 `28`）→ `applyHealWithOverheal`（目標陣亡時略過）。
- **走音（20%）**：全隊僅治療 `Math.round(applyFateBlessing(p, Math.round(0.07 * H)) * harpMult)`（初始 `5`，不套用隊長 +10%），無單體額外治療。
- **來源**：`game/stats.js:74`、`game/Room.js:6265-6298`

## 3. 主動技能 2 — `b_buff`（狂熱協奏）
- **類型 / 冷卻 / 優先級 / 目標**：`BUFF` / CD `1` / Priority `4` / 全體存活友軍
- **效果**：預結算階段設定 `bardDmgMultiplier = Math.max(bardDmgMultiplier, 1.50)`（本回合全隊造成傷害 `+50%`，多位詩人不疊加，可被 `b_frenzy` 之 `1.70` 覆蓋）。
- **來源**：`game/Room.js:5461-5466, 6325-6330`

## 4. 條件技能 — `b_revive`（甦生之歌）
- **條件**：場上至少 1 名隊友陣亡（`hp <= 0`）且目標無 `noReviveFloor === this.floor`。
- **類型 / 冷卻 / 優先級 / 目標**：`REVIVE` / CD `0` / Priority `2` / 單名陣亡隊友
- **效果**：復活目標並恢復 `Math.max(1, Math.floor(target.maxHp * 0.35))` HP；施法者與復活者皆設定 `nextTurnStunFlag = true`（下回合脫力無法行動）。
- **來源**：`game/Room.js:2961, 2981-2987, 6332-6345`

## 5. 提琴變體技能（裝備 `b_violin` 替換 1、2 技能）
- **`b_nocturne`（催眠夜曲，替換 1 技）**：`DEBUFF` / `mag` / CD `1` / Priority `8` / 單體敵人。傷害 `Math.floor(applyFateBlessing(p, Math.round(6 + M)) * bardDmgMultiplier)`（初始 `15`，提琴 +10 攻後 `25`）。`30%` 機率（經 `intervenePositive` 且過敵方效果抗性）使目標 `stunnedThisRound = true`。
- **`b_frenzy`（狂亂殺戮曲，替換 2 技）**：`OFFENSIVE` / `mag` / CD `1` / Priority `4` / 單體敵人 + 全隊。預結算將全隊傷害乘區升至 `1.70`（+70%），自身對敵造成 `Math.round(11 + M)` 魔法傷害，並排程下回合初全隊自扣 `20% maxHp`（刺客隱身免疫）。
- **來源**：`game/constants.js:993-1006`、`game/Room.js:5461-5466, 6299-6324, 2720-2735`
