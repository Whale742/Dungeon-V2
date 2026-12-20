# 戰士 (`warrior`) — 隊長技能規格

## 堅盾戰意（`leader_warrior`）
- **類型**：`PASSIVE`（`game/constants.js:2135-2142`）
- **戰鬥效果**（`game/Room.js:5594-5596`）：隊伍中任意角色持有 `kind === 'warrior' && value > 0` 的護盾時，該角色當次行動 `leaderDmgMultiplier *= 1.10`（造成傷害 +10%）。
- **未明文化之地圖事件效果**（`game/Room.js:4884-4899`）：在隨機事件 `ALTAR`（祭壇）執行 `sacrifice` / `pray` 時，全隊扣血由 20% 降為 10%（`Math.max(1, Math.floor(p.maxHp * 0.10))`，日誌標籤為「堅守陣線」）。
- **隊長交接**：戰中轉讓於下一場戰鬥開始時生效。
- **未來系統依賴**：需護盾來源標籤（`kind`）與隨機事件鉤子。
