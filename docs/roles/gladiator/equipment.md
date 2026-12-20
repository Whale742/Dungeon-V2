# 角鬥士 (`gladiator`) — 職業專屬裝備（3 件）

| 裝備 ID | 名稱 | 槽位 | 實際程式碼數值 | 實際程式碼被動 / 技能修改 | 唯一 / 腐蝕 | 圖示 |
|---|---|---|---|---|---|---|
| `g_xiphos` | 斯巴達破陣短劍 | `CLASS_EXCLUSIVE` | 無 | 場外 `g_sacrifice` 命中額外 +1 鬥志；受邀戰敵人直擊額外 +1 鬥志 | `unique: true`；**免疫腐蝕減半**（`stats.js:36`） | `public/assets/equipment/exclusive/斯巴達破陣短劍.webp` |
| `g_cuirass` | 染血的赤銅戰鎧 | `CLASS_EXCLUSIVE` | `bonusHp: 35` | 鼓舞轉換率 `*1.5`（不疊加，上限仍 +40） | HP 可疊加且受腐蝕 | `public/assets/equipment/exclusive/染血的赤銅戰鎧.webp` |
| `g_cingulum` | 血砂角鬥士束帶 | `CLASS_EXCLUSIVE` | `bonusAtk: 4`（物理） | `浴血裁決` 血池係數由 `1.5` 升為 `2.0`（不疊加） | ATK 可疊加且受腐蝕 | `public/assets/equipment/exclusive/血砂角鬥士束帶.webp` |
