# 卜者 (`augur`) — 戰鬥演出規格

- **正式入口**：`playBattlefieldAugur` + `BattlefieldAugurEngine`（`extended-role-effects.js:114-183`），繼承 `AugurPresentationEngine`（`augur-presentation.js:39-540`）；正逆位與魔典反應自動插播於其他職業步驟前後。
- **渲染技術**：DOM + CSS 3D（水晶球、星盤、3 張環繞塔羅牌 3D 翻轉、全螢幕白閃）+ Canvas 2D（7 色稜鏡光束、14 道光譜射線）。
- **使用素材**：`combat-fx/augur/{augur1.png, augur2.png}`；原型封存於 `archive/v1/prototypes/augur_skill_prototype.html`。
- **音效**：全合成音效（`magic_impact`、`air_pass`、`support_cast`；註：`augur-presentation.js:649` 呼叫之 `shadow_strike` 在 V1 未定義，已列於 `MISSING_ASSETS.md`）。
