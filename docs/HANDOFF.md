# Dungeon Abyss 2.0 — 專案交接與狀態摘要 (`HANDOFF.md`)

> **目前專案階段**：**`Phase 1G — Technical Architecture Planned / Pending User Decisions`**  
> **實作狀態**：`NOT_IMPLEMENTED`（**15 / 15 職業主要設計、跨職業相容性稽核與 Phase 1G 底層技術架構及六批次引擎契約已全數規劃完成；所有遊戲數值仍維持 `PENDING_VALIDATION`，全部未決遊戲機制與重大架構取捨已集中於 [PHASE_1G_DECISION_QUEUE.md](PHASE_1G_DECISION_QUEUE.md) 等待使用者拍板，尚未開始任何正式程式碼、測試程式、資料庫或前端開發**）。  
> **職業新版設計進度**：**`15 / 15`**（第一批 5 職 `DEC-48`～`DEC-52` 完整保留；第二批 10 職 `DEC-53`～`DEC-62` 全面整合；技術棧與工程契約 `DEC-63`～`DEC-72`）。  
> **最後更新**：2026-12-24

---

## 1. 已完成之正式設計里程碑（`CONFIRMED` / `NOT_IMPLEMENTED`）

- **Phase 0 & 0.5（`DEC-01` ～ `DEC-20`）**：獨立新專案初始化、227 項素材（124.22 MB）封存與 SHA-256 驗證、`archive/v1/` 唯讀隔離、移除隊長技與腐蝕、統一傷害／吸血與敵人 `instanceId`。
- **Phase 1A～1E（`DEC-21` ～ `DEC-43`）**：無帳號大廳與 6 位房號、洞穴岔路混合生成、雙軌背包與固定部位裝備、CTB／AP／護盾池帳本、獨立演出、雲端即時版本鎖定與 Snapshot＋Event Log 恢復。
- **Phase 1F.1（`DEC-44` ～ `DEC-52`）**：移除通用雙爆、CTB／SPD／AP 與雙軌回合、基礎 AP 3 與個人回合冷卻、全面移除超量治療轉盾，以及前五職業（刺客、角鬥士、武士、吟遊詩人、觀星者）新版設計封存。
- **Phase 1F.2（`DEC-53` ～ `DEC-62`）**：
  - 完整整合其餘十職業（織夢術士、煉金術士、德魯伊、戰士、聖騎士、法師、弓箭手、智者、卜者、陰陽師）至 `docs/roles/{role-id}/`（70 份規格與 Golden Test 文件）及 `ROLE_MANIFEST.json`。
  - 解決 `LI-01`（煉金普攻）、`LI-02`（戰士荊棘盾）、`LI-04`（智者解題範本）、`LI-05`（聖騎士代受恩典）、`LI-12`（陰陽師 `DC-15`～`DC-17`）、`DC-07`（德魯伊獨立 CTB 召喚）、`DC-23`（19 項卜者中央 RNG 白名單與跨職邊界）。
  - 完成最終跨職業相容性稽核（[ROLE_COMPATIBILITY.md](ROLE_COMPATIBILITY.md)）：全 15 職業總表、傷害與生命保護排序草案、15×11 傷害來源反應矩陣、15 職業資源生命週期矩陣、12 項時間與行動稽核、全 47 件專屬裝備稽核。
- **Phase 1G（`DEC-63` ～ `DEC-72` — 底層技術架構與六批次引擎契約規劃）**：
  - 確認 V2 技術棧與模組化單體方向（`DEC-63`：Node.js 22+ ESM、Express、Socket.IO、原生前端、Supabase PostgreSQL V2、`node:test`、JSDoc、JSON Schema、npm）。
  - 建立 [TECHNICAL_ARCHITECTURE.md](TECHNICAL_ARCHITECTURE.md)（模組依賴圖、單次行動資料流、純確定性引擎契約、六批次 A～F 資料結構與介面規劃）並自主定案不改遊戲規則之工程契約 `DEC-64`～`DEC-72`（`TECHNICAL_CONFIRMED / NOT_IMPLEMENTED`）。
  - 建立 [PHASE_1G_DECISION_QUEUE.md](PHASE_1G_DECISION_QUEUE.md)（集中彙整 P0 `Q-P0-01`～`Q-P0-09`、P1 `Q-P1-01`～`Q-P1-06`、P2/P3 `Q-P2-01`～`Q-P3-03`）與 [PHASE_2_IMPLEMENTATION_PLAN.md](PHASE_2_IMPLEMENTATION_PLAN.md)（Phase 2A～2D 及後續 3A～5 依賴與驗收門檻草案）。

---

## 2. 尚待確認之分級待辦清單（已整合至 [PHASE_1G_DECISION_QUEUE.md](PHASE_1G_DECISION_QUEUE.md)）

- **P0（進入核心引擎 `Phase 2A` / `2B` 前必決 — `Q-P0-01` ～ `Q-P0-09`）**：
  - `Q-P0-01`（`TDD-001`, `DC-03`, `BAL-08`～`16`）：DEF 適用魔傷、最低傷害、抗性上下限、穿透與增減傷乘區、取整邊界。
  - `Q-P0-02`（`TDD-001`, `DC-22`, `BAL-13`）：移除通用雙爆後殘留條文與敵方暴擊定義。
  - `Q-P0-03`（`TDD-003`, `DC-20`, `LI-20`, `LI-23`）：招架 vs 夢境、多具名護盾吸收順序、宇宙邊界 vs 樹人鎖血、卜者命債到期致死交互。
  - `Q-P0-04`（`TDD-014`, `BAL-06`, `BAL-07`, `LI-16`, `LI-23`）：固定 Tie-break、多開場優先排序（詩人 vs 織夢）、道具／換裝 AP、額外行動邊界。
  - `Q-P0-05`（`TDD-002`, `007`, `009`, `DC-21`, `LI-17`, `BAL-24`）：全局結算點 7 階段排序與 `sg_cloak` 零傷／全盾／`N=0` 邊界。
  - `Q-P0-06`（`TDD-009`, `BAL-28`, `BAL-29`）：反應佇列順序、死亡後反應存續、反傷防禦與四層防循環硬上限（不截斷多敵燕返）。
  - `Q-P0-07`（`TDD-007`, `003`, `DEC-17`, `LI-06`, `BAL-23`, `25`, `27`）：互斥覆蓋策略、一般 DOT 疊加、探索衰減與 `LI-06`。
  - `Q-P0-08`（`TDD-004`～`006`, `008`, `011`, `015`, `BAL-30`, `31`）：目標提前死亡重選標、仇恨公式與權重合成、吸血多段與角鬥場跨場 Boss 階段。
  - `Q-P0-09`（`PHASE_1_ACCEPTANCE.md` 治理）：解除 Phase 1 結案與 Phase 2 模擬之循環依賴（分離 Gate 1 設計凍結與 Gate 2 模擬驗收）。
- **P1（進入職業模組 `Phase 2C` 與服務層 `Phase 3A` / `3B` 前必決 — `Q-P1-01` ～ `Q-P1-06`）**：
  - `Q-P1-01`（`TDD-010`, `DC-04`, `LI-07`, `LI-19`, `BAL-37`）：固定裝備部位數、47 件槽位表與智／卜舊重複裝疊加去留。
  - `Q-P1-02`（`DC-18`, `DC-05`, `LI-13`～`16`）：武士燕返 `B+R=10` vs `8`、多段招架、刺客匿蹤／裝備邊界、角鬥士與詩人狂亂到期。
  - `Q-P1-03`（`DC-24`, `DC-25`, `LI-19`, `LI-20`, `TDD-019`）：智者三態逆位區間、`sge_induce` 盾吸收、多卜者順序與聖契無敵源選標。
  - `Q-P1-04`（`DC-26`, `DC-27`, `LI-18`, `LI-21`～`23`）：弓箭手陷阱／爆裂箭／清彈、陰陽師 5 符有效上限與狩衣快照、織夢名稱與難度適配、戰士反擊並列與易傷計時。
  - `Q-P1-05`（`TDD-016`, `DC-09`, `DC-10`, `LI-08`～`10`, `BAL-36`, `39`）：死亡房主代理、離線逾時、營地替換資源歸屬、背包滿格與探索陷阱保留。
  - `Q-P1-06`（`TDD-017`, `018`, `DC-11`～`13`）：引擎升級與 7 天舊冒險相容策略、戰中同步寫入 vs 非同步批次、並發領取回饋。
- **P2（`Phase 2D` 平衡模擬驗證 — `PENDING_VALIDATION`）**：`Q-P2-01`（SPD 上下限）、`Q-P2-02`（全 15 職高風險數值清單，見 [BALANCE_PENDING.md](BALANCE_PENDING.md) §十一）、`Q-P2-03`（成長／詞條／敵人與經濟曲線）。
- **P3（前端、演出與後續內容 — `Phase 4+` / `5+`）**：`Q-P3-01`（2 件缺失裝備圖示 `w_armor`, `a_archangel_bow` 與素材壓縮）、`Q-P3-02`（首個冒險篇章與魔狼族長彩蛋）、`Q-P3-03`（多敵燕返演出節奏與 GUI 細稿）。

---

## 3. 下一階段指引（等待使用者決策與授權）

1. 審閱並逐項拍板 [PHASE_1G_DECISION_QUEUE.md](PHASE_1G_DECISION_QUEUE.md) 中的 **P0（`Q-P0-01`～`Q-P0-09`）** 與 **P1（`Q-P1-01`～`Q-P1-06`）**。
2. 確認 [PHASE_1_ACCEPTANCE.md](PHASE_1_ACCEPTANCE.md) 雙關卡放行機制（`Q-P0-09`）並由使用者明確授權後，依 [PHASE_2_IMPLEMENTATION_PLAN.md](PHASE_2_IMPLEMENTATION_PLAN.md) 啟動 **Phase 2A**。
3. **禁止事項**：未經使用者下一次明確授權，不得開始實作核心引擎、職業模組、前端、測試程式、SQL 或安裝 npm 套件，亦不得修改 `archive/v1/` 或原始素材。
