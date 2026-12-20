# 弓箭手 (`archer`) — 職業專屬裝備（4 件）

> 依 Phase 0.5 決策：移除 `a_bow` 與 `a_archangel_bow` 閃避懲罰（DEC-18）；移除裝備腐蝕（DEC-12）；未實作歷史文案不恢復。

| 裝備 ID | 名稱 | 槽位 | 新版確認行為 | 唯一 | 狀態 | 圖示 |
|---|---|---|---|---|---|---|
| `a_bow` | 破甲獵弓 | `CLASS_EXCLUSIVE` | `bonusAtk: 12`（物理）；**已移除閃避懲罰**。歷史降物抗文案未實作不恢復 | 否 | `CONFIRMED` | `public/assets/equipment/exclusive/破甲獵弓.webp` |
| `a_cloak` | 靈巧披風 | `CLASS_EXCLUSIVE` | `bonusHp: 20`。歷史閃避與追加攻擊文案未實作不恢復 | 否 | `CONFIRMED` | `public/assets/equipment/exclusive/靈巧披風.webp` |
| `a_archangel_bow` | 大天使重弓 | `CLASS_EXCLUSIVE` | `bonusAtk: 20`（物理）；**已移除 `dodgePenalty: 0.20`** | 否 | `CONFIRMED` | **缺失**（見 `MISSING_ASSETS.md`） |
| `a_crossbow` | 改良型重弩 | `CLASS_EXCLUSIVE` | 替換為齊射與裝填技能 | `unique: true` | `CONFIRMED` | `public/assets/equipment/exclusive/改良型重弩.webp` |
