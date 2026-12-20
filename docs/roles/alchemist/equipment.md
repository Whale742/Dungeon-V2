# 鍊金術士 (`alchemist`) — 職業專屬裝備（3 件）

| 裝備 ID | 名稱 | 槽位 | 實際程式碼數值 | 實際程式碼被動 / 技能修改 | 唯一 / 腐蝕 | 圖示 |
|---|---|---|---|---|---|---|
| `alc_flask` | 賢者燒瓶 | `CLASS_EXCLUSIVE` | `bonusAtk: 15`（魔法） | 文案「DoT -25%、持續 +1 回合」**未實作** | 可疊加；受腐蝕（`7`） | `public/assets/equipment/exclusive/賢者燒瓶.webp` |
| `alc_robe` | 防護生化袍 | `CLASS_EXCLUSIVE` | `bonusHp: 20` | 文案「友軍 DoT 減半」**未實作於此件** | 可疊加；HP 未受腐蝕 | `public/assets/equipment/exclusive/防護生化袍.webp` |
| `alc_burette` | 精密滴管 | `CLASS_EXCLUSIVE` | 無 | **實作錯置**：實際讓 `alc_flask` 友軍反噬 DoT 減半（`Room.js:2018-2020`）；文案「2 技失敗 -15% / 15+300%A」未實作 | 可疊加（`isSpecial: true`） | `public/assets/equipment/exclusive/精密滴管.webp` |
