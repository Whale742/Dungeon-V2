# 陰陽師 (`onmyoji`) — 隊長技能規格

## 萬符歸宗（`leader_onmyoji` / `onm_all_talismans`）
- **類型**：`ACTIVE`（每戰 1 次）+ 開戰第 1 回合壓制深淵 Boss 隨從。
- **已知測試矛盾**：`game/onmyoji.js:62` 已改為「每名存活敵人隨機 2–5 張」（見 `combat-lab.test.js:538`），但舊測試 `game/Room.test.js:793-802` 仍斷言全場總數 `=== 10` 導致失敗（`12 !== 10`），詳見 `KNOWN_ISSUES.md`。
