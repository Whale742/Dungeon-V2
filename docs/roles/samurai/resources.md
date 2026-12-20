# 武士 (`samurai`) — 專屬資源與狀態

| 資源 / 狀態 | 規則與上下限 | HUD 需求 |
|---|---|---|
| `enemyInstance.zanshin[samuraiId]` | 每敵人實例對每位武士獨立 `0..8` 層 | 敵方殘心層數 |
| `soul`（武魂） | 全場存活敵人實例之本武士殘心總和；戰後清零 | `SamuraiSoulHud`（>=4 就緒） |
| `kyoutou / parryChance / parriedCount` | 單回合有效，回合初重置（`parryChance = 0.4`） | 招架姿態提示 |
