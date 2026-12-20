# 鍊金術士 (`alchemist`) — 戰鬥演出規格

- **正式入口**：`playBattlefieldRanged`（`alchemy` 分支，`archive/v1/presentations/js/combat/player-battlefield.js:174-245`）。
- **渲染技術**：DOM `<img>` + WAAPI + 拋物線 RAF 投射物。
- **使用素材**：`combat-fx/alchemist/{throwing-hand.png, reagent-bottle.png, glass-acid-burst.png, mixing-hand-left.png, mixing-hand-right.png, transmutation-orb.png}`。
- **音效**：`swoosh.mp3`、`glass.mp3`、`alchemy-skill1.mp3` + 合成 `acid_splash`、`alchemy_success`、`alchemy_failure`、`support_cast`。
- **時間軸**：
  - 投瓶（`basic` / `alc_flask`）：第一人稱投擲手升起（380ms）→ 藥瓶拋物線飛向敵陣中心（-70px 峰值、220deg 旋轉、440ms）→ 玻璃碎裂 + `glass-acid-burst`（450ms）同步提交傷害與 DOT。
  - `alc_fate`：雙手升起（400ms）+ 煉成球懸浮融合（900ms，失敗色相 +225deg）→ 能量球飛向各友軍（440ms）提交淨化與治療。
