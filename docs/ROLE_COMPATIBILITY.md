# Dungeon Abyss 2.0 — 全部 15 個職業 Phase 1 相容性稽核報告 (`ROLE_COMPATIBILITY.md`)

> **稽核階段**：`Phase 1F.1 — Core Combat Decisions & First Five Role Designs Consolidated`  
> **實作狀態**：`NOT_IMPLEMENTED`（第一批 5 個職業主要設計已確認但均處於 `PENDING_VALIDATION / NOT_IMPLEMENTED`；其餘 10 個職業尚未進行新版設計定案，下一位預計討論**織夢術士 `dreamweaver`**）。  
> **證據基準**：全部條目皆直接比對 `docs/roles/{role-id}/` 與 `archive/v1/role-logic/` 正式執行程式碼，並對應 Phase 0.5（`DEC-08`～`DEC-20`）、Phase 1A～1E（`DEC-21`～`DEC-43`）及 Phase 1F.1（`DEC-44`～`DEC-52`）規則。  
> **狀態區分標籤**：`設計已確認 (CONFIRMED)`｜`仍需要 Adapter (ADAPTER_REQUIRED)`｜`需後續技術設計 (PENDING_DESIGN)`｜`平衡需驗證 (PENDING_VALIDATION)`｜`尚未驗證 (UNVERIFIED)`｜`尚未實作 (NOT_IMPLEMENTED)`。

---

## 一、15 職業相容性稽核總表

| # | 職業 (`ID`) | 新版設計進度（Phase 1F.1） | 相容性與待辦狀態標籤 | 實作狀態 | 後續順序 |
|---|---|---|---|---|---|
| 1 | 戰士 (`warrior`) | 未進入 V2 新版討論（0/10） | `PENDING_DESIGN`（原稽核：C3 / A2 / DC4 / BP1） | `NOT_IMPLEMENTED` | 待排程 |
| 2 | 法師 (`mage`) | 未進入 V2 新版討論 | `PENDING_DESIGN`（原稽核：C2 / A3 / DC1 / BP1） | `NOT_IMPLEMENTED` | 待排程 |
| 3 | 弓箭手 (`archer`) | 未進入 V2 新版討論 | `PENDING_DESIGN`（原稽核：C2 / A3 / DC3 / BP1） | `NOT_IMPLEMENTED` | 待排程 |
| 4 | **刺客 (`assassin`)** | **主要設計已確認（`DEC-48`）** | 設計已確認｜仍需要 Adapter｜需後續技術設計（`LI-13`）｜平衡需驗證｜尚未驗證 | `NOT_IMPLEMENTED` | **已完成第 1 批（1/5）** |
| 5 | **吟遊詩人 (`bard`)** | **主要設計已確認（`DEC-51`）** | 設計已確認｜仍需要 Adapter｜需後續技術設計（`LI-16`）｜平衡需驗證｜尚未驗證 | `NOT_IMPLEMENTED` | **已完成第 1 批（4/5）** |
| 6 | 鍊金術士 (`alchemist`) | 未進入 V2 新版討論 | `PENDING_DESIGN`（原稽核：C4 / A2 / DC3 / BP1，含 `LI-01`） | `NOT_IMPLEMENTED` | 待排程 |
| 7 | 德魯伊 (`druid`) | 未進入 V2 新版討論 | `PENDING_DESIGN`（原稽核：C3 / A2 / DC2 / BP1） | `NOT_IMPLEMENTED` | 待排程 |
| 8 | 聖騎士 (`paladin`) | 未進入 V2 新版討論 | `PENDING_DESIGN`（原稽核：C3 / A3 / DC2 / BP1，含 `LI-05`） | `NOT_IMPLEMENTED` | 待排程 |
| 9 | **角鬥士 (`gladiator`)** | **主要設計已確認（`DEC-49`）** | 設計已確認｜仍需要 Adapter｜需後續技術設計（`LI-14`）｜平衡需驗證｜尚未驗證 | `NOT_IMPLEMENTED` | **已完成第 1 批（2/5）** |
| 10 | **觀星者 (`stargazer`)** | **主要設計已確認（`DEC-52`）** | 設計已確認｜仍需要 Adapter｜需後續技術設計（`LI-17`）｜平衡需驗證｜尚未驗證 | `NOT_IMPLEMENTED` | **已完成第 1 批（5/5）** |
| 11 | 織夢術士 (`dreamweaver`) | **尚未定案（下一位預計討論）** | `PENDING_DESIGN`（原稽核：C4 / A5 / DC1 / BP1） | `NOT_IMPLEMENTED` | **下一輪首位** |
| 12 | **武士 (`samurai`)** | **主要設計已確認（`DEC-50`）** | 設計已確認｜仍需要 Adapter｜需後續技術設計（`LI-15`, `DC-18`）｜平衡需驗證｜尚未驗證 | `NOT_IMPLEMENTED` | **已完成第 1 批（3/5）** |
| 13 | 智者 (`sage`) | 未進入 V2 新版討論 | `PENDING_DESIGN`（原稽核：C4 / A4 / DC2 / BP2 / U1，含 `LI-04`） | `NOT_IMPLEMENTED` | 後續優先（跨職相容） |
| 14 | 卜者 (`augur`) | 未進入 V2 新版討論 | `PENDING_DESIGN`（原稽核：C4 / A5 / DC2 / BP1） | `NOT_IMPLEMENTED` | 後續優先（跨職相容） |
| 15 | 陰陽師 (`onmyoji`) | 未進入 V2 新版討論 | `PENDING_DESIGN`（原稽核：C5 / A3 / DC1 / BP1 / U3，含 `LI-12`） | `NOT_IMPLEMENTED` | 待排程 |
| **合計** | **15 職業** | **新版主要設計已完成 `5 / 15`** | **其餘 10 職業均維持尚未完成新版設計** | **全數 `NOT_IMPLEMENTED`** | — |

> 註：`LI-03`（`s_boots`）與 `LI-11`（`BRD-07` / `DC-14` `b_frenzy` 公式）已於 Phase 1F.1 正式解決；`LI-01`、`LI-02`、`LI-04`、`LI-12`（`ONM-01`～`03`）及 Phase 1F.1 新增之 `LI-13`～`LI-17`、`DC-18`～`DC-23` 繼續保留。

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

### 4. `assassin`（刺客 — **Phase 1F.1 主要設計已確認 `DEC-48`**）
- **狀態標籤**：`設計已確認`｜`仍需要 Adapter`｜`需後續技術設計`｜`平衡需驗證`｜`尚未驗證`｜`尚未實作`
- **新版規格摘要**：`HP 50 / ATK 16 / DEF 0 / SPD 115～125（模擬建議 120）/ AP 3`；移除通用雙爆、暴擊獲匿蹤、暴擊重置冷卻與隊友 `follow_up`；改為匿蹤上限 5（普攻 25%／`s_stab` 50%、免傷耗 1 層）＋持匿蹤 25% 額外行動（不耗匿蹤，逐次 -10%，上限 3 次）；`s_stab`（2 AP / 條件 CD 2 / `4+P`）、`s_smoke`（3 AP / CD 2 / `12+0.5P+N*(8+0.25P)`）；`s_blade` 累進中毒、`s_armor` 每兩次正常主動攻必得匿蹤、`s_boots` `SPD +5` 與第 3 次後獨立 5% 第 4 次額外行動（**已解決 `LI-03` 與 `DC-08` 刺客部分**）。
- **仍需要 Adapter**：額外行動遞減機率表、觸發鏈上下文繼承（`b_buff` `+5` 攻擊）、`s_armor` 跨個人回合但戰後清零計數器、`s_blade` 不可疊加中毒、探索陷阱 100% 閃避（連動 `LI-10`）。
- **需後續技術設計（`LI-13`）**：`s_smoke` 最低施放層數（建議 1）、額外行動 AP／次數／CTB 邊界、匿蹤免傷對多段／真傷／DOT／自傷／反傷適用範圍、匿蹤初始層數／跨戰／自然衰減、滿層 5 時 `s_stab` 冷卻條件、`s_armor` 與 `s_smoke` 順序、`s_blade` 提前觸發重置與刷新時長、舊版輕甲承傷 `+25%` 去留、卜者機率干涉。
- **平衡需驗證（`PENDING_VALIDATION`）**：`SPD 115～125` 輸出與生存、匿蹤上限 5 生存收益、`s_blade` 覆蓋率、極端連擊上限。

---

### 5. `bard`（吟遊詩人 — **Phase 1F.1 主要設計已確認 `DEC-47`, `DEC-51`**）
- **狀態標籤**：`設計已確認`｜`仍需要 Adapter`｜`需後續技術設計`｜`平衡需驗證`｜`尚未驗證`｜`尚未實作`
- **新版規格摘要**：`HP 70 / ATK 9 / DEF 4 / SPD 100 / AP 3`；無提琴具開場優先（無免費 AP、不可重觸）；全面移除超量治療轉盾（**已解決 `DC-06` 詩人部分**）；`b_heal`（3 AP / CD 1 / 80% `1+0.25H`+單體 `0.3H` / 20% 走音 `0.1H`）；`b_buff` 重製為 2 AP / CD 3 提前其他存活隊友（不含自身與召喚物）下一次既有行動至 CTB 最前（依有效 SPD 降序、不刷新 AP 與個人回合、`+5` 攻擊隨觸發鏈繼承後清除、可受 `sg_clock` 重置）；`b_revive` 每場 1 次、僅詩人跳下個個人回合、目標無暈眩且 CTB 歸零（**已解決 `DC-08` 復活雙暈**）；`b_harp`/`b_violin` 共武器位互斥且戰中切換依欄位繼承 CD；`b_frenzy` 正式確認 `7+2M`（**已解決 `DC-14`/`LI-11`**）＋全隊 `+30%` 1 全局回合＋獨立 10% 生命代價狂亂反噬。
- **仍需要 Adapter**：無免費 AP 開場優先、CTB 行動提前取消原時點、觸發鏈 `+5` 攻擊上下文、`b_robe` 全局結算點 0 AP 治療、獨立生命消耗管線（穿盾減傷匿蹤、最低 1 HP）、技能欄位冷卻繼承。
- **需後續技術設計（`LI-16`）**：重複施放 `b_frenzy` 刷新增益時各筆反噬獨立到期時間邊界、多個開場優先排序、多全局結算優先序。
- **平衡需驗證（`PENDING_VALIDATION`）**：移除超量轉盾後整體續航、`sg_clock` 連環重置 `b_buff` 壓力（`DC-19`）、單人冒險 `b_buff` 有效性、催眠覆蓋率。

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

### 9. `gladiator`（角鬥士 — **Phase 1F.1 主要設計已確認 `DEC-49`**）
- **狀態標籤**：`設計已確認`｜`仍需要 Adapter`｜`需後續技術設計`｜`平衡需驗證`｜`尚未驗證`｜`尚未實作`
- **新版規格摘要**：`HP 85 / ATK 12 / DEF 5 / SPD 100 / AP 3`；鼓舞上限調為 `+20`（盾 ÷2 繼承原時長、療 ÷4 2 全局回合、獨立來源計時、不屬超量轉盾）；一般負面全面免疫含減速與行動延遲；鬥志無上限採遞減公式（多段不重計）；`g_sacrifice`（2 AP / CD 0 / +50% 權重至敵下次個人回合）；`g_arena`（3 AP / CD 3，下個正常個人回合進入獨立 CTB 子戰鬥，場外暫停，場內保留原進度與剩餘 AP 各 1 個人回合，DEF 與抗性正常生效，一般減傷失效，一般護盾暫停退場恢復，保留 `bloodsong` 血池；**已解決 `DC-08` 角鬥場部分**）；血殺重擊 `8+1.25P+(4+0.15P)*12N/(N+6)`、浴血裁決 `12+P+1.25C`（`g_cingulum` `1.5C`）、凱旋存活離場即觸發 `50N/(N+6)%` 完整 2 全局回合；`g_cuirass` `HP +20`。
- **仍需要 Adapter**：獨立 CTB 子戰鬥隔離與時間同步、一般護盾暫停／恢復、`bloodsong` 特殊血池介面、`g_sacrifice` 仇恨權重、固定裝備部位映射。
- **需後續技術設計（`LI-14`）**：`g_arena` 進場前目標失效取消是否返還 AP、無血池能否施放浴血裁決、新傷害管線全盾吸收／零傷對鬥志適用性、Boss 階段／召喚物／跨場事件、負面免疫特殊例外邊界。
- **平衡需驗證（`PENDING_VALIDATION`）**：長戰反覆進場平均輸出、鼓舞 `+20` 與多輔助相容性、鬥志遞減收益與子戰鬥同步穩定性。

---

### 10. `stargazer`（觀星者 — **Phase 1F.1 主要設計已確認 `DEC-52`**）
- **狀態標籤**：`設計已確認`｜`仍需要 Adapter`｜`需後續技術設計`｜`平衡需驗證`｜`尚未驗證`｜`尚未實作`
- **新版規格摘要**：`HP 70 / ATK 11 / DEF 2 / SPD 90 / AP 3`（無開場優先）；`sg_observe`（2 AP / CD 1：星座 60% `5+1.5M`、星球 10% `3+2M`+10% 暈跳敵個人回合、星系 10% `+min(10, round(0.5A))` 1 全局回合防自我遞迴、黑洞 10% `1.5M` 真傷+全隊 5 真傷、宇宙邊界 10% 單次鎖 1 HP 不可疊加戰後清除 — **已解決 `DC-05` `boundary` 部分**）；`sg_clock`（3 AP / CD 2 施放即結算、禁干涉自身 2 技、允許干涉 `b_buff`、7 項禁副作用、過載躍遷 `round(1+0.35M)` 均分多段／群傷並保精度 — **已解決 `DC-01` `sg_clock` 部分**）；`sg_cloak` 改為每全局回合結算一次對最高段數菁英／Boss 造成 `10+25N/(N+10)` 魔法傷害（引擎直接統計段數）；`sg_watch` 保留 50/25/25/0；`sg_eye` 移除星座四天體 25% 強化。
- **仍需要 Adapter**：即時冷卻操控與 7 項防副作用契約、星系來源防遞迴快照、過載躍遷均分精度管線、引擎層菁英／Boss 有效傷害段數統計器、單次宇宙邊界生命保護層。
- **需後續技術設計（`LI-17`, `DC-20`, `DC-21`）**：`sg_cloak` 零傷／全盾／`N=0`／死亡與並列邊界、`boundary` 與其他生命保護／獨立生命消耗優先序、卜者機率干涉、過載躍遷對被動／獨立方程邊界、多全局結算優先序。
- **平衡需驗證（`PENDING_VALIDATION`）**：`SPD 90` + `CD 2` 輔助效率、`sg_clock` + `b_buff` 連環重置壓力（`DC-19`）、天眼雙邊界覆蓋率、斗篷配多段曲線。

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

### 12. `samurai`（武士 — **Phase 1F.1 主要設計已確認 `DEC-14`, `DEC-50`**）
- **狀態標籤**：`設計已確認`｜`仍需要 Adapter`｜`需後續技術設計`｜`平衡需驗證`｜`尚未驗證`｜`尚未實作`
- **新版規格摘要**：`HP 80 / ATK 13 / DEF 6 / SPD 100 / AP 3`；殘心每敵上限 8／武魂無上限／死亡轉移／`instanceId` 保留；狂刀改為每次敵方主動攻獨立 40%（無魂 `sa_cut` 下次 70% 一次消耗、多段僅判 1 次、無上限 `K`）、全局回合末統一全體反擊（`2+0.5P+0.25DEF+K`）；`sa_cut`（2 AP / CD 1 / `2+P` / 武魂爆發 `min(70%, 30%+5%N)` 雙倍傷）；`sa_tsubame`（3 AP / CD 0 / 至少 4 武魂 / 段數快照無上限 / 每段扣敵 50% DEF 並保留 V1 物抗穿透 — **已定 `DC-03` 武士方向**）；`sa_oboro` 主動 `+15%` 不疊加、`sa_haori` `HP +20`、`sa_murasame` 保留原版與 `DEC-14` 且**與 `sa_haori` 由裝備規則直接互斥**。
- **仍需要 Adapter**：逐段扣 50% DEF + 物抗穿透、全局回合末 0 AP 反擊佇列、殘心死亡轉移早於死亡清除狀態、規則層村雨／羽織直接互斥、戰中換裝清理。
- **需後續技術設計（`LI-15`, `DC-18`）**：**燕返有殘心段公式核對差異**（V1 `role-mechanics.js:904` 加算 `B+R=10` vs 聊天簡寫 `8`，嚴禁偷改，待使用者確認）；多段主動技共用招架與反擊計數 `K` 細節；卜者機率干涉。
- **平衡需驗證（`PENDING_VALIDATION`）**：40% 獨立招架平均承傷（舊狂刀模擬作廢）、逐段扣 50% DEF 曲線、6/8/12+ 敵大型群體爆發與演出負擔壓力測試。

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

---

## 三、Phase 1F.1 跨職業相容性稽核矩陣（14 項核心交互）

> 下列 14 項涵蓋第一批五職業之間及與尚未定案職業（特別保留**織夢術士、智者、卜者**）之跨系統交互；尚未完成新版設計之職業皆不得擅自定案。

| # | 跨職業／跨系統組合 | 稽核內容與已確認規則 | 目前狀態 |
|---|---|---|---|
| 1 | 吟遊詩人 `b_buff` ＋ 觀星者 `sg_clock` | 完整允許 `sg_clock` 縮短／重置 `b_buff` 冷卻，但不得刷新 AP、個人回合或 `b_revive` 場次（`DEC-51`, `DEC-52`） | `PENDING_VALIDATION`（`DC-19` 壓縮敵方行動機會壓力測試） |
| 2 | 吟遊詩人 `b_buff` ＋ 刺客額外行動 | `+5` 攻擊加成透過觸發鏈上下文管理，衍生之所有額外行動均繼承，整個觸發鏈結束後清除且不疊加（`DEC-51`） | 設計已確認｜`ADAPTER_REQUIRED`（`TDD-009`） |
| 3 | 觀星者 `sg_cloak` ＋ 武士 `sa_tsubame` | 燕返大量多段傷害全數計入引擎層有效段數 `N`，並受遞減公式 `10 + 25N/(N+10)`（趨近 `35`）約束（`DEC-52`） | 設計已確認｜`PENDING_VALIDATION`（大型群體壓力測試） |
| 4 | 觀星者 `sg_cloak` ＋ 刺客額外行動／召喚物／追擊 | 主動、多段、額外行動、追擊、召喚物均計入 `N`；排除 DOT、反傷、星塵回響自身（`DEC-52`） | `PENDING_DESIGN`（`LI-17` 零傷／全盾／`N=0` 邊界） |
| 5 | 觀星者過載躍遷 ＋ 群體／多段技能 | 每次主動技僅獲一次總加成 `round(1+0.35M)`，多段與群傷均分並保留中間精度（`DEC-52`） | 設計已確認｜`ADAPTER_REQUIRED`（智者方程與被動邊界待確認） |
| 6 | 吟遊詩人治療 ＋ 角鬥士鼓舞 | `b_heal` / `b_robe` 治療角鬥士轉為鼓舞（÷4，2 全局回合，上限 `+20`），不屬 `DEC-47` 已移除之超量轉盾 | 設計已確認｜`PENDING_VALIDATION`（多輔助上限相容） |
| 7 | 吟遊詩人治療 ＋ 卜者命債清償 | 治療優先清償命債不屬超量治療轉盾，保留（`DEC-47`）；具體清償管線待卜者新版討論 | `PENDING_DESIGN`（保留供卜者討論） |
| 8 | 宇宙邊界 ＋ 匿蹤／招架／血池／其他生命保護 | 多層免傷、減傷、血池緩衝與單次鎖 1 HP 並存時，須定義明確觸發優先順序 | `PENDING_DESIGN`（`DC-20`, `TDD-003`） |
| 9 | 高速職業（刺客）＋ 治療／護盾／BUFF 持續時間 | 一般 BUFF／DEBUFF 採完整全局虛擬時間（自施加起算，`DEC-45`），高速職於同全局時間內行動次數多，放大單位時間增益覆蓋 | `PENDING_VALIDATION`（高速職業增益覆蓋率模擬） |
| 10 | 觀星者／吟遊詩人 ＋ 角鬥場子戰鬥時間同步 | 角鬥場內場外全體凍結（CTB、AP、星系／過載、`b_robe`、`sg_cloak`、狂亂反噬倒數皆暫停），退場同步恢復 | 設計已確認｜`ADAPTER_REQUIRED`（`TDD-004`, `TDD-014`） |
| 11 | 狂亂反噬 ＋ 獨立生命消耗／匿蹤／夢境轉換／生命保護 | 狂亂反噬穿盾、穿減傷、穿匿蹤、最低 1 HP、不可取消（`DEC-51`）；與織夢夢境轉換及宇宙邊界之邊界保留 | `PENDING_DESIGN`（保留供織夢術士階段與 `TDD-003` 確認） |
| 12 | 卜者機率干涉 ＋ 第一批五職業 | 卜者是否允許干涉刺客匿蹤／額外行動、觀星者天體／時計、武士獨立狂刀、詩人走音／催眠 | `PENDING_DESIGN`（`DC-23`，保留供卜者階段確認） |
| 13 | 戰中換裝 ＋ 技能替換／冷卻／maxHp／被動清理 | `b_harp`/`b_violin` 依欄位繼承 CD、`sa_murasame`/`sa_haori` 規則直接互斥、換裝不重觸開場優先、不取消狂亂反噬、不刷血 | 設計已確認｜`ADAPTER_REQUIRED`（`TDD-010` 換裝細節） |
| 14 | 多個全局回合結算效果同時觸發優先順序 | `b_robe` 治療、武士全局回合末反擊、`sg_cloak` 星塵回響、DOT／HOT、狂亂反噬同時觸發時之先後順序 | `PENDING_DESIGN`（`DC-21`, `TDD-007`） |
