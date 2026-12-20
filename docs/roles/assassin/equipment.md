# 刺客 (`assassin`) — 職業專屬裝備（3 件）

| 裝備 ID | 名稱 | 槽位 | 實際程式碼數值 | 實際程式碼被動 / 技能修改 | 唯一 / 腐蝕 | 圖示 |
|---|---|---|---|---|---|---|
| `s_blade` | 染毒刺刃 | `CLASS_EXCLUSIVE` | `bonusAtk: -10, bonusCrit: 0.30` | 首件 `+30% * mult` 暴擊（不疊加）；第 2／3 件提升每回合追擊上限至 `3`／`4` | 可疊加；`bonusAtk` 與 `bonusCrit` 受 `roundModifiers` 腐蝕，追擊上限不受腐蝕 | `public/assets/equipment/exclusive/染毒刺刃.webp` |
| `s_armor` | 暗影皮甲 | `CLASS_EXCLUSIVE` | `bonusHp: -10, bonusAtk: 10`（物理） | 文案「50% 保留匿蹤」**未實作** | 可疊加；`bonusAtk` 受腐蝕，HP 未受腐蝕 | `public/assets/equipment/exclusive/暗影皮甲.webp` |
| `s_boots` | 赫米斯之靴 | `CLASS_EXCLUSIVE` | 無 | 文案「1 技 30% 追加一擊」**未實作** | 可疊加 | `public/assets/equipment/exclusive/赫米斯之靴.webp` |
