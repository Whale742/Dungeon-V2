# 觀星者 (`stargazer`) — 職業專屬裝備（3 件）

| 裝備 ID | 名稱 | 槽位 | 實際程式碼數值 | 實際程式碼被動 / 技能修改 | 唯一 / 腐蝕 | 圖示 |
|---|---|---|---|---|---|---|
| `sg_cloak` | 流浪占星師的斗篷 | `CLASS_EXCLUSIVE` | 無 | 菁英／深淵 Boss 行動後，統計本回合玩家端對該 Boss 造成的有效傷害段數 `N`，追加 `Math.floor(applyFateBlessing(p, 10 + N) * bardMult)` 魔法傷害（每回合每觀星者限 1 次；角鬥場外略過） | 可疊加（效果每回合僅 1 次） | `public/assets/equipment/exclusive/流浪占星師的斗篷.webp`（重複檔「粗呢斗篷」已去重） |
| `sg_watch` | 赫密斯的星盤懷錶 | `CLASS_EXCLUSIVE` | 無 | `sg_clock` 機率改為 50% / 25% / 25% / 0% | 可疊加（boolean） | `public/assets/equipment/exclusive/赫密斯的星盤懷錶.webp` |
| `sg_eye` | 克卜勒的深空天眼 | `CLASS_EXCLUSIVE` | 無 | `sg_observe` 移除星座改為 4×25% 強化版 | `unique: true` | `public/assets/equipment/exclusive/克卜勒的深空天眼.webp` |
