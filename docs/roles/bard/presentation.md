# 吟遊詩人 (`bard`) — 戰鬥演出規格

- **正式入口**：`playPhase6Bard` 與 `phase6BardInstrument`（`archive/v1/presentations/js/presentation/core-role-effects.js:184-224`）。
- **渲染技術**：DOM `<img>`（以 4 段 `clip-path: polygon()` 切分琴弦獨立震動）+ WAAPI + `mix-blend-mode: screen`。
- **使用素材**：`combat-fx/bard/{glowing-strings.png, pluck-streak.png, melody-ribbon.png}`。
- **音效**：`bard-attack.mp3`、`bard-skill1.mp3`、`bard-skill2.mp3`（走音時動態套用正弦音高偏移 `bardOffKeyDetuneCurve` `420 * sin(2πt/2.4)` cents！）、`healing.mp3` + 合成 `magic_impact`。
- **時間軸**：樂器於 `(42% W, 65% H)` 顯現，4 弦間隔 35ms 震動 + 撥弦光跡掃過 → 旋律彩帶飛向目標（180/210/360ms）→ 命中脈衝與提交（催眠成功浮現 `Z z` 450ms）。`b_nocturne` 色相 +190deg、`b_frenzy` 色相 +310deg。
