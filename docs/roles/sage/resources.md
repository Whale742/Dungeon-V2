# 智者 (`sage`) — 專屬資源與狀態

| 資源 / 狀態 | 初始值 | 跨回合 / 戰鬥 / 樓層 / 死亡 | HUD 需求 |
|---|---|---|---|
| `sageX` | `30` | 跨戰鬥／樓層／死亡／復活永久保留（min 0） | `SageResourceHud` X 卡 |
| `sageDebt` | `0` | 跨戰保留；下個可行動選技開始扣除 `sageX` | 負債徽章 |
| `sageOperand` | `1..30` | 每 2 回合週期重骰；戰後重置 | 運算元與特性預覽 |
| `sagePhase` | `hypothesis` | `hypothesis ↔ solve` 循環 | 3D 翻轉階段卡 |
