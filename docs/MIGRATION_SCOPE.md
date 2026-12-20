# Dungeon Abyss 2.0 — Phase 0 遷移與封存範圍 (`MIGRATION_SCOPE.md`)

本文件明確界定 Phase 0 的**保留項目**、**排除項目**與**延後項目**。

---

## 1. 本次保留（In Scope — Phase 0 已封存）

1. **全部 15 個職業完整設計規格**（`docs/roles/{role-id}/`）：
   - 基礎屬性、傷害類型、雷達圖、介紹文案。
   - 普通攻擊、主動技能、被動技能、隊長技、變體／變身／召喚／反擊／追擊技能之實際程式碼數學公式與邊界規則。
   - 職業專屬資源、狀態生命週期與 HUD 資訊需求。
   - 全部 47 件職業專屬裝備規格與效果。
   - 職業間與通用系統的交互作用、來源對照與 Golden Test 基準案例。
2. **職業相關美術與音效素材**（`public/assets/` + `archive/v1/manifests/ASSET_MANIFEST.json`）：
   - 15 職業頭像（去除重複檔 `Onmyōji.webp`）、德魯伊變身與召喚物立繪。
   - 職業專屬攻擊特效（`combat-fx/{role-id}/`）與多職業共用特效（`combat-fx/common/`）。
   - 職業專屬裝備圖示（`equipment/exclusive/`）與來源切圖原稿（`equipment/source-sheets/`）。
   - 職業相關狀態圖示（`icons/status/`）與職業／戰鬥共用音效（`sound/sfx/`）。
3. **V1 技術參考封存**（隔離於 `archive/v1/`）：
   - 職業與數值核心參考程式碼（`archive/v1/role-logic/`）。
   - 戰鬥演出腳本、樣式與 Lab 場景參考（`archive/v1/presentations/`）。
   - 歷史獨立 HTML 演出原型（`archive/v1/prototypes/`）。
   - V1 職業與戰鬥測試案例（`archive/v1/tests/`）。
4. **全新獨立專案骨架與技術規範**：
   - `Dungeon-Abyss-V2` 獨立目錄、本地 Git Repository、模組化目錄結構、核心規格文件與完整性驗證腳本。

---

## 2. 明確排除（Out of Scope — 不移植）

以下舊版內容**不移植、不強制相容**：
- 舊版單頁應用（SPA）HTML 結構、全域變數與傳統 `<script>` 載入順序耦合。
- 舊版 GUI 面板、按鈕、選單、邊框、大廳背景、探索／背包／商店 UI 樣式與圖片（`public/assets/ui/`、`public/css/lobby/`、`public/css/exploration/`、`public/css/inventory/`、`public/css/shared/`）。
- 舊版 Socket.IO 事件名稱、DOM ID、CSS Class、Express API 路徑與存檔格式。
- 舊版敵人、Boss、深淵敵人美術與戰鬥邏輯（非 15 職業本體資產，未來於 Phase 1+ 重新規劃；僅保留 `enemy-mechanics.js` 與 `boss-resistance.js` 於 `archive/v1/role-logic/` 作為職業交互依賴參考）。
- 舊版通用裝備（除與職業機制有交互之依賴紀錄於 `DEPENDENCIES.md` 外，不移植通用裝備清單與圖片）。
- 舊版 Supabase Database Schema、Migrations、雲端資產同步腳本與私密環境變數（`.env`）。
- `node_modules/`、建置產物、快取與歷史測試輸出。

---

## 3. 延後項目（Deferred — Phase 1+ 討論與開發）

以下項目於 Phase 0 **嚴格禁止提前實作**，留待後續階段進行：
- **Phase 1**：全新遊戲設計（大廳、主循環、地圖、戰鬥通用規則、敵人、商店、經濟、多人規則）與 `KNOWN_ISSUES.md` / `DECISIONS.md` 矛盾規則確認。
- **Phase 2+**：核心引擎（`server/engine/`）實作、15 個職業模組重新實作與 Golden Tests 驗證。
- **後續獨立階段**：全新視覺風格與 GUI/UX 系統（桌面與手機橫向）、新版 Presentation System 與 Combat Lab、Text/Asset Studio 與全新雲端持久化架構。
