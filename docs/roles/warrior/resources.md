# 戰士 (`warrior`) — 專屬資源與狀態生命週期

> **規格狀態**：`CONFIRMED`（`DEC-36`, `DEC-45`, `DEC-56` / 實作狀態：`NOT_IMPLEMENTED`）

## 1. 資源與狀態清單

| 資源／狀態 | 計時軌與上限 | 死亡／復活 | 戰鬥結束 |
|---|---|---|---|
| `warriorStacks`（受擊疊攻） | 上限 `15` 層（`ATK +1`/層） | **保留當場層數** | **清空歸零** |
| `warrior_resolve`（60% 直接減傷） | 完整 `2` 個全局回合（`200` 虛擬時間） | 死亡清除（`DEC-36`） | 清除 |
| `warriorCounterPool`（反擊傷害累積表） | 依敵 `instanceId` 追蹤尚未返還之敵方實損＋盾吸收 | 死亡清除（且死亡無法觸發反擊） | 清除 |
| `warriorVulnerable`（失衡 `+20%` 易傷） | 下一回合（具體個人／全局對齊依狀態系統） | 死亡清除 | 清除 |
| `warrior_shield`（全隊護盾） | 完整 `1` 個全局回合（`100` 虛擬時間） | 死亡清除 | 清除 |
| `w_thorn_shield` 被動冷卻 | `3` 個**正常個人回合**（額外行動不推進） | 復活不重置冷卻（`DEC-40`） | 重置 |

## 2. 跨生命週期規則
- **正常個人回合**：推進主動技能 CD 與 `w_thorn_shield` 被動 CD。
- **額外行動 / 額外完整個人回合**：不推進主動 CD 與 `w_thorn_shield` 被動 CD；不縮短 `warrior_resolve`（200 虛擬時間）。
- **固定全局結算點**：觸發 `w_counter`（0 AP）並清空當次已返還之 `warriorCounterPool`。
- **進出角鬥場**：場外暫停 `warrior_resolve`、`warrior_shield` 與反擊結算，退場恢復；角鬥場內一般減傷與一般護盾依 `DEC-49` 暫停（戰士不進場）。
- **戰中換裝**：切換 `w_greatsword` 與其他武器／副手時，二技槽位（`w_shield` ↔ `w_cleave`）**共享 CD，嚴禁重置冷卻**；裝卸 `w_armor` 僅調整 `maxHp` 與 `ATK`（不免費回血）。
- **存讀檔**：序列化 `warriorStacks`、`warrior_resolve` 剩餘虛擬時間、`warriorCounterPool`（含敵 `instanceId` 貢獻明細）、`w_thorn_shield` 剩餘個人回合 CD。
