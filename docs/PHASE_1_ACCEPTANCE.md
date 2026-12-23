# Dungeon Abyss 2.0 — Phase 1 最終驗收準則 (`PHASE_1_ACCEPTANCE.md`)

> **目前專案狀態**：`Phase 1F.2 — All 15 Role Designs Integrated & Cross-Role Compatibility Audit Completed`  
> **實作狀態**：`NOT_IMPLEMENTED`（**15 / 15 職業主要設計均已整合完成，但 Phase 1 尚未最終結案**；所有平衡數值均處於 `PENDING_VALIDATION`，核心引擎技術契約 `TDD-001`～`TDD-020` 與跨職細部邊界仍待最終拍板）。  
> **階段管控**：本文件列舉從 Phase 1 正式結案並獲准進入 Phase 2（核心引擎實作）前，必須逐項完成的驗收門檻。**未經使用者明確驗收並授權，嚴禁進入 Phase 2。**

---

## 1. Phase 1F ～ 1F.2 已完成項目（文件整合、15 職業定案與最終相容性稽核）

- [x] Phase 1A～1E 全部系統決策已整合至 [GDD.md](GDD.md)、[TDD.md](TDD.md) 與 [DECISIONS.md](DECISIONS.md)（`DEC-01` ～ `DEC-43`）。
- [x] Phase 1F.1 核心戰鬥規則（`DEC-44`～`DEC-47`）與第一批 5 職業（刺客、角鬥士、武士、吟遊詩人、觀星者，`DEC-48`～`DEC-52`）完整封存且未被擅自改動。
- [x] **Phase 1F.2 完成其餘 10 職業新版設計整合（`15 / 15`）**：織夢術士、煉金術士、德魯伊、戰士、聖騎士、法師、弓箭手、智者、卜者、陰陽師完整更新至 `docs/roles/{role-id}/`、`DECISIONS.md`（`DEC-53`～`DEC-62`）與 `ROLE_MANIFEST.json`。
- [x] 完成跨職業最終相容性稽核（[ROLE_COMPATIBILITY.md](ROLE_COMPATIBILITY.md)）：全 15 職業基礎屬性與 AP/CD/SPD 總表、傷害與生命保護排序草案、15×11 傷害來源反應矩陣、全 15 職資源生命週期矩陣、12 項時間與行動交互稽核、全 47 件專屬裝備稽核。
- [x] 解決既有主要邏輯與矛盾：`DC-01`（15 職計時）、`DC-02`（15 職 AP 週期）、`DC-06`、`DC-07`、`DC-08`、`DC-14`～`DC-17`、`DC-23`、`LI-01`～`LI-05`、`LI-11`、`LI-12`。
- [x] 建立全 15 職業 Golden Test 驗收規格（`docs/roles/{role-id}/verification-cases.md` 與 [TEST_PLAN.md](TEST_PLAN.md)）與全 15 職業設計層級平衡風險清單（[BALANCE_PENDING.md](BALANCE_PENDING.md) §十一）。
- [x] `archive/v1/` 唯讀封存、227 項素材雜湊與正式目錄無執行碼邊界維持 100% 完整。

---

## 2. Phase 1 正式結案前必達驗收項目（尚未完成 — 待逐項確認）

### 2.1 P0 核心引擎前必解跨職／契約議題（[DESIGN_CONFLICTS.md](DESIGN_CONFLICTS.md) & [TDD.md](TDD.md)）
- [ ] `DC-20`：傷害與特殊生命保護優先序定案（武士招架 vs 織夢夢境；宇宙邊界 vs 樹人鎖血 vs 卜者命債到期致死）。
- [ ] `DC-21`：多全局回合結算點觸發優先順序（`b_robe`、戰士反擊、武士反擊、`sg_cloak`、DOT/HOT、狂亂反噬）與 `sg_cloak` 段數邊界（`LI-17`）。
- [ ] `DC-22`：`DEC-44` 移除通用雙爆後，同步清理／確認 TDD 殘留通用暴擊與敵方暴擊定義。
- [ ] `TDD-001` ～ `TDD-020`（不含已移除 `TDD-012`）核心技術契約與技術棧選型（`TDD-020`）最終確認（含統一取整邊界、DEF 適用魔傷與否、多具名護盾池吸收順序、多開場優先排序與固定 Tie-break）。

### 2.2 P1 職業實作前必解細部邊界（[LOGIC_ISSUES.md](LOGIC_ISSUES.md) & [DESIGN_CONFLICTS.md](DESIGN_CONFLICTS.md)）
- [ ] `DC-04`：通用裝備確切部位槽數與 47 件專屬裝備最終部位定案（含智者／卜者舊重複裝備疊加去留）。
- [ ] `DC-18`：武士燕返有殘心段公式核對確認（V1 加算 `B+R=10` vs 簡寫 `8`）。
- [ ] `DC-24`～`DC-27`：卜者逆位攔截智者三態機率區間分配、`sge_induce` 盾吸收確認、陰陽師新貼符超過 5 張有效集合邊界、織夢虛假夢境命名與 V2 難度倍率掛載。
- [ ] `LI-06`～`LI-10`、`LI-13`～`LI-23` 細部職業與系統邊界確認。
- [ ] `DC-09`～`DC-13`：死亡房主代理、營地替換資源、雲端版本升級相容、Event Log 重演冪等與隊伍背包並發鎖。

### 2.3 P2 平衡模擬與最終放行
- [ ] 於 Phase 2 核心引擎原型完成後，依 [TEST_PLAN.md](TEST_PLAN.md) §4 標準化數值矩陣與 [BALANCE_PENDING.md](BALANCE_PENDING.md) §十一高風險清單執行 15 職業平衡模擬驗證。
- [ ] 使用者明確宣告 Phase 1 驗收通過並授權啟動 Phase 2。
