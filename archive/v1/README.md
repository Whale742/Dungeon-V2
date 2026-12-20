# V1 Reference Archive (`archive/v1/`)

此目錄封存來自原始專案 `Whale742/dungeon`（Commit `70243eadd5a9265312f4c29d0e08aedb66de6bcd`）的職業核心邏輯、演出程式、Prototype、測試案例與來源清單，僅供未來重新實作與驗證參考。

## 隔離規則

- **禁止**於 `server/`、`shared/`、`public/` 的正式執行環境中匯入或載入本目錄內任何檔案。
- **禁止**將本目錄設為公開網站可存取之靜態路徑。
- **禁止**在本目錄存放私密憑證、API Key、`.env`、玩家個人資料或 `node_modules/`。

## 子目錄說明

- `provenance/`：原始專案版本追溯紀錄與重要程式碼行號對照表（`PROVENANCE.md`、`SOURCE_MAP.md`）。
- `role-logic/`：V1 職業數值、技能、裝備、狀態與戰鬥邏輯參考原始碼（含 `Room.js`、`constants.js`、`stats.js`、`role-mechanics.js` 等）。
- `presentations/`：V1 技能演出腳本、樣式、音效表與 Combat FX Lab 場景資料。
- `prototypes/`：V1 歷史獨立 HTML 演出原型（卜者、陰陽師、武士、智者）。
- `tests/`：V1 職業與戰鬥相關測試案例，作為未來 V2 Golden Test 之基準參考。
- `manifests/`：`ROLE_MANIFEST.json` 與 `ASSET_MANIFEST.json` 完整性索引。
