# Dungeon Abyss 2.0 — 職業跨系統依賴清單 (`DEPENDENCIES.md`)

> 來源分析：原始專案 `Whale742/dungeon`（`main` @ `70243eadd5a9265312f4c29d0e08aedb66de6bcd`）  
> 核心參考檔案：`game/stats.js`、`game/Room.js`、`game/role-mechanics.js`、`game/enemy-mechanics.js`、`game/boss-resistance.js`、`game/combat-schema.js`、`game/constants.js`

本文件記錄 15 個職業在 V1 中對外部遊戲系統的相依關係，並將每項依賴區分為四類：
- **[保留]** 必須保留的職業行為
- **[引擎能力]** 未來 V2 核心引擎必須提供的通用能力
- **[可重設計]** 可以重新設計的舊版實作
- **[待確認]** 尚待使用者確認的規則

---

## 1. 傷害與數值計算依賴

### 1.1 屬性分離與裝備倍率 (`game/stats.js:2-49`, `game/Room.js:1563-1566`)
- **`ATK_base` / `PAtk_gear` / `MAtk_gear` / `DEF` 分離模型** **[保留][引擎能力]**：
  - `ATK_base = max(0, (initial.attack + victoryAtkBonus + warriorStacks) - attackDownPenalty + galaxyAttackBonus)`
  - 超過 `baseAttack` 的 `attack_down` 溢出扣減會轉扣 `PAtk_gear` 與 `MAtk_gear`。
  - 物理技能使用 `ATK_base + PAtk_gear`；魔法技能使用 `ATK_base + MAtk_gear`；部分真實傷害／爆發子彈僅用 `ATK_base`。
- **裝備效果倍率 (`equipmentEffectMultiplier`)** **[保留][引擎能力]**：
  - 角色受到 `corrosionTurns > 0` 或當回合有鍊金術士 `alc_acid`（`roundModifiers.equipmentEffectMultiplier = 0.5`）時，裝備屬性乘以 `0.5`（無條件捨去）。
  - 4 件專屬武器對減半免疫（固定倍率 `1.0`）：`g_xiphos`、`w_greatsword`、`b_violin`、`a_crossbow`（`game/stats.js:36`）。
  - **[可重設計]** 移除 V1 `Room.getEffectiveBonusAtk`（`game/Room.js:1604-1624`）遺留函式（該函式漏掉 `a_crossbow`），統一由 `resolveStats` 計算。
- **防禦與抗性減傷公式 (`game/stats.js:50-56`)** **[保留][引擎能力]**：
  - 防禦減傷率：`defenseReduction(DEF) = max(0, DEF) / (max(0, DEF) + 50)`
  - 直接傷害結算：`max(1, floor(raw * (1 - max(0, resistance) * (1 - penetration) / 100) * (1 - defenseReduction(DEF))))`
  - 真實傷害（`damageType === 'true'`）或 `ignoreReduction === true` 直接 `floor(raw)`，不受防禦與抗性影響。

---

## 2. Buff、Debuff 與狀態效果依賴

- **通用 DOT 與負面狀態** **[引擎能力]**：`poison`、`burn`、`fracture`、`chill`、`bleed`、`corrosion`、`stun`、`attack_down`、`vulnerable`、`next_vulnerable`、`acid_defense`、`frost`、`seal_zero`、`confuse`、`backlash`。
- **狀態元資料需求** **[引擎能力]**：每個狀態需標註 `isNegative`、`isDot`、`unavoidable`、`cleansable`、`stackable`、`duration`、`ownerId`，以支援：
  - **[保留]** 角鬥士對所有非 `unavoidable` 負面狀態與 DOT 完全免疫（包含 `attack_down`、`acid_defense`、`alcVulnerableTurns`、一般 DOT）。
  - **[保留]** 聖騎士 `pal_grace` 轉移被守護友軍所受的負面狀態。
  - **[保留]** 鍊金術士 `alc_fate` 與解毒劑的淨化行為。

---

## 3. 技能冷卻機制依賴

- **標準冷卻推進時機** (`game/Room.js:7143-7189`) **[引擎能力]**：
  - 在玩家行動結算完畢後，先對本回合未使用的技能冷卻 -1，再為本回合剛施放的技能寫入冷卻。
- **職業特殊冷卻覆寫** **[保留]**：
  - 刺客 `s_stab` 暴擊時重置冷卻為 0。
  - 戰士 `w_shield` 護盾被擊破時額外 +1 冷卻。
  - 觀星者 `sg_clock` 延後至標準冷卻寫入後才執行（加速／重置／超載 +1 CD）。
  - 智者 `sagePrimeResetPending`（質數方程）於冷卻階段後重置冷卻。

---

## 4. 行動優先級與回合流程依賴

### 4.1 行動優先級 (`game/constants.js:1071-1087`, `game/Room.js:5562-5569`) **[保留][引擎能力]**
同優先級依加入順序（穩定排序）執行：
- **`-1`**：陰陽師 `onm_detonate`（必於延遲符咒老化／重觸發前執行）
- **`0`（系統屏障）**：`resolvePendingTalismans()`（延遲符咒結算）
- **`1`**：`alc_fate`、`aug_bind`
- **`2`**：`b_revive`
- **`3`**：`w_shield`、`a_reload`、`a_frenzy_reload`、`pal_glory`、`pal_grace`
- **`4`**：`b_buff`、`b_frenzy`、`dw_butterfly`、`sg_clock`、`g_arena`
- **`5`**：`b_heal`
- **`6`**：`dru_transform`、`dru_summon_treant`、`dru_summon_wolf`
- **`7`**：`a_rain`、`aug_reckon`、`onm_talisman`、`onm_all_talismans`、`dw_false_dream`、`sg_observe`
- **`8`**：其餘所有攻擊技能、隊長主動技與消耗品

### 4.2 預結算階段（Pre-Resolution） (`game/Room.js:5417-5468`) **[保留][引擎能力]**
所有玩家鎖定行動後、第一位玩家行動前，必須先結算：
1. 鍊金術士 `alc_flask` 預先擲骰 DOT。
2. 鍊金術士 `alc_acid` 靜默套用 `equipmentEffectMultiplier = 0.5`。
3. 弓箭手 `a_reload` 蹲伏減傷啟用（`isCrouchedThisRound = true`）。
4. 吟遊詩人 `b_buff`（1.5x）／`b_frenzy`（1.7x）與聖騎士榮耀護盾（1.2x）、戰士／角鬥士隊長增傷（1.1x）乘區計算。

---

## 5. 回合開始、結束與反應行動依賴

- **回合開始順序** (`game/Room.js:2451-2790`) **[引擎能力]**：
  `敵人回合開始` → `裝備回合初效果／角鬥場進出／護盾與 buff 到期` → `刺客匿蹤每 3 回合衰減與隱身判定` → `各類 DOT 結算` → `符咒延遲佇列標記` → `詩人狂熱自扣與被動回血`。
- **選技開始時機** (`game/Room.js:2872-2908`) **[保留][引擎能力]**：
  智者 `sage_debt` 僅在角色「本回合可行動」時才扣除（若被回合初 DOT 擊倒或暈眩則不扣）。
- **反應行動、反擊與追擊** **[保留][引擎能力]**：
  - 刺客友軍觸發追擊（`resolveAssassinFollowUps`）。
  - 德魯伊召喚夥伴追加攻擊（`resolveMinionFollowUp`）。
  - 觀星者星系追擊（`p8GalaxyFollowups`）。
  - 戰士不屈反擊（`warrior_resolve`）與武士鏡刀招架 AoE 反擊（`kyoutou`）。
  - 智者回合末方程式自動結算（`p8EndRound`）與觀星者斗篷回響（`p8CloakRound`）。
  - **重入防護規則**：反擊、反射、轉移傷害必須標記為次級傷害（`secondary` / `reaction`），避免無限遞迴觸發護衛、反傷與鬥志。

---

## 6. 治療、護盾與暫存生命依賴

- **統一護盾與暫存生命帳本** (`game/Room.js:2363-2439`) **[保留][引擎能力]**：
  - 吸收順序：`arena.bloodsong`（可吸收非直接傷害）→ 具名護盾 `shieldHp`（FIFO，僅吸收直接傷害）→ 暫存超量生命 `temporaryOverheal`（僅吸收直接傷害）→ 本體 HP。
  - 回合結束時僅清除 `temporaryOverheal`，保留未到期的 `shieldHp`。
  - 卜者 `fate_debt` 到期扣血與部分真實扣血直接穿透護盾。
  - 角鬥士將收到的治療與護盾轉換為 `gladiatorInspiration`（物理裝備攻擊加成，上限 40）。
  - 卜者 `fate_debt` 會先吸收施加於身上的治療。
  - 法師隊長被動將任意單體治療的 70% 共鳴擴散給全隊（須標記 `isResonance` 避免遞迴）。
- **[待確認]** V1 中通用裝備的 `battleStartShield` 未登記至 `p8Shields`，導致第 1 回合結束時被 `clearTemporaryOverheal()` 清除；以及 `regenPerRound` 對非角鬥士繞過 `applyHealCapped`（不觸發法師隊長共鳴與卜者命債吸收），但對角鬥士卻走 `applyHealCapped`。需於 Phase 1 與使用者確認統一規則。

---

## 7. 敵人抗性、免疫與雙路徑問題

- **敵人抗性系統** (`game/boss-resistance.js:1-39`) **[保留][引擎能力]**：
  - 物理抗性、魔法抗性、效果抗性（0–100%，小怪上限 30%）。
  - 受卜者抗性破除（效果抗性 -15%）、弓箭手破綻印記（每層效果抗性 -10%）、陰陽師盲目符咒（物／魔抗性 -20%）、織夢術士鏡像（物／魔抗性互換）影響。
- **[可重設計][待確認]** V1 存在兩套敵人攻擊路徑：`Room.js:7262-7740`（舊 Boss 迴圈）與 `enemy-mechanics.js:406-527`（新敵人引擎），導致弓箭手 `flawMarks` 的每層 10% 敵人失誤率與聖騎士 `pal_grace` 轉移傷害的 15% 減傷僅在舊路徑生效。V2 應整合為單一管線，並與使用者確認兩項效果是否全面套用。

---

## 8. 裝備增益、腐蝕與通用裝備依賴

- **通用裝備與職業互動**：
  - `guardian_amulet` / `guardian_pendant` / `city_guard_armor`（`battleStartShield`）：角鬥士轉為鼓舞。
  - `regen_herb_ring` / `ring_of_life`（`regenPerRound`）：角鬥士轉為鼓舞。
  - `consumable_healing_potion`：與角鬥士鼓舞、卜者命債、法師隊長共鳴、鍊金術士免費送藥（15% / 隊長 40%）互動。
- **[待確認]** V1 通用裝備欄位 `starlight_earring.healBonus`（+5%）、`hymn_scepter.healReceivedBonus`（+8%）、`frost_ring.magicShieldOnce`（5）在程式碼中從未被讀取（死資料），需確認 V2 是否實作或捨棄。

---

## 9. 隨機數、機率干涉、召喚物與特殊戰鬥場景

- **中央隨機數與機率干涉服務** **[引擎能力]**：需支援卜者 `interveneNegative`／`intervenePositive` 與織夢術士隊長技「美夢成真」攔截擲骰，並發送連鎖事件（如 `aug_forbidden_tome` 真實傷害）。
- **召喚物系統** **[保留][引擎能力]**：德魯伊小樹精／幼狼需具備獨立 HP、DOT 結算、自動追擊與敵方傷害攔截能力。
- **隔離戰場（Duel Scope）** **[保留][引擎能力]**：角鬥士「死亡角鬥場」需建立 1v1 隔離作用域，限制選目標、AoE、友軍攔截與行動鎖定。

---

## 10. 地圖、經濟、多人隊伍與隊長機制依賴

- **隊長交接與次數重置** (`game/Room.js:5131-5146`) **[保留][引擎能力]**：戰鬥開始時套用 `pendingLeaderTransfer` 並重置 `leaderSkillUsedThisBattle`。
- **[可重設計]** V1 `Room.js:5168-5225` 仍殘留 8 個已轉為被動隊長技的舊主動處理分支，V2 不必保留死碼。
- **非戰鬥系統鉤子需求（隊長技與探索被動）** **[引擎能力]**：
  - 地圖情報揭露：觀星者（`boundary` 觸發下層 3 事件；**[待確認]** V1 同時存在每 3 格 `col % 3 === 0` 揭露）、弓箭手（探索率 +35%）、卜者（揭露假寶箱與奸商）。
  - 陷阱互動：弓箭手隊長（隊伍閃避陷阱加成）、刺客（100% 閃避陷阱）。
  - 商店與經濟：武士隊長（商店非專屬武器 T1 打 6 折、T2 打 9 折）、角鬥士隊長（菁英戰金幣 +30%）。
  - 樓層切換：前層陣亡者於新樓層復活為 `floor(maxHp * 0.20)`；**[待確認]** 吟遊詩人戰後隱藏治療成長（+2）是否保留。
