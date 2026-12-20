# 法師 (`mage`) — 跨職業與系統交互作用

- **卜者 (`augur`)**：預設觀測最高順位（`p1`）；攔截 `m_blast` 25% 走火；對 `m_drain` 的傷害與 20% 吸血雙重套用 `applyFateBlessing`。
- **角鬥士 (`gladiator`)**：法師隊長共鳴治療與 `m_robe` 全隊治療都會在角鬥士身上轉換為鼓舞；注意角鬥士的 `regenPerRound` 會走 `applyHealCapped` 反向觸發法師隊長共鳴！
- **重入防護**：法師隊長共鳴必須標記 `isResonance: true` 防止 N 向治療遞迴。
