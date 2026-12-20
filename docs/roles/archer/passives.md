# 弓箭手 (`archer`) — 被動技能規格

## 敏銳身法（`dodgeRate`）
- **基礎閃避率**：`0.40`（40%），適用於敵方直擊、`enemy-mechanics` 攻擊（除非 `noDodge`）與地圖陷阱（`Room.js:1898, 7473-7486, 7843-7854`）。
- **減益與覆寫**：
  - 蹲伏（`isCrouchedThisRound`）：強制閃避率為 `0` 並清除 `archerNextDodgeBonus`。
  - 裝備重弓懲罰：每件 `a_archangel_bow`（以及程式中誤列入的 `a_bow`！）降低 `-0.20` 閃避率，下限 `0`。
  - 弓箭手隊長被動額外 `+0.20`。
