# 弓箭手 (`archer`) — 戰鬥演出規格

- **正式入口**：`playBattlefieldRanged`、`playBattlefieldArrowRain`、`battlefieldProjectile`（`archive/v1/presentations/js/combat/player-battlefield.js:153-284`），箭雨波次見 `combat-expansion.js:353-417`。
- **渲染技術**：DOM `<img>` + WAAPI + RAF 飛行投射物。
- **使用素材**：`combat-fx/archer/{first-person-bow-drawn.png, magic-arrow.png, arrow-ground-impact.png, archer-special-1..3.webp}`、`combat-fx/common/impact-spark.png`。
- **音效**：`swoosh.mp3`、`archer-skill2.mp3`、`fight.mp3` + 合成 `archer_twang`、`arrow_impact`、`reload_pull/insert/lock`。
- **時間軸**：
  - 裝填：顯示 `.battlefield-magazine`，逐格填入彈藥（220ms 普通／100ms 狂熱）→ 鎖定音效 → 等待 250ms。
  - `a_shot` / 齊射：第一人稱拉弓升起（380ms）→ 釋放淡出（240ms）→ 每發飛行 440ms 旋轉對齊航向 → 命中 `impact-spark`（260ms）+ 扣血提交。
  - `a_rain`：`fight.mp3`（450ms）→ `archer-skill2.mp3` + 施法後座力（550ms）→ 5 波箭雨（每波 9 支 -16deg 下落 450ms + 地面衝擊 260ms，第 5 波提交結果）→ 停留 400ms。
