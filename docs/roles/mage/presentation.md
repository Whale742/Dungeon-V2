# 法師 (`mage`) — 戰鬥演出規格

- **正式入口**：`playPhase6Mage`（lines 133-157）與 `playPhase6ArcaneBlast`（lines 158-183）於 `archive/v1/presentations/js/presentation/core-role-effects.js`。
- **渲染技術**：DOM `<img>` + WAAPI + `mix-blend-mode: screen`（`core-role-effects.css:10-13`）。
- **使用素材**：`combat-fx/mage/arcane-core.png`、`combat-fx/common/blood-energy-stream.png`（`m_drain` 色相旋轉 310deg）。
- **音效**：`mage-basic.mp3`、`mage-skill-1.mp3`、`mage-skill-2.mp3`、`healing.mp3` + 合成 `magic_impact`。
- **時間軸**：
  - `basic` / `m_drain`：等待 100ms → 投射飛行 180ms → 核心脈衝 + 同步扣血；`m_drain` 返飛 2 軌血能流（260ms）→ 治療提交。走火於自身脈衝坍縮核心（hue +55deg）。
  - `m_blast`（群體）：敵陣中心生成 `core` + `orbit` → 蓄力 390ms → 內縮 120ms → 爆開 430ms（`scale .28→1.3→1.6`）+ `magic_impact` + 全體同步扣血與敵人閃白 260ms → 等待 200ms 提交裝備／自傷結果 → 等待 270ms。
