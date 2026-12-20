# 聖騎士 (`paladin`) — 隊長技能規格

## 聖光庇護（`leader_paladin`）
- **類型**：`PASSIVE`（`game/constants.js:2183-2190`）
- **戰鬥效果**（`Room.js:5873-5877`）：聖騎士普攻獲得之 `2x 實傷` 護盾改為**全體存活隊友**共同獲得。
- **祭壇事件效果**（`Room.js:4926-4938`）：在 `ALTAR` 事件解鎖 `purify`（聖光淨化），全隊回復 `floor(maxHp * 0.30)` 並獲 `+15 tempHp`。
- **遺留死碼**（`Room.js:5200-5203`）：舊主動 `paladinFatalGuard`（不屈誓約鎖 1 HP）無法觸發。
