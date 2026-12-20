# 鍊金術士 (`alchemist`) — 隊長技能規格

## 高產萃取（`leader_alchemist`）
- **類型**：`PASSIVE`（`game/constants.js:2239-2246`）
- **效果**（`Room.js:3862`）：`grantAlchemistPotion` 獲得免費治療藥水的機率由 `15%` 提升至 `40%`。
- **遺留死碼**（`Room.js:5179-5199`）：`useLeaderSkill` 仍殘留舊主動「戰地調配」（已因 `type === 'PASSIVE'` 無法執行）。
