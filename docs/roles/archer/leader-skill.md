# 弓箭手 (`archer`) — 隊長技能規格

## 疾風步法（`leader_archer`）
- **類型**：`PASSIVE`（`game/constants.js:2151-2158`）
- **戰鬥與陷阱效果**（`Room.js:1896-1902, 7850-7852`）：全隊在 `checkDodge` 獲得 `+20%` 閃避率（適用敵方攻擊與地圖陷阱）。
- **未明文化之地圖效果**：
  - `tryScoutColumn`（`Room.js:365-366`）：第 3、6、8 欄偵查率 `+35%`（`0.40 → 0.75`）。
  - `getClientHexMap`（`Room.js:454`）：已偵查或揭露的寶箱格直接標記 `isKnownMimic`。
- **遺留死碼**（`Room.js:5172-5175`）：舊主動 `isMarkedByArcherLeader` 無法觸發。
