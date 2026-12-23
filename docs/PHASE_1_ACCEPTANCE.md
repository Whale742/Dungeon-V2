# Dungeon Abyss 2.0 — Phase 1 最終驗收準則 (`PHASE_1_ACCEPTANCE.md`)

> **目前專案狀態**：`Phase 1G — Technical Architecture Planned / Pending User Decisions`  
> **實作狀態**：`NOT_IMPLEMENTED`（**15 / 15 職業主要設計、跨職稽核與 Phase 1G 底層架構及六批次引擎契約已規劃完成，但 Phase 1 尚未正式結案**；所有平衡數值處於 `PENDING_VALIDATION`，全部待決遊戲機制與重大取捨已彙整於 [PHASE_1G_DECISION_QUEUE.md](PHASE_1G_DECISION_QUEUE.md) 等待使用者拍板）。  
> **階段管控**：本文件列舉從 Phase 1 正式結案並獲准進入 Phase 2（核心引擎實作）前，必須逐項完成的驗收門檻。**未經使用者明確驗收並授權，嚴禁進入 Phase 2。**

---

## 1. Phase 1F ～ 1G 已完成項目（文件整合、15 職業定案、稽核與技術架構規劃）

- [x] Phase 1A～1E 全部系統決策已整合至 [GDD.md](GDD.md)、[TDD.md](TDD.md) 與 [DECISIONS.md](DECISIONS.md)（`DEC-01` ～ `DEC-43`）。
- [x] Phase 1F.1 核心戰鬥規則（`DEC-44`～`DEC-47`）與第一批 5 職業（刺客、角鬥士、武士、吟遊詩人、觀星者，`DEC-48`～`DEC-52`）完整封存且未被擅自改動。
- [x] **Phase 1F.2 完成其餘 10 職業新版設計整合（`15 / 15`）**：織夢術士、煉金術士、德魯伊、戰士、聖騎士、法師、弓箭手、智者、卜者、陰陽師完整更新至 `docs/roles/{role-id}/`、`DECISIONS.md`（`DEC-53`～`DEC-62`）與 `ROLE_MANIFEST.json`。
- [x] 完成跨職業最終相容性稽核（[ROLE_COMPATIBILITY.md](ROLE_COMPATIBILITY.md)）：全 15 職業基礎屬性與 AP/CD/SPD 總表、傷害與生命保護排序草案、15×11 傷害來源反應矩陣、全 15 職資源生命週期矩陣、12 項時間與行動交互稽核、全 47 件專屬裝備稽核。
- [x] 解決既有主要邏輯與矛盾：`DC-01`（15 職計時）、`DC-02`（15 職 AP 週期）、`DC-06`、`DC-07`、`DC-08`、`DC-14`～`DC-17`、`DC-23`、`LI-01`～`LI-05`、`LI-11`、`LI-12`。
- [x] 建立全 15 職業 Golden Test 驗收規格（`docs/roles/{role-id}/verification-cases.md` 與 [TEST_PLAN.md](TEST_PLAN.md)）與全 15 職業設計層級平衡風險清單（[BALANCE_PENDING.md](BALANCE_PENDING.md) §十一）。
- [x] **Phase 1G 完成底層技術架構與六批次引擎契約規劃**：建立 [TECHNICAL_ARCHITECTURE.md](TECHNICAL_ARCHITECTURE.md)、[PHASE_1G_DECISION_QUEUE.md](PHASE_1G_DECISION_QUEUE.md)、[PHASE_2_IMPLEMENTATION_PLAN.md](PHASE_2_IMPLEMENTATION_PLAN.md)，同步確認使用者技術棧（`DEC-63`）與自主工程契約（`DEC-64`～`DEC-72`，`TECHNICAL_CONFIRMED / NOT_IMPLEMENTED`），並完成全部 19 項有效 TDD（`TDD-012` 保持 `REMOVED`）之狀態盤點。
- [x] `archive/v1/` 唯讀封存與正式目錄無執行碼邊界維持 100% 完整（註：本機檢出之 2 份純文字素材檔存在 Git CRLF/LF 差異，已如實記錄待確認）。

---

## 2. Phase 1 正式結案前必達驗收項目（尚未完成 — 詳見 [PHASE_1G_DECISION_QUEUE.md](PHASE_1G_DECISION_QUEUE.md)）

> **循環依賴解套建議（`Q-P0-09`）**：原 §2.3 要求「在 Phase 1 結案前執行 Phase 2 模擬驗證」，與「Phase 1 結案後始可開工 Phase 2」形成循環依賴。建議由使用者透過 `Q-P0-09` 拍板將驗收拆分為 **Gate 1（設計與契約凍結 → 授權 Phase 2A/2B/2C）** 與 **Gate 2（Phase 2D 實作後平衡模擬驗收 → 授權 Phase 3+）**；在獲准前本文件不自行宣告 Phase 1 結案。

### 2.1 P0 核心引擎前必解跨職／契約決策（`Q-P0-01` ～ `Q-P0-09`）
- [ ] `Q-P0-01`（`TDD-001`, `DC-03`, `BAL-08`～`16`）：DEF 適用魔傷、最低傷害、抗性上下限、穿透與增減傷乘區、取整邊界。
- [ ] `Q-P0-02`（`TDD-001`, `DC-22`, `BAL-13`）：移除通用雙爆（`DEC-44`）後殘留條文與敵方暴擊定義。
- [ ] `Q-P0-03`（`TDD-003`, `DC-20`, `LI-20`, `LI-23`）：武士招架 vs 織夢夢境、多具名護盾池吸收序、宇宙邊界 vs 樹人鎖血與卜者命債到期致死交互。
- [ ] `Q-P0-04`（`TDD-014`, `BAL-06`, `07`, `LI-16`, `23`）：固定 Tie-break、多開場優先排序（詩人 vs 織夢）、道具／換裝 AP 與額外行動邊界。
- [ ] `Q-P0-05`（`TDD-002`, `007`, `009`, `DC-21`, `LI-17`, `BAL-24`）：全局回合結算點 7 階段排序與 `sg_cloak` 段數邊界。
- [ ] `Q-P0-06`（`TDD-009`, `BAL-28`, `29`）：反應佇列排序、死亡後反應存續、反傷防禦規則與四層防循環硬性上限。
- [ ] `Q-P0-07`（`TDD-007`, `003`, `DEC-17`, `LI-06`, `BAL-23`, `25`, `27`）：互斥群組覆蓋策略、一般 DOT 疊加、探索衰減與 `LI-06`。
- [ ] `Q-P0-08`（`TDD-004`～`006`, `008`, `011`, `015`, `BAL-30`, `31`）：目標重選標、仇恨公式與權重合成、吸血多段與角鬥場跨場 Boss 階段。
- [ ] `Q-P0-09`：確認雙關卡放行機制（Gate 1 設計凍結 vs Gate 2 模擬驗收）。

### 2.2 P1 職業模組與服務層實作前必解細部邊界（`Q-P1-01` ～ `Q-P1-06`）
- [ ] `Q-P1-01`（`TDD-010`, `DC-04`, `LI-07`, `LI-19`, `BAL-37`）：通用裝備部位槽數、47 件專屬裝備最終槽位表與智者／卜者舊重複裝疊加去留。
- [ ] `Q-P1-02`（`DC-18`, `DC-05`, `LI-13`～`16`）：武士燕返公式（`B+R=10` vs `8`）、多段招架、刺客匿蹤／裝備邊界、角鬥士與詩人狂亂反噬到期。
- [ ] `Q-P1-03`（`DC-24`, `DC-25`, `LI-19`, `LI-20`, `TDD-019`）：卜者逆位攔截智者三態機率區間、`sge_induce` 盾吸收、多卜者選取與聖契無敵源選標。
- [ ] `Q-P1-04`（`DC-26`, `DC-27`, `LI-18`, `LI-21`～`23`）：弓箭手陷阱／爆裂箭／清彈、陰陽師 5 張有效集合上限與狩衣快照、織夢名稱與難度適配、戰士反擊並列與易傷計時。
- [ ] `Q-P1-05`（`TDD-016`, `DC-09`, `DC-10`, `LI-08`～`10`, `BAL-36`, `39`）：死亡房主代理、離線逾時、營地替換資源歸屬、背包滿格與探索陷阱去留。
- [ ] `Q-P1-06`（`TDD-017`, `018`, `DC-11`～`13`）：後端引擎升級與 7 天舊冒險相容策略、戰中同步寫入 vs 非同步批次、並發領取回饋。

### 2.3 P2 實作後平衡模擬與最終放行（建議歸屬 Gate 2 — `Phase 2D`）
- [ ] 於 Phase 2A～2C 核心引擎與 15 職業原型完成後，依 [TEST_PLAN.md](TEST_PLAN.md) §4 標準化數值矩陣與 [BALANCE_PENDING.md](BALANCE_PENDING.md) §十一高風險清單執行 15 職業平衡模擬驗證（`Q-P2-01`～`Q-P2-03`）。
- [ ] 使用者明確宣告設計驗收通過並授權啟動 [PHASE_2_IMPLEMENTATION_PLAN.md](PHASE_2_IMPLEMENTATION_PLAN.md) 指定階段。
