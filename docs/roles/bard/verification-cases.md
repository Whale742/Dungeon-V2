# 吟遊詩人 (`bard`) — Golden Test 行為基準案例（Phase 0.5 定案）

1. **`b_heal` 正常與走音（無隊長加成）**：初始 H=70，正常全隊 `22` + 單體 `28`；走音全隊 `5`；裝備 `b_harp` 加算 +10%/件。
2. **`b_buff` 乘區不疊加**：2 位詩人同回合施放仍為 `1.50x`。
3. **`b_revive` 復活與脫力**：恢復 `floor(maxHp * 0.35)` HP，雙方下回合皆無法行動。
4. **`b_violin` 替換技能**：`b_nocturne` 鎖定目標實例 `instanceId` 判定催眠；`b_frenzy` 升至 `1.70x` 並於下回合初扣全隊 20% maxHp。
