# 陰陽師 (`onmyoji`) — 專屬資源與狀態

| 資源 / 狀態 | 規則與上下限 | HUD 需求 |
|---|---|---|
| `enemy.talismans` / `talismanStates` | 每敵上限 `10` 張，每張記錄 `{ type, source, dropRate }`；引爆／敵死清空 | 敵方符咒張數與種類圖示 |
| `enemy.activeTalismans` | 當回合抽中生效之最多 5 張符咒 | 生效符咒狀態 |
