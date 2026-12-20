# 智者 (`sage`) — 技能完整規格

> 三個主動技能之本體攻擊公式皆相同：`Math.floor(applyFateBlessing(p, Math.round(3 + 0.5 * P)) * bardDmgMultiplier)`（初始 `10`）；求解階段禁用 `p.sagePreviousAction`，並於行動後立即執行 `p8ResolveEquation`（`role-mechanics.js:1025-1147`）。

## 1. 普通攻擊 — `basic`（基礎演算，CD 0 / Priority 8）
- **假設**：`sageOperand += Math.floor(actualDmg * 0.5)`。
- **求解**：`operand += 2`；成長 `base = 10`，成功 `60%`，額外 `Math.round(5 + operand * 0.30)`。

## 2. 主動技能 1 — `sge_deduce`（原子坍縮，CD 1 / Priority 8）
- **本體攻擊**：物理抗性穿透 `penetration: 0.5`（50%）。
- **假設**：`sageOperand += actualDmg`。
- **求解**：`operand += 5`；成長 `base = 14`，成功 `50%`，額外 `Math.round(7 + operand * 0.30)`。

## 3. 主動技能 2 — `sge_induce`（慣性取樣，CD 1 / Priority 8）
- **假設**：開啟當回合取樣（`sageInduction = true`），所有 `enemy_direct` 承傷之 `hpDmg + tempAbsorbed` 累加至 `sageOperand`（排除 DOT、混亂自傷、0 傷）。
- **求解**：`operand += (operand % 2 === 0 ? 9 : 8)`（結果必為奇數）；排程 `sageDebt += 20`（於下個可行動選技開始時扣除 `sageX`）；成長 `base = 4`，成功 `40%`，額外 `Math.round(2 + operand * 0.15)`。

## 4. 觸發爆發 — `sge_equation`（方程結算，`role-mechanics.js:12-35, 1025-1147`）
- **方程攻擊力 `sageEquationAttack(p)`**：`(ATK_base ?? 14) + victoryAtkBonus + PAtk_gear + sum(equip.physical)`（不受降攻、星系、腐蝕、魔攻影響）。
- **效率函數**：`η(X) = sageEquationAttack * 0.03 + (1.75 * X) / (X + 80)`（初始 14×0.03 = 0.42）。
- **混亂與成功判定（三態單擲骰）**：
  - `confusionChance = Math.min(0.25, 0.05 + Math.floor(Math.max(0, X - 60) / 10) * 0.01)`。
  - `lensBonus = (lens ? 0.10 + (lens - 1) * 0.05 : 0) * corrosion`；`successChance = Math.min(growth.success + lensBonus, 1 - confusionChance)`。
  - 傷害裝備乘區 `R = 1 + (rule ? 0.10 + (rule - 1) * 0.05 : 0) * corrosion`。
  - **總原始傷害**：`raw = Math.round(Math.round(Math.abs(operand * η(X))) * R * (CONFUSION ? 0.8 : 1))`。
- **全體均分（`splitEquationDamage`）**：均分至所有 `getAttackableEnemies(p)`（前 `raw % n` 敵人 +1），以 `equation: true`（跳過通用易傷／星系／超載／凱旋／蝕體／破綻，但仍吃卜者 `reversedOmen` 與 DEF／物抗）結算；`EVEN` 穿透 40%、`ODD` 穿透 100%。
- **思緒紊亂（`CONFUSION`）**：對隨機一名存活友軍（獨活則自己）造成 `10` 真傷（實際程式 `kind: 'sage_confusion'` 在 `Room.js:2329,2371` 繞過護盾與邊界鎖血，與文案矛盾！）。
- **四大數學特性（依最終 `operand` 同時觸發）**：
  - **`EVEN`（偶數）**：物穿 40%；以主方程總實傷 `Math.floor(actual * 0.4)` 均分給予全隊 2 回合 `sage` 護盾（每人單次上限 `floor(p.maxHp * 0.20)`，全智者共用取最大值並刷新）。
  - **`ODD`（奇數）**：物穿 100%；對存活目標施加下回合 `sage_exposed`（承傷 +10%，與 `dissociate` 不疊加）。
  - **`PRIME`（質數）**：對剩餘存活敵人再均分 `15` 真實傷害；立即重置智者全部冷卻為 0（含本回合即將寫入之冷卻 `sagePrimeResetPending`）。
  - **`SQUARE`（完全平方數）**：對存活目標施加下回合 `sage_square`（Boss 非角鬥場直傷 `*0.75`）。
- **衰減與成長順序**：先以衰減前 `X` 算傷害與混亂，再執行 `decay = Math.ceil(Math.max(0, X - 60) * 0.20)` → `sageX = Math.max(0, X - decay) + growth.base + (SUCCESS ? growth.bonus : 0)`。
