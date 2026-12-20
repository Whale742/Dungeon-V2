# 法師 (`mage`) — 隊長技能規格

## 魔力共鳴（`leader_mage`）
- **類型**：`PASSIVE`（`game/constants.js:2143-2150`）
- **戰鬥效果**（`game/Room.js:2214-2222, 2279-2287`）：
  - 任何非共鳴治療（`!options.isResonance`）進入 `applyHealWithOverheal` 或 `applyHealCapped` 時：
  - `resonanceAmount = Math.max(1, Math.round(healAmount * 0.70))`。
  - 主目標治療量改為 `resonanceAmount`（70%），並對所有其他存活玩家執行 `applyHealWithOverheal(ally, resonanceAmount, { ...options, isResonance: true })`（可產生暫存超量生命）。
- **未明文化事件效果**（`Room.js:5096-5107`）：`REFORGE` 事件解鎖 `convert_magic`（設定 `item.isMagic = true`，但 `stats.js` 實際未讀取 `isMagic`）。
- **遺留死碼**（`Room.js:5168-5171`）：舊主動 `magePierceNextMagic` 無法觸發且未被讀取。
