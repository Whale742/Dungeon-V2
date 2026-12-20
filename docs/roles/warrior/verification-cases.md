# 戰士 (`warrior`) — Golden Test 行為基準案例（Phase 0.5 定案）

1. **正常普攻與 `w_strike` 計算**：初始 HP 120 / ATK 8 / DEF 12，`basic` 基礎 `5`，`w_strike` 正常基礎 `18`、失衡基礎 `5` 並於下回合賦予 `warriorVulnerableTurns = 1`。
2. **`warriorStacks` 疊層與上限**：承受 16 次傷害事件（含全盾吸收），`warriorStacks` 上限 `15`（`ATK_base = 23`）；戰後清零。
3. **`warrior_resolve` 減傷與 `w_counter` 反擊**：施放 `w_strike` 後直接承傷套用 `0.4x`，回合末依 `warriorRoundDamage` 對存活敵人實例（`instanceId`）反擊物理傷害並歸零。
4. **`w_shield` 護盾與龜裂冷卻**：給予全隊 `round(0.4 * 120) = 48`（1 回合）；龜裂時冷卻 `3`，正常 `2`；對角鬥士轉為 `24` 鼓舞。
5. **`w_greatsword` 替換技能**：裝備後 `w_shield` 替換為 `w_cleave`（基礎 `25`），`w_strike` 維持原公式。
6. **無隊長技驗證**：戰士作為房主／隊伍成員時不再觸發已移除之 `leader_warrior` 護盾增傷。
