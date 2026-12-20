# 法師 (`mage`) — Golden Test 行為基準案例

1. **`m_blast` 正常群攻與走火**：初始 M=15，正常主目標基礎 `45`、次要 `15`；走火主目標 `10`、次要 `4` 且自身直接扣 `10` HP（穿盾可致死）。
2. **`m_drain` 隨機區間與雙重加護**：`rawBase` 落於 `1..50`；吸血為 `round(actualDmg * 0.2)`；有卜者觀測時傷害與吸血皆乘以 `applyFateBlessing`。
3. **`m_robe` 疊加與全隊超量治療**：裝備 2 件 `m_robe` 施放 `m_blast`，對存活主目標額外扣 `floor(maxHp * 0.20)` 並給予全隊等量 `applyHealWithOverheal`。
4. **隊長技 `leader_mage` 70% 共鳴**：主目標受 100 治療時，主目標與所有其他存活隊友皆獲得 `70` 治療，且不觸發無限遞迴。
