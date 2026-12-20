# Dungeon Abyss 2.0 — 專案索引 (`PROJECT_INDEX.md`)

> **目前階段**：Phase 0（職業資產封存與新專案初始化已完成，等待驗收進入 Phase 1）。

---

## 1. 頂層目錄與責任邊界

| 路徑 | 責任說明 | Phase 0 狀態 |
|---|---|---|
| `server/engine/` | 通用核心遊戲引擎（數值、戰鬥、行動、實體、狀態、背包、經濟、事件、隨機數、冒險） | 目錄與責任邊界已建（未實作） |
| `server/modules/roles/{role-id}/` | 15 個獨立職業後端模組 | 目錄與責任 `README.md` 已建（未實作） |
| `server/modules/{enemies,equipment,consumables,dungeon,events}/` | 非職業遊戲內容模組 | 目錄保留（待討論） |
| `server/services/` | 身分、多人、持久化、生涯與內容發布服務 | 目錄保留（待討論） |
| `server/studio/` | Text/Asset Studio API、發布與驗證 | 目錄保留（待討論） |
| `shared/` | 前後端共用協定、Schema 與語意識別碼 | 目錄保留（待討論） |
| `public/pages/` | 正式頁面與 Studio 頁面入口 | 目錄保留（嚴禁提前建立畫面） |
| `public/js/` | 前端模組（`core/`, `network/`, `stores/`, `scenes/`, `gui/`, `presentation/`, `audio/`, `studio/`, `dev/`） | 目錄與責任邊界已建（未實作） |
| `public/css/` | 前端樣式（`foundation/`, `gui/`, `scenes/`, `presentation/`, `layouts/`, `studio/`） | 目錄與責任邊界已建（未實作） |
| `public/assets/` | 已封存且去重之職業美術、特效、裝備圖示、狀態圖示與音效（227 檔，124.22 MB） | **已完成封存與雜湊驗證** |
| `archive/v1/` | 與正式執行環境完全隔離之 V1 參考原始碼、演出、原型、測試與清單 | **已完成封存（嚴禁正式匯入）** |
| `supabase/migrations/` | 未來資料庫遷移保留目錄 | 目錄保留（未建立雲端專案） |
| `scripts/` | 靜態驗證與工具腳本（含 `verify-phase0-archive.mjs`） | Phase 0 驗證腳本已建 |
| `tests/` | 未來 V2 自動化測試目錄 | 目錄保留（未實作） |
| `docs/` | 專案規格、15 職業完整封存文件、依賴、決策與問題清單 | **已完成 Phase 0 全套文件** |

---

## 2. 核心規格文件索引

- [README.md](../README.md) — 專案總覽與導覽
- [AGENTS.md](../AGENTS.md) — AI Agent 與工程師開發規範
- [docs/GDD.md](GDD.md) — 遊戲設計文件初始框架（已確立 vs 待討論）
- [docs/TDD.md](TDD.md) — 技術架構、職業擴充生命週期鉤子與隔離規則
- [docs/MIGRATION_SCOPE.md](MIGRATION_SCOPE.md) — 保留、排除與延後清單
- [docs/DEPENDENCIES.md](DEPENDENCIES.md) — 職業跨系統依賴與引擎能力需求
- [docs/DECISIONS.md](DECISIONS.md) — 已定案決策與 Phase 1 待確認項目
- [docs/KNOWN_ISSUES.md](KNOWN_ISSUES.md) — 程式碼、文案、設計稿與測試矛盾清單
- [docs/MISSING_ASSETS.md](MISSING_ASSETS.md) — 缺失、去重與待最佳化素材清單
- [docs/presentations/SHARED_PRESENTATION.md](presentations/SHARED_PRESENTATION.md) — 共用演出系統與音效參考
- [docs/gui/README.md](gui/README.md) — GUI System 邊界規劃
- [archive/v1/provenance/PROVENANCE.md](../archive/v1/provenance/PROVENANCE.md) — V1 來源版本追溯
- [archive/v1/provenance/SOURCE_MAP.md](../archive/v1/provenance/SOURCE_MAP.md) — V1 程式碼行號對照表
- [archive/v1/manifests/ROLE_MANIFEST.json](../archive/v1/manifests/ROLE_MANIFEST.json) — 15 職業與 47 專屬裝備索引
- [archive/v1/manifests/ASSET_MANIFEST.json](../archive/v1/manifests/ASSET_MANIFEST.json) — 227 項素材 SHA-256 完整性索引

---

## 3. 15 職業規格目錄索引

| 職業 | Module ID | 規格目錄 |
|---|---|---|
| 戰士 | `warrior` | [docs/roles/warrior/overview.md](roles/warrior/overview.md) |
| 法師 | `mage` | [docs/roles/mage/overview.md](roles/mage/overview.md) |
| 弓箭手 | `archer` | [docs/roles/archer/overview.md](roles/archer/overview.md) |
| 刺客 | `assassin` | [docs/roles/assassin/overview.md](roles/assassin/overview.md) |
| 吟遊詩人 | `bard` | [docs/roles/bard/overview.md](roles/bard/overview.md) |
| 鍊金術士 | `alchemist` | [docs/roles/alchemist/overview.md](roles/alchemist/overview.md) |
| 德魯伊 | `druid` | [docs/roles/druid/overview.md](roles/druid/overview.md) |
| 聖騎士 | `paladin` | [docs/roles/paladin/overview.md](roles/paladin/overview.md) |
| 角鬥士 | `gladiator` | [docs/roles/gladiator/overview.md](roles/gladiator/overview.md) |
| 觀星者 | `stargazer` | [docs/roles/stargazer/overview.md](roles/stargazer/overview.md) |
| 織夢術士 | `dreamweaver` | [docs/roles/dreamweaver/overview.md](roles/dreamweaver/overview.md) |
| 武士 | `samurai` | [docs/roles/samurai/overview.md](roles/samurai/overview.md) |
| 智者 | `sage` | [docs/roles/sage/overview.md](roles/sage/overview.md) |
| 卜者 | `augur` | [docs/roles/augur/overview.md](roles/augur/overview.md) |
| 陰陽師 | `onmyoji` | [docs/roles/onmyoji/overview.md](roles/onmyoji/overview.md) |
