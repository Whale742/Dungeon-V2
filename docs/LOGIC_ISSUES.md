# Dungeon Abyss 2.0 — 遊戲邏輯規格議題總覽 (`LOGIC_ISSUES.md`)

> **更新階段**：`Phase 1F.1 — Core Combat Decisions & First Five Role Designs Consolidated`  
> **原則**：本文件僅追蹤實質遊戲邏輯與尚待確認之系統規則；已排除純舊版歷史文案差異與 V1 技術遺留。  
> **注意**：`CONFIRMED` 僅代表設計規格已定案，**實作狀態全數為 `NOT_IMPLEMENTED`**。

---

## 1. Phase 0.5 已確認的職業規格變更 (`CONFIRMED` / `NOT_IMPLEMENTED`)

| 決策 ID | 涉及範圍 | 確認之新版規格 | 對應原問題 |
|---|---|---|---|
| `DEC-08` | 全系統 / `mage` | 統一核心傷害結算系統（含主／次目標、濺射、反擊、追擊、敵攻、自傷、真傷） | `KI-MAG-03`, `KI-SYS-01` |
| `DEC-10` | `paladin` | 聖騎士庇護改為提高自身嘲諷值／受擊權重（不強制攻擊、不轉移隊友傷害）；具體公式待 `TDD-006` | `KI-PAL-04`, `KI-SYS-01` |
| `DEC-11` | 全系統 / `dreamweaver` | 所有敵人具備獨立 `templateId` 與戰鬥唯一 `instanceId`，不再以 `currentMonster` 判別敵人 | `KI-DRM-02` |
| `DEC-13` | 全系統 / `mage` | 統一吸血規則：預設以「主目標實際生命損失 × 吸血比例」計算，不計次要／護盾／免疫／溢出 | `KI-MAG-04` |
| `DEC-14` | `samurai` | 妖刀・村雨架刀先套用正常防禦、抗性與一般減傷，再將適用傷害乘以 `0.5` | `KI-SAM-02` |
| `DEC-15` | `sage` / 全系統 | 智者混亂自傷可被護盾與適用生命保護吸收，並歸類為非敵方攻擊以避免誤觸發敵擊反應 | `KI-SAG-03` |
| `DEC-16` | `sage` / `augur` | 智者方程式傷害不受到卜者逆位凶兆（`reversedOmen`）傷害放大 | `KI-SAG-04` |
| `DEC-17` | `sage` / `dreamweaver` | `sage_exposed` 與 `dissociate` 不得同時生效；具體覆蓋／計時細節待 `TDD-007` | `KI-SAG-05` |
| `DEC-18` | `archer` | 移除 `a_bow` 與 `a_archangel_bow` 的裝備閃避懲罰（保留蹲伏等技能閃避限制） | `KI-ARC-01` |
| `DEC-19` | `alchemist` | 維持友軍反噬 DOT 固定數值（中毒 8/2t、燃燒 10/1t、骨折 5/3t、寒冷 6/2t） | `KI-ALC-02` |
| `DEC-20` | `paladin` | 榮耀讚歌維持當回合個人自盾不減半、下回合團隊護盾 40%（聖鎧 15%）減半 | `KI-PAL-03` |

---

## 2. 已移除的舊版機制 (`REMOVED`)

| 決策 ID | 移除機制 | 涵蓋原問題 ID |
|---|---|---|
| `DEC-09` | 全部 15 職業之主動與被動隊長技能（多人房主管理權限由 `DEC-21` 獨立定義） | `KI-WAR-06`, `KI-MAG-05`, `KI-ARC-05`, `KI-ASN-03`, `KI-ASN-05`, `KI-DRU-04`, `KI-GLA-02`, `KI-STG-04`, `KI-ONM-01`, `KI-SYS-04` |
| `DEC-10` | 聖騎士指定隊友庇護、傷害與負面狀態強制攔截轉移、及綁定之 15% 專屬減傷與攔截轉盾 | `KI-PAL-04`, `KI-SYS-01` |
| `DEC-12` | 定義為「裝備效果減半」的腐蝕機制（個人、全隊、敵方腐蝕減益、腐蝕重算與免減半特例） | `KI-ASN-04`, `KI-AUG-03` |
| `DEC-27` | 重鑄與附魔系統（暫時移除，原 `TDD-012` 改標 `REMOVED`） | `KI-MAG-05`（重鑄部分） |
| `DEC-44` | 舊版通用雙爆系統（通用暴擊率／暴擊傷害、刺客暴擊獲匿蹤／重置冷卻／隊友追擊；保留個別職業明確機率爆發） | `TDD-001` / `BAL-13` |
| `DEC-47` | 全面移除超量治療自動轉換護盾機制（覆寫 `DEC-35` 舊條文，不保留詩人或專屬裝備例外；保留獨立護盾、角鬥士治療轉鼓舞、卜者清償命債） | `DC-06` |

---

## 3. 尚待確認的實際遊戲機制 (`PENDING_DESIGN`)

### 3.1 Phase 0.5 既有待確認項目（維持 `PENDING_DESIGN`，未經正式確認不自行填造）

| 編號 | 職業／系統 | 項目說明 | 狀態 |
|---|---|---|---|
| `LI-01` | `alchemist` | **普攻移除腐蝕後之中毒參數**：`DEC-12` 確認改為僅保留機率中毒；V1 正式程式 `Room.js:5883-5911` 無中毒參數，須由使用者最終定案機率、傷害與回合數。 | `PENDING_DESIGN` |
| `LI-02` | `warrior` | **專屬裝備 `w_thorn_shield`（荊棘重盾）**：V1 正式程式無屬性／被動，須確認最終重設計方案（含唯一性、反傷類型與 `w_counter` 雙重計數交互）或移除。 | `PENDING_DESIGN` |
| `LI-03` | `assassin` | **專屬裝備 `s_boots`（赫米斯之靴）**：已於 Phase 1F.1 依 `DEC-48` 定案為 `SPD +5` 且完成第 3 次額外行動後獨立 `5%` 機率獲第 4 次額外行動（上限 4 次）。 | **`RESOLVED` (`DEC-48` / `PENDING_VALIDATION`)** |
| `LI-04` | `sage` | **專屬裝備 `sge_template`（解題範本）**：V1 正式程式未實作，須確認最終重設計方案（含運算元範圍對期望傷害、X 成長與特性分布之平衡影響）或移除。 | `PENDING_DESIGN` |
| `LI-05` | `paladin` | **新版 `pal_grace` 嘲諷數值與持續時間**：方向已確認改為提高嘲諷權重（`DEC-10`），具體倍率、持續時間與仇恨公式待 `TDD-006` / `BAL-32` 討論。 | `PENDING_DESIGN` |
| `LI-06` | 通用系統 | **`battleStartShield` 持續時間與 `regenPerRound` 治療管線**：須對齊 Phase 1 護盾池帳本與統一治療管線（`TDD-003`）。 | `PENDING_DESIGN` |
| `LI-07` | 通用系統 | **舊通用裝備未讀取欄位**（`starlight_earring`、`hymn_scepter`、`frost_ring`）：Phase 1C 重設計通用裝備與詞條池時確認去留（`TDD-010`）。 | `PENDING_DESIGN` |

### 3.2 Phase 1A～1F 新增待確認遊戲邏輯項目

| 編號 | 系統／職業 | 項目說明 | 狀態 |
|---|---|---|---|
| `LI-08` | 房間／中途加入 (`DEC-22`) | **原玩家本人重選角色與被替換死亡角色之資源處理**：是否允許原玩家本人重新選角；營地替換死亡角色後，原角色身上裝備、金幣、背包物品與 EXP 如何移交或歸入隊伍背包。 | `PENDING_DESIGN` |
| `LI-09` | 背包系統 (`DEC-29`) | **背包已滿處理規則**：隊伍背包（固定 20 格）或個人背包已滿時，新戰利品／鍊金免費藥水採臨時溢位清單、現場丟棄或自動售出。 | `PENDING_DESIGN` |
| `LI-10` | 探索／刺客＆弓箭手 | **探索陷阱遭遇之去留**：傳統 2D 地圖已移除（`DEC-24`），須確認新版「隨機事件／特殊設施」是否保留陷阱傷害事件，以決定刺客 100% 閃避陷阱與弓箭手 40% 陷阱閃避被動之掛載點。 | `PENDING_DESIGN` |
| `LI-11` | `bard`（Phase 1F 稽核發現） | **`b_frenzy` 傷害公式與 Phase 0.5 文件差異（`BRD-07`）**：已於 Phase 1F.1 依 `DEC-51` 正式確認採 `7 + 2M`。 | **`RESOLVED` (`DEC-51`)** |
| `LI-12` | `onmyoji`（Phase 1F 稽核發現） | **陰陽師技能公式、CD 與裝備屬性文件差異（`ONM-01`～`03`）**：V1 `stats.js:78` & `role-config.js:50-51,77-79` 與 `docs/roles/onmyoji/` 在 `onm_talisman` 公式（`2+1.5M` vs `8+M`）、`onm_detonate` CD（`2` vs `1`）及三件專屬裝備屬性／唯一性存在差異，須使用者確認。 | `PENDING_DESIGN` |

### 3.3 Phase 1F.1 新增待確認細部邏輯邊界（第一批五職業）

| 編號 | 職業／系統 | 項目說明 | 狀態 |
|---|---|---|---|
| `LI-13` | `assassin` | **刺客細部邊界清單**：`s_smoke` 最低施放層數（建議 1）、`s_blade` 提前觸發中毒是否重置累進計數與重複中毒是否刷新時長、達到匿蹤上限 5 時 `s_stab` 冷卻條件、`s_armor` 與 `s_smoke` 結算順序、匿蹤初始層數／跨戰／衰減與免傷適用範圍、舊版輕甲承傷 `+25%` 去留。 | `PENDING_DESIGN` |
| `LI-14` | `gladiator` | **角鬥士細部邊界清單**：`g_arena` 進場前目標失效取消時是否返還 AP（冷卻已確認返還）；無血池（`C=0`）時能否施放浴血裁決；新傷害管線下全盾吸收或零傷是否計入鬥志。 | `PENDING_DESIGN` |
| `LI-15` | `samurai` | **武士細部邊界清單**：燕返有殘心段公式 `B + R` (`10`) vs 簡寫 `8` 核對確認（`DC-18`）；敵方多段主動技能僅判一次狂刀時是否全段共用招架結果與反擊計數 `K` 計算方式。 | `PENDING_DESIGN` |
| `LI-16` | `bard` | **吟遊詩人細部邊界清單**：重複施放 `b_frenzy` 刷新共同增益時，每筆獨立狂亂反噬記錄是否依各自原定到期時間支付（建議獨立不延後）；多個開場優先效果並存排序。 | `PENDING_DESIGN` |
| `LI-17` | `stargazer` | **觀星者細部邊界清單**：`sg_cloak` 零傷害／全盾吸收是否計入段數 `N`、`N = 0` 能否觸發、目標死亡與並列選標規則（建議排除未造成實際生命損失事件，待確認）；多個全局回合結算點觸發優先順序。 | `PENDING_DESIGN` |

---

## 4. 關聯待辦索引

- **跨系統與職業實質矛盾**：[DESIGN_CONFLICTS.md](DESIGN_CONFLICTS.md)
- **15 職業完整稽核細節**：[ROLE_COMPATIBILITY.md](ROLE_COMPATIBILITY.md)
- **9 批次待定數值與公式**：[BALANCE_PENDING.md](BALANCE_PENDING.md)
- **技術契約待設計（`TDD-001` ～ `TDD-020`）**：[TDD.md](TDD.md)
