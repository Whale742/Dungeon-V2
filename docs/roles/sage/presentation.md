# 智者 (`sage`) — 戰鬥演出規格

- **正式入口**：`playSageSkillPresentation`（`sage-skill-presentation.js:61-144`）→ `createSageSkillRenderer`（`sage-skill-renderer.js:4-644`）+ `createSageMomentumV2`（`sage-momentum-v2.js:6-271`）；方程結算為 `playSageEquationPresentation`（`sage-equation-presentation.js:1-157`）+ `createSageSnapBackground`（`sage-snap-background.js:4-56`）；資源翻轉卡為 `SageResourceHud`（`sage-resource-hud.js:2-109`）。
- **渲染技術**：全視窗 **Canvas 2D**（2D/3D 投影數學函數、三維軌道環、3×4×3 立體晶格碎裂物理、31 條彈指數學曲線與 105 火花）+ DOM（彈指手勢、算式排版、`sage-error.png` 混亂切入、SVG 貝茲曲線）。
- **使用素材**：`combat-fx/sage/{sage-snap-1.png, sage-snap-2.png, sage-error.png}`；原型在 `archive/v1/prototypes/{golden_snap.html, sage_equation_mock.html}`。
- **音效**：`sage-attack.mp3`、`sage-skill1-1.mp3`、`sage-skill1-2.mp3`、`sage-skill2.mp3`、`sage_snap.mp3`、`sage_func.mp3`、`sage_cal.mp3`、`sage_pong.mp3`、`sage_laser.mp3`。
- **時間軸**：普攻 4200ms（3600ms 命中）；原子坍縮 4360ms（3300ms 坍縮白光雷射）；慣性取樣 4180ms（2180ms 晶格崩解）；方程結算為彈指→數值滾動→η 展開收合→（混亂切入）→金色雷射齊射→特性標籤與 X 結算面板。
