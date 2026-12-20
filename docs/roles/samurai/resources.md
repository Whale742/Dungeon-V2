# 武士 (`samurai`) — 專屬資源與狀態

| 資源 / 狀態 | 規則與上下限 | HUD 需求 |
|---|---|---|
| `enemy.zanshin[samuraiId]` | 每名敵人對每位武士獨立 `0..8` 層，免疫抗性與淨化 | 敵方殘心層數圖示 |
| `soul`（武魂） | 全場存活敵人身上屬於此武士之殘心總和（無總上限）；戰後清零 | `SamuraiSoulHud` 專屬武魂計量器（>=4 就緒發光） |
| `kyoutou / parryChance / parriedCount` | 單回合有效，回合初重置（`parryChance = 0.4`） | 招架姿態提示 |
