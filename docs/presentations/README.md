# Presentation System 規劃與職業演出封存總覽 (`docs/presentations/`)

> **狀態**：Phase 0 僅封存 V1 職業演出規格、素材清單與參考程式（隔離於 `archive/v1/presentations/` 與 `archive/v1/prototypes/`），**不實作新版播放系統、Canvas 戰場或動畫播放器**。

## 1. 新版 Presentation System 架構原則

1. **與邏輯分離**：動畫不計算傷害、不修改權威遊戲狀態，僅依後端輸出的戰鬥結果事件序列播放。
2. **與 GUI 解耦**：不依賴固定 DOM ID；透過抽象的 `Battle Stage`、`Actor Anchor`、`Target Anchor` 在不同解析度與戰場佈局下正確定位。
3. **Lab 與正式共用**：未來 Combat Lab 與正式遊戲共用同一套 `public/js/presentation/` 播放核心。
4. **混合渲染自由度**：不強制將既有 SVG／DOM／CSS 動畫全部改寫為 Canvas；依各職業演出需求自由選用 CSS、SVG、Canvas 2D 或 WebGL。
5. **核心子系統規劃**：`Battle Stage`、`Animation Timeline`、`Effect Registry`、`Combat Result Player`、`Particle System`、`Audio Manager`、`Presentation Queue`、`Cancellation & Cleanup`、`Performance Budget`、`Reduced Motion`。

## 2. 目錄配置

- 職業專屬演出腳本：`public/js/presentation/roles/{role-id}/`
- 職業專屬演出樣式：`public/css/presentation/roles/{role-id}/`
- 職業專屬攻擊特效素材：`public/assets/combat-fx/{role-id}/`
- 共用演出與素材：`public/js/presentation/shared/`、`public/css/presentation/shared/`、`public/assets/combat-fx/common/`
- 職業音效素材：`public/assets/sound/sfx/`
- 各職業詳細演出時間軸與規格：見各職業目錄下的 `docs/roles/{role-id}/presentation.md`。
- 共用演出系統與音效參考：見 [SHARED_PRESENTATION.md](SHARED_PRESENTATION.md)（盤點完成後寫入）。
