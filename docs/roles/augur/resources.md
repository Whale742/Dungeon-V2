# 卜者 (`augur`) — 專屬資源與狀態

| 資源 / 狀態 | 規則與清除時機 | HUD 需求 |
|---|---|---|
| `observedTargetId` | 戰初自動挑選，`aug_bind` 切換 | 觀測連線與友軍命運加護圖示 |
| `augurCardState` / `augurIntervenedThisRound` | `empty / upright / reversed`；每回合初重置干涉次數 | 諭示牌狀態 |
| `augurFateDebts` | FIFO 陣列，上限 60；敵死／戰後清空 | 血條尾端亮紅閃爍命債段 |
| `augurResistanceBreak` / `reversedOmenRemaining` | 敵方 2 回合減益，`p8EndRound` 遞減 | 敵方星芒破障／凶兆逆位圖示 |
