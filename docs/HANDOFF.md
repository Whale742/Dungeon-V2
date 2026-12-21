# Dungeon Abyss 2.0 — 專案交接與狀態摘要 (`HANDOFF.md`)

> **目前專案階段**：**`Phase 1F — Design Documentation & Role Compatibility Audit Completed, Awaiting User Decisions`**  
> **實作狀態**：`NOT_IMPLEMENTED`（僅完成設計文件整合與 15 職業相容性稽核；**不代表 Phase 1 已正式驗收完成，亦不代表任何遊戲功能已開發或通過測試**）。  
> **最後更新**：2026-12-21

---

## 1. Phase 0 / 0.5 與 Phase 1A～1E 已完成之主要決策

- **Phase 0 & 0.5（`DEC-01` ～ `DEC-20`）**：獨立新專案初始化、227 項素材（124.22 MB）封存與 SHA-256 驗證、`archive/v1/` 唯讀隔離、15 個職業定案規格（移除全部隊長技、移除裝備減半腐蝕、聖騎士庇護改嘲諷、統一傷害管線、敵人獨立 `instanceId`、統一吸血等）。
- **Phase 1A（`DEC-21` ～ `DEC-23`）**：無帳號大廳、6 位英數房號、1～4 人開局、房主為純房間管理者、120 秒離線接管與逾時自動普攻、營地／樓層間新增與替換、15 職業全開放禁重複白板開局、六角蜂巢選角介面與手機橫向獨立版面需求。
- **Phase 1B（`DEC-24` ～ `DEC-28`）**：移除傳統 2D 地圖改採 2～4 個環境線索洞穴岔路與第一人稱行走演出、多冒險篇章與混合生成、八大遭遇與連鎖事件、營地／樓層間安全休整、共享商店庫存與個人金幣、暫移重鑄、跨遭遇狀態延續與非戰鬥 DOT／HOT 結算（探索最低 1 HP）。
- **Phase 1C（`DEC-29` ～ `DEC-31`）**：隊伍背包（20 格）＋個人背包自由領取、固定部位裝備（專屬與通用共用欄位、戰中 1 部位 AP 換裝、5 級稀有度、全 15 職業專屬掉落池）、局內 EXP／等級成長（無帳號永久成長）。
- **Phase 1D（`DEC-32` ～ `DEC-40`）**：CTB 虛擬時間軸＋`SPD`＋全局／個人雙軌回合、AP 行動點數系統、統一傷害（物理／魔法／真實、固定扣 DEF 再抗性、來源分離、生命消耗獨立）、同類型護盾池與來源明細帳本、統一治療管線與獨立生命保護、狀態互斥群組與死亡清除全部狀態、四層防循環反應架構、召喚物獨立 CTB／自有仇恨／戰後與主人死亡消失、敵人 AI／獨立仇恨表／行動預告／固定菁英／動態難度、直接死亡與復活 CTB 歸零、精簡最終結算。
- **Phase 1E（`DEC-41` ～ `DEC-43`）**：獨立劇情與演出腳本系統、雲端即時版本化內容管理（新冒險用新版、進行中鎖版）與獨立管理控制台、房號 7 天存檔＋「戰後 Snapshot ＋ 戰中 Event Log」恢復與防重複結算一致性。

---

## 2. Phase 1F 本次文件整合與稽核成果

- **更新核心文件**：[GDD.md](GDD.md)、[TDD.md](TDD.md)（擴充至 `TDD-020`，`TDD-012` 標 `REMOVED`）、[DECISIONS.md](DECISIONS.md)（新增 `DEC-21` ～ `DEC-43`）、[LOGIC_ISSUES.md](LOGIC_ISSUES.md)（保留 `LI-01` ～ `LI-07` 為 `PENDING_DESIGN`，新增 `LI-08` ～ `LI-12`）、[PROJECT_INDEX.md](PROJECT_INDEX.md)、[README.md](../README.md)。
- **新建 Phase 1F 正式文件**：
  - [ROLE_COMPATIBILITY.md](ROLE_COMPATIBILITY.md)：全部 15 個職業逐一比對 V1 正式碼與 Phase 1 規則。
  - [DESIGN_CONFLICTS.md](DESIGN_CONFLICTS.md)：`DC-01` ～ `DC-17` 跨系統矛盾與 V1 程式碼／文件差異。
  - [BALANCE_PENDING.md](BALANCE_PENDING.md)：9 批次共 `BAL-01` ～ `BAL-49` 待定數值與公式清單。
  - [TEST_PLAN.md](TEST_PLAN.md)：新版 15 大測試群組規劃（無實作碼）。
  - [PHASE_1_ACCEPTANCE.md](PHASE_1_ACCEPTANCE.md)：Phase 1 最終驗收門檻清單。

---

## 3. 15 職業相容性稽核進度

- **進度**：**15 / 15 職業已完成初版證據稽核**（詳見 [ROLE_COMPATIBILITY.md](ROLE_COMPATIBILITY.md)）。
- **分類統計**：`COMPATIBLE`: **48**｜`ADAPTER_REQUIRED`: **44**｜`DESIGN_CONFLICT`: **36**｜`BALANCE_PENDING`: **16**｜`UNVERIFIED`: **5**。

---

## 4. 目前最重要的未確認問題（須使用者拍板）

1. **CTB 雙軌回合與舊優先級替換（`DC-01`）**：單回合增益／盾／減益／控場綁個人回合或全局回合；`sg_clock` 延遲結算與 `onm_detonate` 老化屏障替換方案。
2. **AP 多行動與職業週期（`DC-02`）**：基礎 AP 與主動技 AP 成本，以及智者 2 回合假設→求解、重弩裝填→齊射、0 CD 技如何避免同回合越界。
3. **固定扣 `DEF` 對多段／均分傷害之衝擊（`DC-03`）**：武士 `sa_tsubame`（每段 2～10 基傷）、弓箭手 `a_rain`（10 箭）、智者 `sge_equation` 均分傷害之扣防規則。
4. **固定裝備部位與戰中換裝（`DC-04`）**：47 件專屬裝備部位映射、原多件疊裝（`s_blade`/`m_robe`/`b_harp` 等）調整、換裝切技冷卻與 `maxHp` 防刷血規則。
5. **跨戰狀態保留 vs 死亡清狀態 vs 職業資源（`DC-05`）**：`paladin_basic`/`boundary` 強制 `clearOnBattleEnd: true`、職業資源與狀態邊界、鍊金友軍反噬跨戰存續。
6. **高衝擊個別職業結構衝突（`DC-06` ～ `DC-08`）**：溢出治療轉盾白名單、德魯伊召喚物獨立 CTB 與小樹精高嘲諷、角鬥場凍結場外 CTB 子決鬥、刺客高 SPD 破隱與追擊、`b_revive` 雙暈檢討。
7. **4 項 V1 程式碼 vs Phase 0.5 文件數值差異（`DC-14` ～ `DC-17` / `LI-11`, `LI-12`）**：`b_frenzy` 公式、`onm_talisman` 公式、`onm_detonate` CD、陰陽師三件專屬裝屬性與唯一性。
8. **`LI-01` ～ `LI-04`（維持 `PENDING_DESIGN`）** 與 **`LI-05` ～ `LI-10`** 待確認邏輯。

---

## 5. 建議下一次討論順序

1. **第一輪**：拍板 **時間與行動資源**（`DC-01`、`DC-02`、`BAL-01`～`07`、`TDD-014`：CTB、SPD、AP、全局／個人回合定義）。
2. **第二輪**：拍板 **統一攻防結算與多段扣防**（`DC-03`、`BAL-08`～`16`、`TDD-001`、`TDD-002`）。
3. **第三輪**：處理 **第 1 批高衝擊職業衝突**（刺客、德魯伊、角鬥士、觀星者、武士、智者）＋ 4 項 V1 程式碼／文件差異（`DC-14`～`17`）＋ `LI-01`～`LI-04` 定案。
4. **第四輪**：處理 **狀態、護盾池、溢出轉盾、反應與仇恨／召喚物**（`DC-05`～`07`、`BAL-23`～`33`、`TDD-003`、`006`、`007`、`009`、`015`）。
5. **第五輪**：處理 **裝備部位映射、成長、多人代理、存檔恢復與技術棧**（`DC-04`、`DC-09`～`13`、`BAL-34`～`49`、`TDD-010`、`016`～`020`），並完成 [PHASE_1_ACCEPTANCE.md](PHASE_1_ACCEPTANCE.md) 驗收。

---

## 6. 正式文件路徑索引

- 專案入口與規範：[README.md](../README.md)、[AGENTS.md](../AGENTS.md)、[PROJECT_INDEX.md](PROJECT_INDEX.md)
- 核心設計：[GDD.md](GDD.md)、[TDD.md](TDD.md)、[DECISIONS.md](DECISIONS.md)、[ROLE_MANIFEST.json](ROLE_MANIFEST.json)
- 稽核與待辦：[ROLE_COMPATIBILITY.md](ROLE_COMPATIBILITY.md)、[DESIGN_CONFLICTS.md](DESIGN_CONFLICTS.md)、[LOGIC_ISSUES.md](LOGIC_ISSUES.md)、[BALANCE_PENDING.md](BALANCE_PENDING.md)、[PHASE_1_ACCEPTANCE.md](PHASE_1_ACCEPTANCE.md)、[TEST_PLAN.md](TEST_PLAN.md)
- 歷史追溯與資產：[KNOWN_ISSUES.md](KNOWN_ISSUES.md)、[DEPENDENCIES.md](DEPENDENCIES.md)、[MIGRATION_SCOPE.md](MIGRATION_SCOPE.md)、[MISSING_ASSETS.md](MISSING_ASSETS.md)

---

## 7. 目前允許與禁止執行的工作

- **允許**：設計討論、規格定案、更新 `docs/` 設計文件與決策紀錄、靜態稽核與資料比對。
- **嚴格禁止**（未經使用者明確授權前）：
  - 實作任何核心引擎、CTB／AP、職業模組、敵人 AI、地城生成、多人通訊、GUI、前端、正式測試程式或 Supabase Migration。
  - 修改 `archive/v1/` 或原始 V1 專案、修改雲端資料或素材。
  - 擅自拍板未定數值、公式或矛盾，或自動 Commit／Push／宣布 Phase 1 結案／進入 Phase 2。
