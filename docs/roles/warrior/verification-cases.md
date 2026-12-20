# 戰士 (`warrior`) — Golden Test 行為基準案例

1. **正常普攻與 `w_strike` 計算**：初始 HP 120 / ATK 8 / DEF 12，無裝備無 Buff 時 `basic` 基礎 `5`，`w_strike` 正常基礎 `18`，失衡基礎 `5` 且下回合獲得 `warriorVulnerableTurns = 1`（+20% 承傷）。
2. **`warriorStacks` 疊層與上限**：連續承受 16 次傷害事件（含全盾吸收），`warriorStacks` 止步於 `15`，`ATK_base` 為 `8 + 15 = 23`；戰鬥勝利後歸零。
3. **`warrior_resolve` 減傷與 `w_counter` 反擊**：施放 `w_strike` 後敵方直擊 50 傷害，實際承傷乘以 `0.4`（再算 DEF），回合末對存活敵人反擊等量 `warriorRoundDamage` 物理傷害並歸零；敵人提前死亡時不反擊。
4. **`w_shield` 護盾與龜裂冷卻**：施放 `w_shield` 給予全隊 `round(0.4 * 120) = 48`（1 回合）；觸發 25% 龜裂時冷卻為 `3`，正常為 `2`。
5. **`w_greatsword` 替換技能與免疫腐蝕**：裝備 `w_greatsword` 後 `w_shield` 替換為 `w_cleave`（基礎 `25`），於 `corrosionTurns > 0` 時仍免減半。
6. **隊長技 `leader_warrior` 增傷**：戰士為隊長且友軍持有 `kind='warrior'` 護盾時，友軍行動獲得 `1.10x` 傷害加成；無護盾時不加成。
7. **跨職業（角鬥士與卜者）**：對角鬥士施放 `w_shield` 轉換為 `24` 鼓舞；卜者觀測時可攔截 20% 失衡與 25% 龜裂。
