# 弓箭手 (`archer`) — 被動技能規格

## 敏銳身法（`dodgeRate`）— `CONFIRMED`
- **基礎閃避率**：`40%`（`0.40`），適用敵方攻擊與地圖陷阱（陷阱系統詳見 Phase 1）。
- **蹲伏限制**：`isCrouchedThisRound = true` 時強制閃避率為 `0` 並享有 20% 減傷（保留）。
- **Phase 0.5 變更（DEC-18）**：已移除 `a_bow` 與 `a_archangel_bow` 的裝備閃避懲罰，不再因裝備專屬弓降低閃避率。
