# 織夢術士 (`dreamweaver`) — 職業專屬裝備（3 件）

> 依 Phase 0.5 原則，以 V1 正式程式實際行為為準；已移除裝備腐蝕（DEC-12）。

| 裝備 ID | 名稱 | 槽位 | 新版確認行為 | 唯一 | 狀態 | 圖示 |
|---|---|---|---|---|---|---|
| `dw_spindle` | 命運的紡錘 | `CLASS_EXCLUSIVE` | 潛意識混淆機率 `50% → 75%` | `unique: true` | `CONFIRMED` | `public/assets/equipment/exclusive/命運的紡錘.webp` |
| `dw_loom` | 莫比烏斯的織機 | `CLASS_EXCLUSIVE` | 全隊 `maxHp +20`（依 V1 正式程式定案）；友軍受噩夢傷害時回復 `floor(p.maxHp * 0.05 * count)` | 否（可疊加） | `CONFIRMED` | `public/assets/equipment/exclusive/莫比烏斯的織機.webp` |
| `dw_history` | 偽史古卷 | `CLASS_EXCLUSIVE` | 織夢施加的夢境狀態持續回合 `+1` | `unique: true` | `CONFIRMED` | `public/assets/equipment/exclusive/偽史古卷.webp` |
