# 鍊金術士 (`alchemist`) — 被動技能規格

## 命運調和與免費提煉
- **DOT 快照規則**：敵方 DOT 依施放當下 `A魔` 快照並可疊加累加傷害（友軍反噬為固定常數 8/10/5/6）。
- **治療藥水提煉（`grantAlchemistPotion`，`Room.js:3860-3875`）**：施放 `basic` 或 `alc_flask` 後，有 `15%`（鍊金隊長時 `40%`）機率獲得 1 瓶 `consumable_healing_potion` 至個人 4 格背包。
