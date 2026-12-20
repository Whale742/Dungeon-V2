# Dungeon Abyss 2.0 — 架構決策與待確認事項 (`DECISIONS.md`)

---

## 一、已確認之架構決策（Phase 0 定案）

| ID | 決策項目 | 定案內容 |
|---|---|---|
| DEC-01 | 全新獨立專案 | 建立全新專案 `Dungeon-Abyss-V2` 與獨立 Git Repository，不重構、不修改原始 `Whale742/dungeon`。 |
| DEC-02 | 保留範圍 | 僅完整保留原版 15 個職業的設計規格、技能公式、被動、專屬資源、隊長技、專屬裝備與相關美術／特效／音效資產。 |
| DEC-03 | 零平衡修改原則 | Phase 0 不修改任何職業數值、冷卻、機率或公式；所有文案／實作／測試矛盾僅記錄於 `KNOWN_ISSUES.md`。 |
| DEC-04 | 檔案類型 × 領域模組並行結構 | 後端分 `engine/`、`modules/`、`services/`、`studio/`；前端維持 `js/`、`css/`、`assets/`、`pages/` 分類並於內部模組化。 |
| DEC-05 | 職業與核心引擎解耦 | 職業規則封裝於 `server/modules/roles/{role-id}/`，透過統一生命週期鉤子接入，禁止核心引擎累積職業 ID 分支。 |
| DEC-06 | Presentation / GUI / Engine 三層隔離 | 引擎負責權威結算、Presentation 依結果事件播放動畫、GUI 獨立呈現介面；動畫與 GUI 均不得修改權威狀態或計算傷害。 |
| DEC-07 | Archive 嚴格隔離 | `archive/v1/` 僅為歷史參考，嚴禁被 `server/`、`shared/`、`public/` 匯入或公開存取；素材不重複存放於 `archive/`。 |
| DEC-08 | 不相容舊版協定與介面 | 不要求相容 V1 Socket.IO 事件名、DOM ID、CSS Class、API 路徑、資料庫 Schema 與存檔格式。 |

---

## 二、待確認事項（將於 Phase 1 與使用者逐項決議）

### A. 技術選型待確認
- **TBD-01**：後端開發語言採原生 Node.js ESM（搭配 JSDoc）或 TypeScript？
- **TBD-02**：前端架構採原生 ESM 或引入輕量前端框架／建置工具（Vite 等）？
- **TBD-03**：多人即時通訊沿用 Socket.IO 或改用原生 WebSocket？
- **TBD-04**：雲端資料庫與資產管理是否於後續建立全新 Supabase 專案並重新設計 Schema？

### B. 遊戲規則與跨系統依賴待確認（來自 V1 程式碼盤點）
- **TBD-05（通用裝備死資料）**：V1 通用裝備的 `starlight_earring`（`healBonus: +5%`）、`hymn_scepter`（`healReceivedBonus: +8%`）、`frost_ring`（`magicShieldOnce: 5`）從未被程式讀取，V2 是否實作或捨棄？
- **TBD-06（`battleStartShield` 持續時間）**：V1 中開戰護盾未登入 `p8Shields` 而在第 1 回合末被清掉，V2 應持久至被擊破或限第 1 回合？
- **TBD-07（`regenPerRound` 治療管線）**：V1 中回合初回復僅對角鬥士走 `applyHealCapped`（觸發法師隊長 70% 共鳴），其他職業直接加 HP（不觸發共鳴與卜者命債吸收）。V2 是否統一走治療管線？
- **TBD-08（敵方攻擊雙路徑差異）**：V1 舊 Boss 迴圈與新 `enemy-mechanics.js` 在弓箭手 `flawMarks` 失誤率（10%/層）與聖騎士 `pal_grace` 轉移傷害 15% 減傷上存在不一致，V2 統一管線時是否全面套用？
- **TBD-09（吟遊詩人戰後隱藏治療成長）**：V1 `Room.js:3159-3162` 每次戰鬥勝利隱藏增加詩人治療額外 +2，V2 是否保留並明文化？
- **TBD-10（觀星者隊長技雙重實作）**：V1 同時存在「發現宇宙邊界時揭露下層 3 事件」與「每 3 格 (`col % 3 === 0`) 揭露下一欄」，V2 保留哪一項或兩者皆保留？
- **TBD-11（各項文案／程式碼／測試矛盾）**：詳見 [KNOWN_ISSUES.md](KNOWN_ISSUES.md)，需於 Phase 1 逐項拍板定案。

### C. 素材整理待確認
- **TBD-12（素材去背、體積與修復）**：詳見 [MISSING_ASSETS.md](MISSING_ASSETS.md)（例如 `Paladin.webp` 5.5MB 檔案最佳化、重複檔 `Onmyoji.webp` vs `Onmyōji.webp`、需修復的武士／特效去背來源等）。
