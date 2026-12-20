# 織夢術士 (`dreamweaver`) — Golden Test 行為基準案例

1. **潛意識混淆四態與還原**：`nightmare_weak` 將敵方 HP/maxHp 縮為 90%，到期等比還原；`mirror` 互換物魔抗；`dw_spindle` 升至 75%；`dw_history` 延長 +1 回合。
2. **`dw_butterfly` 與隊長強制正面**：織夢為隊長時對敵必為 `nightmare`（真傷穿防抗）、對友必為 `dream_heal`（轉補不超量）。
3. **`dw_false_dream` 重算與到期還原**：驗證 `shallow/deep/lone/horde` 倍率公式與到期精準還原 `originalMaxHp` / `originalAttack`。
