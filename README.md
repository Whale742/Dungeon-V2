# Dungeon Abyss 2.0 (`Dungeon-Abyss-V2`)

多人合作回合制地下城 RPG **Dungeon Abyss 2.0** 的全新獨立專案。

> **目前開發階段**：**`Phase 1G — Technical Architecture Planned / Pending User Decisions`**（**15 / 15 職業主要設計、跨職稽核與底層技術架構／六批次引擎契約已規劃完成**；所有數值仍為 `PENDING_VALIDATION`，待使用者拍板 [docs/PHASE_1G_DECISION_QUEUE.md](docs/PHASE_1G_DECISION_QUEUE.md) 後始得授權進入 Phase 2）  
> **實作狀態**：核心引擎、職業後端模組、房間服務、正式測試與資料庫仍為 `NOT_IMPLEMENTED`；已提供純本機靜態預覽伺服器（[server.js](server.js)）與套用自樣本的正式大廳前端頁面（`public/pages/index.html`）。

---

## 本機開發與預覽啟動方式

需求：**Node.js 22 以上**（無須執行 `npm install`，零外部套件依賴）。

```bash
npm start
```

預設監聽 `127.0.0.1:3000`（可透過環境變數 `PORT` / `HOST` 覆寫），啟動後可開啟：

- **正式大廳首頁**：`http://127.0.0.1:3000/`（導向 `/pages/index.html`）
- **正式大廳頁面**：`http://127.0.0.1:3000/pages/index.html`
- **Showcase 大廳樣本**：`http://127.0.0.1:3000/showcase/lobby/`
- **Showcase GUI Lab**：`http://127.0.0.1:3000/showcase/gui-lab/`

> 安全邊界：本機預覽伺服器僅開放 `public/` 與 `showcase/`，禁止存取 `archive/`、`server/`、`docs/`、`.git/` 及任何隱藏檔或路徑穿越。未來進入正式後端階段時將依 Phase 1G 技術契約轉換至 Express ＋ Socket.IO。

---

## 1. 重建背景與原版關係

- **原始專案**：`https://github.com/Whale742/dungeon`（封存基準：`main` @ `70243eadd5a9265312f4c29d0e08aedb66de6bcd`，保持 100% 未修改）
- **規格優先順序**：1. 使用者確認之新版設計（Phase 0.5～1F.2）→ 2. V1 正式執行程式邏輯 → 3. 一致之測試 → 4. 歷史設計稿／舊文案（僅參考）。
- **核心原則**：保留 15 職業核心設計與相關美術／特效／音效素材；其餘系統於 Phase 1 起全新規劃。

---

## 2. Phase 0 & Phase 0.5 已完成項目

- **15 個職業定案規格**（`docs/roles/{role-id}/`，150 份結構化文件 + [docs/ROLE_MANIFEST.json](docs/ROLE_MANIFEST.json)）：
  - 已同步全部 Phase 0.5 決策（`DEC-08` ～ `DEC-20`）：統一傷害系統、移除全部隊長技、聖騎士庇護改嘲諷、敵人獨立 `instanceId`、移除裝備減半腐蝕、統一吸血規則、村雨架刀先減傷再 ×0.5、智者混亂可被護盾吸收且非敵攻、智者方程排除凶兆、暴露／解離互斥、移除弓箭手專屬弓閃避懲罰、確認鍊金友軍固定 DOT 與聖騎士榮耀團隊盾規則。
- **227 項職業與共用美術／特效／音效素材**（`public/assets/`，124.22 MB，SHA-256 完整驗證）。
- **唯讀 V1 封存區**（`archive/v1/`，與正式執行環境完全隔離，未經修改）。
- **完整專案規範與待討論清單**：[AGENTS.md](AGENTS.md)、[docs/GDD.md](docs/GDD.md)、[docs/TDD.md](docs/TDD.md)（含 `TDD-001` ～ `TDD-020`）、[docs/DECISIONS.md](docs/DECISIONS.md)、[docs/LOGIC_ISSUES.md](docs/LOGIC_ISSUES.md)、[docs/KNOWN_ISSUES.md](docs/KNOWN_ISSUES.md)、[docs/DEPENDENCIES.md](docs/DEPENDENCIES.md)、[docs/MISSING_ASSETS.md](docs/MISSING_ASSETS.md)。
- **靜態完整性驗證**：執行 `npm run verify:phase0` 可自動檢查全部規格、Manifest、素材雜湊與隔離邊界。

---

## 3. Phase 1F ～ 1G 設計整合、跨職業稽核與底層技術架構成果

- **完整設計整合**：[docs/GDD.md](docs/GDD.md)、[docs/TDD.md](docs/TDD.md)（`TDD-001` ～ `TDD-020`，`TDD-012` 已移除）、[docs/DECISIONS.md](docs/DECISIONS.md)（`DEC-01` ～ `DEC-72`）、[docs/LOGIC_ISSUES.md](docs/LOGIC_ISSUES.md)（`LI-01` ～ `LI-23`）。
- **全 15 職業主要設計整合完成（`15 / 15`）**：包含核心戰鬥規則（`DEC-44` ～ `DEC-47`）、第一批 5 職（刺客、角鬥士、武士、吟遊詩人、觀星者，`DEC-48` ～ `DEC-52`）與第二批 10 職（織夢術士、煉金術士、德魯伊、戰士、聖騎士、法師、弓箭手、智者、卜者、陰陽師，`DEC-53` ～ `DEC-62`），全數標記 `CONFIRMED / PENDING_VALIDATION / NOT_IMPLEMENTED`。
- **最終跨職業相容性與裝備稽核**：[docs/ROLE_COMPATIBILITY.md](docs/ROLE_COMPATIBILITY.md)（全 15 職總表、傷害／生命保護排序草案、傷害來源反應矩陣、資源生命週期矩陣、12 項時間稽核、全 47 件裝備稽核）、[docs/DESIGN_CONFLICTS.md](docs/DESIGN_CONFLICTS.md)（`DC-01` ～ `DC-27`）、[docs/BALANCE_PENDING.md](docs/BALANCE_PENDING.md)（`BAL-01` ～ `BAL-49` 與全 15 職平衡風險清單）、[docs/TEST_PLAN.md](docs/TEST_PLAN.md)（全 15 職 Golden Test 規格與標準化模擬矩陣）、[docs/PHASE_1_ACCEPTANCE.md](docs/PHASE_1_ACCEPTANCE.md)、[docs/HANDOFF.md](docs/HANDOFF.md)。
- **Phase 1G 底層架構與引擎契約規劃**：[docs/TECHNICAL_ARCHITECTURE.md](docs/TECHNICAL_ARCHITECTURE.md)（Node.js 22+ ESM 模組化單體、純確定性引擎、六批次技術契約與資料結構示例，`DEC-63`～`DEC-72`）、[docs/PHASE_1G_DECISION_QUEUE.md](docs/PHASE_1G_DECISION_QUEUE.md)（集中彙整 P0/P1 待拍板決策包 `Q-P0-01`～`Q-P1-06`）、[docs/PHASE_2_IMPLEMENTATION_PLAN.md](docs/PHASE_2_IMPLEMENTATION_PLAN.md)（Phase 2A～2D 及後續階段規劃草案）。
- **下一階段方向（等待使用者決策與授權）**：由使用者拍板 [docs/PHASE_1G_DECISION_QUEUE.md](docs/PHASE_1G_DECISION_QUEUE.md) 中 P0／P1 決策包與 [docs/PHASE_1_ACCEPTANCE.md](docs/PHASE_1_ACCEPTANCE.md) 雙關卡放行門檻（`Q-P0-09`）並明確授權後，始得啟動 Phase 2A。
