# 戰士 (`warrior`) — 跨職業與系統交互作用

- **卜者 (`augur`)**：預設觀測第 2 順位；`applyFateBlessing` 加成 `basic`、`w_strike`、`w_shield`、`w_cleave`（不含 `w_counter`）；`interveneNegative` 可攔截 `w_strike`（20% 失衡）與 `w_shield`（25% 龜裂）。
- **角鬥士 (`gladiator`)**：接受 `w_shield` 轉化為 `Math.floor(baseShield / 2)` 鼓舞（物攻上限 40）。
- **鍊金術士 (`alchemist`)**：`alc_fate` 可淨化 `warriorVulnerableTurns`。裝備效果減半腐蝕已移除（DEC-12）。
- **吟遊詩人 (`bard`) / 聖騎士 (`paladin`)**：傷害乘區加成主動攻擊，不加成回合末 `w_counter`。
