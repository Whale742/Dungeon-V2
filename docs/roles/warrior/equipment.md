# 戰士 (`warrior`) — 職業專屬裝備（4 件）

| 裝備 ID | 名稱 | 槽位 | 實際程式碼數值 | 實際程式碼被動 / 技能修改 | 唯一 / 腐蝕 | 圖示 |
|---|---|---|---|---|---|---|
| `w_sword` | 鋼鐵聖劍 | `CLASS_EXCLUSIVE` | `bonusAtk: 10`（物理） | **無條件 +10 物攻**（文案所述「無人持有護盾時才生效」未實作） | 可疊加；受腐蝕減半（`5`） | `public/assets/equipment/exclusive/鋼鐵聖劍.webp` |
| `w_thorn_shield` | 荊棘重盾 | `CLASS_EXCLUSIVE` | 無 | **程式碼完全未實作**（無屬性、無反傷） | 可疊加 | `public/assets/equipment/exclusive/荊棘重盾.webp` |
| `w_armor` | 荊棘重鎧 | `CLASS_EXCLUSIVE` | `bonusHp: 30, bonusAtk: -5` | 僅屬性修正 | 可疊加；`bonusAtk` 受腐蝕（`-3`），`bonusHp` 未受腐蝕 | **缺失**（V1 無圖檔） |
| `w_greatsword` | 雙手劍 | `CLASS_EXCLUSIVE` | 無 | 替換 `w_shield` 為 `w_cleave`（`isSpecial: true`）；文案稱提升 1 技至 25、2 技至 40 與實作不符 | `unique: true`；**免疫腐蝕減半**（`stats.js:36`） | `public/assets/equipment/exclusive/雙手劍.webp` |
