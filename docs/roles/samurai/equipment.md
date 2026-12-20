# 武士 (`samurai`) — 職業專屬裝備（3 件）

> 依 Phase 0.5 原則，以 V1 正式程式為主並套用 DEC-12（無腐蝕）與 DEC-14（村雨架刀不跳過正常減傷）。

| 裝備 ID | 名稱 | 槽位 | 新版確認行為 | 唯一 | 狀態 | 圖示 |
|---|---|---|---|---|---|---|
| `sa_oboro` | 名刀・朧月 | `CLASS_EXCLUSIVE` | 每件主動攻擊傷害加算 `+10%`（依 V1 正式程式定案） | 否（可疊加） | `CONFIRMED` | `public/assets/equipment/exclusive/名刀・朧月.webp` |
| `sa_haori` | 殘心羽織 | `CLASS_EXCLUSIVE` | `bonusHp: 20`；狂刀額外給最低殘心敵人實例 +1 殘心；反擊固定 `5`；裝備村雨時完全停用（含 +20 HP） | `unique: true` | `CONFIRMED` | `public/assets/equipment/exclusive/殘心羽織.webp` |
| `sa_murasame` | 妖刀・村雨 | `CLASS_EXCLUSIVE` | `bonusHp: -15`；架刀成功時於**正常防禦與減傷結算後再乘以 0.5**（DEC-14）；反擊 `20 + parriedCount*2`；每失 1% 血主動傷 `+0.25%`；停用羽織 | 否（HP 可疊加，被動 boolean） | `CONFIRMED` | `public/assets/equipment/exclusive/妖刀・村雨.webp` |
