# 鍊金術士 (`alchemist`) — 職業專屬裝備（3 件）

> 依 Phase 0.5 原則，以 V1 正式程式實際行為為準；已移除裝備腐蝕（DEC-12）；未實作歷史文案不自動恢復。

| 裝備 ID | 名稱 | 槽位 | 新版確認行為（依 V1 正式程式） | 唯一 | 狀態 | 圖示 |
|---|---|---|---|---|---|---|
| `alc_flask` | 賢者燒瓶 | `CLASS_EXCLUSIVE` | `bonusAtk: 15`（魔法）。歷史 DoT 延長文案未實作不恢復 | 否 | `CONFIRMED` | `public/assets/equipment/exclusive/賢者燒瓶.webp` |
| `alc_robe` | 防護生化袍 | `CLASS_EXCLUSIVE` | `bonusHp: 20`。歷史文案被動未實作於此件，不恢復 | 否 | `CONFIRMED` | `public/assets/equipment/exclusive/防護生化袍.webp` |
| `alc_burette` | 精密滴管 | `CLASS_EXCLUSIVE` | 使 `alc_flask` 造成之友軍反噬 DOT 傷害減半（`Math.floor(val * 0.5)`，`Room.js:2018-2020`） | 否 | `CONFIRMED`（保留 V1 現行實作） | `public/assets/equipment/exclusive/精密滴管.webp` |
