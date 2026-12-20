# 織夢術士 (`dreamweaver`) — 職業專屬裝備（3 件）

| 裝備 ID | 名稱 | 槽位 | 實際程式碼數值 | 實際程式碼被動 / 技能修改 | 唯一 / 腐蝕 | 圖示 |
|---|---|---|---|---|---|---|
| `dw_spindle` | 命運的紡錘 | `CLASS_EXCLUSIVE` | 無 | 潛意識混淆機率 `50% → 75%` | `unique: true`；不受腐蝕 | `public/assets/equipment/exclusive/命運的紡錘.webp` |
| `dw_loom` | 莫比烏斯的織機 | `CLASS_EXCLUSIVE` | 全隊 `maxHp +20`（受腐蝕） | 友軍受噩夢傷害時回復 `floor(p.maxHp * 0.05 * count * mult)`（`專屬裝備.md` 稱 +25 HP） | 可疊加 | `public/assets/equipment/exclusive/莫比烏斯的織機.webp` |
| `dw_history` | 偽史古卷 | `CLASS_EXCLUSIVE` | 無 | 織夢施加的夢境狀態持續回合 `+1` | `unique: true`；不受腐蝕 | `public/assets/equipment/exclusive/偽史古卷.webp` |
