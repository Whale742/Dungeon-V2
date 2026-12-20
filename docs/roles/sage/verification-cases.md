# 智者 (`sage`) — Golden Test 行為基準案例

1. **`η(X)` 與 `sageEquationAttack` 獨立計算**：驗證物理裝備與通關攻擊納入 `sageEquationAttack`，降攻／腐蝕／魔攻不影響；`X=30, ATK=14` 時 `η = 0.42 + 52.5/110`。
2. **求解禁重複與 `sageDebt` 支付時機**：假設用 `sge_induce` 後求解不可再用 `sge_induce`；求解選 `sge_induce` 排程 +20 負債，於下個可行動選技開始扣 `sageX`（暈眩回合延後）。
3. **四大數學特性同時觸發**：例如 `operand = 2`（EVEN+PRIME）、`operand = 9`（ODD+SQUARE）、`operand = 4`（EVEN+SQUARE）均正確同時觸發護盾／易傷／15 真傷重置冷卻／Boss 減傷。
4. **多敵人餘數分配與 `X > 60` 衰減順序**：驗證先算傷害與混亂機率，再扣 `ceil((X-60)*0.20)` 最後加 `base + bonus`。
