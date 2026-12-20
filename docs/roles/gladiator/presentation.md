# 角鬥士 (`gladiator`) — 戰鬥演出規格

- **正式入口**：`playBattlefieldGladiator`（`extended-role-effects.js:237-289`）+ `playGladiatorChallengePresentation`（`gladiator-presentation.js:175-227`）；完整角鬥場專用舞台參考在 `archive/v1/presentations/js/presentation/gladiator-presentation.js:1-312`（`pace: 1.12`）。
- **渲染技術**：DOM `<img>` + 內嵌 SVG（裂地與古羅馬劍）+ WAAPI + RAF。
- **使用素材**：`combat-fx/gladiator/古羅馬劍.png`、`combat-fx/common/{sword-slash.png, impact-spark.png, blood-pierce.png}`。
- **音效**：`sword-slash-light.mp3`、`sword-slash-heavy.mp3`、`Gladitor-back-2.mp3`（凱旋）+ 多項合成音效。
- **時間軸**：`g_arena` 蓄力下沉 360ms → 短劍拋物線飛行 1000ms（-220px、450deg 旋轉）插地裂紋 + 9 砂石碎屑 → 停留 800ms；離場觸發凱旋時於全隊存活友軍脈衝 `blood-pierce.png`（420ms）。
