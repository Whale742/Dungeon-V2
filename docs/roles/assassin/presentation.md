# 刺客 (`assassin`) — 戰鬥演出規格

- **正式入口**：`playPhase6Assassin`（`archive/v1/presentations/js/presentation/core-role-effects.js:225-260`），涵蓋 `basic`、`s_stab`、`s_smoke`、`FOLLOW_UP` 與 `leader_assassin_execute`。
- **渲染技術**：DOM `<img>` + WAAPI。
- **使用素材**：`combat-fx/assassin/shadow-step.png`、`fatal-slash.png`。
- **音效**：`sword-slash-light.mp3`、`sword-slash-heavy.mp3`、`assassin-pursuit.mp3`（追擊）+ 合成 `physical_hit`。
- **時間軸**：非普攻先將施法者壓暗（`brightness 1→.35→1`）；`s_smoke` 最多 8 片暗影向內匯聚（330ms）；處決先壓暗目標 + 破綻弱點標記；非普攻飛出 `shadow-step`（100/160ms）→ 命中 `fatal-slash`（普攻為 -35deg/+45deg 雙斬，暴擊高飽和增亮）→ 提交傷害。
