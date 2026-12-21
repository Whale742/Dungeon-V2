# Dungeon Abyss 2.0 — Phase 1 最終驗收準則 (`PHASE_1_ACCEPTANCE.md`)

> **目前專案狀態**：`Phase 1F — Design Documentation & Role Compatibility Audit Completed, Awaiting User Decisions`  
> **實作狀態**：`NOT_IMPLEMENTED`  
> **階段管控**：本文件列舉從 Phase 1 正式結案並獲准進入 Phase 2（核心引擎實作）前，必須逐項完成的驗收門檻。**未經使用者明確驗收並授權，嚴禁進入 Phase 2。**

---

## 1. Phase 1F 本次已完成項目（文件整合與稽核）

- [x] Phase 1A～1E 全部系統決策已整合至 [GDD.md](GDD.md)、[TDD.md](TDD.md) 與 [DECISIONS.md](DECISIONS.md)（`DEC-21` ～ `DEC-43`，完整保留 `DEC-01` ～ `DEC-20`）。
- [x] 跨系統設計矛盾已盤點並收錄於 [DESIGN_CONFLICTS.md](DESIGN_CONFLICTS.md)（`DC-01` ～ `DC-17`）。
- [x] 全部 15 個職業已逐一比對 V1 原始程式碼與 Phase 1 新規則，完成 [ROLE_COMPATIBILITY.md](ROLE_COMPATIBILITY.md)。
- [x] 9 批次待定數值與公式已依相依順序收錄於 [BALANCE_PENDING.md](BALANCE_PENDING.md)（`BAL-01` ～ `BAL-49`）。
- [x] 新版測試與驗收策略已建立於 [TEST_PLAN.md](TEST_PLAN.md)（無實作程式碼）。
- [x] [LOGIC_ISSUES.md](LOGIC_ISSUES.md)、[PROJECT_INDEX.md](PROJECT_INDEX.md)、[HANDOFF.md](HANDOFF.md) 與 [README.md](../README.md) 已同步。
- [x] `archive/v1/` 唯讀封存與正式目錄無執行碼邊界維持 100% 完整。

---

## 2. Phase 1 正式結案前必達驗收項目（尚未完成 — 待逐項討論拍板）

### 2.1 阻礙核心規格定案之矛盾拍板（[DESIGN_CONFLICTS.md](DESIGN_CONFLICTS.md)）
- [ ] `DC-01`：CTB 雙軌回合（Global Round vs Personal Turn）與各類狀態／冷卻／優先級替換規則定案。
- [ ] `DC-02`：AP 單回合多行動與職業核心週期（智者 2 回合、重弩、0 CD 技）交互規則定案。
- [ ] `DC-03`：固定扣除 `DEF` 對多段攻擊（武士燕返、弓箭手箭雨）與均分傷害（智者方程）之處理規則定案。
- [ ] `DC-04`：固定裝備部位數、47 件專屬裝備部位映射、原疊裝裝備調整、戰中換裝冷卻與 `maxHp` 安全規則定案。
- [ ] `DC-05` ～ `DC-08`：跨戰鬥保留 vs 戰中限定效果（`paladin_basic`/`boundary`）、職業資源 vs 狀態分類、溢出治療轉盾白名單、德魯伊召喚物獨立 CTB、角鬥場／刺客隱身／復活暈眩定案。
- [ ] `DC-09` ～ `DC-13`：死亡房主代理權限、營地替換資源歸屬、雲端版本鎖定與引擎相容、Event Log 崩潰恢復與並發領取鎖定定案。
- [ ] `DC-14` ～ `DC-17`：4 項「V1 程式碼 vs Phase 0.5 文件」數值差異（`b_frenzy`、`onm_talisman`、`onm_detonate` CD、陰陽師三件專屬裝）由使用者裁決並同步修正。

### 2.2 待確認邏輯議題結清（[LOGIC_ISSUES.md](LOGIC_ISSUES.md)）
- [ ] `LI-01` ～ `LI-04`：鍊金普攻中毒、荊棘重盾、赫米斯之靴、解題範本最終定案並同步至 `docs/roles/` 與 `docs/ROLE_MANIFEST.json`。
- [ ] `LI-05` ～ `LI-12`：聖騎士嘲諷、開戰護盾／每回合回復、舊通用裝去留、原玩家重選與替換資源、滿包處理、陷阱遭遇去留定案。

### 2.3 核心數值與技術契約拍板
- [ ] [BALANCE_PENDING.md](BALANCE_PENDING.md) 第一批至第六批（時間／AP、攻防結算、15 職業 SPD/AP/回合對照、狀態反應上限、仇恨與召喚物、成長與裝備部位）完成定案；第七至九批至少確立框架與首個冒險篇章基準。
- [ ] [TDD.md](TDD.md) `TDD-001` ～ `TDD-020`（不含已移除 `TDD-012`）核心契約與技術棧選型（`TDD-020`）完成確認。
- [ ] 使用者明確宣告 Phase 1 驗收通過並授權啟動 Phase 2。
