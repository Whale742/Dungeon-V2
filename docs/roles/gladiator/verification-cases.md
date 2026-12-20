# 角鬥士 (`gladiator`) — Golden Test 行為基準案例（Phase 0.5 定案）

1. **負面與 DOT 免疫 + 鼓舞上限 40**：驗證鼓舞轉換（盾/2、療/4、`g_cuirass` ×1.5）與 +40 封頂。
2. **角鬥場 `bloodsong` 與目標 `instanceId` 隔離**：僅角鬥士與指定敵人實例可行動，`浴血裁決` 消耗 `bloodsong` 不扣本體 HP，離場回補剩餘血池並賦予友軍凱旋。
3. **無隊長場內 +10% 增傷**：已移除 `leader_gladiator`。
