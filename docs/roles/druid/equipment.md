# 德魯伊 (`druid`) — 職業專屬裝備（3 件）

| 裝備 ID | 名稱 | 槽位 | 實際程式碼數值 | 實際程式碼被動 / 技能修改 | 唯一 / 腐蝕 | 圖示 |
|---|---|---|---|---|---|---|
| `dru_amulet` | 荒野守護符 | `CLASS_EXCLUSIVE` | `bonusHp: 30` | 文案「10% 額外召喚 1 隻」**未實作** | 可疊加；HP 未受腐蝕 | `public/assets/equipment/exclusive/荒野守護符.webp` |
| `dru_resonance` | 自然共鳴 | `CLASS_EXCLUSIVE` | 無 | 實際程式碼為小樹精 HP `+5`、幼狼 ATK `+2`（文案稱 +15 / +7） | 可疊加（boolean 判定）；不受腐蝕 | `public/assets/equipment/exclusive/自然共鳴.webp` |
| `dru_beast` | 野獸招喚 | `CLASS_EXCLUSIVE` | 無 | 將 `bear` 加入 `dru_transform` 隨機池（各 1/3） | 可疊加（boolean 判定） | `public/assets/equipment/exclusive/野獸招喚.webp` |
