# Dungeon Abyss 2.0 (`Dungeon-Abyss-V2`)

多人合作回合制地下城 RPG **Dungeon Abyss 2.0** 的全新獨立專案。

> **目前開發階段**：**`Phase 1F — Design Documentation & Role Compatibility Audit Completed, Awaiting User Decisions`**（已完成 Phase 1A～1E 文件整合與 15 職業相容性稽核；待使用者逐項拍板矛盾與數值，尚未完成 Phase 1 驗收）  
> **實作狀態**：`NOT_IMPLEMENTED` — 本專案尚未開始任何正式核心引擎、職業程式碼、網頁前端、GUI、動畫播放器、正式測試程式或資料庫實作，不具可遊玩狀態。

---

## 1. 重建背景與原版關係

- **原始專案**：`https://github.com/Whale742/dungeon`（封存基準：`main` @ `70243eadd5a9265312f4c29d0e08aedb66de6bcd`，保持 100% 未修改）
- **規格優先順序**：1. 使用者確認之新版設計（Phase 0.5）→ 2. V1 正式執行程式邏輯 → 3. 一致之測試 → 4. 歷史設計稿／舊文案（僅參考）。
- **核心原則**：保留 15 職業核心設計與相關美術／特效／音效素材；其餘系統於 Phase 1 起全新規劃。

---

## 2. Phase 0 & Phase 0.5 已完成項目

- **15 個職業定案規格**（`docs/roles/{role-id}/`，150 份結構化文件 + [docs/ROLE_MANIFEST.json](docs/ROLE_MANIFEST.json)）：
  - 已同步全部 Phase 0.5 決策（`DEC-08` ～ `DEC-20`）：統一傷害系統、移除全部隊長技、聖騎士庇護改嘲諷、敵人獨立 `instanceId`、移除裝備減半腐蝕、統一吸血規則、村雨架刀先減傷再 ×0.5、智者混亂可被護盾吸收且非敵攻、智者方程排除凶兆、暴露／解離互斥、移除弓箭手專屬弓閃避懲罰、確認鍊金友軍固定 DOT 與聖騎士榮耀團隊盾規則。
- **227 項職業與共用美術／特效／音效素材**（`public/assets/`，124.22 MB，SHA-256 完整驗證）。
- **唯讀 V1 封存區**（`archive/v1/`，與正式執行環境完全隔離，未經修改）。
- **完整專案規範與待討論清單**：[AGENTS.md](AGENTS.md)、[docs/GDD.md](docs/GDD.md)、[docs/TDD.md](docs/TDD.md)（含 `TDD-001` ～ `TDD-013`）、[docs/DECISIONS.md](docs/DECISIONS.md)、[docs/LOGIC_ISSUES.md](docs/LOGIC_ISSUES.md)、[docs/KNOWN_ISSUES.md](docs/KNOWN_ISSUES.md)、[docs/DEPENDENCIES.md](docs/DEPENDENCIES.md)、[docs/MISSING_ASSETS.md](docs/MISSING_ASSETS.md)。
- **靜態完整性驗證**：執行 `npm run verify:phase0` 可自動檢查全部規格、Manifest、素材雜湊與隔離邊界。

---

## 3. Phase 1F 文件整合與稽核成果

- **完整設計整合**：[docs/GDD.md](docs/GDD.md)、[docs/TDD.md](docs/TDD.md)（`TDD-001` ～ `TDD-020`）、[docs/DECISIONS.md](docs/DECISIONS.md)（`DEC-01` ～ `DEC-43`）、[docs/LOGIC_ISSUES.md](docs/LOGIC_ISSUES.md)（`LI-01` ～ `LI-12`）。
- **15 職業相容性稽核與待辦**：[docs/ROLE_COMPATIBILITY.md](docs/ROLE_COMPATIBILITY.md)、[docs/DESIGN_CONFLICTS.md](docs/DESIGN_CONFLICTS.md)（`DC-01` ～ `DC-17`）、[docs/BALANCE_PENDING.md](docs/BALANCE_PENDING.md)（`BAL-01` ～ `BAL-49`）、[docs/TEST_PLAN.md](docs/TEST_PLAN.md)、[docs/PHASE_1_ACCEPTANCE.md](docs/PHASE_1_ACCEPTANCE.md)、[docs/HANDOFF.md](docs/HANDOFF.md)。
- **下一階段方向（等待使用者決策）**：依 [docs/HANDOFF.md](docs/HANDOFF.md) 建議順序逐批討論 `DC-01` ～ `DC-17`、`LI-01` ～ `LI-12`、`BAL-01` ～ `BAL-49` 與 `TDD-001` ～ `TDD-020`，完成 [docs/PHASE_1_ACCEPTANCE.md](docs/PHASE_1_ACCEPTANCE.md) 驗收後始得進入 Phase 2。
