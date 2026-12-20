# 織夢術士 (`dreamweaver`) — 戰鬥演出規格

- **正式入口**：`playDreamweaverPresentation` 與 `revealDreamOutcomeButterfly`（`archive/v1/presentations/js/presentation/dreamweaver-presentation.js:13-94`）驅動 `DreamweaverFX`（`dreamweaver-fx.js:116-597`）。
- **渲染技術**：**100% 程序化雙層 Canvas 2D**（`back` z:1 / `front` z:5、可尋址時間軸 `seek(t)`、預渲染 9 幀切面蝶圖集與 6 光暈畫布）+ DOM 目標擠壓震動。無任何靜態 combat-fx PNG。
- **音效**：`swoosh.mp3`、`dreamwaver-{rope,pa,dream,posi,nage}.mp3`（具獨立 `dreamweaverAudioScope` 封鎖非織夢音效）。
- **時間軸**：普攻 4.8s（2.94s 命中：4 蝶繞絲收緊目標至 0.8x 後崩裂彈回）；技能 1/2 4.42s（4 蝶編織 12 路徑發光蝶結後注入目標）；結果揭露 1.2s（四色半透明巨蝶浮現）。
