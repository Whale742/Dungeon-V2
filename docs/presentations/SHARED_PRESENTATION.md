# 共用戰鬥演出系統與音效參考 (`SHARED_PRESENTATION.md`)

> 對應封存參考目錄：`archive/v1/presentations/`、`archive/v1/prototypes/`  
> 共用素材目錄：`public/assets/combat-fx/common/`、`public/assets/sound/sfx/`

---

## 1. V1 演出調度架構（歷史參考）

V1 正式戰鬥與 Combat FX Lab 均透過 `player-battlefield.js` 的 `playBattlefieldPlayerPresentation(step, context)` 與 `withBattlefieldSkillStage` 在全視窗疊層（`z-index: 15000`、`1440×810` 等比舞台）上即時追蹤角色與敵人 DOM 錨點播放演出：
- **Phase 6 彩繪戰場組**（`core-role-effects.js`）：戰士、聖騎士、法師、吟遊詩人、刺客。
- **Phase 5 擴充戰場組**（`extended-role-effects.js`）：德魯伊、角鬥士、卜者、陰陽師、智者接橋。
- **第一人稱／投射物組**（`player-battlefield.js`）：弓箭手、鍊金術士。
- **高客製化程序化組**：
  - 武士（`samurai-animation.js` + `samurai-soul-hud.js`，Canvas 2D + DOM 切入）
  - 智者（`sage-skill-renderer.js` + `sage-momentum-v2.js` + `sage-equation-presentation.js` + `sage-snap-background.js` + `sage-resource-hud.js`，Canvas 2D 3D 投影晶格與彈指曲線）
  - 織夢術士（`dreamweaver-fx.js` + `dreamweaver-presentation.js`，100% 雙層 Canvas 2D 程序化蝴蝶絲線）
  - 觀星者（`stargazer-presentation.js`，SVG 1440×810 望遠鏡與渾天儀，預設 0.5x 速度）
- **常駐頭像狀態層**（`portrait-status-fx.js`）：三層疊加（`back`/`surface`/`front`）映射 20 種視覺輪廓。

---

## 2. 共用戰鬥特效素材（`public/assets/combat-fx/common/` — 17 件）

- **原 V1 `common/`（14 件）**：`sword-slash.png`、`impact-spark.png`、`slash-texture.png`、`arcane-energy-link.png`、`vine-strike.png`、`acid-orb.png`、`acid-splash.png`、`fireball.png`、`frost-slash.png`、`gold-coin-burst.png`、`ice-eruption.png`、`ice-projectile-volley.png`、`meteor-shower.png`、`rock-impact.png`。
- **原 V1 `enemies/` 但被職業正式引用，已移入共用區（3 件）**：
  - `blood-energy-stream.png`（法師 `m_drain`）
  - `shadow-claw.png`（德魯伊狼人與幼狼）
  - `blood-pierce.png`（角鬥士血戰與凱旋）

---

## 3. 音效系統參考（`SFXManager` + 42 個職業／戰鬥 MP3）

- V1 採用 `SFXManager`（`archive/v1/presentations/js/presentation/presentation-core.js:16-1049`）搭配 `sfx-assets.js`：優先解碼快取 MP3 並於 `maxDuration` 執行 120ms 淡出，缺檔或失敗時自動降級至 Web Audio `playSynth()`（35+ 種程序化合成音效）。
- **特殊音效需求**：
  - 吟遊詩人走音（`off_key`）需即時對 MP3 套用正弦音高偏移（`420 * sin(2πt/2.4)` cents）。
  - 織夢術士需 `dreamweaverAudioScope` 隔離非織夢音效。
  - 陰陽師舊版獨立舞台內建自製 Web Audio 合成器（封存於 `onmyoji-presentation.js:196-286`）。
  - 卜者目前完全依賴 Web Audio 合成音效（且 `shadow_strike` 待補）。

---

## 4. 舊版路徑債提醒（V2 重建時務必清除）

V1 中 `sage-equation-presentation.js` 與 `samurai/manifest.json` 仍使用舊相對路徑 `/assets/sage-snap-1.png`、`/assets/samurai-eye.png`，仰賴 `local-paths.cjs` 轉址至 `/assets/combat-fx/{role}/`。V2 新版 Presentation System 應全面使用語意資產 ID（對齊 `ASSET_MANIFEST.json`）與規範路徑。
