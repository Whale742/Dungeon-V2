# Dungeon Abyss 2.0 (`Dungeon-Abyss-V2`)

多人合作回合制地下城 RPG **Dungeon Abyss 2.0** 的全新獨立專案。

> **目前開發階段**：**Phase 0（職業資產封存與新專案初始化）已完成**，本專案目前**不具可遊玩狀態**，尚未開始任何正式遊戲邏輯、網頁前端或資料庫開發。

---

## 1. 重建背景與原版關係

- **原始專案**：`https://github.com/Whale742/dungeon`（封存基準：`main` @ `70243eadd5a9265312f4c29d0e08aedb66de6bcd`）
- **為何全新重建**：原版在早期迭代中缺乏模組化邊界，導致核心戰鬥邏輯（如 8,450 行的 `Room.js`）、職業機制、前端渲染、動畫與 GUI 高度耦合，不利長期維護與手機版適配。
- **保留原則**：完整保留原版 **15 個職業** 的設計規格、實際程式碼公式、被動、專屬資源、隊長技、47 件專屬裝備、相關特效演出參考與美術／音效素材；其餘所有遊戲系統將於 Phase 1 起重新設計。
- **零干擾原則**：原始專案保持完全未修改；本專案擁有獨立目錄與獨立本地 Git Repository。

---

## 2. 已完成之 Phase 0 封存內容

- **15 個職業完整規格**（`docs/roles/{role-id}/`，共 150 份結構化規格文件，含數學公式、資源生命週期、隊長技、專屬裝備、交互作用、演出時間軸、原始碼行號對照與 Golden Test 基準案例）。
- **227 項職業與共用美術／特效／音效素材**（`public/assets/`，共 124.22 MB，已去重 2 筆並於 `archive/v1/manifests/ASSET_MANIFEST.json` 記錄全部 SHA-256 雜湊）。
- **隔離參考封存區**（`archive/v1/`：V1 職業邏輯、演出腳本、5 份 HTML 原型、6 份單元測試與完整來源索引）。
- **全新模組化專案架構與規格文件**：`AGENTS.md`、`docs/GDD.md`、`docs/TDD.md`、`docs/PROJECT_INDEX.md`、`docs/MIGRATION_SCOPE.md`、`docs/DEPENDENCIES.md`、`docs/DECISIONS.md`、`docs/KNOWN_ISSUES.md`、`docs/MISSING_ASSETS.md`。
- **靜態完整性驗證工具**：執行 `npm run verify:phase0` 可驗證全部職業文件、素材雜湊、Archive 隔離與憑證安全。

---

## 3. 尚未開始之功能（Phase 1+）

大廳、多人連線、地城地圖、敵人與 Boss、正式戰鬥引擎、15 職業程式碼實作、通用裝備與商店、GUI 與手機橫向版型、新版 Presentation 播放器、Studio 與雲端持久化皆尚未開始。

---

## 4. 如何查閱規格與清單

- 完整目錄與文件索引：[docs/PROJECT_INDEX.md](docs/PROJECT_INDEX.md)
- 職業總清單 JSON：[archive/v1/manifests/ROLE_MANIFEST.json](archive/v1/manifests/ROLE_MANIFEST.json)
- 素材完整性清單 JSON：[archive/v1/manifests/ASSET_MANIFEST.json](archive/v1/manifests/ASSET_MANIFEST.json)
- 已知文案／程式／測試矛盾：[docs/KNOWN_ISSUES.md](docs/KNOWN_ISSUES.md)
- 缺失與待最佳化素材：[docs/MISSING_ASSETS.md](docs/MISSING_ASSETS.md)
