# Dungeon Abyss 2.0 — 遷移、保留與移除範圍 (`MIGRATION_SCOPE.md`)

> **更新階段**：Phase 0.5（Role Design Decisions Completed）

---

## 1. 保留與已確認規格（In Scope — `CONFIRMED` / `NOT_IMPLEMENTED`）

1. **全部 15 個職業新版正式規格**（`docs/roles/{role-id}/` 與 `docs/ROLE_MANIFEST.json`）：
   - 依「使用者確認之 Phase 0.5 規則 → V1 正式程式」整理之基礎數值、58 項正式技能／觸發機制、被動、專屬資源、47 件專屬裝備（其中 3 件無現行功能者標記 `PENDING_DESIGN`）與 Golden Test 基準案例。
2. **職業與共用美術／特效／音效素材**（`public/assets/`，227 檔、124.22 MB）：
   - 保留完整原始素材不因機制暫時移除（如隊長技）而刪除，全數由 `archive/v1/manifests/ASSET_MANIFEST.json` 維護 SHA-256 完整性。
3. **唯讀歷史參考封存區**（`archive/v1/`）：
   - V1 職業邏輯、演出腳本、5 份 HTML 原型、6 份歷史測試與來源清單，嚴格與正式執行環境隔離且不得修改。

---

## 2. Phase 0.5 明確移除之舊版機制（`REMOVED` — 僅存歷史參考）

- **全部 15 職業之主動與被動隊長技能**（`DEC-09`；含隊長專屬地圖偵查、商店折扣、菁英金幣、事件選項、額外變身與隊長技交接；多人房間房主管理權限另議）。
- **裝備效果減半之腐蝕機制**（`DEC-12`；含個人／全隊／敵方腐蝕減半與免減半特例；保留降防、降抗、易傷與中毒）。
- **聖騎士指定隊友庇護、傷害與負面狀態強制轉移**（`DEC-10`；改為提高自身嘲諷權重 `PENDING_DESIGN`）。
- **弓箭手專屬弓 (`a_bow` / `a_archangel_bow`) 閃避懲罰**（`DEC-18`）。
- **舊版技術遺留與過時測試待辦**（`TEST-01`、`TEST-02`、`KI-BRD-02`、`KI-SYS-04` 退出正式待辦）。

---

## 3. 明確排除之舊版架構（Out of Scope）

- 舊版單頁應用（SPA）、全域變數、Socket.IO 事件名、DOM ID、CSS Class、API 路徑、存檔格式、舊 GUI 樣式與舊 Supabase Schema。

---

## 4. 延後開發項目（Deferred — Phase 1+）

- **Phase 1 — Game Design & Core Gameplay Loop**：遊戲主循環、大廳與多人管理、地城探索、敵人與 Boss、商店與通用裝備、特殊事件，以及拍板 [TDD.md](TDD.md)（`TDD-001` ～ `TDD-013`）與 [LOGIC_ISSUES.md](LOGIC_ISSUES.md) 之 `PENDING_DESIGN` 項目。
- **Phase 2+**：核心引擎、15 職業模組實作與 Golden Tests、全新 GUI / UX、新版 Presentation System 與雲端 Studio。
