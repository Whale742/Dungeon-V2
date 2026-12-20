# 智者 (`sage`) — 職業專屬裝備（3 件）

> 依 Phase 0.5 原則，以 V1 正式程式實際行為為準；已移除裝備腐蝕（DEC-12）。

| 裝備 ID | 名稱 | 槽位 | 新版確認行為 | 唯一 | 狀態 | 圖示 |
|---|---|---|---|---|---|---|
| `sge_lens` | 演算透鏡 | `CLASS_EXCLUSIVE` | 推演成功率 `+(10% + (count-1)*5%)`（僅轉化 `NOTHING → SUCCESS`） | 否（可疊加） | `CONFIRMED` | `public/assets/equipment/exclusive/演算透鏡.webp` |
| `sge_rule` | 慣性計算尺 | `CLASS_EXCLUSIVE` | 方程傷害乘區 `+(10% + (count-1)*5%)` | 否（可疊加） | `CONFIRMED` | `public/assets/equipment/exclusive/慣性計算尺.webp` |
| `sge_template` | 解題範本 | `CLASS_EXCLUSIVE` | V1 正式程式未實作（歷史文案 20~45 運算元不得擅自恢復） | `unique: true` | `PENDING_DESIGN`（現行無功能，待確認保留或重設計） | `public/assets/equipment/exclusive/解題範本.webp` |
