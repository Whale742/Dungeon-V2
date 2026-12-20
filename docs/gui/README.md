# GUI System 規劃邊界 (`docs/gui/`)

> **狀態**：Phase 0 僅建立目錄與架構邊界說明，**禁止設計正式畫面或實作任何 UI 元件**。正式 UI / UX 設計將於未來獨立階段進行。

## 未來規劃模組

- **Visual Foundation**：Design Tokens（色彩、字型、間距、圓角、陰影）、Typography、Icons（位於 `public/css/foundation/`、`public/assets/gui/`）。
- **GUI Components**：按鈕、卡片、對話框、Tooltip、分層血條、資源條、狀態徽章（位於 `public/js/gui/`、`public/css/gui/`）。
- **Layout System**：Desktop Layout 與 Mobile Landscape Layout（位於 `public/css/layouts/`）。
- **Interaction & Motion System**：鍵盤／滑鼠／觸控互動規範與動態過渡。

## 嚴格邊界規範

1. GUI 層僅讀取前端唯讀狀態（`public/js/stores/`）並發送玩家意圖（`public/js/network/`）。
2. **禁止**在 GUI 層進行正式傷害計算、機率擲骰或冷卻結算。
3. **禁止**讓 Presentation System 依賴 GUI 的固定 DOM ID；兩者之間透過抽象的 `Actor Anchor` / `Target Anchor` 介面溝通。
4. **禁止**從 V1（`Whale742/dungeon`）直接複製舊版 GUI 樣式、面板圖片或 HTML 結構。
