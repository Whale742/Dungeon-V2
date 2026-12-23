# 聖騎士 (`paladin`) — 專屬裝備規格

> **規格狀態**：`CONFIRMED`（`DEC-20`, `DEC-30`, `DEC-57` / 部位映射待 `TDD-010` 定案 / 實作狀態：`NOT_IMPLEMENTED`）  
> **封存素材狀態**：3 件專屬裝備圖示均完整存在於 `public/assets/equipment/exclusive/`。

| 裝備 ID | 正式名稱 | 建議部位（`PENDING_DESIGN`） | 唯一性 | 屬性加成 | 專屬被動效果（V2 定案） | 美術路徑 |
|---|---|---|---|---|---|---|
| `pal_hammer` | 晨曦誓約重錘（亦稱聖鎚） | 武器 | 非唯一（受武器位約束） | 物攻 `+5`、`HP +10` | 無（依 V1 正式程式 `KI-PAL-02`）。 | `public/assets/equipment/exclusive/晨曦誓約重錘.webp` |
| `pal_cuirass` | 受難代贖者聖鎧（亦稱聖鎧） | 防具 | `true` | 無（V1 `role-config.js:72` 為 `{}`） | 將 `pal_glory` 團隊護盾減半機率由 `40%` 降至 **`15%`**（**於施放時快照**）。 | `public/assets/equipment/exclusive/受難代贖者聖鎧.webp` |
| `pal_banner` | 庇護之光軍旗（亦稱旗幟） | 飾品 | `true` | `HP +20` | 聖騎士持有任意有效護盾時，承受傷害減免 **`15%`**（保留 V1 `KI-PAL-01` 規則）。 | `public/assets/equipment/exclusive/庇護之光軍旗.webp` |
