# 弓箭手 (`archer`) — 跨職業與系統交互作用

- **敵人抗性系統**：`flawMarks` 直接介入 `getBossResistance(m, 'effect')`（每層 `-10%`），大幅協助陰陽師、織夢術士、鍊金術士與詩人上狀態。
- **鍊金術士 (`alchemist`)**：`acidLayers` 會減少 `a_frenzy_reload` 的裝彈數（最低 1 發）。
- **卜者 (`augur`)**：`p1` 觀測對象；`applyFateBlessing` 加成普攻、箭雨每箭、標記射擊與重弩每發子彈。
