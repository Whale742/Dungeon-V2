# 聖騎士 (`paladin`) — 專屬資源與狀態

| 狀態 / 護盾 | 持續與規則 |
|---|---|
| `p8Shields[kind='paladin_basic']` | `Infinity`（持續至被擊破或戰鬥結束） |
| `p8Shields[kind='paladin_glory_self' / 'paladin_glory']` | 持續 2 回合；持有 `paladin_glory` 期間全傷害 `1.20x` |
| `paladinGrace` | 持續 2 回合；記錄 `targetId`、`startRound`、`interceptedDamage`；聖騎士陣亡即終止 |
