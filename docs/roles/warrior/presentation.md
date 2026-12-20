# 戰士 (`warrior`) — 戰鬥演出規格

- **正式入口**：`playPhase6Warrior`（`archive/v1/presentations/js/presentation/core-role-effects.js:88-107`），被動疊層提示由 `phase6ResultReaction`（lines 53-68）處理。
- **渲染技術**：DOM `<img>` + Web Animations API（WAAPI）+ CSS Filter（`core-role-effects.css:1-35`）。
- **使用素材**：`combat-fx/common/sword-slash.png`、`impact-spark.png`、`slash-texture.png`、`equipment/exclusive/荊棘重盾.webp`（護盾姿態）。
- **音效**：`sword-slash-light.mp3`（`basic`）、`sword-slash-heavy.mp3`（`w_strike` / `w_cleave`）、`healing.mp3`（`w_shield`）+ 合成 `physical_hit`（vol 0.28）、`shield_cast`。
- **時間軸**：
  - Windup：頭像微移（`-4px 1px` 或反擊 `5px 3px`，`w_cleave` 旋轉 `-3deg`），190ms（普攻）／360ms（重擊）；`w_shield` 脈衝 `steel`（`scale .55→1→1.18`，430ms）並等待 220ms。
  - Contact：等待 170ms（普攻）／230ms（重擊）／120ms（減速模式）；敵方受擊脈衝 `sword`（`w_cleave` 80deg、`w_counter` -30deg、其餘 0deg，280/430ms）+ `spark`（280ms）並同步提交傷害數字。
  - 變體：`imbalance` 晃動施法者（230ms）；`shield_crack` 於施法者脈衝 `slash`。結束停留 150ms／240ms。
