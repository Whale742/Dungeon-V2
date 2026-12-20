# AGENTS.md — Dungeon Abyss 2.0 開發規範

本文件為所有參與 Dungeon Abyss 2.0 開發的 AI Agent 與工程師必須遵守的專案級規範。

## 1. 開發前必讀

開始任何任務前，必須先閱讀與該任務相關的權威文件：

1. [docs/GDD.md](docs/GDD.md)：遊戲設計總覽與已確立／待討論邊界。
2. [docs/TDD.md](docs/TDD.md)：系統架構、引擎與職業模組邊界、事件契約與隔離規則。
3. [docs/PROJECT_INDEX.md](docs/PROJECT_INDEX.md)：專案目錄與模組索引。
4. [docs/DEPENDENCIES.md](docs/DEPENDENCIES.md)：跨系統依賴與未來核心引擎必須提供的能力。
5. 若涉及特定職業，必讀 `docs/roles/{role-id}/` 下的完整設計規格與 `verification-cases.md`。

## 2. 數值與規格保護

- **嚴禁未經使用者確認即修改已確立的 15 個職業數值**（基礎屬性、技能傷害公式、冷卻、機率、資源上限、被動觸發條件、隊長技或專屬裝備效果）。
- 若發現文案、公式、程式碼或測試之間存在矛盾，必須記錄於 [docs/KNOWN_ISSUES.md](docs/KNOWN_ISSUES.md) 並詢問使用者，不得自行裁決。
- 修改任何已定案的規格前，必須先獲得使用者明確確認。

## 3. 架構責任邊界

- **核心引擎不得直接依賴 GUI**：`server/engine/` 與 `server/modules/` 不得假設任何 DOM ID、CSS Class 或前端畫面結構。
- **GUI 不得負責遊戲傷害計算**：`public/js/gui/` 與前端場景層僅呈現權威狀態與送出玩家意圖，嚴禁自行計算正式傷害、命中、冷卻或勝負。
- **Presentation 不得直接修改權威遊戲狀態**：`public/js/presentation/` 僅依權威戰鬥結果事件播放動畫與音效，不得改寫遊戲邏輯狀態。
- **職業特殊機制必須位於所屬職業模組**：個別職業規則放在 `server/modules/roles/{role-id}/`，不得在 `server/engine/` 中累積以職業 ID 為條件的分支判斷。
- **新增職業不可造成核心邏輯大量修改**：擴充新職業應透過統一的生命週期鉤子（Lifecycle Hooks）與資料驅動契約完成。

## 4. 封存隔離（Archive Isolation）

- `archive/v1/` 僅為歷史參考與規格追溯用途。
- **嚴禁**在 `server/`、`shared/`、`public/` 的正式程式碼中 `import`、`require`、載入或公開提供 `archive/` 內的任何檔案。
- 素材檔案存放在 `public/assets/`，不應重複複製於 `archive/`；一律透過 `archive/v1/manifests/ASSET_MANIFEST.json` 追蹤來源與雜湊。

## 5. 程式品質與模組化原則

- **共用功能先搜尋再實作**：新增共用工具或引擎能力前，必須先搜尋現有模組，禁止重複實作。
- **保持檔案責任清楚**：避免無限制擴張單一 JavaScript 或 CSS 檔案（避免重演 V1 `Room.js` 逾 8,400 行之耦合問題）。
- **避免過度抽象**：不為了抽象而過度拆分簡單功能，依職業與系統實際複雜度決定檔案拆分。
- **可驗證性**：重要引擎模組與職業模組必須具備可重現、可驗證的自動化測試（對應 `docs/roles/{role-id}/verification-cases.md` 的 Golden Test 基準）。
- **憑證安全**：禁止將 API Key、Service Role Key、管理員 Token 或 `.env` 寫入程式碼、文件或封存檔。

## 6. 階段管控

- **未經使用者明確允許，不得自行進入下一個開發階段**。
- 每個階段完成後必須執行完整性驗證、產出交付報告並停止等待驗收。
