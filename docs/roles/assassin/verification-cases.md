# 刺客 (`assassin`) — Golden Test 行為基準案例（Phase 0.5 定案）

1. **基礎暴擊 50% 與 `s_blade` 80%（無腐蝕折半）**：驗證 `assassinCritRate` 不再受裝備腐蝕影響。
2. **初始匿蹤 1、每 3 回合衰減與隱身免疫**：隱身期間免疫敵擊與 DOT；施放攻擊類技能破隱。
3. **`s_stab` 暴擊重置冷卻與 `s_smoke` 不可暴擊**：驗證 `s_stab` 暴擊 CD=0、`s_smoke` 消耗全部層數且不暴擊。
4. **追擊精準鎖定觸發之敵人實例（`instanceId`）**：隊友攻擊實例 B 時，追擊亦打實例 B 且不破隱。
5. **無主動隊長技**：正式技能表不包含已移除之 `leader_assassin_execute`。
