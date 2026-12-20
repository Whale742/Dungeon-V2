# 刺客 (`assassin`) — 被動技能規格

## 匿蹤追殺 — `CONFIRMED`
- **基礎暴擊率**：`50%`（依 V1 正式程式定案；裝備 `s_blade` 升至 `80%`）。
- **輕甲易傷**：直接承傷 `1.25x`。
- **陷阱免疫**：地圖陷阱 100% 迴避（探索系統詳見 Phase 1）。
- **隱身與衰減**：每第 3 回合初 `stealthStacks = Math.max(0, stealthStacks - 1)`；回合初 `stealthStacks > 0` 進入隱身，免疫敵方直擊、流血、DOT 與詩人狂熱自扣；施放 `OFFENSIVE` 技能立即破隱。
