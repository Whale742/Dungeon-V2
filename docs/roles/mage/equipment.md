# 法師 (`mage`) — 職業專屬裝備（3 件）

| 裝備 ID | 名稱 | 槽位 | 實際程式碼數值 | 實際程式碼被動 / 技能修改 | 唯一 / 腐蝕 | 圖示 |
|---|---|---|---|---|---|---|
| `m_wand` | 虛空魔杖 | `CLASS_EXCLUSIVE` | `bonusAtk: 15`（魔法） | 文案「命中降 2% 魔抗」**程式碼未實作** | 可疊加；受腐蝕（`7`） | `public/assets/equipment/exclusive/虛空魔杖.webp` |
| `m_amulet` | 大魔導護符 | `CLASS_EXCLUSIVE` | `bonusHp: 20` | 文案「每回合隨機 +1~10 魔攻」**程式碼未實作** | 可疊加；HP 未受腐蝕 | `public/assets/equipment/exclusive/大魔導護符.webp` |
| `m_robe` | 嗜血法袍 | `CLASS_EXCLUSIVE` | `bonusHp: -20, bonusAtk: 20`（魔法） | `m_blast` / `m_drain` 額外扣敵方 `10% * count` 最大生命並等量全隊超量治療（`isSpecial: true`） | 可疊加；`bonusAtk` 受腐蝕，被動 10% 不受腐蝕 | `public/assets/equipment/exclusive/嗜血法袍.webp` |
