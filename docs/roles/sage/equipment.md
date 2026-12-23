# 智者 (`sage`) — 專屬裝備規格

> **規格狀態**：`CONFIRMED`（`DEC-30`, `DEC-60` / 部位映射與舊重複裝備衝突待 `TDD-010` / `DC-04` 定案 / 實作狀態：`NOT_IMPLEMENTED`）  
> **已解決議題**：`LI-04`（解題範本 `sge_template` 補齊初始運算元 `10～35`）。  
> **封存素材狀態**：3 件專屬裝備圖示均完整存在於 `public/assets/equipment/exclusive/`。

| 裝備 ID | 正式名稱 | 建議部位（`PENDING_DESIGN`） | 唯一性 | 屬性加成 | 專屬被動效果（V2 定案） | 美術路徑 |
|---|---|---|---|---|---|---|
| `sge_lens` | 演算透鏡 | 飾品／武器（待定） | 依固定部位定案 | 無 | 方程推演成功率 **`+10pp`**；**僅將「無事發生」區間移轉至「成功」，絕不壓縮思緒紊亂機率**。 | `public/assets/equipment/exclusive/演算透鏡.webp` |
| `sge_rule` | 慣性計算尺 | 武器／飾品（待定） | 依固定部位定案 | 無 | 方程傷害倍率 `R` **`+10%`**。 | `public/assets/equipment/exclusive/慣性計算尺.webp` |
| `sge_template` | 解題範本 | 飾品／防具（待定） | `true` | 無 | 初始運算元範圍由 `1～30` 提升至 **`10～35`**（補齊 V1 未實作內容，解決 `LI-04`）。 | `public/assets/equipment/exclusive/解題範本.webp` |

## 待確認事項（`PENDING_DESIGN`）
- **舊重複裝備增幅 vs 新版固定專屬槽（`DC-04`）**：V1 允許穿戴多件 `sge_lens`／`sge_rule` 疊加 `+10pp`/`+10%`，新版採固定部位（`DEC-30`）後之同時穿戴規則與是否保留多件疊加，留待 `TDD-010` / `BAL-37` 統一確認。
