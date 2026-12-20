# 吟遊詩人 (`bard`) — Golden Test 行為基準案例

1. **`b_heal` 正常與走音**：初始 H=70，正常全隊 `22` + 單體 `28`（超量治療轉暫存生命）；走音僅全隊 `5` 且無單體治療。
2. **`b_buff` 乘區不疊加**：2 位詩人同回合施放 `b_buff`，`baseBardDmgMultiplier` 仍為 `1.50`。
3. **`b_revive` 復活與脫力**：復活陣亡隊友至 `floor(maxHp * 0.35)` HP，施法者與復活者下回合皆 `stunnedNextTurn = true`；目標有 `noReviveFloor` 時失敗。
4. **`b_violin` 替換與狂亂自扣**：裝備提琴後 `b_frenzy` 將乘區升至 `1.70`，下回合初全隊扣 `20% maxHp`（隱身刺客免疫）。
5. **`b_robe` 回合初自動治療**：每回合初自動治療最低血量友軍 `floor(p.maxHp * 0.05)`。
