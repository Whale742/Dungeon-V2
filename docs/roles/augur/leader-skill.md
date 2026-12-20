# 卜者 (`augur`) — 隊長技能規格

## 洞悉虛妄（`leader_augur`）
- **類型**：`PASSIVE`（`game/constants.js:2207-2214`）
- **地圖效果**（`Room.js:454-455, 1364-1367`）：選路線與地圖節點直接揭露所有寶箱怪（`isKnownMimic`）與黑市奸商（`isKnownShady`）。
- **遺留死碼**（`Room.js:5218-5221`）：舊主動 `augurAbsolutePositive` 無法觸發且未被讀取。
