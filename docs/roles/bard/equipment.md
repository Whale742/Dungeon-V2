# 吟遊詩人 (`bard`) — 職業專屬裝備（3 件）

| 裝備 ID | 名稱 | 槽位 | 實際程式碼數值 | 實際程式碼被動 / 技能修改 | 唯一 / 腐蝕 | 圖示 |
|---|---|---|---|---|---|---|
| `b_harp` | 精靈木豎琴 | `CLASS_EXCLUSIVE` | 無 | 每件使 `b_heal` 治療 `+10%`（加算）；文案所述「2 技全隊 20% 減傷 2 回合與 2 技 +10%」**未實作** | 可疊加；不受腐蝕 | `public/assets/equipment/exclusive/精靈木豎琴.webp` |
| `b_robe` | 祝福絲綢袍 | `CLASS_EXCLUSIVE` | `bonusHp: 10` | 每回合初自動治療隊伍最低血量友軍 `floor(p.maxHp * 0.05)`（`Room.js:2737-2750`） | 可疊加；HP 未受腐蝕 | `public/assets/equipment/exclusive/祝福絲綢袍.webp` |
| `b_violin` | 妖精木提琴 | `CLASS_EXCLUSIVE` | `bonusAtk: 10`（魔法） | 替換 1、2 技為 `b_nocturne` 與 `b_frenzy`（`isSpecial: true`） | `unique: true`；**免疫腐蝕減半**（`stats.js:36`） | `public/assets/equipment/exclusive/妖精木提琴.webp` |
