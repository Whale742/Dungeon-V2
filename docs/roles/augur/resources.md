# 卜者 (`augur`) — 專屬資源與狀態

| 資源 / 狀態 | 規則與清除時機 | HUD 需求 |
|---|---|---|
| `observedTargetId` | 戰初自動挑選，`aug_bind` 切換 | 觀測連線與加護圖示 |
| `augurCardState / augurIntervenedThisRound` | 每回合初重置干涉次數 | 諭示牌正逆位 |
| `augurFateDebts` | FIFO 陣列，上限 60；戰後清空 | 血條尾端亮紅閃爍命債段 |
| `augurResistanceBreak / reversedOmen` | 掛載於個別敵人實例 `instanceId`（2 回合） | 敵方破障／凶兆圖示 |
