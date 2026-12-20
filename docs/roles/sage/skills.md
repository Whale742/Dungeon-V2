# 智者 (`sage`) — 技能完整規格

> **規格狀態**：`CONFIRMED`（未實作：`NOT_IMPLEMENTED`；已套用 DEC-15、DEC-16、DEC-17）  
> 三個主動技能之本體攻擊基礎公式皆為 `Math.round(3 + 0.5 * P)`（初始 `10`）；求解階段禁用 `sagePreviousAction`，並於行動後立即觸發 `sge_equation`。

## 1. 普通攻擊 — `basic`（基礎演算，CD 0 / Priority 8）
- **假設**：`sageOperand += Math.floor(actualDmg * 0.5)`。
- **求解**：`operand += 2`；成長 `base = 10`，成功 `60%`，額外 `Math.round(5 + operand * 0.30)`。

## 2. 主動技能 1 — `sge_deduce`（原子坍縮，CD 1 / Priority 8）
- **本體攻擊**：物理抗性穿透 `penetration: 0.5`（50%）。
- **假設**：`sageOperand += actualDmg`。
- **求解**：`operand += 5`；成長 `base = 14`，成功 `50%`，額外 `Math.round(7 + operand * 0.30)`。

## 3. 主動技能 2 — `sge_induce`（慣性取樣，CD 1 / Priority 8）
- **假設**：開啟當回合取樣，僅統計**敵方直接攻擊**承傷（排除 DOT、混亂自傷等非敵方來源）累加至 `sageOperand`。
- **求解**：`operand += (operand % 2 === 0 ? 9 : 8)`（必為奇數）；排程 `sageDebt += 20`（下個可行動選技開始扣 `sageX`）；成長 `base = 4`，成功 `40%`，額外 `Math.round(2 + operand * 0.15)`。

## 4. 觸發爆發 — `sge_equation`（方程結算）
- **方程攻擊力**：`sageEquationAttack = (ATK_base ?? 14) + victoryAtkBonus + PAtk_gear + sum(equip.physical)`（不受降攻、星系、魔攻影響；已無腐蝕）。
- **效率函數**：`η(X) = sageEquationAttack * 0.03 + (1.75 * X) / (X + 80)`（依 V1 正式程式定案）。
- **混亂與成功判定（三態單擲骰）**：`confusionChance = Math.min(0.25, 0.05 + Math.floor(Math.max(0, X - 60) / 10) * 0.01)`；`lensBonus = lens ? 0.10 + (lens - 1) * 0.05 : 0`；`R = 1 + (rule ? 0.10 + (rule - 1) * 0.05 : 0)`；總原始傷害 `raw = Math.round(Math.round(Math.abs(operand * η(X))) * R * (CONFUSION ? 0.8 : 1))`。
- **全體均分與獨立標籤（DEC-16）**：均分至全場存活可攻擊敵人實例（`instanceId`），透過統一傷害系統之特殊標籤結算：**不受到卜者逆位凶兆（`reversedOmen`）傷害放大（DEC-16）**，亦維持排除通用增傷與一般易傷；`EVEN` 物穿 40%、`ODD` 物穿 100%。
- **思緒紊亂自傷新規則（DEC-15）**：
  - 對隨機一名存活友軍（獨活則自己）造成 `10` 點自傷／友軍傷害。
  - **可被一般護盾與適用之生命保護效果吸收**（不再繞過護盾！）。
  - **傷害來源分類為非敵方攻擊（`TDD-002`）**：不得觸發武士架刀／反擊、戰士受傷疊層、角鬥士受擊鬥志、智者慣性取樣或其他限敵方攻擊觸發之反應技能。
- **四大數學特性**：
  - **`EVEN`**：物穿 40%；以主方程總實傷 `floor(actual * 0.4)` 均分給予全隊 2 回合 `sage` 護盾（單人上限 `floor(maxHp * 0.20)`）。
  - **`ODD`**：物穿 100%；施加下回合 `sage_exposed`（+10% 承傷；**不得與織夢 `dissociate` 同時生效 DEC-17**，具體優先／覆蓋規則待 `TDD-007` `PENDING_DESIGN`）。
  - **`PRIME`**：對剩餘存活敵人實例再均分 `15` 真傷；重置智者全部冷卻為 0。
  - **`SQUARE`**：施加下回合 `sage_square`（敵方非角鬥場直傷 `*0.75`）。
- **衰減與成長順序**：先以衰減前 `X` 算傷害與混亂，再扣 `Math.ceil(Math.max(0, X - 60) * 0.20)`，最後加 `growth.base + (SUCCESS ? growth.bonus : 0)`。
