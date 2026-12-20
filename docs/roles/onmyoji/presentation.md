# 陰陽師 (`onmyoji`) — 戰鬥演出規格

- **正式入口**：`playBattlefieldOnmyoji`（`extended-role-effects.js:185-235`）；舊版 1:1 獨立舞台與自製 Web Audio 合成引擎封存於 `archive/v1/presentations/js/presentation/onmyoji-presentation.js` 與 `archive/v1/prototypes/Onmyoji.html`。
- **渲染技術**：戰場版為 DOM `<img>` + WAAPI + RAF 飛符；舊版含 CSS `@keyframes` 與 SVG 五芒星陣。
- **使用素材**：`combat-fx/onmyoji/{Onmyoji-1.png (符咒), Onmyoji-2.png (「令」印)}`；頭像已去重保留 `Onmyoji.webp`。
- **音效**：`mage-basic.mp3`、`mage-skill-1.mp3`、`mage-skill-2.mp3`。
- **時間軸**：貼符於施法者脈衝「令」字（400ms）→ 飛出屬性發光符咒縮入目標（180+160ms）；百符引爆生成 `beforeCount` 張環繞符咒向外展開後 600ms 內爆並散射紙屑提交傷害。
