# 法師 (`mage`) — 職業專屬裝備（3 件）

> 依 Phase 0.5 原則，以 V1 正式程式實際行為為準；已移除裝備腐蝕（DEC-12）；吸血遵循統一吸血規則（DEC-13）。

| 裝備 ID | 名稱 | 槽位 | 新版確認行為（依 V1 正式程式 + Phase 0.5 規則） | 唯一 | 狀態 | 圖示 |
|---|---|---|---|---|---|---|
| `m_wand` | 虛空魔杖 | `CLASS_EXCLUSIVE` | `bonusAtk: 15`（魔法）。歷史文案「降 2% 魔抗」V1 未實作，不恢復 | 否 | `CONFIRMED` | `public/assets/equipment/exclusive/虛空魔杖.webp` |
| `m_amulet` | 大魔導護符 | `CLASS_EXCLUSIVE` | `bonusHp: 20`。歷史文案「隨機魔攻」V1 未實作，不恢復 | 否 | `CONFIRMED` | `public/assets/equipment/exclusive/大魔導護符.webp` |
| `m_robe` | 嗜血法袍 | `CLASS_EXCLUSIVE` | `bonusHp: -20, bonusAtk: 20`（魔法）。施放 `m_blast` / `m_drain` 且主目標有效／存活時，額外對主目標造成 `floor(maxHp * 0.10 * count)` 生命扣減（依統一系統與無效目標規則），並以**主目標實際損失生命**為基準給予全隊超量治療（DEC-13） | 否（可疊加） | `CONFIRMED`（無效目標判定細節待 `TDD-004` / `TDD-008`） | `public/assets/equipment/exclusive/嗜血法袍.webp` |
