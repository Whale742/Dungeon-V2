# 鍊金術士 (`alchemist`) — 技能完整規格

> 基礎計算變數：`M = ATK_base + MAtk_gear`。

## 1. 普通攻擊 — `basic`（強酸腐蝕瓶）
- **類型 / 冷卻 / 優先級 / 目標**：`OFFENSIVE` / `mag` / CD `0` / Priority `8` / 單體敵人
- **傷害公式**：`Math.floor(applyFateBlessing(p, Math.round(5 + 0.5 * M)) * bardDmgMultiplier)`（初始 `10`）→ `mag`。
- **腐蝕判定（`Room.js:5883-5908`）**：
  - 70% 對敵方施加 1 回合腐蝕（需過 `monsterAllowsEffect`；首次腐蝕扣減敵方 `max(1, floor(maxHp * 0.05))` 最大生命與攻擊 `*0.95`，到期還原最大生命但不補血）。
  - 35% 全隊反噬 1 回合腐蝕（裝備倍率 `0.5`；聖騎士 `pal_grace` 轉移、角鬥士免疫）。
  - 卜者干涉順序：先判定 `interveneNegative(35)`（友軍腐蝕），未攔截再判定 `intervenePositive(70)`（敵方腐蝕）。
- **送藥被動**：攻擊後觸發 `grantAlchemistPotion`（15% / 鍊金隊長 40%，背包滿 4 格則捨棄）。

## 2. 主動技能 1 — `alc_flask`（不穩定試劑瓶）
- **類型 / 冷卻 / 優先級 / 目標**：`AOE_OFFENSIVE` / `mag` / CD `0` / Priority `8` / 主目標 + 其餘全部可攻擊敵人
- **主目標傷害**：`raw = Math.floor(applyFateBlessing(p, Math.round(5 + M)) * bardDmgMultiplier)`（初始 `15`）→ `mag`。
- **次要敵人濺射（`Room.js:6403-6422`）**：每名其餘可攻擊敵人承受 `Math.floor(raw * 0.5)` 魔法傷害，並獨立 50% 機率附加相同 DOT（過效果抗性）。
- **四選一隨機 DOT（各 25%，預結算擲骰）**：
  - `poison`：`Math.round(3 + 0.5 * M)`（初始 8），`2` 回合
  - `burn`：`Math.round(5 + 0.5 * M)`（初始 10），`1` 回合
  - `fracture`：`Math.round(2 + 0.3 * M)`（初始 5），`3` 回合
  - `chill`：`Math.round(3 + 0.3 * M)`（初始 6），`2` 回合
  - 疊加規則：刷新回合數並將新傷害值**累加**至既有 DOT 傷害（施放時快照，跳傷時吃卜者 `augmentOmenDamage`）。
- **友軍反噬（40%，經 `interveneNegative`）**：對全隊存活友軍套用同種 DOT，但實際程式碼（`Room.js:2019-2033`）使用**固定常數** `8 / 10 / 5 / 6`（非 `skillValue`），且裝備 `alc_burette`（非 `alc_robe`）時乘以 `0.5`。
- **送藥被動**：呼叫 `grantAlchemistPotion`（15% / 40%）。

## 3. 主動技能 2 — `alc_fate`（命運煉成試劑）
- **類型 / 冷卻 / 優先級 / 目標**：`CLEANSE` / CD `2` / Priority `1`（全場最優先淨化） / 全體存活友軍
- **異常檢查（`Room.js:6508`）**：淨化前先檢查施法者是否帶有任一負面狀態（`enemyEffects`、`corrosion`、四種 DOT、`bleed`、`stunnedNextTurn`、`cannotCrit`、`equipmentEffectMultiplier < 1` 等）。
- **淨化**：清除全體存活友軍之上述負面狀態、`alcVulnerableTurns`、`alcAcidStack` 並還原 `equipmentEffectMultiplier = 1`。
- **分支 A（無異常）**：全隊超量治療 `applyFateBlessing(p, Math.round(5 + M))`（初始 `15`）。
- **分支 B（有異常）**：50% 成功／50% 失敗（硬編碼 `50%`，未讀取 `alc_burette`；經 `interveneNegative(50)`）：
  - 成功：全隊超量治療 `applyFateBlessing(p, Math.round(20 + 2 * M))`（初始 `40`）。
  - 失敗：全隊超量治療 `applyFateBlessing(p, Math.round(5 + 0.5 * M))`（初始 `10`），並於下回合賦予全隊 `alcVulnerableTurns = 1`（承傷 `*1.20`，角鬥士免疫）。

## 4. 遺留相容技能（不可選用）
- `Room.js:6428-6505` 仍保留舊版 `alc_acid`（預結算全隊裝備減半）與 `alc_poison` 處理分支，未列入 `CLASSES.alchemist.skills`。
