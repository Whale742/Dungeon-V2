# 陰陽師 (`onmyoji`) — 被動技能規格

## 符咒老化與重觸發（`game/onmyoji.js:33-56`）
- **延遲結算時機**：回合初標記 `talismanPendingRound`，於玩家行動階段之「優先級 `0` 屏障」（`onm_detonate` 之後、所有 `>= 1` 技能之前）執行 `ageTalismans`。
- **脫落機率遞增**：
  - 一般符咒（`source='normal'`）：初始脫落率 `0%`，每回合檢定未脫落則增加 `increment`（預設 `+10%`，裝備 `onm_kariginu` 為 `+5%`，受腐蝕折算為 `+7.5%`），上限 `70%`。
  - 隊長符咒（`source='leader'`）：每回合固定 `+5%`，上限 `30%`。
- **重觸發上限**：從留存符咒中以 Partial Fisher–Yates 隨機抽取最多 **5 張** 作為當回合 `activeTalismans` 生效。
