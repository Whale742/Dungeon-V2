# 吟遊詩人 (`bard`) — 技能完整規格

> **規格狀態**：`CONFIRMED`（未實作：`NOT_IMPLEMENTED`）  
> 基礎計算變數：`M = ATK_base + MAtk_gear`，`H = maxHp`。

## 1. 普通攻擊 — `basic`（音波震盪）
- **類型 / 冷卻 / 優先級 / 目標**：`OFFENSIVE` / `mag` / CD `0` / Priority `8` / 單體敵人（依 `instanceId`）
- **公式**：`Math.round(1 + 1.0 * M)`（初始 `10`）→ `mag`。

## 2. 主動技能 1 — `b_heal`（治癒頌歌）
- **類型 / 冷卻 / 優先級 / 目標**：`HEAL` / CD `1` / Priority `5` / 全體存活友軍 + 指定 1 名存活友軍
- **裝備乘區**：`harpMult = 1 + 0.10 * count(b_harp)`（原隊長 +10% 加成已移除 DEC-09）。
- **隨機判定**：`20%` 機率「走音」（經 `interveneNegative(..., 20)`）。
- **正常（80%）**：全隊超量治療 `Math.round(1 + 0.3 * H)`（初始 `22`）× `harpMult`；指定單體額外超量治療 `Math.round(0.4 * H)`（初始 `28`）× `harpMult`（目標陣亡時略過）。
- **走音（20%）**：全隊僅治療 `Math.round(0.07 * H)`（初始 `5`）× `harpMult`，無單體額外治療。

## 3. 主動技能 2 — `b_buff`（狂熱協奏）
- **類型 / 冷卻 / 優先級 / 目標**：`BUFF` / CD `1` / Priority `4` / 全體存活友軍
- **效果**：本回合全隊傷害乘區設為 `Math.max(mult, 1.50)`（+50%，多位詩人不疊加，可被 `b_frenzy` 之 `1.70` 覆蓋）。

## 4. 條件技能 — `b_revive`（甦生之歌）
- **條件**：場上至少 1 名隊友陣亡且無禁復活標記。
- **類型 / 冷卻 / 優先級 / 目標**：`REVIVE` / CD `0` / Priority `2` / 單名陣亡隊友
- **效果**：復活至 `Math.max(1, Math.floor(target.maxHp * 0.35))` HP，施法者與復活者下回合皆脫力無法行動。

## 5. 提琴變體技能（裝備 `b_violin` 替換 1、2 技能）
- **`b_nocturne`（催眠夜曲）**：`DEBUFF` / `mag` / CD `1` / Priority `8` / 單體敵人（依 `instanceId`）。基礎 `Math.round(6 + M)`（初始 `15`，提琴 +10 後 `25`），`30%` 機率（經 `intervenePositive` 與敵方效果抗性）使目標本回合無法行動。
- **`b_frenzy`（狂亂殺戮曲）**：`OFFENSIVE` / `mag` / CD `1` / Priority `4` / 單體敵人 + 全隊。本回合全隊傷害乘區升至 `1.70`（+70%），對目標造成 `Math.round(11 + M)` 魔法傷害，並排程下回合初全隊扣除 `20% maxHp`（隱身刺客免疫）。
