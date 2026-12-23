# 智者 (`sage`) — 專屬資源與狀態生命週期

> **規格狀態**：`CONFIRMED`（`DEC-36`, `DEC-45`, `DEC-60` / 實作狀態：`NOT_IMPLEMENTED`）

## 1. 資源與狀態清單

| 資源／狀態 | 範圍與上限 | 死亡／復活 | 戰鬥結束／樓層切換 |
|---|---|---|---|
| `sageX`（跨戰成長變量 `X`） | 初始 `30`，最低 `0`，無硬上限 | **保留** | **跨戰、跨樓層保留** |
| `sageDebt`（未支付 `X` 負債） | 慣性取樣求解安排 `20`，下次可行動選技時支付 | **保留** | **跨戰、跨樓層保留** |
| `sageOperand`（運算元） | 初始 `1～30`（範本 `10～35`） | 依原週期保留 | **戰後重置** |
| `sagePhase`（假設／求解）與 `hypothesisSkill` | 雙階段切換 | 硬控／死亡保留原階段 | **戰後重置為假設** |
| `sage_even_shield`（偶數盾） | 上限智者 `20% maxHp`、完整 `2` 全局回合（`200`）、同來源取高 | 死亡清除 | 戰後清除 |
| `sage_exposed` / `sage_square` | 敵人 `instanceId`、立即生效完整 `1` 全局回合（`100`） | 敵亡清除 | 戰後清除 |

## 2. 跨生命週期規則
- **正常個人回合**：最多推進 1 次演算；可行動選技時若存在待付 `sageDebt` 且滿足原版條件則支付之；完成演算套用 `Delay = max(AP Delay, 10000 / 有效 SPD)`。
- **額外行動 / 額外完整個人回合 / CD 重置**：不推進演算階段、不提前支付負債、不縮短 `sage_even_shield`/`sage_exposed`/`sage_square`。
- **進出角鬥場**：場外計時暫停、退場恢復；`sage_square` 依 V1 不作用於角鬥場 1v1 內（或依 `DEC-49` 場內隔離）。
- **戰中換裝**：裝卸 `sge_template` 僅影響下次重置初始運算元時之範圍；裝卸 `sge_lens`/`sge_rule` 即時反映於下次 `sge_equation` 結算。
- **存讀檔**：完整序列化 `sageX`、`sageDebt`、`sageOperand`、`sagePhase`、`hypothesisSkill` 與各敵 `sage_exposed`/`sage_square` 剩餘虛擬時間。
