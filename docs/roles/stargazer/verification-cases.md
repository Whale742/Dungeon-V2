# 觀星者 (`stargazer`) — Golden Test 行為基準案例（Phase 0.5 定案）

1. **`sg_observe` 五天體確認公式**：`star` 基礎 `22`（`5+1.5M`）、`planet` `25/35`、`galaxy` 全隊 `+ATK_base * (1.0/1.5)`、`blackhole` `1.0x/2.5x` 真傷、`boundary` 永久鎖 1 HP。
2. **`sg_clock` 延後冷卻結算與 `overload` 縮放**：驗證冷卻寫入後才套用時計效果，`overload` 附加 `round(1 + 0.35 * M)`。
3. **`sg_cloak` 依敵人實例 `instanceId` 統計段數**：多敵人場僅統計該行動 Boss 實例的受擊段數。
