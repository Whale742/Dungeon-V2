# 鍊金術士 (`alchemist`) — 專屬資源與狀態

| 狀態 | 生效對象 | 規則與生命週期 |
|---|---|---|
| `poison / burn / fracture / chill` | 敵人實例（`instanceId`）／友軍 | 回合初結算；同種疊加刷新回合並累加傷害；刺客隱身、角鬥士免疫（細則待 `TDD-007`） |
| `alchemy_vulnerable` | 隊伍 | `alc_fate` 失敗下回合全隊直接承傷 `+20%`（角鬥士免疫） |
| ~~腐蝕（裝備效果減半）~~ | — | `REMOVED`（DEC-12） |
