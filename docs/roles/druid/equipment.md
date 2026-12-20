# 德魯伊 (`druid`) — 職業專屬裝備（3 件）

> 依 Phase 0.5 原則，以 V1 正式程式實際行為為準；已移除裝備腐蝕（DEC-12）。

| 裝備 ID | 名稱 | 槽位 | 新版確認行為（依 V1 正式程式） | 唯一 | 狀態 | 圖示 |
|---|---|---|---|---|---|---|
| `dru_amulet` | 荒野守護符 | `CLASS_EXCLUSIVE` | `bonusHp: 30`。歷史 10% 額外召喚文案未實作不恢復 | 否 | `CONFIRMED` | `public/assets/equipment/exclusive/荒野守護符.webp` |
| `dru_resonance` | 自然共鳴 | `CLASS_EXCLUSIVE` | 小樹精 `maxHp +5`、幼狼 `atk +2`（依 V1 正式程式 `Room.js:6636,6677` 定案） | 否（boolean） | `CONFIRMED` | `public/assets/equipment/exclusive/自然共鳴.webp` |
| `dru_beast` | 野獸招喚 | `CLASS_EXCLUSIVE` | 將 `bear` 加入 `dru_transform` 隨機池（各 1/3） | 否（boolean） | `CONFIRMED` | `public/assets/equipment/exclusive/野獸招喚.webp` |
