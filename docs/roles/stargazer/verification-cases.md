# 觀星者 (`stargazer`) — Golden Test 行為基準案例

1. **`sg_observe` 五天體數值（含 `sg_eye`）**：驗證 `star`（22）、`planet`（25/35 + 10%/30% 暈眩）、`galaxy`（全隊 `ATK_base` +100%/150%）、`blackhole`（1.0x/2.5x 真傷，無天眼自傷全隊 5 真傷）、`boundary`（鎖血 1 HP 且整場持久）。
2. **`sg_clock` 延後冷卻結算**：施放 `sg_clock` 後須於標準冷卻寫入完成後才扣減／歸零／增加全隊冷卻，且 `overload` 僅對非普攻技能生效一次。
3. **`sg_cloak` 段數統計**：菁英 Boss 行動後統計本回合玩家端有效傷害段數 `N`，追加 `10 + N` 魔法傷害且不重複觸發自身。
