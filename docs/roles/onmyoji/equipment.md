# 陰陽師 (`onmyoji`) — 職業專屬裝備（3 件）

| 裝備 ID | 名稱 | 槽位 | 實際程式碼數值 | 實際程式碼被動 / 技能修改 | 唯一 / 腐蝕 | 圖示 |
|---|---|---|---|---|---|---|
| `onm_brush` | 朱砂御筆 | `CLASS_EXCLUSIVE` | 無 | 普攻 `25%` 機率隨機貼 1 張符咒 | 可疊加（boolean） | `public/assets/equipment/exclusive/朱砂御筆.webp` |
| `onm_kariginu` | 退魔水引狩衣 | `CLASS_EXCLUSIVE` | 無 | 一般符咒每回合老化增量由 `+10%` 降至 `+5%`（腐蝕時 `+7.5%`） | 可疊加（boolean）；受腐蝕折算 | `public/assets/equipment/exclusive/退魔水引狩衣.webp` |
| `onm_mirror` | 八咫靈鏡 | `CLASS_EXCLUSIVE` | 無 | 百符引爆每張符咒額外 `+2 * statMultiplier(p)` 傷害 | 可疊加（boolean）；受腐蝕 | `public/assets/equipment/exclusive/八咫靈鏡.webp` |
