# 德魯伊 (`druid`) — 專屬資源與狀態

| 資源 / 狀態 | 初始值 | 維持與清除規則 | HUD 需求 |
|---|---|---|---|
| `druidForm` / `druidFormTurns` | `null` / `0` | 變身持續 2 回合（`tree` 1 回合），回合末遞減並還原狼人／巨熊 HP 增減；戰後清空 | 動態切換形態頭像與狀態圖示 |
| `minions`（召喚夥伴陣列） | `[]`（上限 3） | 具備獨立 HP、ATK、立繪與 DOT 狀態；戰後清空 | `companionSnapshot` 獨立夥伴血條列 |
