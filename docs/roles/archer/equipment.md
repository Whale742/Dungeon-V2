# 弓箭手 (`archer`) — 職業專屬裝備（4 件）

| 裝備 ID | 名稱 | 槽位 | 實際程式碼數值 | 實際程式碼被動 / 技能修改 | 唯一 / 腐蝕 | 圖示 |
|---|---|---|---|---|---|---|
| `a_bow` | 破甲獵弓 | `CLASS_EXCLUSIVE` | `bonusAtk: 12`（物理） | 文案「降 1% 物抗」未實作；**程式 Bug**：與重弓一同被計入 `-20%` 閃避懲罰（`Room.js:7478`） | 可疊加；受腐蝕（`6`） | `public/assets/equipment/exclusive/破甲獵弓.webp` |
| `a_cloak` | 靈巧披風 | `CLASS_EXCLUSIVE` | `bonusHp: 20` | 文案「+10% 閃避與追加一擊」**未實作** | 可疊加；HP 未受腐蝕 | `public/assets/equipment/exclusive/靈巧披風.webp` |
| `a_archangel_bow` | 大天使重弓 | `CLASS_EXCLUSIVE` | `bonusAtk: 20, dodgePenalty: 0.20` | 每件 `-20%` 閃避率 | 可疊加；受腐蝕 | **缺失**（V1 無圖檔） |
| `a_crossbow` | 改良型重弩 | `CLASS_EXCLUSIVE` | 無 | 替換為齊射與裝填技能（`isSpecial: true`） | `unique: true`；**免疫腐蝕減半**（`stats.js:36`），但 `acidLayers` 影響 `a_frenzy_reload` 裝彈數 | `public/assets/equipment/exclusive/改良型重弩.webp` |
