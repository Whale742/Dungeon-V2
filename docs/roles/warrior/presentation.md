# 戰士 (`warrior`) — 戰鬥演出規格

- **正式參考入口**：`playPhase6Warrior`（`archive/v1/presentations/js/presentation/core-role-effects.js:88-107`），被動疊層提示見 lines 53-68。
- **渲染技術**：DOM `<img>` + Web Animations API（WAAPI）+ CSS Filter（`core-role-effects.css:1-35`）。
- **使用素材**：`combat-fx/common/sword-slash.png`、`impact-spark.png`、`slash-texture.png`、`equipment/exclusive/荊棘重盾.webp`。
- **音效**：`sword-slash-light.mp3`（`basic`）、`sword-slash-heavy.mp3`（`w_strike` / `w_cleave`）、`healing.mp3`（`w_shield`）+ 合成 `physical_hit`、`shield_cast`。
- **時間軸**：Windup（190/360ms；`w_shield` 脈衝 430ms）→ Contact（170/230ms，斬擊 + 火花 + 同步提交傷害）→ 變體（`imbalance` 晃動 230ms、`shield_crack` 施法者斬痕）→ 結束停留 150/240ms。
