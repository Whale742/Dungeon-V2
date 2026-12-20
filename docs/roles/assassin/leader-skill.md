# 刺客 (`assassin`) — 隊長技能規格

## 絕命處決（`leader_assassin` / `leader_assassin_execute`）
- **類型**：`ACTIVE`（每場戰鬥 1 次，透過 `lockAction` 施放，`game/constants.js:2247-2254`）
- **效果**：必定暴擊的高額物理處決，並於命中後觸發 `+1 stealthStacks`。
- **未明文化之奸商事件效果**（`Room.js:4018, 4434-4458`）：遇到黑市奸商時解鎖 `steal`（標籤「無聲行軍」）：50% 偷取首件裝備並和平離開，50% 失敗開戰 `shady_merchant`。
