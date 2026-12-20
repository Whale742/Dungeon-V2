# 德魯伊 (`druid`) — 隊長技能規格

## 自在化形（`leader_druid`）
- **類型**：`ACTIVE`（每場戰鬥 1 次，`game/constants.js:2175-2182`）
- **主動選項（`Room.js:2966-2976, 6842-6867`）**：可指定變身 `dru_form_wolf`（狼人 + 立即爪擊）或 `dru_form_treant`（遠古樹精 + 護盾）；變身期間禁用。
- **已知缺漏**：即使裝備 `dru_beast` 亦無 `dru_form_bear` 隊長選項；且 `dru_form_wolf` 未觸發魔狼族長投降彩蛋。
