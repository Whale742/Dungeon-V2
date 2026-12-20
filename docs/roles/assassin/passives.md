# 刺客 (`assassin`) — 被動技能規格

## 匿蹤追殺（`game/assassin.js:1-29`）
- **基礎暴擊**：`50%`（裝備 `s_blade` 額外 `+30% * mult`，上限 100%）。
- **輕甲易傷**：受到直接傷害 `Math.floor(dmg * 1.25)`（`Room.js:7423`、`role-mechanics.js:679`）。
- **陷阱免疫**：地圖陷阱 100% 迴避（`Room.js:1890-1894`）。
- **隱身與免疫**：回合初若有 `stealthStacks > 0` 進入隱身（`isHiddenThisRound = true`）；隱身期間完全免疫流血、玩家 DOT、詩人狂熱扣血、敵人攻擊與非 DOT 鎖定。施放任一 `OFFENSIVE` 行動立即破隱。
- **匿蹤衰減**：每第 3 回合初（`battleRound >= 3 && battleRound % 3 === 0`）自動 `stealthStacks = max(0, stealthStacks - 1)`。
