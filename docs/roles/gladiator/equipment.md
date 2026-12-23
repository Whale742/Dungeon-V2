# 角鬥士 (`gladiator`) — 職業專屬裝備（3 件）

> **規格狀態**：`CONFIRMED`（`DEC-49` / 平衡待驗收：`PENDING_VALIDATION` / 實作狀態：`NOT_IMPLEMENTED`）  
> 固定部位映射依 `DEC-30` 與 `TDD-010`（專屬與通用裝備共用欄位）；已移除裝備腐蝕（`DEC-12`）。

## 1. 專屬裝備規格表
| 裝備 ID | 名稱 | 新版確認行為 | 狀態 | 圖示 |
|---|---|---|---|---|
| `g_xiphos` | 斯巴達破陣短劍 | 完整保留原版：邀戰（`g_sacrifice`）命中額外 `+1` 鬥志；邀戰目標回擊額外 `+1` 鬥志；**不因多段攻擊重複計算**。 | `CONFIRMED` | `public/assets/equipment/exclusive/斯巴達破陣短劍.webp` |
| `g_cuirass` | 染血的赤銅戰鎧 | `HP +20`（自 V1 `+35` 調整）；鼓舞轉換倍率 `× 1.5`；**不提高鼓舞 `+20` 總上限**。 | `CONFIRMED` | `public/assets/equipment/exclusive/染血的赤銅戰鎧.webp` |
| `g_cingulum` | 血砂角鬥士束帶 | `ATK +4`（物理）；浴血裁決血池倍率由 `1.25` 提升至 `1.5`（裝備後公式 `D = 12 + P + 1.5C`）。 | `CONFIRMED` | `public/assets/equipment/exclusive/血砂角鬥士束帶.webp` |

## 2. 裝備互斥與換裝限制
- 專屬裝備與通用裝備共用固定部位欄位（具體部位映射待 `TDD-010` / `BAL-37` 定案）；三件專屬裝備間無明文互斥規則。
- 戰中換裝消耗相當於標準主動技能的 AP（每次限 1 部位）；變更 `g_cuirass`（`HP +20`）時須遵守 `DC-04` 安全規則，不得藉反覆拆裝免費刷取當前生命或擴增 `bloodsong` 血池。
