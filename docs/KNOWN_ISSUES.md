# Dungeon Abyss 2.0 — 已知矛盾與既有問題清單 (`KNOWN_ISSUES.md`)

> **Phase 0 處理原則**：本階段嚴禁擅自進行平衡性調整或自行決定何者為正確設計。以下所有程式碼、文案、歷史設計稿與測試之間的矛盾皆原樣記錄，待 Phase 1 與使用者逐項確認。

---

## 一、原始專案既有測試失敗（Commit `70243eadd5a9265312f4c29d0e08aedb66de6bcd`）

執行原始專案 7 個職業／戰鬥相關單元測試檔（共 **549** 項測試）結果為 **547 通過、2 失敗**：

| # | 測試位置 | 失敗原因 | 備註 |
|---|---|---|---|
| TEST-01 | `game/Room.test.js:260` (`Sage B V2 formation and real-event sampler retain prototype drawing`) | `ENOENT`: 嘗試讀取 `temp/sage_skill_prototype/momentum-v2.js`，但該暫存檔不存在於原始 Repo | 正式版 `public/js/presentation/sage-momentum-v2.js` 完好且已封存於 `archive/v1/presentations/` |
| TEST-02 | `game/Room.test.js:793` (`Onmyoji brush and leader drain use 5% without changing their stack rules`) | `AssertionError: 12 !== 10`：`onmyoji.js:62` 已改為每名存活敵人隨機 2–5 張符咒，但該舊測試仍斷言全場總數等於 10 | 新測試 `studio/combat-lab.test.js:538` 驗證的是「每敵 2–5 張」，與舊測試衝突 |

---

## 二、各職業程式碼 vs 文案 vs 歷史設計稿矛盾

### 1. 戰士 (`warrior`)
- **KI-WAR-01（`warriorStacks` 全盾吸收判定）**：`ROLE_DETAILS.warrior.passive`（`constants.js:1114`）寫「全盾吸收、閃避與零傷不增加」，但 `v2-copy.json:7` 與實際程式碼（`role-mechanics.js:634-636`, `Room.js:7590-7595`）因 `context.hpEvents || 1` 會在全盾吸收時照樣 `+1` 層。
- **KI-WAR-02（`w_greatsword` 數值不符）**：`constants.js:167` 稱「1 技與 2 技基礎傷害分別提升為 25 與 40」，實際程式碼中 `w_strike` 宣告了 `hasGreatsword` 卻未使用（維持 18），`w_cleave` 初始值為 `25`（非 40）。
- **KI-WAR-03（`w_sword` 被動未條件化）**：`constants.js:137` 與 `專屬裝備.md:5` 寫「我方皆無護盾時 +10 攻」，實際程式碼為無條件 `bonusAtk: 10`。
- **KI-WAR-04（`w_thorn_shield` 未實作）**：定義於 `constants.js:140-147` 與 `專屬裝備.md:2-3`，但程式碼無任何屬性或反傷邏輯。
- **KI-WAR-05（`w_armor` 缺漏於設計稿與圖示）**：存在於 `constants.js:149-157`，但未見於 `專屬裝備.md` 且無專屬圖示。
- **KI-WAR-06（隊長技未明文化之祭壇事件）**：`Room.js:4885-4898` 祭壇扣血降為 10%（標籤「堅守陣線」），未寫於 `LEADER_SKILLS.warrior`。

### 2. 法師 (`mage`)
- **KI-MAG-01（`m_wand`、`m_amulet` 被動未實作）**：文案所述的降 2% 魔抗與每回合隨機 +1~10 魔攻在程式碼中完全不存在。
- **KI-MAG-02（`m_robe` 攻擊數值差異）**：`constants.js:199` 為 `bonusAtk: 20`，`專屬裝備.md:15` 寫 `+15`。
- **KI-MAG-03（`m_blast` 正常 vs 走火次要目標管線不一致）**：正常次要目標（`Room.js:6024`）直接呼叫 `mitigateDirectDamage` 繞過全隊易傷／符咒／敵盾；走火次要目標（`Room.js:6002`）反而走 `applyResistanceDamage`。
- **KI-MAG-04（`m_drain` 嗜血法袍漏檢查 `untargetableThisRound`）**：`Room.js:6064` 未檢查目標是否不可指定，與 `m_blast` 不一致。
- **KI-MAG-05（法師隊長 `REFORGE` 附魔無效）**：`Room.js:5096-5107` 設定 `item.isMagic = true`，但 `stats.js` 從未讀取 `isMagic`。

### 3. 弓箭手 (`archer`)
- **KI-ARC-01（`a_bow` 閃避懲罰 Bug 與未實作被動）**：`a_bow` 文案為「降 1% 物抗」（未實作），但 `Room.js:7478` 與 `enemy-mechanics.js:220` 誤將 `a_bow` 列入 `-20%` 閃避懲罰（原僅應屬 `a_archangel_bow`）。
- **KI-ARC-02（`a_cloak` 被動未實作）**：+10% 閃避與追加一擊完全未實作。
- **KI-ARC-03（`pierce` 穿甲箭穿透規則矛盾）**：`v2-copy.json:213` 寫「保留既有物理抗性結算」，實際程式碼（`Room.js:5832`）傳入 `penetration: 1`（無視 100% 物抗）。
- **KI-ARC-04（`a_archangel_bow` 缺漏於設計稿與圖示）**：存在於 `constants.js:226-234`，未見於 `專屬裝備.md` 且無圖示。
- **KI-ARC-05（隊長技未明文化偵查加成）**：`Room.js:365,454` 賦予 +35% 偵查與寶箱怪揭露，未寫於 `LEADER_SKILLS.archer`。

### 4. 刺客 (`assassin`)
- **KI-ASN-01（基礎暴擊率文案差異）**：`constants.js:53,1210` 舊文案寫 60%，`assassin.js:18` 與 `v2-copy.json:482` 實作為 50%。
- **KI-ASN-02（`s_blade` / `s_armor` / `s_boots` 差異與未實作）**：`s_blade` 有 `-10 ATK`（設計稿未寫）；`s_armor` 程式為 `-10 HP / +10 ATK`（設計稿寫 `+15 HP`），且 50% 留匿蹤未實作；`s_boots` 完全未實作。
- **KI-ASN-03（`leader_assassin_execute` 雙重加算攻擊力）**：`Room.js:6813` 計算 `skillValue(p, 's_stab') + getEffectiveBonusAtk(p)`，導致裝備與成長攻擊被重複加總兩次。
- **KI-ASN-04（暴擊率未吃個人腐蝕）**：`Room.js:5857,6241` 傳入 `roundModifiers.equipmentEffectMultiplier` 而非 `statMultiplier(p)`，個人 `corrosionTurns` 不會折半 `s_blade` 暴擊加成。
- **KI-ASN-05（未明文化之奸商偷竊事件）**：`Room.js:4018,4434-4458` 存在「無聲行軍」偷竊選項，未見於 `LEADER_SKILLS.assassin`。

### 5. 吟遊詩人 (`bard`)
- **KI-BRD-01（`b_harp` 2 技效果未實作）**：文案稱 2 技賦予全隊 20% 減傷 2 回合且 2 技效果 +10%，程式碼僅對 `b_heal` 生效。
- **KI-BRD-02（戰後隱藏治療成長遺留）**：`Room.js:3159-3162` 仍持續累加 `bardHealGroupBonus += 2`，但新版 `b_heal` 已不再讀取。

### 6. 鍊金術士 (`alchemist`)
- **KI-ALC-01（`alc_flask` 單體 vs 群體濺射）**：`v2-copy.json:332` 寫單體敵方，但 `Room.js:6403-6422` 實際會對其餘敵人造成 50% 傷害與 50% 上毒濺射。
- **KI-ALC-02（友軍反噬 DOT 未隨魔攻成長）**：敵方 DOT 用 `skillValue(M)`，但友軍反噬（`Room.js:2021-2033`）寫死常數 `8/10/5/6`。
- **KI-ALC-03（三件專屬裝備被動錯置／未實作）**：`alc_flask` 與 `alc_robe` 皆無被動；「友軍 DoT 減半」實際被寫在 `alc_burette`（精密滴管）上，而非 `alc_robe`；`alc_burette` 原文案之 2 技降失敗率／300% 治療未實作。

### 7. 德魯伊 (`druid`)
- **KI-DRU-01（`dru_resonance` 數值矛盾）**：`constants.js:366` 與 `專屬裝備.md:51` 寫小樹精 HP `+15`、幼狼 ATK `+7`，實際程式碼（`Room.js:6636,6677`）為 `+5` 與 `+2`。
- **KI-DRU-02（`dru_amulet` 額外召喚未實作）**：10% 額外召喚 1 隻夥伴在程式碼中不存在。
- **KI-DRU-03（巨熊變身立即攻擊未實作）**：`v2-copy.json:113` 稱變身當下立即攻擊一次，但 `Room.js:6614-6617` 並未執行立即攻擊。
- **KI-DRU-04（隊長技 `自在化形` 缺少巨熊選項與彩蛋）**：裝備 `dru_beast` 後亦無 `dru_form_bear` 主動隊長選項；且 `dru_form_wolf` 未檢查魔狼族長投降彩蛋。

### 8. 聖騎士 (`paladin`)
- **KI-PAL-01（`pal_banner` 條件完全相反）**：`專屬裝備.md:103` 寫「**未持有**任何護盾時減傷 15%」，但 `role-config.js:73` 與程式碼（`Room.js:7440,7537`）為「**持有**任何護盾時減傷 15%」。
- **KI-PAL-02（`pal_hammer` 被動未實作）**：`專屬裝備.md:98-99` 稱 1 技個人盾改全體，實際程式碼僅加 `bonusAtk: 5, bonusHp: 10`。
- **KI-PAL-03（`pal_glory` 40% 減半僅影響下回合團隊盾）**：文案寫「本技能獲得的護盾減少 50%」，實作僅對下回合團隊盾檢定，當回合自盾不減半。
- **KI-PAL-04（`pal_grace` 於 `enemy-mechanics.js:236` 範圍過寬）**：未驗證 `paladinGrace.targetId === target.id`，導致攔截所有隊友攻擊且強制嘲諷。

### 9. 角鬥士 (`gladiator`)
- **KI-GLA-01（角鬥場滿血機制 vs `bloodsong` 血池）**：文案描述「進場回滿血並於浴血裁決扣除」，實際程式碼保留原 `p.hp` 並將差額存入 `arena.bloodsong` 吸收池（已由 `Room.test.js:3538` 驗證）。
- **KI-GLA-02（未明文化之隊長經濟／賭博事件）**：`LEADER_SKILLS.gladiator` 僅寫場內 +10% 傷，程式碼另有菁英金幣 +30% 與 `GAMBLE` 押注生命事件。

### 10. 觀星者 (`stargazer`)
- **KI-STG-01（`star` 星座公式矛盾）**：`v2-copy.json:357` 寫 `4 + 100% M`（15），實際程式碼（`stats.js:77`）與測試為 `5 + 150% M`（22）。
- **KI-STG-02（`galaxy` 追擊 vs 全隊加攻）**：`v2-copy.json:357` 寫每次攻擊追擊，實際程式碼（`role-mechanics.js:835-838`）改為全隊 `ATK_base` +100%/150%（且吃 `ATK_base` 而非 `M`）。
- **KI-STG-03（`overload` 固定 +5 vs 縮放公式）**：`role-config.js:15` 寫固定 +5，程式碼為 `round(1 + 0.35 * M)`。
- **KI-STG-04（隊長技雙軌並存）**：同時存在 `boundary` 下層揭露與 `col % 3 === 0` 自動揭露。

### 11. 織夢術士 (`dreamweaver`)
- **KI-DRM-01（`dw_loom` HP 數值差異）**：`專屬裝備.md:61` 寫全體 HP +25，程式碼為 +20。
- **KI-DRM-02（`dw_butterfly` 多敵人判定）**：`role-mechanics.js:611,808` 比對 `target === this.currentMonster` 而非 `enemies.includes(target)`。

### 12. 武士 (`samurai`)
- **KI-SAM-01（`sa_oboro` 設計變更）**：`專屬裝備.md:82-83` 寫未格擋每受 20 傷 +1 魂，實際程式碼為每件主動傷害加算 +10%。
- **KI-SAM-02（妖刀・村雨招架跳過防禦減傷）**：`role-mechanics.js:668,673` 招架時設 `damage = floor(raw * 0.5)` 且 `parry = true`，連帶跳過 `mitigate(damage)`（DEF 與其他減傷）。

### 13. 智者 (`sage`)
- **KI-SAG-01（`sge_template` 解題範本完全未實作）**：`role-config.js:70` 稱初始運算元改為 20~45，但程式碼完全未讀取 `sge_template`，恆為 1~30。
- **KI-SAG-02（`η(X)` 與方程目標文案過時）**：`v2-copy.json:422-423` 寫常數 `0.4` 且單體傷害，實際程式碼為 `sageEquationAttack * 0.03` 且全體敵人均分。
- **KI-SAG-03（混亂自傷繞過護盾）**：文案寫「可被原有護盾吸收」，但 `kind: 'sage_confusion'` 在 `Room.js:2329` 被判為非 `directHit`，直接跳過 `tempHp` 與 `boundary` 鎖血。
- **KI-SAG-04（`reversedOmen` 放大方程傷害）**：文案稱方程不吃通用易傷，但 `Room.js:5496` 將 `augmentOmenDamage` 放在 `if (!options.equation)` 之外。
- **KI-SAG-05（`sage_exposed` 與 `dissociate` 不疊加）**：`Room.js:5488` 以 `||` 合併，僅生效一次 `+10%`。

### 14. 卜者 (`augur`)
- **KI-AUG-01（`aug_gilded_box` 設計稿與程式碼完全不同）**：`專屬裝備.md:108-109` 寫常駐降全敵 15% 效果抗性，程式碼為 `HP +15`、逆位命債 `-5`（下限 5）、正位 `+5pp`。
- **KI-AUG-02（`aug_reckon` 回復日誌寫死 10）**：實際公式隨 `M` 成長（`round(5 + 0.5 * M)`），日誌文案仍硬編碼「10 點生命」。
- **KI-AUG-03（`aug_*` 裝備 HP 未受腐蝕）**：`role-mechanics.js:253` 正則漏列 `aug_`。

### 15. 陰陽師 (`onmyoji`)
- **KI-ONM-01（隊長技張數與舊測試衝突）**：見上方 `TEST-02`。

---

## 三、跨系統引擎層既有問題
- **KI-SYS-01**：V1 存在雙敵人攻擊路徑（`Room.js` 舊 Boss 迴圈 vs `enemy-mechanics.js`），`flawMarks` 失誤率與 `pal_grace` 15% 轉移減傷僅在舊路徑生效。
- **KI-SYS-02**：通用裝備 `battleStartShield` 未登記至 `p8Shields` 而在第 1 回合末被清掉；`regenPerRound` 僅角鬥士走 `applyHealCapped`。
- **KI-SYS-03**：通用裝備 `starlight_earring.healBonus`、`hymn_scepter.healReceivedBonus`、`frost_ring.magicShieldOnce` 為未被讀取的死資料。
- **KI-SYS-04**：`Room.js:5168-5225` 殘留 8 個已轉被動隊長技的不可達舊主動分支。
