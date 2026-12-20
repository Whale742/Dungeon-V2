# 智者 (`sage`) — 隊長技能規格

## 守勢推演（`leader_sage`）
- **類型**：`PASSIVE`（`game/constants.js:2231-2238`）
- **效果**（`Room.js:2349-2352`）：智者本人在 `hypothesis` 階段承受非真傷直接傷害時，獲得 `20%` 減傷（`Math.max(1, Math.floor(remaining * 0.80))`）。
