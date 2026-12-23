# Dungeon Abyss 2.0 — 專案索引 (`PROJECT_INDEX.md`)

> **目前階段**：`Phase 1G — Technical Architecture Planned / Pending User Decisions`（**15 / 15 職業主要設計已整合，Phase 1G 底層架構、六批次技術契約、待決策包與 Phase 2 規劃草案已完成**，遊戲數值維持 `PENDING_VALIDATION`）。  
> **實作狀態**：`NOT_IMPLEMENTED`（尚未開始任何正式核心引擎、職業模組、前端、GUI、測試程式或資料庫實作）。

---

## 1. 頂層目錄與責任邊界

| 路徑 | 責任說明 | 目前狀態 |
|---|---|---|
| `server/engine/` | 通用核心遊戲引擎（數值、戰鬥、行動、實體、狀態、背包、經濟、事件、隨機數、冒險） | 目錄與責任邊界已建（`NOT_IMPLEMENTED`） |
| `server/modules/roles/{role-id}/` | 15 個獨立職業後端模組 | 目錄與責任 `README.md` 已建（`NOT_IMPLEMENTED`） |
| `server/modules/{enemies,equipment,consumables,dungeon,events}/` | 非職業遊戲內容模組 | 目錄保留（`PENDING_DESIGN`） |
| `server/services/` | 房間單寫者佇列、匿名控制權、多人同步、持久化與內容版本服務 | 契約已規劃（`NOT_IMPLEMENTED`） |
| `server/transport/`（規劃） | Express HTTP 與 Socket.IO 輸入輸出與 Schema 驗證（不含遊戲邏輯） | Phase 1G 建議新增（`NOT_IMPLEMENTED`） |
| `server/studio/` | 獨立管理控制台 API、資料沙箱驗證與版本發布 | 契約已規劃（`NOT_IMPLEMENTED`） |
| `shared/` | 前後端共用 Protocol、Schema、命名空間識別碼與錯誤碼 | 契約已規劃（`NOT_IMPLEMENTED`） |
| `public/pages/` | 正式頁面與 Studio 頁面入口 | 目錄保留（`NOT_IMPLEMENTED`） |
| `public/js/` | 前端模組（`core/`, `network/`, `stores/`, `scenes/`, `gui/`, `presentation/`, `audio/`, `studio/`, `dev/`） | 目錄保留（`NOT_IMPLEMENTED`） |
| `public/css/` | 前端樣式（`foundation/`, `gui/`, `scenes/`, `presentation/`, `layouts/`, `studio/`） | 目錄保留（`NOT_IMPLEMENTED`） |
| `public/assets/` | 已封存且去重之職業美術、特效、裝備圖示、狀態圖示與音效（227 檔，124.22 MB） | **已完成封存與雜湊驗證** |
| `archive/v1/` | 與正式執行環境完全隔離之 V1 唯讀歷史參考區 | **已封存且不可修改** |
| `supabase/migrations/` | 未來資料庫遷移保留目錄 | 目錄保留（`NOT_IMPLEMENTED`） |
| `scripts/` | 靜態完整性驗證腳本（`verify-phase0-archive.mjs`） | 驗證工具已建 |
| `tests/` | 未來 V2 自動化測試目錄 | 目錄保留（`NOT_IMPLEMENTED`） |
| `docs/` | Phase 1F.2 完整設計文件、決策（`DEC-01`～`DEC-62`）、15 職業規格與最終相容性稽核矩陣 | **已完成 15/15 職業整合與跨職稽核** |

---

## 2. 核心規格文件索引

- [README.md](../README.md) — 專案總覽與目前開發階段
- [AGENTS.md](../AGENTS.md) — AI Agent 與工程師開發規範
- [docs/HANDOFF.md](HANDOFF.md) — **當前進度交接、分級待確認問題與下一階段指引**
- [docs/GDD.md](GDD.md) — 遊戲設計文件（Phase 1A～1F.2 完整遊戲主循環與 15 職業總表）
- [docs/TDD.md](TDD.md) — 技術架構、共通戰鬥／持久化契約與 `Pending Technical Design Decisions`（`TDD-001` ～ `TDD-020`，`TDD-012` 移除）
- [docs/TECHNICAL_ARCHITECTURE.md](TECHNICAL_ARCHITECTURE.md) — **Phase 1G 底層技術架構、模組依賴圖、單次行動資料流與六批次（A～F）引擎契約及資料結構示例**
- [docs/PHASE_1G_DECISION_QUEUE.md](PHASE_1G_DECISION_QUEUE.md) — **Phase 1G 待使用者拍板決策包（`Q-P0-01`～`Q-P0-09`、`Q-P1-01`～`Q-P1-06`、`Q-P2/P3`）**
- [docs/PHASE_2_IMPLEMENTATION_PLAN.md](PHASE_2_IMPLEMENTATION_PLAN.md) — **Phase 2A～2D 及後續 3A～5 實作順序、前置決策與驗收門檻草案（未授權實作）**
- [docs/DECISIONS.md](DECISIONS.md) — 完整決策紀錄（`DEC-01` ～ `DEC-72`，含使用者確認技術棧與工程契約）
- [docs/ROLE_COMPATIBILITY.md](ROLE_COMPATIBILITY.md) — **全 15 職業總表、傷害／生命保護排序草案、傷害來源反應矩陣、資源生命週期矩陣、12 項時間稽核與 47 件裝備稽核**
- [docs/DESIGN_CONFLICTS.md](DESIGN_CONFLICTS.md) — 跨系統設計矛盾與 V1 差異清單（`DC-01` ～ `DC-27`）
- [docs/LOGIC_ISSUES.md](LOGIC_ISSUES.md) — 尚待確認之實際遊戲邏輯議題（`LI-01` ～ `LI-23`）
- [docs/BALANCE_PENDING.md](BALANCE_PENDING.md) — 9 批次待定數值、公式與全 15 職業設計層級平衡風險清單（`BAL-01` ～ `BAL-49`）
- [docs/PHASE_1_ACCEPTANCE.md](PHASE_1_ACCEPTANCE.md) — Phase 1 最終驗收門檻清單
- [docs/TEST_PLAN.md](TEST_PLAN.md) — 新版全 15 職業 Golden Test 與模擬驗證策略規格（無實作碼）
- [docs/KNOWN_ISSUES.md](KNOWN_ISSUES.md) — Phase 0 原始稽核問題追溯與最終狀態對照表
- [docs/DEPENDENCIES.md](DEPENDENCIES.md) — 15 職業跨系統引擎依賴清單
- [docs/MIGRATION_SCOPE.md](MIGRATION_SCOPE.md) — 保留、排除、移除與延後清單
- [docs/MISSING_ASSETS.md](MISSING_ASSETS.md) — 缺失、去重與待最佳化素材清單
- [docs/ROLE_MANIFEST.json](ROLE_MANIFEST.json) — Phase 1F.2 新版 15 職業與正式技能索引
- [docs/presentations/SHARED_PRESENTATION.md](presentations/SHARED_PRESENTATION.md) — 共用演出系統與音效參考
- [docs/gui/README.md](gui/README.md) — GUI System 邊界規劃

---

## 3. 15 職業規格目錄索引（`15 / 15` 主要設計定案 — `PENDING_VALIDATION / NOT_IMPLEMENTED`）

| 職業 | Module ID | 規格入口 | 新版設計狀態（Phase 1F.2） | 隊長技狀態 |
|---|---|---|---|---|
| 戰士 | `warrior` | [docs/roles/warrior/overview.md](roles/warrior/overview.md) | 主要設計已確認，待驗收（`DEC-56`） | `REMOVED` |
| 法師 | `mage` | [docs/roles/mage/overview.md](roles/mage/overview.md) | 主要設計已確認，待驗收（`DEC-58`） | `REMOVED` |
| 弓箭手 | `archer` | [docs/roles/archer/overview.md](roles/archer/overview.md) | 主要設計已確認，待驗收（`DEC-59`） | `REMOVED` |
| 刺客 | `assassin` | [docs/roles/assassin/overview.md](roles/assassin/overview.md) | 主要設計已確認，待驗收（`DEC-48`） | `REMOVED` |
| 吟遊詩人 | `bard` | [docs/roles/bard/overview.md](roles/bard/overview.md) | 主要設計已確認，待驗收（`DEC-51`） | `REMOVED` |
| 煉金術士 | `alchemist` | [docs/roles/alchemist/overview.md](roles/alchemist/overview.md) | 主要設計已確認，待驗收（`DEC-54`） | `REMOVED` |
| 德魯伊 | `druid` | [docs/roles/druid/overview.md](roles/druid/overview.md) | 主要設計已確認，待驗收（`DEC-55`） | `REMOVED` |
| 聖騎士 | `paladin` | [docs/roles/paladin/overview.md](roles/paladin/overview.md) | 主要設計已確認，待驗收（`DEC-57`） | `REMOVED` |
| 角鬥士 | `gladiator` | [docs/roles/gladiator/overview.md](roles/gladiator/overview.md) | 主要設計已確認，待驗收（`DEC-49`） | `REMOVED` |
| 觀星者 | `stargazer` | [docs/roles/stargazer/overview.md](roles/stargazer/overview.md) | 主要設計已確認，待驗收（`DEC-52`） | `REMOVED` |
| 織夢術士 | `dreamweaver` | [docs/roles/dreamweaver/overview.md](roles/dreamweaver/overview.md) | 主要設計已確認，待驗收（`DEC-53`） | `REMOVED` |
| 武士 | `samurai` | [docs/roles/samurai/overview.md](roles/samurai/overview.md) | 主要設計已確認，待驗收（`DEC-50`） | `REMOVED` |
| 智者 | `sage` | [docs/roles/sage/overview.md](roles/sage/overview.md) | 主要設計已確認，待驗收（`DEC-60`） | `REMOVED` |
| 卜者 | `augur` | [docs/roles/augur/overview.md](roles/augur/overview.md) | 主要設計已確認，待驗收（`DEC-61`） | `REMOVED` |
| 陰陽師 | `onmyoji` | [docs/roles/onmyoji/overview.md](roles/onmyoji/overview.md) | 主要設計已確認，待驗收（`DEC-62`） | `REMOVED` |
