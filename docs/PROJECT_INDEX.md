# Dungeon Abyss 2.0 — 專案索引 (`PROJECT_INDEX.md`)

> **目前階段**：`Phase 1F.1 — Core Combat Decisions & First Five Role Designs Consolidated`（核心戰鬥系統決策與第一批 5 個職業新版設計封存完成：`5 / 15`；下一個預計討論職業為織夢術士）。  
> **實作狀態**：`NOT_IMPLEMENTED`（尚未開始任何正式核心引擎、職業模組、前端、GUI、測試程式或資料庫實作）。

---

## 1. 頂層目錄與責任邊界

| 路徑 | 責任說明 | 目前狀態 |
|---|---|---|
| `server/engine/` | 通用核心遊戲引擎（數值、戰鬥、行動、實體、狀態、背包、經濟、事件、隨機數、冒險） | 目錄與責任邊界已建（`NOT_IMPLEMENTED`） |
| `server/modules/roles/{role-id}/` | 15 個獨立職業後端模組 | 目錄與責任 `README.md` 已建（`NOT_IMPLEMENTED`） |
| `server/modules/{enemies,equipment,consumables,dungeon,events}/` | 非職業遊戲內容模組 | 目錄保留（`PENDING_DESIGN`） |
| `server/services/` | 身分、多人、持久化、生涯與內容發布服務 | 目錄保留（`PENDING_DESIGN`） |
| `server/studio/` | Text/Asset Studio API、發布與驗證 | 目錄保留（`PENDING_DESIGN`） |
| `shared/` | 前後端共用協定、Schema 與語意識別碼 | 目錄保留（`PENDING_DESIGN`） |
| `public/pages/` | 正式頁面與 Studio 頁面入口 | 目錄保留（`NOT_IMPLEMENTED`） |
| `public/js/` | 前端模組（`core/`, `network/`, `stores/`, `scenes/`, `gui/`, `presentation/`, `audio/`, `studio/`, `dev/`） | 目錄保留（`NOT_IMPLEMENTED`） |
| `public/css/` | 前端樣式（`foundation/`, `gui/`, `scenes/`, `presentation/`, `layouts/`, `studio/`） | 目錄保留（`NOT_IMPLEMENTED`） |
| `public/assets/` | 已封存且去重之職業美術、特效、裝備圖示、狀態圖示與音效（227 檔，124.22 MB） | **已完成封存與雜湊驗證** |
| `archive/v1/` | 與正式執行環境完全隔離之 V1 唯讀歷史參考區 | **已封存且不可修改** |
| `supabase/migrations/` | 未來資料庫遷移保留目錄 | 目錄保留（`NOT_IMPLEMENTED`） |
| `scripts/` | 靜態完整性驗證腳本（`verify-phase0-archive.mjs`） | 驗證工具已建 |
| `tests/` | 未來 V2 自動化測試目錄 | 目錄保留（`NOT_IMPLEMENTED`） |
| `docs/` | Phase 1F 完整設計文件、決策、15 職業規格與相容性稽核、矛盾與待定數值清單 | **已完成 Phase 1F 整合與稽核** |

---

## 2. 核心規格文件索引

- [README.md](../README.md) — 專案總覽與目前開發階段
- [AGENTS.md](../AGENTS.md) — AI Agent 與工程師開發規範
- [docs/HANDOFF.md](HANDOFF.md) — **當前進度交接、未確認議題與下輪討論順序**
- [docs/GDD.md](GDD.md) — 遊戲設計文件（Phase 1A～1E 完整遊戲主循環與系統規格）
- [docs/TDD.md](TDD.md) — 技術架構、共通戰鬥／持久化契約與 `Pending Technical Design Decisions`（`TDD-001` ～ `TDD-020`）
- [docs/DECISIONS.md](DECISIONS.md) — 完整決策紀錄（`DEC-01` ～ `DEC-52`）
- [docs/ROLE_COMPATIBILITY.md](ROLE_COMPATIBILITY.md) — **全部 15 個職業之 Phase 1F.1 相容性稽核與 14 項跨職交互矩陣**
- [docs/DESIGN_CONFLICTS.md](DESIGN_CONFLICTS.md) — 跨系統設計矛盾與公式核對差異清單（`DC-01` ～ `DC-23`）
- [docs/LOGIC_ISSUES.md](LOGIC_ISSUES.md) — 尚待確認之實際遊戲邏輯議題（`LI-01` ～ `LI-17`，`LI-03`/`LI-11` 已解決）
- [docs/BALANCE_PENDING.md](BALANCE_PENDING.md) — 9 批次待定數值、公式與平衡清單（`BAL-01` ～ `BAL-49`）
- [docs/PHASE_1_ACCEPTANCE.md](PHASE_1_ACCEPTANCE.md) — Phase 1 最終驗收項目清單
- [docs/TEST_PLAN.md](TEST_PLAN.md) — 新版測試與驗收策略規格（無實作碼）
- [docs/KNOWN_ISSUES.md](KNOWN_ISSUES.md) — Phase 0 原始稽核問題追溯與最終狀態對照表
- [docs/DEPENDENCIES.md](DEPENDENCIES.md) — 職業跨系統依賴清單
- [docs/MIGRATION_SCOPE.md](MIGRATION_SCOPE.md) — 保留、排除、移除與延後清單
- [docs/MISSING_ASSETS.md](MISSING_ASSETS.md) — 缺失、去重與待最佳化素材清單
- [docs/ROLE_MANIFEST.json](ROLE_MANIFEST.json) — Phase 0.5 新版 15 職業與正式技能索引（與已移除歷史技能分離）
- [docs/presentations/SHARED_PRESENTATION.md](presentations/SHARED_PRESENTATION.md) — 共用演出系統與音效參考
- [docs/gui/README.md](gui/README.md) — GUI System 邊界規劃
- [archive/v1/provenance/PROVENANCE.md](../archive/v1/provenance/PROVENANCE.md) — V1 來源版本追溯（唯讀）
- [archive/v1/provenance/SOURCE_MAP.md](../archive/v1/provenance/SOURCE_MAP.md) — V1 程式碼行號對照表（唯讀）
- [archive/v1/manifests/ROLE_MANIFEST.json](../archive/v1/manifests/ROLE_MANIFEST.json) — V1 歷史職業索引快照（唯讀）
- [archive/v1/manifests/ASSET_MANIFEST.json](../archive/v1/manifests/ASSET_MANIFEST.json) — 227 項素材 SHA-256 完整性索引（唯讀）

---

## 3. 15 職業規格目錄索引

| 職業 | Module ID | 規格入口 | 新版設計狀態（Phase 1F.1） | 隊長技狀態 |
|---|---|---|---|---|
| 戰士 | `warrior` | [docs/roles/warrior/overview.md](roles/warrior/overview.md) | 尚未進入新版討論 | `REMOVED` |
| 法師 | `mage` | [docs/roles/mage/overview.md](roles/mage/overview.md) | 尚未進入新版討論 | `REMOVED` |
| 弓箭手 | `archer` | [docs/roles/archer/overview.md](roles/archer/overview.md) | 尚未進入新版討論 | `REMOVED` |
| **刺客** | `assassin` | [docs/roles/assassin/overview.md](roles/assassin/overview.md) | **主要設計已確認，待驗收**（`DEC-48`） | `REMOVED` |
| **吟遊詩人** | `bard` | [docs/roles/bard/overview.md](roles/bard/overview.md) | **主要設計已確認，待驗收**（`DEC-51`） | `REMOVED` |
| 鍊金術士 | `alchemist` | [docs/roles/alchemist/overview.md](roles/alchemist/overview.md) | 尚未進入新版討論 | `REMOVED` |
| 德魯伊 | `druid` | [docs/roles/druid/overview.md](roles/druid/overview.md) | 尚未進入新版討論 | `REMOVED` |
| 聖騎士 | `paladin` | [docs/roles/paladin/overview.md](roles/paladin/overview.md) | 尚未進入新版討論 | `REMOVED` |
| **角鬥士** | `gladiator` | [docs/roles/gladiator/overview.md](roles/gladiator/overview.md) | **主要設計已確認，待驗收**（`DEC-49`） | `REMOVED` |
| **觀星者** | `stargazer` | [docs/roles/stargazer/overview.md](roles/stargazer/overview.md) | **主要設計已確認，待驗收**（`DEC-52`） | `REMOVED` |
| 織夢術士 | `dreamweaver` | [docs/roles/dreamweaver/overview.md](roles/dreamweaver/overview.md) | **下一個預計討論職業** | `REMOVED` |
| **武士** | `samurai` | [docs/roles/samurai/overview.md](roles/samurai/overview.md) | **主要設計已確認，待驗收**（`DEC-50`） | `REMOVED` |
| 智者 | `sage` | [docs/roles/sage/overview.md](roles/sage/overview.md) | 尚未進入新版討論 | `REMOVED` |
| 卜者 | `augur` | [docs/roles/augur/overview.md](roles/augur/overview.md) | 尚未進入新版討論 | `REMOVED` |
| 陰陽師 | `onmyoji` | [docs/roles/onmyoji/overview.md](roles/onmyoji/overview.md) | 尚未進入新版討論 | `REMOVED` |
