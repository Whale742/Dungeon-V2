# 陰陽師 (`onmyoji`) — 專屬資源與狀態

| 資源 / 狀態 | 規則與上下限 | HUD 需求 |
|---|---|---|
| `enemyInstance.talismans` | 每敵人實例獨立上限 `10` 張，記錄 `{ type, dropRate }`；引爆／陣亡清空 | 敵方符咒張數與種類 |
| `enemyInstance.activeTalismans` | 每回合抽中生效之最多 5 張 | 生效符咒標示 |
