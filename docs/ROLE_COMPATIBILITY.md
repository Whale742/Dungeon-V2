# Dungeon Abyss 2.0 — 全部 15 個職業 Phase 1 相容性稽核報告 (`ROLE_COMPATIBILITY.md`)

> **稽核階段**：`Phase 1F — Design Documentation & Role Compatibility Audit Completed, Awaiting User Decisions`  
> **實作狀態**：`NOT_IMPLEMENTED`  
> **證據基準**：全部條目皆直接比對 `docs/roles/{role-id}/` 與 `archive/v1/role-logic/`（`Room.js`、`role-mechanics.js`、`role-config.js`、`stats.js`、`constants.js`、`assassin.js`、`druid.js`、`onmyoji.js`、`boss-resistance.js`）正式執行程式碼，並對應 Phase 0.5（`DEC-08`～`DEC-20`）及 Phase 1A～1E（`DEC-21`～`DEC-43`）規則。  
> **分類定義**：`COMPATIBLE`（直接相容）、`ADAPTER_REQUIRED`（機制不變，需新版介面接入）、`DESIGN_CONFLICT`（與新版規則存在實質矛盾）、`BALANCE_PENDING`（可運作，需重估數值或強度）、`UNVERIFIED`（V1 程式碼與既有文件矛盾或未實作，待確認）。

---

## 一、15 職業相容性稽核總表

| # | 職業 (`ID`) | COMPATIBLE | ADAPTER_REQUIRED | DESIGN_CONFLICT | BALANCE_PENDING | UNVERIFIED | 建議處理順序 |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | 戰士 (`warrior`) | 3 | 2 | 4 | 1 | 0 | 第 2 批（坦盾與回合反擊） |
| 2 | 法師 (`mage`) | 2 | 3 | 1 | 1 | 0 | 第 4 批（吸血與疊裝部位） |
| 3 | 弓箭手 (`archer`) | 2 | 3 | 3 | 1 | 0 | 第 2 批（多段防禦與重弩 AP） |
| 4 | 刺客 (`assassin`) | 2 | 2 | 4 | 1 | 0 | **第 1 批（高速 CTB 破隱與資源）** |
| 5 | 吟遊詩人 (`bard`) | 2 | 1 | 4 | 1 | 1 | 第 2 批（團隊增益、復活與 `BRD-07`） |
| 6 | 鍊金術士 (`alchemist`) | 4 | 2 | 3 | 1 | 0 | 第 3 批（跨戰 DOT、超補與 `LI-01`） |
| 7 | 德魯伊 (`druid`) | 3 | 2 | 2 | 1 | 0 | **第 1 批（召喚物獨立 CTB 與變身）** |
| 8 | 聖騎士 (`paladin`) | 3 | 3 | 2 | 1 | 0 | 第 2 批（嘲諷、`pal_glory` 視窗與永盾） |
| 9 | 角鬥士 (`gladiator`) | 3 | 3 | 2 | 1 | 0 | **第 1 批（1v1 角鬥場 CTB 凍結）** |
| 10 | 觀星者 (`stargazer`) | 3 | 2 | 3 | 1 | 0 | **第 1 批（`sg_clock` 延遲與 `boundary`）** |
| 11 | 織夢術士 (`dreamweaver`) | 4 | 5 | 1 | 1 | 0 | 第 3 批（1 回合夢境與 `dw_loom` 換裝） |
| 12 | 武士 (`samurai`) | 4 | 4 | 2 | 1 | 0 | **第 1 批（固定 DEF 衝擊多段燕返）** |
| 13 | 智者 (`sage`) | 4 | 4 | 2 | 2 | 1 | **第 1 批（2 回合週期＋AP 與均分防禦）** |
| 14 | 卜者 (`augur`) | 4 | 5 | 2 | 1 | 0 | 第 3 批（`aug_bind` 時序與命債生命支付） |
| 15 | 陰陽師 (`onmyoji`) | 5 | 3 | 1 | 1 | 3 | 第 2 批（符咒老化時機與 `ONM-01`～`03`） |
| **合計** | **15 職業** | **48** | **44** | **36** | **16** | **5** | — |

> 註：`LI-01`～`LI-03` 因已有明確 Phase 0.5 待補規格缺口列於各職 `DESIGN_CONFLICT (PENDING_DESIGN)`；`LI-04` (`SAG-06`) 與 4 項 V1 程式碼／文件數值矛盾（`BRD-07`、`ONM-01`、`ONM-02`、`ONM-03`）列為 `UNVERIFIED`。

---

## 二、各職業獨立稽核章節

### 1. `warrior`（戰士）
1. **核心玩法與基礎屬性**：物理前排坦克／全隊護盾／反擊手；`HP 120 / ATK 8 / DEF 12`（`stats.js:3`），受傷疊 `warriorStacks`（上限 15），以 `w_strike` 拿 3 回合 60% 減傷與回合末 `w_counter` 反擊。
2. **已封存技能與裝備**：`basic`、`w_strike`（CD 0）、`w_counter`（觸發）、`w_shield`（CD 2/3）、`w_cleave`（雙手劍變體，CD 2）；裝備 `w_sword`、`w_thorn_shield`（`LI-02` `PENDING_DESIGN`）、`w_armor`、`w_greatsword`（唯一）。
3. **Phase 0.5 已確認修改**：`DEC-08` 統一傷害、`DEC-09` 移除隊長技、`DEC-12` 移除腐蝕、`LI-02` 維持待定。
4. **新版核心規則對應**：需分配 `SPD` 與 AP、改固定扣 `DEF`、固定武器／防具部位共享、護盾池帳本追蹤 `shieldAbsorbed`。
5. **相容項目（3）**：`basic` 基礎公式（`stats.js:57,66`）、`w_sword`（`+10 PAtk`）、`w_armor`（`+30 HP, -5 ATK`）。
6. **需獨立模組接入（2）**：
   - `WAR-02`（`warriorStacks`）：`role-mechanics.js:632-638`、`Room.js:778-807, 3118`。須讀取統一傷害管線之 `shieldAbsorbed > 0`（全盾吸收仍疊層），並將 `warriorStacks` 註冊為戰中職業資源（死亡復活不清除，戰後清零）。【分類：`ADAPTER_REQUIRED`｜推薦：維持戰中資源不隨死亡清除｜需確認：否｜設計：`CONFIRMED`｜實作：`NOT_IMPLEMENTED`】
   - `WAR-03`（統一固定扣 `DEF` 管線與演出鉤子）：`stats.js:50-55, 68`、`core-role-effects.js:53-68`。全部物傷接入固定扣防再抗性，並輸出 `imbalance`、`shield_crack`、`w_counter` 結構化事件。【分類：`ADAPTER_REQUIRED`｜需確認：否｜設計：`CONFIRMED`｜實作：`NOT_IMPLEMENTED`】
7. **實質設計衝突（4）**：
   - `WAR-04`（`w_strike` / `w_counter` 於 CTB 與多敵人選標）：`Room.js:5945, 7773-7777`、`role-mechanics.js:217, 639, 1188-1189`。衝突：`warrior_resolve`(3t)／`warriorVulnerableTurns`(1t) 之計時軌未定，且 `w_counter` 原硬打 `currentMonster`。方案：A) 計時綁 Global Round，全局回合末以 0 AP 反應反擊該回合對戰士傷害最高（或最後攻擊）之敵人 `instanceId`；B) 改為受擊逐次反擊。**推薦 A**（保留單次大額反擊特色）。【分類：`DESIGN_CONFLICT`｜需確認：是｜設計：`PENDING_DESIGN`｜實作：`NOT_IMPLEMENTED`】
   - `WAR-05`（`w_shield` 1 回合護盾在 CTB 到期過快）：`Room.js:5970`、`role-mechanics.js:234`。衝突：慢速戰士於全局回合末上盾會瞬間過期。方案：A) 持續至戰士下次 Personal Turn（記於護盾池帳本 `ownerId`）；B) 持續 1 完整全局回合。**推薦 A**。【分類：`DESIGN_CONFLICT`｜需確認：是｜設計：`PENDING_DESIGN`｜實作：`NOT_IMPLEMENTED`】
   - `WAR-06`（`w_greatsword` 戰中換裝切技冷卻漏洞與部位映射）：`constants.js:159-168, 974-992`。衝突：換裝切換 `w_shield`↔`w_cleave` 可能繞過冷卻。方案：A) 映射武器／防具固定位，2 技槽位共享冷卻；B) 獨立保留未裝技能冷卻。**推薦 A**。【分類：`DESIGN_CONFLICT`｜需確認：是｜設計：`PENDING_DESIGN`｜實作：`NOT_IMPLEMENTED`】
   - `WAR-07`（`w_thorn_shield` — `LI-02`）：`constants.js:140-147`。V1 無實作，維持 `PENDING_DESIGN` 待最終定案（並確認唯一性、傷害類型與 `w_counter` 雙重計數）。【分類：`DESIGN_CONFLICT`｜需確認：是｜設計：`PENDING_DESIGN`｜實作：`NOT_IMPLEMENTED`】
8. **待定平衡（1）**：`WAR-01`（基礎 `SPD` 及 `w_strike` CD 0 / `w_shield` / `w_cleave` AP 消耗）。【分類：`BALANCE_PENDING`｜需確認：是】
9. **建議處理順序**：第 2 批（隨 CTB 雙軌與裝備槽定案）。

---

### 2. `mage`（法師）
1. **核心玩法與基礎屬性**：高爆發法系輸出；`HP 80 / ATK 15 / DEF 0`（`stats.js:4`），具群傷走火風險（`m_blast`）與隨機吸血（`m_drain`）。
2. **已封存技能與裝備**：`basic`、`m_blast`（CD 2）、`m_drain`（CD 2）；裝備 `m_wand`、`m_amulet`、`m_robe`。
3. **Phase 0.5 已確認修改**：`DEC-08` 次目標統一傷害、`DEC-09` 移除隊長技、`DEC-12` 移除腐蝕、`DEC-13` 統一吸血基準。
4. **新版核心規則對應**：走火自傷改走統一管線、固定部位（法杖／法袍／護符）取消 `m_robe` 多件疊加、超量治療改依 `DEC-35` 規則。
5. **相容項目（2）**：`basic` 公式（`stats.js:57,66`）、`m_wand`（`+15 MAtk`）與 `m_amulet`（`+20 HP`）。
6. **需獨立模組接入（3）**：
   - `MAG-02`（`m_blast` 走火自傷 `10`）：`Room.js:6007-6016` 原直接扣 HP 繞盾；改走統一管線 `damageType: 'true', sourceType: 'self'`（護盾可吸收）。【分類：`ADAPTER_REQUIRED`｜需確認：否】
   - `MAG-03`（`m_blast` 次目標統一傷害＋演出事件）：`Room.js:6022-6028`、`core-role-effects.js:133-183`。全目標進統一管線並標記 `isPrimaryTarget` 供吸血讀取。【分類：`ADAPTER_REQUIRED`｜需確認：否】
   - `MAG-04`（裝備部位映射）：`constants.js:172-202`。映射 `m_wand`→武器、`m_robe`→防具、`m_amulet`→飾品。【分類：`ADAPTER_REQUIRED`｜需確認：否】
7. **實質設計衝突（1）**：
   - `MAG-05`（`m_drain` 與 `m_robe` 不可指定檢查、防具單槽失疊加與超量治療）：`Room.js:6035-6073, 7810`。衝突：(1) V1 `m_drain` 漏檢 `!untargetableThisRound`；(2) `m_robe` 10% maxHp 原繞盾直接扣血且靠多件疊加，固定防具位後上限 1 件；(3) 團隊超補在 `DEC-35` 下預設捨棄。方案：A) 10% maxHp 改走統一管線 `true`（護盾可吸）並補齊 `!untargetable` 檢查，團隊回復依實際血損且上限 `maxHp`（`DEC-13`）；B) 改為 `mag` 傷害。**推薦 A**。【分類：`DESIGN_CONFLICT`｜需確認：是｜設計：`PENDING_DESIGN`｜實作：`NOT_IMPLEMENTED`】
8. **待定平衡（1）**：`MAG-01`（基礎 `SPD` 與 `m_blast` / `m_drain` AP 成本，避免同回合雙主動爆發過高）。【分類：`BALANCE_PENDING`｜需確認：是】
9. **建議處理順序**：第 4 批。

---

### 3. `archer`（弓箭手）
1. **核心玩法與基礎屬性**：高閃避（40%）遠程物理與陷阱控場，裝備 `a_crossbow` 切換 3 發彈匣重弩模式；`HP 80 / ATK 14 / DEF 2`（`stats.js:4`, `constants.js:38`）。
2. **已封存技能與裝備**：`basic`、`a_rain`（CD 1）、`a_shot`（CD 2）；重弩變體 `basic__crossbow`、`a_reload`（CD 0）、`a_frenzy_reload`（CD 3）；裝備 `a_bow`、`a_cloak`、`a_archangel_bow`、`a_crossbow`（唯一）。
3. **Phase 0.5 已確認修改**：`DEC-09` 移除隊長技、`DEC-12` 移除腐蝕裝填懲罰、`DEC-18` 移除 `a_bow`/`a_archangel_bow` 閃避懲罰。
4. **新版核心規則對應**：10 箭齊發面臨固定扣 `DEF` 風險（見 `DC-03`）、重弩裝填與齊射在 AP 制下可能同回合連發、弓與重弩共用單一武器位。
5. **相容項目（2）**：普通 `basic` 公式、`a_bow`/`a_cloak`/`a_archangel_bow` 屬性（`DEC-18` 後）。
6. **需獨立模組接入（3）**：
   - `ARC-05`（重弩穿甲與爆裂自傷）：`Room.js:5829-5847`、`stats.js:55`。穿甲無視 100% 物抗仍算防禦；爆裂自傷改走統一管線 `true / self`（護盾可吸）。【分類：`ADAPTER_REQUIRED`｜需確認：否】
   - `ARC-06`（`flawMarks` 破綻印記 4 項引擎鉤子＋演出事件）：`Room.js:6083, 7489-7509`。掛載非方程易傷 +10%、箭雨命中 +10%、效果抗 -10%、敵攻失誤 +10%。【分類：`ADAPTER_REQUIRED`｜需確認：否】
   - `ARC-07`（非戰鬥陷阱遭遇 40% 閃避）：`Room.js:1897-1902`。掛載新版非戰鬥危險事件閃避鉤子（連動 `LI-10`）。【分類：`ADAPTER_REQUIRED`｜需確認：否】
7. **實質設計衝突（3）**：
   - `ARC-02`（`isCrouchedThisRound` 架弩蹲伏於 CTB 持續時間與同回合裝填齊射）：`Room.js:5439-5445, 6204, 6225, 2455`。衝突：若蹲伏在全局回合末消失會失去 0% 閃避／20% 減傷代價；同回合裝填＋齊射是否維持蹲伏亦未定。方案：A) 持續至弓箭手下次 Personal Turn；B) 擊發齊射即起身。**推薦 A**。【分類：`DESIGN_CONFLICT`｜需確認：是】
   - `ARC-03`（`a_crossbow` 戰中換裝、共用武器位與 `ammo` 生命週期）：`constants.js:236-245`、`Room.js:778-807, 3017, 5848`。衝突：戰中卸除重弩須清彈匣並處理技能 1/2 冷卻映射；確認 `ammo` 屬武器資源（死亡不清除，結束回合不自動清）。方案：A) 弓與重弩共用武器位、換裝共享 1/2 技槽冷卻、`ammo` 死亡保留。**推薦 A**。【分類：`DESIGN_CONFLICT`｜需確認：是】
   - `ARC-04`（`a_rain` 10 箭自訂命中／固定扣 `DEF` 與 `arrowTrap` 在 CTB 觸發頻率）：`Room.js:6119-6178, 7230-7258, 7763-7769`。衝突：2 全局回合場地陷阱對高 SPD 敵人可觸發多次；且 10 箭每箭 `0.5P` 遇固定扣 `DEF` 傷害暴跌（`DC-03`）。方案：A) 保留自訂命中與逐箭獨立暴擊，陷阱維持 2 全局回合於每次敵方 Personal Turn 初觸發，多段扣防依 `BAL-09` 統一處理；B) 每敵每全局回合限觸發 1 次。**推薦 A**。【分類：`DESIGN_CONFLICT`｜需確認：是】
8. **待定平衡（1）**：`ARC-01`（高基礎 `SPD` 及重弩裝填／齊射 AP 配比，避免免費同回合滿彈爆發）。【分類：`BALANCE_PENDING`｜需確認：是】
9. **建議處理順序**：第 2 批。

---

### 4. `assassin`（刺客）
1. **核心玩法與基礎屬性**：50% 暴擊玻璃大砲、匿蹤隱身免疫與隊友聯動追擊；`HP 50 / ATK 16 / DEF 0`、輕甲直傷 `1.25x`（`stats.js:6`, `constants.js:50-52`）。
2. **已封存技能與裝備**：`basic`、`s_stab`（CD 1，暴擊重置 0）、`s_smoke`（CD 2，消耗全部匿蹤，不可暴擊）、`follow_up`（隱身追擊）；裝備 `s_blade`、`s_armor`、`s_boots`（`LI-03` `PENDING_DESIGN`）。
3. **Phase 0.5 已確認修改**：`DEC-09` 移除隊長技、`DEC-12` 移除腐蝕、`LI-03` 維持待定。
4. **新版核心規則對應**：高 `SPD` 導致刺客常先於隊友出手破隱；固定單武器位使第 2/3 把 `s_blade` 規則失效；死亡清除全部狀態需與 `stealthStacks` 資源區隔。
5. **相容項目（2）**：`basic`/`s_stab`/`s_smoke` 傷害公式、輕甲 `1.25x` 直傷。
6. **需獨立模組接入（2）**：
   - `ASN-06`（100% 陷阱迴避對接新版非戰鬥事件）：`Room.js:1890-1894`（連動 `LI-10`）。【分類：`ADAPTER_REQUIRED`｜需確認：否】
   - `ASN-07`（首戰首全局回合保底暴擊、`s_armor` 映射防具位與演出事件）：`Room.js:1592, 2538, 5855, 6238`。【分類：`ADAPTER_REQUIRED`｜需確認：否】
7. **實質設計衝突（4）**：
   - `ASN-02`（`stealthStacks` 死亡保留 vs 死亡清全部狀態與 3 回合衰減軌）：`Room.js:778-807, 1142, 2533`。方案：A) 定義為職業資源（跨戰與死亡保留，`isHidden` 死亡清除），每 3 Global Round `-1`；B) 死亡一併歸零。**推薦 A**。【分類：`DESIGN_CONFLICT`｜需確認：是】
   - `ASN-03`（高 `SPD` 下 `isHiddenThisRound` 先手破隱阻斷隊友 `follow_up`）：`Room.js:2530-2548, 5815-5817`。衝突：CTB 高速刺客先行動即破隱，導致隊友後續行動完全無法觸發追擊。方案：A) 全局回合初刷新隱身（保留「出手破隱 vs 待機打追擊」抉擇並對齊全局 DOT 免疫）；B) 個人回合末若未攻則重隱，或追擊改判 `stealthStacks > 0`；C) 個人回合初刷新隱身。**推薦 A 或 C**（需使用者拍板）。【分類：`DESIGN_CONFLICT`｜需確認：是】
   - `ASN-04`（`follow_up` 多敵選標與 `s_blade` 第 2/3 件上限於單武器位失效）：`Room.js:1568-1602, 7117`、`assassin.js:13-16`。方案：A) 僅隊友攻擊行動觸發追擊（瞄準隊友主目標 `instanceId`），全局回合初重置次數，並調整單把 `s_blade` 效果（如直接給 `+30% 暴擊 + 上限 3` 或保留上限 2）；B) 非攻擊行動隨機選敵。**推薦 A**。【分類：`DESIGN_CONFLICT`｜需確認：是】
   - `ASN-05`（`s_boots` — `LI-03`）：`constants.js:271-278`。維持 `PENDING_DESIGN` 待最終定案（含排除隱身免傷與獲得匿蹤語意）。【分類：`DESIGN_CONFLICT`｜需確認：是】
8. **待定平衡（1）**：`ASN-01`（高 `SPD` 與 `s_stab`/`s_smoke` AP 成本，注意 Phase 1 單個人回合限用同一主動技 1 次）。【分類：`BALANCE_PENDING`｜需確認：是】
9. **建議處理順序**：**第 1 批**。

---

### 5. `bard`（吟遊詩人）
1. **核心玩法與基礎屬性**：團隊治療、增傷、復活與提琴控制／狂暴輸出；`HP 70 / ATK 9 / DEF 4`（`stats.js:5`）。
2. **已封存技能與裝備**：`basic`、`b_heal`（CD 1）、`b_buff`（CD 1）、`b_revive`（條件，CD 0）；提琴變體 `b_nocturne`（CD 1）、`b_frenzy`（CD 1）；裝備 `b_harp`、`b_robe`、`b_violin`（唯一）。
3. **Phase 0.5 已確認修改**：`DEC-09` 移除隊長技、`DEC-12` 移除腐蝕。
4. **新版核心規則對應**：團隊增傷失去同步前處理、復活與 CTB 歸零疊加雙重罰則、提琴戰中換裝須防冷卻漏洞。
5. **相容項目（2）**：`basic` 公式、`b_heal` 正常／走音機率與基礎治療量（`Room.js:6265-6297`）。
6. **需獨立模組接入（1）**：
   - `BRD-06`（`b_robe` 全局回合初自動回血、超補歸類與走音音效事件）：`Room.js:2738-2753, 7810`、`core-role-effects.js:184-224`。改為全局回合初觸發統一治療管線（依 `DEC-35` 確認是否棄溢出）。【分類：`ADAPTER_REQUIRED`｜需確認：否】
7. **實質設計衝突（4）**：
   - `BRD-02`（`b_buff` / `b_frenzy` 增傷視窗與下回合 20% 扣血）：`Room.js:5453-5468, 7824, 2720-2735`。衝突：若增傷於全局回合末失效，該回合已行動隊友完全吃不到。方案：A) 賦予每位存活隊友 `1 Personal Turn` 增傷（非疊加 `max(1.5, 1.7)`），`b_frenzy` 20% 扣血於下個 Global Round 初結算（非致死最低 1 HP、隱身刺客免疫）；B) 維持全局回合末失效。**推薦 A**。【分類：`DESIGN_CONFLICT`｜需確認：是】
   - `BRD-03`（`b_revive` 復活目標於 CTB 歸零再吃暈眩＝雙輪空轉）：`Room.js:2961-2988, 6332-6344, 7143-7152`。方案：A) 嚴格保留雙暈（復活者從 CTB 0 起跑再跳 1 回合）；B) 僅暈詩人，復活者從 CTB 0 正常起跑不額外暈眩。**需使用者拍板**。【分類：`DESIGN_CONFLICT`｜需確認：是】
   - `BRD-04`（`b_nocturne` 催眠於 CTB 失效問題）：`Room.js:6304-6309, 5450`。方案：A) 跳過目標敵人下 1 個 Personal Turn；B) 維持本全局回合無效。**推薦 A**。【分類：`DESIGN_CONFLICT`｜需確認：是】
   - `BRD-05`（`b_violin` 戰中換裝與 `b_harp`/`b_robe` 單槽無法疊加）：`constants.js:282-313, 993-1018`。方案：A) 映射武器／防具位，戰中切換提琴共享 1/2 技槽冷卻；B) 保留獨立冷卻。**推薦 A**。【分類：`DESIGN_CONFLICT`｜需確認：是】
8. **待定平衡（1）**：`BRD-01`（中高速輔助 `SPD` 與主動／復活 AP 成本）。【分類：`BALANCE_PENDING`｜需確認：是】
9. **證據矛盾／未確認（1）**：
   - `BRD-07`（`b_frenzy` 傷害公式矛盾 — 對應 `DC-14` / `LI-11`）：V1 `stats.js:74` 為 `7 + 2 * M`，`docs/roles/bard/skills.md:28` 為 `Math.round(11 + M)`。**嚴禁自行裁決，待確認**。【分類：`UNVERIFIED`｜需確認：是】
10. **建議處理順序**：第 2 批。

---

### 6. `alchemist`（鍊金術士）
1. **核心玩法與基礎屬性**：魔法四種隨機 DOT 輸出、高風險淨化治療與 15% 免費藥水提煉；`HP 70 / ATK 10 / DEF 3`（`stats.js:5`）。
2. **已封存技能與裝備**：`basic`（`LI-01` `PENDING_DESIGN`）、`alc_flask`（CD 0）、`alc_fate`（CD 2）；裝備 `alc_flask`（賢者燒瓶，注意與技能同名 ID 衝突）、`alc_robe`、`alc_burette`。
3. **Phase 0.5 已確認修改**：`DEC-08`、`DEC-09`、`DEC-10`、`DEC-12`（移除腐蝕）、`DEC-19`（友軍反噬 DOT 固定 8/10/5/6）。
4. **新版核心規則對應**：跨戰鬥 DOT 保留大幅改變友軍反噬代價；溢出治療預設捨棄衝擊 `alc_fate` 超量治療定位；免費藥水戰中使用須耗標準主動 AP。
5. **相容項目（4）**：`alc_flask` 主＋50% 濺射傷害與獨立 50% DOT（`Room.js:6348-6422`）、`grantAlchemistPotion` 15% 入個人背包（`Room.js:3860-3875`）、`alc_burette` 減半友軍反噬（`Room.js:2018-2020`）、`alc_fate` 全隊淨化（`Room.js:6511-6525`）。
6. **需獨立模組接入（2）**：
   - `ALC-05`（固定部位映射與 `alc_flask` 技能／裝備 ID 命名空間分離）：`constants.js:316-345`。建議燒瓶→武器、生化袍→防具、滴管→飾品，並分離 `skill:` / `equip:` 命名空間。【分類：`ADAPTER_REQUIRED`｜需確認：是（部位）】
   - `ALC-06`（演出事件對接）：`player-battlefield.js:174-245`。輸出濺射、DOT、淨化、易傷與送藥事件。【分類：`ADAPTER_REQUIRED`｜需確認：否】
7. **實質設計衝突（3）**：
   - `ALC-02`（`basic` 中毒參數 — `LI-01`）：`Room.js:5883-5911` 無中毒參數，維持 `PENDING_DESIGN` 待最終定案。【分類：`DESIGN_CONFLICT`｜需確認：是】
   - `ALC-03`（`alc_flask` 友軍反噬 DOT 跨戰鬥持續扣血）：`Room.js:1959-2034, 6363-6377`。衝突：Phase 1 戰後保留 DOT 並於非戰鬥遭遇扣血（至 1 HP），可能導致戰末反噬帶出戰鬥持續耗血。方案：A) 統一遵循跨戰保留（提高 `alc_fate` 與 `alc_burette` 戰術價值）；B) 友軍反噬標記 `clearOnBattleEnd: true`。**推薦 A**。【分類：`DESIGN_CONFLICT`｜需確認：是】
   - `ALC-04`（`alc_fate` 超量治療 vs 溢出捨棄與 `alcVulnerable` 計時）：`Room.js:2209-2260, 6539-6570, 7810`。方案：A) 依 `DEC-35` 捨棄溢出＋易傷綁 1 Global Round；B) 明文保留 `alc_fate` 溢出轉 1 全局回合護盾（併入護盾池帳本）。**推薦 B（保留原核心賣點）或 A（統一簡潔）**。【分類：`DESIGN_CONFLICT`｜需確認：是】
8. **待定平衡（1）**：`ALC-01`（中速 `SPD` 與 0 CD `alc_flask` / `alc_fate` AP 成本）。【分類：`BALANCE_PENDING`｜需確認：是】
9. **建議處理順序**：第 3 批。

---

### 7. `druid`（德魯伊）
1. **核心玩法與基礎屬性**：物理變身（狼人／樹人／巨熊）與最多 3 隻自然夥伴（小樹精／幼狼）召喚師；`HP 85 / ATK 10 / DEF 6`（`stats.js:3`）。
2. **已封存技能與裝備**：`basic`（隨形態）、`dru_transform`（CD 0）、`dru_summon_treant`（CD 0）、`dru_summon_wolf`（CD 0）；裝備 `dru_amulet`、`dru_resonance`、`dru_beast`。
3. **Phase 0.5 已確認修改**：`DEC-08`、`DEC-09`、`DEC-10`、巨熊變身不立即攻擊（`Room.js:6614-6617`）。
4. **新版核心規則對應**：召喚物全面改為獨立 `instanceId`、獨立 CTB、自有仇恨、戰後與主人死亡清除（`DEC-38`）；樹人致命鎖血須接入獨立生命保護層（`DEC-35`）。
5. **相容項目（3）**：各形態 `basic` 公式（`stats.js:63-66`）、`dru_resonance`/`dru_beast` 效果（`Room.js:6633-6678`, `druid.js:3-7`）、戰後清除形態與召喚物（`Room.js:2187, 3147`）。
6. **需獨立模組接入（2）**：
   - `DRU-04`（固定裝備部位映射）：`constants.js:348-376`。建議 `dru_beast`→武器、`dru_amulet`→防具、`dru_resonance`→飾品（快照時機沿用原程式）。【分類：`ADAPTER_REQUIRED`｜需確認：是（部位）】
   - `DRU-05`（召喚物獨立行動演出事件）：`extended-role-effects.js:303-365`。改由召喚物 `instanceId` 發出獨立 CTB 行動事件。【分類：`ADAPTER_REQUIRED`｜需確認：否】
7. **實質設計衝突（2）**：
   - `DRU-02`（召喚物獨立 CTB 與自有仇恨 vs 原「共擊＋全隊散射攔截」— 對應 `DC-07`）：`Room.js:5530-5557, 7379-7419`。方案：A) 採 Phase 1 獨立 CTB＋主人死亡即消失，並賦予小樹精高嘲諷權重以保留坦克價值；B) 保留舊共擊與攔截。**推薦 A**。【分類：`DESIGN_CONFLICT`｜需確認：是】
   - `DRU-03`（`dru_transform` 2 回合在 CTB 之計時、狼人免費追抓、死亡還原 `maxHp` 與樹人 1 HP 鎖血）：`Room.js:6579-6624, 7561-7624, 7787-7804`、`druid.js:8-24`。方案：A) 變身持續 2 Personal Turns、狼人即抓算 0 AP 內嵌攻擊（不耗普攻額度）、死亡清除前先還原狼／熊 `maxHp` 異動、樹人鎖血掛載於死亡判定前之生命保護層（並確認是否保留魔狼族長即敗彩蛋 `Room.js:6595-6608`）；B) 變身綁 2 Global Rounds。**推薦 A**。【分類：`DESIGN_CONFLICT`｜需確認：是】
8. **待定平衡（1）**：`DRU-01`（德魯伊與小樹精／幼狼各自之 `SPD`，及 0 CD 召喚／變身之 AP 成本）。【分類：`BALANCE_PENDING`｜需確認：是】
9. **建議處理順序**：**第 1 批**。

---

### 8. `paladin`（聖騎士）
1. **核心玩法與基礎屬性**：物理高仇恨護盾坦，普攻轉盾、`pal_glory` 追蹤全隊傷害轉下回合團隊盾與 +20% 增傷、`pal_grace` 提嘲諷；`HP 90 / ATK 8 / DEF 10`（`stats.js:3`）。
2. **已封存技能與裝備**：`basic`、`pal_glory`（CD 2）、`pal_grace`（CD 2，`LI-05` `PENDING_DESIGN`）；裝備 `pal_hammer`、`pal_cuirass`（唯一）、`pal_banner`（唯一）。
3. **Phase 0.5 已確認修改**：`DEC-08`、`DEC-09`、`DEC-10`（移除傷害轉移改嘲諷）、`DEC-12`、`DEC-20`（榮耀自盾不減半、下回合團隊盾 40%/15% 減半）。
4. **新版核心規則對應**：護盾池帳本須保留 `paladin_glory` 來源以驅動 +20% 增傷；`pal_banner` 查詢護盾池總剩餘量；`pal_grace` 接入 `TDD-006` 仇恨權重。
5. **相容項目（3）**：`basic` 傷與 `actualHpLoss * 2` 盾量、`pal_glory` 當回合自盾與物傷（`Room.js:6706-6714`）、`pal_cuirass` 降減半率 40%→15%（`role-mechanics.js:545`）。
6. **需獨立模組接入（3）**：
   - `PAL-04`（`pal_grace` 與被動 `1.3x` 仇恨 — `LI-05` / `TDD-006`）：`role-config.js:33`、`Room.js:6723-6738`。維持 `PENDING_DESIGN` 待 `TDD-006` 定案。【分類：`ADAPTER_REQUIRED`｜需確認：是】
   - `PAL-05`（`pal_banner` 查詢護盾池與固定部位映射）：`role-mechanics.js:685`、`role-config.js:71-73`。`pal_hammer`→武器、`pal_cuirass`→防具、`pal_banner`→飾品；確認戰中換下聖鎧時減半率以施放快照或觸發即時判定。【分類：`ADAPTER_REQUIRED`｜需確認：是（部位）】
   - `PAL-06`（演出事件對接）：`core-role-effects.js:108-132, 261-271`。移除舊庇護連線，新增新版嘲諷與 `pal_glory_echo` 事件。【分類：`ADAPTER_REQUIRED`｜需確認：否】
7. **實質設計衝突（2）**：
   - `PAL-02`（`basic` `turns = Infinity` 護盾 vs 跨戰鬥狀態保留 — 對應 `DC-05`）：`Room.js:5879`、`role-mechanics.js:427`。方案：A) 於護盾帳本標記 `clearOnBattleEnd: true`（符合 `paladin/resources.md:5`）；B) 跨戰保留並設上限。**推薦 A**。【分類：`DESIGN_CONFLICT`｜需確認：是】
   - `PAL-03`（`pal_glory` 團隊傷害追蹤視窗於 CTB 失衡）：`Room.js:5540-5542, 6708-6709, 6894`、`role-mechanics.js:541-557`。衝突：低速聖騎士於全局回合末施放會幾乎追蹤不到隊友傷害。方案：A) 追蹤「自施放起至聖騎士下次 Personal Turn 初」全隊與召喚物實際血損，隨後發放 2 回合 `paladin_glory` 團隊盾（記於護盾池帳本驅動 1.2x 增傷）；B) 維持當全局回合。**推薦 A**。【分類：`DESIGN_CONFLICT`｜需確認：是】
8. **待定平衡（1）**：`PAL-01`（低中速坦克 `SPD` 與 `pal_glory`/`pal_grace` AP 成本）。【分類：`BALANCE_PENDING`｜需確認：是】
9. **建議處理順序**：第 2 批。

---

### 9. `gladiator`（角鬥士）
1. **核心玩法與基礎屬性**：免疫非 `unavoidable` 異常／DOT、治療與護盾轉鼓舞物攻（上限 40）、累積鬥志 `rage`、開 1v1 隔離 `g_arena` 與退場賦予隊友 `triumph`；`HP 85 / ATK 12 / DEF 5`（`stats.js:3`）。
2. **已封存技能與裝備**：`basic`、`g_sacrifice`（場外邀約／場內血殺重擊，CD 0）、`g_arena`（場外死鬥宣告 CD 2／場內浴血裁決）；裝備 `g_xiphos`（唯一）、`g_cuirass`、`g_cingulum`。
3. **Phase 0.5 已確認修改**：`DEC-08`、`DEC-09`、`DEC-11`（敵人 `instanceId`）、`DEC-12`。
4. **新版核心規則對應**：1v1 角鬥場須在 CTB 時間軸定義隔離與凍結；`rage` 與 `gladiatorInspiration` 須對齊死亡清狀態與跨戰保留；`g_sacrifice` 接入 `TDD-006` 仇恨。
5. **相容項目（3）**：場內外技能公式（`stats.js:57, 70`）、負面免疫與治盾轉鼓舞（`role-mechanics.js:119-140`, `Room.js:2223-2227`）、`g_xiphos`/`g_cingulum` 被動。
6. **需獨立模組接入（3）**：
   - `GLA-04`（`g_sacrifice` `gladiatorChallenge` 持續視窗與 `TDD-006` 仇恨）：`role-mechanics.js:515, 644-648, 862-869`。建議持續至目標敵人完成下次 Personal Turn（避免敵人已先動而浪費）。【分類：`ADAPTER_REQUIRED`｜需確認：是】
   - `GLA-05`（固定裝備部位映射）：`role-config.js:62-64`。`g_xiphos`→武器、`g_cuirass`→防具、`g_cingulum`→飾品。【分類：`ADAPTER_REQUIRED`｜需確認：是（部位）】
   - `GLA-06`（角鬥場子時間軸演出事件）：`extended-role-effects.js:237-289`、`gladiator-presentation.js:1-312`。【分類：`ADAPTER_REQUIRED`｜需確認：否】
7. **實質設計衝突（2）**：
   - `GLA-02`（`g_arena` 1v1 隔離角鬥場於 CTB 時間軸之運作 — 對應 `DC-08`）：`role-mechanics.js:448-511, 658, 870-884`、`Room.js:5583, 7583`。方案：A) **凍結場外 CTB 子決鬥**（進入時凍結所有非決鬥單位行動條與外部 DOT，精確進行角鬥士 1 Personal Turn ＋ 敵人 1 Personal Turn，帶 `ignoreDefAndRes: true`，結束後退場恢復主時間軸）；B) 1 全局回合內跳過場外行動（會因速差嚴重失衡）。**推薦 A**。【分類：`DESIGN_CONFLICT`｜需確認：是】
   - `GLA-03`（`rage`、`gladiatorInspiration` 與 `triumph` 之死亡清除與計時軌）：`role-mechanics.js:119-134, 428, 456-464, 640-650`。方案：A) `gladiatorInspiration` 屬狀態（死亡與戰後清），`rage` 戰後清（並確認非角鬥死亡是否清），`triumph` 綁每隊友 `2 Personal Turns`，`rage` 受擊上限綁 1 Global Round。**推薦 A**。【分類：`DESIGN_CONFLICT`｜需確認：是】
8. **待定平衡（1）**：`GLA-01`（`SPD`、場內外 AP 成本，並確保場內 `浴血裁決` 不受場外 `死鬥宣告` CD 2 封鎖）。【分類：`BALANCE_PENDING`｜需確認：是】
9. **建議處理順序**：**第 1 批**。

---

### 10. `stargazer`（觀星者）
1. **核心玩法與基礎屬性**：魔法天體隨機爆發／輔助（星辰、行星暈眩、星系增攻、黑洞真傷、邊界鎖血）＋團隊冷卻操控（`sg_clock`）＋菁英／Boss 行動後追擊（`sg_cloak`）；`HP 70 / ATK 11 / DEF 2`（`stats.js:5`）。
2. **已封存技能與裝備**：`basic`、`sg_observe`（CD 1）、`sg_clock`（CD 2）；裝備 `sg_cloak`、`sg_watch`、`sg_eye`（唯一）。
3. **Phase 0.5 已確認修改**：`DEC-08`、`DEC-09`（移除邊界偵查）、`DEC-11`、`DEC-12`、`DEC-15`（邊界保護優先序待 `TDD-003`）。
4. **新版核心規則對應**：CTB 無回合末統一冷卻階段與演出佇列掃描；`boundary` 永久鎖血不可跨戰保留；高速觀星者 `sg_clock` 若可重置自身會成無限循環。
5. **相容項目（3）**：`basic` 公式、`sg_observe` `star` 與 `sg_eye` 強化機率（`role-mechanics.js:827-852`, `stats.js:77`）、`sg_watch` 機率調整（`role-mechanics.js:854`）。
6. **需獨立模組接入（2）**：
   - `STG-05`（固定裝備部位映射）：`role-config.js:59-61`。建議 `sg_eye`→武器、`sg_cloak`→防具、`sg_watch`→飾品。【分類：`ADAPTER_REQUIRED`｜需確認：是（部位）】
   - `STG-06`（演出事件對接）：`stargazer-presentation.js:2-546`（0.5x 速天體與時計結果事件）。【分類：`ADAPTER_REQUIRED`｜需確認：否】
7. **實質設計衝突（3）**：
   - `STG-02`（`sg_clock` 延遲冷卻結算、自重置循環與 `overload` 持續時間）：`role-mechanics.js:853-858, 1018-1024`。方案：A) 施放即刻結算隊友當前冷卻、**明文排除 `sg_clock` 自身**防高速連刷，`overload` 持續每隊友 `1 Personal Turn`；B) 延至全局回合末。**推薦 A**。【分類：`DESIGN_CONFLICT`｜需確認：是】
   - `STG-03`（`sg_observe` 四大天體於 CTB 與 `boundary` 跨戰鎖血 — 對應 `DC-05`）：`role-mechanics.js:834-851`、`Room.js:2335, 2393-2394`。方案：A) `galaxy` 綁每隊友 `1 Personal Turn`、`planet` 跳敵下次 Personal Turn、`blackhole` 走統一真傷（護盾可吸）、`boundary` 標記 `clearOnBattleEnd: true` 並掛載死亡前生命保護層（`TDD-003`）。**推薦 A**。【分類：`DESIGN_CONFLICT`｜需確認：是】
   - `STG-04`（`sg_cloak` 原掃描回合演出佇列於 CTB 無法運作）：`role-mechanics.js:725-749`。方案：A) 改以引擎層逐敵人 `instanceId` 維護有效受擊段數計數器（排除斗篷自身），於該菁英／Boss Personal Turn 結束後觸發 0 AP 反應並歸零（每觀星者每全局回合上限 1 次，角鬥場外抑制）。**推薦 A**。【分類：`DESIGN_CONFLICT`｜需確認：是】
8. **待定平衡（1）**：`STG-01`（中速 `SPD` 與 `sg_observe`/`sg_clock` AP 成本，防高頻刷冷卻與暈眩）。【分類：`BALANCE_PENDING`｜需確認：是】
9. **建議處理順序**：**第 1 批**。

---

### 11. `dreamweaver`（織夢術士）
1. **核心玩法與基礎屬性**：魔法規則干擾手，普攻機率附 4 種潛意識混亂、`dw_butterfly` 施加夢境治療／惡夢真傷、`dw_false_dream` 改寫敵人樓層／人數縮放；`HP 75 / ATK 10 / DEF 3`（`stats.js:4`）。
2. **已封存技能與裝備**：`basic`、`dw_butterfly`（CD 2）、`dw_false_dream`（CD 3）；裝備 `dw_spindle`（唯一）、`dw_loom`、`dw_history`（唯一）。
3. **Phase 0.5 已確認修改**：`DEC-09`、`DEC-11`（以 `instanceId` 取代 `currentMonster`）、`DEC-12`、`DEC-17`（`dissociate` 與 `sage_exposed` 互斥）。
4. **新版核心規則對應**：1 回合夢境／混亂於 CTB 須對齊個人回合；惡夢真傷統一為護盾可吸收；`dw_loom` 戰中換裝須防全隊 `maxHp` 刷血。
5. **相容項目（4）**：`basic` 公式（`stats.js:57`）、`nightmare_weak` 非疊加刷新還原（`role-mechanics.js:799-801`）、角鬥士免疫友軍惡夢（`role-mechanics.js:215`）、卜者正位干涉 `dw_confuse`（`role-mechanics.js:796`）。
6. **需獨立模組接入（5）**：
   - `DW-01`（`dw_butterfly` 目標視窗與敵我惡夢統一護盾吸收）：`role-mechanics.js:606-631, 804-812`、`Room.js:5498-5503, 764-765`。建議持續 `1 (+1 w/ dw_history)` 目標 Personal Turn，敵我惡夢皆走統一 `true`（護盾可吸）。【分類：`ADAPTER_REQUIRED`｜需確認：是】
   - `DW-02`（4 種潛意識混亂與 `dw_false_dream` 持續視窗）：`role-mechanics.js:475-486, 792-823`。建議錨定目標敵人 Personal Turn 確保涵蓋至少 1 次敵人行動。【分類：`ADAPTER_REQUIRED`｜需確認：是】
   - `DW-03`（`dissociate` 註冊共用互斥群組 `DEC-17`）：`Room.js:5488`。依 `TDD-007` 接入。【分類：`ADAPTER_REQUIRED`｜需確認：是（隨 `TDD-007`）】
   - `DW-05`（`dw_spindle` / `dw_history` 固定部位映射與施放時長快照）：`role-config.js:56, 58`。【分類：`ADAPTER_REQUIRED`｜需確認：是（部位）】
   - `DW-07`（夢境分段演出事件）：`role-mechanics.js:202-212`。【分類：`ADAPTER_REQUIRED`｜需確認：否】
7. **實質設計衝突（1）**：
   - `DW-04`（`dw_loom` 全隊 `maxHp +20` 疊裝失效與戰中換裝刷血風險 — 對應 `DC-04`）：`role-config.js:57`、`role-mechanics.js:245-258`。方案：A) 固定飾品位（非疊加），戰中換裝僅調 `maxHp` 不免費增 `hp`（卸裝僅向下截斷）；B) 按比例縮放 HP。**推薦 A**。【分類：`DESIGN_CONFLICT`｜需確認：是】
8. **待定平衡（1）**：`DW-06`（基礎 `SPD` 與 `dw_butterfly`/`dw_false_dream` AP 成本）。【分類：`BALANCE_PENDING`｜需確認：是】
9. **建議處理順序**：第 3 批。

---

### 12. `samurai`（武士）
1. **核心玩法與基礎屬性**：物理殘心標記、武魂累積、多段燕返爆發與狂刀架刀反擊；`HP 80 / ATK 13 / DEF 6`（`stats.js:4`）。
2. **已封存技能與裝備**：`basic`、`sa_cut`（CD 1）、`sa_tsubame`（CD 0，需 `soul >= 4`）、`sa_counter`（觸發）；裝備 `sa_oboro`、`sa_haori`（唯一）、`sa_murasame`。
3. **Phase 0.5 已確認修改**：`DEC-09`、`DEC-12`、`DEC-14`（村雨架刀先正常減傷再 ×0.5）、`DEC-15`（非敵攻不觸發架刀）。
4. **新版核心規則對應**：固定扣 `DEF` 嚴重衝擊低單段基傷之燕返；雙刀共占單武器位且戰中換裝影響 `maxHp` 與 `sa_haori` 停用；死亡清除狀態前須先執行殘心轉移。
5. **相容項目（4）**：`DEC-14` 村雨架刀、`DEC-15` 非敵攻排除、`basic` +1 殘心（含擊殺前轉移 `role-mechanics.js:929`）、卜者正位干涉 `sa_cut`/`sa_parry`（`role-mechanics.js:665, 924`）。
6. **需獨立模組接入（4）**：
   - `SAM-02`（`parryChance = 0.7`、`kyoutou` 與 `sa_counter` 於 CTB 時序與防循環）：`role-mechanics.js:515, 661-669, 925, 1190-1193`。建議 `parryChance`/狂刀延續至武士下次 Personal Turn 初，`sa_counter` 採 0 AP 反應並追蹤根行動禁止反傷觸發。【分類：`ADAPTER_REQUIRED`｜需確認：是】
   - `SAM-04`（`sa_cut` 爆發 `2x` 與多目標暴擊判定）：`role-mechanics.js:924-930`。建議視爆發 `2x` 為必暴倍率，不重複疊暴擊。【分類：`ADAPTER_REQUIRED`｜需確認：是】
   - `SAM-05`（`zanshin` 死亡轉移早於死亡清除全部狀態）：`role-mechanics.js:170-193`。引擎 `onDeath` 固定順序：先觸發死亡轉移鉤子→再清除死亡者狀態。【分類：`ADAPTER_REQUIRED`｜需確認：否】
   - `SAM-07`（逐段燕返與武魂 HUD 演出事件）：`role-mechanics.js:155-167, 898-918`。【分類：`ADAPTER_REQUIRED`｜需確認：否】
7. **實質設計衝突（2）**：
   - `SAM-01`（`sa_tsubame` 多段低基傷遭固定扣 `DEF` 摧毀 — 對應 `DC-03`）：`role-mechanics.js:894-919`、`stats.js:50-56, 71`。每段基傷僅 `2`（無殘心）～`10`（有殘心），固定扣防會全數歸零／保底 1。方案：A) 引擎多段扣防分攤（`DEF / N`）或燕返附加防禦穿透；B) 重調燕返基傷。**推薦 A**（保留 Phase 0.5 公式）。【分類：`DESIGN_CONFLICT`｜需確認：是】
   - `SAM-03`（`sa_oboro` 與 `sa_murasame` 共占武器位及戰中換裝 `maxHp` 異動 — 對應 `DC-04`）：`role-config.js:65-67`、`role-mechanics.js:254-258, 893`。方案：A) 雙刀皆武器位（自然互斥不疊加）、`sa_haori` 防具位（村雨仍跨槽停用羽織）、換裝不贈免費 HP；B) 朧月改飾品位。**推薦 A**。【分類：`DESIGN_CONFLICT`｜需確認：是】
8. **待定平衡（1）**：`SAM-06`（中高速 `SPD` 與 `sa_cut`/`sa_tsubame` AP 成本）。【分類：`BALANCE_PENDING`｜需確認：是】
9. **建議處理順序**：**第 1 批**。

---

### 13. `sage`（智者）
1. **核心玩法與基礎屬性**：2 回合「假設 → 求解」週期、跨戰持久成長變量 `sageX`、獨立方程式全體均分爆發＋四大數學特性（偶盾／奇暴露／質真傷清冷／平減傷）；`HP 70 / ATK 14 / DEF 0`（`stats.js:6`）。
2. **已封存技能與裝備**：`basic`、`sge_deduce`（CD 1）、`sge_induce`（CD 1）、`sge_equation`（觸發）；裝備 `sge_lens`、`sge_rule`、`sge_template`（唯一，`LI-04` `PENDING_DESIGN`）。
3. **Phase 0.5 已確認修改**：`DEC-09`、`DEC-12`、`DEC-15`（混亂自傷可被護盾吸收且非敵攻）、`DEC-16`（方程排除凶兆）、`DEC-17`（暴露與解離互斥）。
4. **新版核心規則對應**：AP 單回合多行動可能破壞 2 回合假設→求解節奏；全體均分傷害遇固定扣 `DEF` 被乘數放大扣除；`sageX`/`sageDebt` 須歸類持久職業資源避開死亡清除。
5. **相容項目（4）**：`DEC-15` 混亂自傷、`DEC-16` 方程排除凶兆、`sageEquationAttack` 隔離公式（`role-mechanics.js:12-18`）、`η(X)` 衰減後成長順序（`role-mechanics.js:19-25, 1135-1141`）。
6. **需獨立模組接入（4）**：
   - `SAG-02`（`sge_induce` 取樣視窗改為至智者下次 Personal Turn 初）：`role-mechanics.js:515, 651-655, 943, 1187`。【分類：`ADAPTER_REQUIRED`｜需確認：是】
   - `SAG-03`（`sageX`/`sageDebt` 歸類冒險持久資源，不受死亡清狀態影響）：`role-mechanics.js:431-432, 599-605, 1140`。【分類：`ADAPTER_REQUIRED`｜需確認：否】
   - `SAG-04`（`sge_equation` 四特性於 CTB 時序與 `'sage'` 護盾帳本 `Math.max` 覆蓋）：`role-mechanics.js:225-232, 1079-1133`、`Room.js:5488, 7188, 7288`。建議 `sage_exposed`/`sage_square` 改為立即生效並持續 1 敵人 Personal Turn（或 1 全局回合）。【分類：`ADAPTER_REQUIRED`｜需確認：是】
   - `SAG-08`（多段方程演出事件與預覽同步）：`role-mechanics.js:654, 1079-1142`。【分類：`ADAPTER_REQUIRED`｜需確認：否】
7. **實質設計衝突（2）**：
   - `SAG-01`（2 回合 `hypothesis → solve` 週期 vs AP 單回合多行動 — 對應 `DC-02`）：`role-mechanics.js:579-586, 936-950`。方案：A) 每個 Personal Turn 鎖定為單一階段（假設回合可累積運算元並於回合末切求解；求解回合首發有效技觸發一次 `sge_equation`）；B) 每回合限用 1 個演算技。**推薦 A**。【分類：`DESIGN_CONFLICT`｜需確認：是】
   - `SAG-05`（`sge_lens` 與 `sge_rule` 固定部位單槽無法疊加 — 對應 `DC-04`）：`role-config.js:68-69`、`role-mechanics.js:39-41`。方案：A) 分配至固定部位（如武器／飾品）採非疊加 10%；B) 多飾品槽允許重複。**推薦 A**。【分類：`DESIGN_CONFLICT`｜需確認：是】
8. **待定平衡（2）**：
   - `SAG-04b`（全體均分方程傷害遇固定扣 `DEF` 扣除 `N × DEF` — 對應 `DC-03`）：`role-mechanics.js:1081-1088`。【分類：`BALANCE_PENDING`｜需確認：是】
   - `SAG-07`（基礎 `SPD` 與三技能 AP 成本）。【分類：`BALANCE_PENDING`｜需確認：是】
9. **證據矛盾／未確認（1）**：`SAG-06`（`sge_template` 解題範本 — `LI-04`）：`role-config.js:70` V1 未實作，維持 `PENDING_DESIGN`。【分類：`UNVERIFIED`｜需確認：是】
10. **建議處理順序**：**第 1 批**。

---

### 14. `augur`（卜者）
1. **核心玩法與基礎屬性**：魔法機率干涉輔助，鎖定觀測隊友提供命運加護與正逆位擲骰干涉，以命債（`augurFateDebts`，上限 60）承擔攔截風險並透過治療／技能償還；`HP 70 / ATK 10 / DEF 3`（`stats.js:5`）。
2. **已封存技能與裝備**：`basic`、`aug_bind`（CD 1）、`aug_reckon`（CD 2）；裝備 `aug_amethyst`、`aug_gilded_box`（唯一）、`aug_forbidden_tome`（唯一）。
3. **Phase 0.5 已確認修改**：`DEC-09`、`DEC-12`、`DEC-16`（凶兆不放大智者方程）。
4. **新版核心規則對應**：命債到期穿盾扣血對應獨立「生命消耗／生命支付（`DEC-34`）」；無 Priority 1 導致 `aug_bind` 當回合強化失效；`aug_forbidden_tome` 須改 `instanceId` 並走統一真傷反應。
5. **相容項目（4）**：`DEC-16` 凶兆排除方程、預設觀測目標優先序（`role-mechanics.js:341-354`）、`basic`/`aug_reckon` 魔傷公式（`stats.js:57, 78`）、`directHp: true` 跳過自身償債（`Room.js:2229`）。
6. **需獨立模組接入（5）**：
   - `AUG-02`（`augurFateDebts` 命債生命支付與戰後／死亡清除）：`role-mechanics.js:267-340, 436, 1159-1179`。歸類為戰中職業資源（戰後與死亡清除），到期改走 `LIFE_PAYMENT`（穿盾、保護順序待 `TDD-003`）。【分類：`ADAPTER_REQUIRED`｜需確認：是】
   - `AUG-03`（`aug_forbidden_tome` 改 `instanceId`、統一真傷反應與無敵目標回退）：`role-mechanics.js:278-293`。改 0 AP 反應 `true`（護盾可吸）；隊友非敵目標觸發逆位時預設取隨機存活敵人 `instanceId`。【分類：`ADAPTER_REQUIRED`｜需確認：是】
   - `AUG-05`（`aug_reckon` 額外回復溢出捨棄與減益 2 回合軌）：`role-mechanics.js:955, 981-1002, 1180-1184`。【分類：`ADAPTER_REQUIRED`｜需確認：是】
   - `AUG-07`（中央 RNG 機率干涉與演出事件）：`role-mechanics.js:270-277, 525-531`（對接 `TDD-019`）。【分類：`ADAPTER_REQUIRED`｜需確認：否】
   - `AUG-08`（戰中換裝既有命債 `dueRound` 維持建立時快照）：`role-mechanics.js:294-305`。【分類：`ADAPTER_REQUIRED`｜需確認：否】
7. **實質設計衝突（2）**：
   - `AUG-01`（`aug_bind` 原 Priority 1 強化與 `augurIntervenedThisRound` 重置點於 CTB 失效 — 對應 `DC-01`）：`role-mechanics.js:360-420, 518-519, 962-976`。方案：A) `aug_bind` 強化持續至卜者下次 Personal Turn 初（或被繫結隊友完成 1 次 Personal Turn），干涉次數於卜者 Personal Turn 初重置；B) 維持全局回合。**推薦 A**。【分類：`DESIGN_CONFLICT`｜需確認：是】
   - `AUG-04`（`aug_amethyst` 疊裝失效與 `aug_gilded_box`/`aug_forbidden_tome` 戰中換裝 `maxHp` 異動 — 對應 `DC-04`）：`role-config.js:74-76`。建議映射武器／飾品／防具（或法典位），換裝不贈免費 HP。【分類：`DESIGN_CONFLICT`｜需確認：是】
8. **待定平衡（1）**：`AUG-06`（基礎 `SPD` 與三技能 AP 成本）。【分類：`BALANCE_PENDING`｜需確認：是】
9. **建議處理順序**：第 3 批。

---

### 15. `onmyoji`（陰陽師）
1. **核心玩法與基礎屬性**：對單一敵人 `instanceId` 疊加最多 10 張五鬼符咒（無視效果抗性），老化擲骰脫落並最多重觸 5 張，`onm_detonate` 引爆全部符咒打出高爆發；`HP 70 / ATK 12 / DEF 0`（`stats.js:6`）。
2. **已封存技能與裝備**：`basic`、`onm_talisman`（CD 0）、`onm_detonate`（V1 CD 2 / Doc CD 1）；裝備 `onm_brush`、`onm_kariginu`、`onm_mirror`。
3. **Phase 0.5 已確認修改**：`DEC-09` 移除隊長技（萬符歸宗）、`DEC-12` 保留蝕體符 `corrode`（+25% 易傷）。
4. **新版核心規則對應**：CTB 無 Priority `-1` / `0` 屏障，符咒老化時機須重定；三件專屬裝天然對應武器／防具／飾品；稽核發現 3 處 V1 程式碼與 Phase 0.5 文件數值差異（嚴禁自行裁決）。
5. **相容項目（5）**：單敵 10 符上限（`onmyoji.js:7, 21`）、敵亡清符（`onmyoji.js:28-32`）、`corrode` 易傷（`Room.js:5489-5490`）、`blind` 降抗 -20pp（`boss-resistance.js:36`）、卜者 `reversedOmen` 放大 `drain` 與 `onm_detonate`（`Room.js:2830, 5496, 6779`）。
6. **需獨立模組接入（3）**：
   - `ONM-05`（`drain`/`confuse`/`seal` 納入統一管線與 CTB 敵方回合）：`Room.js:2830-2843, 5926-5929, 6777-6780, 7327-7353`。確認 `drain` 走 `true`（護盾可吸）或 `LIFE_LOSS`、`confuse` 標記非反應自傷、`seal` 綁目標敵人 1 Personal Turn。【分類：`ADAPTER_REQUIRED`｜需確認：是】
   - `ONM-06`（固定武器／防具／飾品映射與戰中換裝安全 `maxHp`）：`role-config.js:77-79`、`Room.js:2665-2667, 5913, 6797`。【分類：`ADAPTER_REQUIRED`｜需確認：是】
   - `ONM-08`（符咒老化、重觸、反噬與引爆演出事件）：`Room.js:2853-2856, 6746-6809`。【分類：`ADAPTER_REQUIRED`｜需確認：否】
7. **實質設計衝突（1）**：
   - `ONM-04`（`onm_detonate` 原 Priority `-1` vs 延遲老化屏障 Priority `0` 於 CTB 消失 — 對應 `DC-01`）：`Room.js:2664-2667, 2792-2859, 5565-5580`、`onmyoji.js:33-56`。方案：A) 每個敵人的符咒於「該敵人 Personal Turn 初」執行老化與重觸（高速陰陽師可先手引爆，且 `seal`/`confuse` 自然對應當次敵攻）；B) 全局回合末老化；C) 全局回合初老化（嚴重削弱引爆）。**推薦 A**。【分類：`DESIGN_CONFLICT`｜需確認：是】
8. **待定平衡（1）**：`ONM-07`（基礎 `SPD` 及 `onm_talisman` CD 0 / `onm_detonate` AP 成本，防單回合疊符＋引爆連發過強）。【分類：`BALANCE_PENDING`｜需確認：是】
9. **證據矛盾／未確認（3 — 對應 `DC-15` ～ `DC-17` / `LI-12`）**：
   - `ONM-01`：`onm_talisman` 公式 V1 `stats.js:78` & `role-config.js:50` 為 `2 + 1.5 * M` vs `docs/roles/onmyoji/skills.md:11` 為 `Math.round(8 + M)`。【分類：`UNVERIFIED`｜需確認：是】
   - `ONM-02`：`onm_detonate` 冷卻 V1 `role-config.js:51` 為 CD `2` vs `docs/roles/onmyoji/skills.md:19` 為 CD `1`。【分類：`UNVERIFIED`｜需確認：是】
   - `ONM-03`：三件專屬裝 V1 `role-config.js:77-79` 含 `onm_brush +5 ATK`、`onm_kariginu +20 HP` 且全為 `unique: true` vs `docs/roles/onmyoji/equipment.md:7-9` 漏列屬性且標非唯一。【分類：`UNVERIFIED`｜需確認：是】
10. **建議處理順序**：第 2 批。
