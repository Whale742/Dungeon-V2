# 武士 (`samurai`) — 戰鬥演出規格

- **正式入口**：`playBattlefieldSamurai`（`player-battlefield.js:296-337`）→ `buildSamuraiPresentationPlan`（`samurai-presentation.js:27-78`）→ `createSamuraiPrototypeRenderer`（`samurai-animation.js:2-424`）；武魂條與釋放序幕由 `SamuraiSoulHud`（`samurai-soul-hud.js:2-227`）負責。
- **渲染技術**：**Canvas 2D**（可尋址時間軸 `render(t)`、漸縮水墨／金屬刀光、`lighter` 火花、速度線）+ **DOM**（雙眼切入圖、`斬` 字裂開、燕返題字、畫面切裂）。
- **使用素材**：`combat-fx/samurai/{samurai-eye.png, samurai-skill1.png, samurai-skill2.png, zan-full.png, zan-split.png, swallow-title.png, manifest.json}` 與 `combat-fx/samurai/soul/samurai_soul_{base,active,masks,ready_fx}-{256,512}.webp`；原型封存於 `archive/v1/prototypes/samurai_skill_prototype_fixed_v4.html`。
- **音效**：`sword-slash-light.mp3`、`sword-slash-heavy.mp3`、`samurai-skill.mp3`、`samurai-skill2-intro.mp3`、`assassin-pursuit.mp3`、`parry.mp3`。
- **時間軸**：普攻 860ms；一刀兩斷 1685ms（鎖定線→「斬」靜止→685ms 切裂）；燕返先播 1060ms 武魂收束釋放→雙眼睜開切入（1000ms）→1140ms 起每 75ms（>8 段為 45ms）高速連斬並保留陣亡殘影 `.samurai-death-echo`；反擊 755ms。
