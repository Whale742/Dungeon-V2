# 織夢術士 (`dreamweaver`) — Golden Test 行為基準案例（Phase 0.5 定案）

1. **`dw_butterfly` 多敵人獨立 `instanceId` 判定**：對非首號敵人實例施加夢蝶時，正確依該實例陣營與 `instanceId` 觸發 `dream_heal` 或 `nightmare`。
2. **`dissociate` 與 `sage_exposed` 互斥**：同一次傷害結算絕不重複套用兩個 +10% 易傷。
3. **`dw_loom` 全隊 +20 HP 與無腐蝕**：無裝備腐蝕影響，且無已移除之隊長強制正面效果。
