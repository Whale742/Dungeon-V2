# 觀星者 (`stargazer`) — 戰鬥演出規格

- **正式入口**：`playStargazerPresentation`（`archive/v1/presentations/js/presentation/stargazer-presentation.js:2-546`；正式預設播放速度為 **0.5×**）。
- **渲染技術**：SVG（`1440×810` viewBox、`<image>`、SMIL `<animate>`、渾天儀軌道）+ CSS 濾鏡與 `@keyframes`（`skill-production.css:33-117`）。
- **使用素材**：`combat-fx/stargazer/{瞄準鏡,星座,星球,星系,黑洞}.png`。
- **音效**：`stargazer-obv.mp3`、`stargazer-confir.mp3`、`sage_laser.mp3`、`bard-skill2.mp3`、`sword-slash-light.mp3` + 合成。
- **時間軸**：
  - 普攻：瞄準鏡進場（280ms）→ 平滑滑向目標（450ms）→ 放大淡出（260ms）+ `sage_laser.mp3` 提交。
  - `sg_observe`：全黑宇宙幕 + 圓形望遠鏡遮罩（r=210）→ 凝視 1300ms → 星芒爆開（350ms）揭露對應天體 PNG → 停留 1000ms → 縮放退場（600ms）提交。
  - `sg_clock`：渾天儀三軸正轉 36 幀 → 依結果分支（微調回捲 180°／超新星回捲 360° 雙衝擊波／過載紅軌抖動前衝／虛耗重力墜落）。
