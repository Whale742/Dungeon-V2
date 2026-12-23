# Dungeon Abyss 2.0 — Phase 1 最終驗收準則 (`PHASE_1_ACCEPTANCE.md`)

> **目前專案狀態**：`Phase 1F.1 — Core Combat Decisions & First Five Role Designs Consolidated`  
> **實作狀態**：`NOT_IMPLEMENTED`（**Phase 1 與 Phase 1F 尚未全部完成**；目前僅完成第一批 5 個職業設計封存 `5 / 15`）  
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

## 1.5 Phase 1F.1 本次階段性封存已完成項目（`5 / 15` 職業）

- [x] 核心戰鬥規則定案並同步至 `GDD.md`、`TDD.md`、`DECISIONS.md`（`DEC-44` ～ `DEC-47`）：移除通用雙爆、SPD／CTB／AP 延遲與雙軌回合、基礎 AP 3 與個人回合冷卻、全面移除超量治療轉盾。
- [x] 第一批五個職業（刺客、角鬥士、武士、吟遊詩人、觀星者）新版規格完整封存至 `docs/roles/{role-id}/`、`DECISIONS.md`（`DEC-48` ～ `DEC-52`）與 `ROLE_MANIFEST.json`（均標記 `CONFIRMED / PENDING_VALIDATION / NOT_IMPLEMENTED`）。
- [x] 已解決 `DC-06`（超量轉盾）、`DC-08`（角鬥場／刺客／復活雙暈）、`DC-14`/`LI-11`（`b_frenzy` 公式）與 `LI-03`（`s_boots`），並記錄新增矛盾 `DC-18`～`DC-23` 與細部邏輯邊界 `LI-13`～`LI-17`。
- [x] 建立第一批五職業正式測試規劃與標準化數值驗收矩陣（[TEST_PLAN.md](TEST_PLAN.md)），以及 14 項跨職業相容性稽核（[ROLE_COMPATIBILITY.md](ROLE_COMPATIBILITY.md)）。

---

## 2. Phase 1 正式結案前必達驗收項目（尚未完成 — 待逐項討論拍板）

### 2.1 阻礙核心規格定案之矛盾拍板（[DESIGN_CONFLICTS.md](DESIGN_CONFLICTS.md)）
- [ ] `DC-01` ～ `DC-05`（`PARTIALLY_RESOLVED`）：完成其餘 10 職業之 CTB 計時、AP 週期、通用多段扣防（弓箭手／智者）、全 47 件專屬裝備部位映射與戰中換裝安全規則、`paladin_basic` 與鍊金反噬跨戰邊界。
- [x] `DC-06`、`DC-08`、`DC-14`：已於 Phase 1F.1 正式解決（`DEC-47`, `DEC-48`, `DEC-49`, `DEC-51`）。
- [ ] `DC-07`、`DC-09` ～ `DC-13`、`DC-15` ～ `DC-17`：德魯伊召喚物、死亡房主代理、營地替換資源、雲端版本與崩潰重演、並發鎖定，以及陰陽師 3 項 V1 程式碼／文件差異定案。
- [ ] `DC-18` ～ `DC-23`（Phase 1F.1 新增）：武士燕返公式核對（`B+R=10` vs `8`）、`b_buff`+`sg_clock` 連環重置壓力、特殊生命保護優先序、`sg_cloak` 段數邊界與多全局結算排序、通用暴擊移除後 TDD 殘留同步、織夢／智者／卜者跨職相容定案。

### 2.2 待確認邏輯議題與其餘 10 職業設計（[LOGIC_ISSUES.md](LOGIC_ISSUES.md)）
- [ ] 完成其餘 **10 / 15 職業** 新版設計（下一位：**織夢術士 `dreamweaver`**，續接智者、卜者及其他 7 職）。
- [ ] `LI-01`、`LI-02`、`LI-04` ～ `LI-10`、`LI-12` 及 Phase 1F.1 新增 `LI-13` ～ `LI-17` 定案（`LI-03`、`LI-11` 已解決）。

### 2.3 核心數值與技術契約拍板
- [ ] [BALANCE_PENDING.md](BALANCE_PENDING.md) 第一批至第六批（時間／AP、攻防結算、15 職業 SPD/AP/回合對照、狀態反應上限、仇恨與召喚物、成長與裝備部位）完成定案；第七至九批至少確立框架與首個冒險篇章基準。
- [ ] [TDD.md](TDD.md) `TDD-001` ～ `TDD-020`（不含已移除 `TDD-012`）核心契約與技術棧選型（`TDD-020`）完成確認。
- [ ] 使用者明確宣告 Phase 1 驗收通過並授權啟動 Phase 2。
