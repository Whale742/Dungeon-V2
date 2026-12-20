# 戰士 (`warrior`) — 跨職業與系統交互作用

- **卜者 (`augur`)**：預設觀測第 2 順位（`p2`）；`applyFateBlessing` 加成 `basic`、`w_strike`、`w_shield`、`w_cleave`（不加成 `w_counter`）；`interveneNegative` 可攔截 `w_strike`（20% 失衡）與 `w_shield`（25% 龜裂）。
- **角鬥士 (`gladiator`)**：接受 `w_shield` 時不獲得護盾，轉化為 `Math.floor(baseShield / 2)` 鼓舞（物攻上限 40）。
- **鍊金術士 (`alchemist`)**：`alc_fate` 可淨化 `warriorVulnerableTurns`；`alc_acid` 裝備減半影響 `w_sword` 與 `w_armor`，但不影響 `w_greatsword`。
- **吟遊詩人 (`bard`) / 聖騎士 (`paladin`)**：`bardDmgMultiplier` 與榮耀護盾乘區加成主動攻擊，不加成回合末 `w_counter`。
