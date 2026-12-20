# 法師 (`mage`) — 戰鬥演出規格

- **正式參考入口**：`playPhase6Mage`（lines 133-157）與 `playPhase6ArcaneBlast`（lines 158-183）於 `archive/v1/presentations/js/presentation/core-role-effects.js`。
- **使用素材**：`combat-fx/mage/arcane-core.png`、`combat-fx/common/blood-energy-stream.png`（`m_drain`）。
- **音效**：`mage-basic.mp3`、`mage-skill-1.mp3`、`mage-skill-2.mp3`、`healing.mp3` + 合成 `magic_impact`。
- **時間軸**：`m_blast` 敵陣中心蓄力 390ms → 內縮 120ms → 爆開 430ms 同步提交全體傷害；`m_drain` 命中後返飛 2 軌血能流（260ms）提交吸血。
