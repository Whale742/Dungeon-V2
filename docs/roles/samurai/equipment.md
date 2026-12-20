# 武士 (`samurai`) — 職業專屬裝備（3 件）

| 裝備 ID | 名稱 | 槽位 | 實際程式碼數值 | 實際程式碼被動 / 技能修改 | 唯一 / 腐蝕 | 圖示 |
|---|---|---|---|---|---|---|
| `sa_oboro` | 名刀・朧月 | `CLASS_EXCLUSIVE` | 無 | 每件主動攻擊傷害加算 `+10% * corrosion`（`專屬裝備.md` 舊案為未格擋每 20 傷 +1 魂） | 可疊加；受腐蝕 | `public/assets/equipment/exclusive/名刀・朧月.webp` |
| `sa_haori` | 殘心羽織 | `CLASS_EXCLUSIVE` | `bonusHp: 20`（受腐蝕） | 狂刀額外給最低殘心敵 +1 殘心；反擊固定 `5`；**裝備村雨時完全停用（含 +20 HP）** | `unique: true` | `public/assets/equipment/exclusive/殘心羽織.webp` |
| `sa_murasame` | 妖刀・村雨 | `CLASS_EXCLUSIVE` | `bonusHp: -15`（受腐蝕變 -8） | 招架改承 50% 傷（跳過 DEF）、反擊 `20 + parriedCount*2`、每失 1% 血主動傷 `+0.25% * mult`、停用羽織 | 可疊加 HP 扣減（被動 boolean） | `public/assets/equipment/exclusive/妖刀・村雨.webp` |
