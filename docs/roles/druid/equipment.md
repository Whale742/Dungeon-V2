# 德魯伊 (`druid`) — 專屬裝備規格

> **規格狀態**：`CONFIRMED`（`DEC-30`, `DEC-55` / 部位映射待 `TDD-010` 定案 / 實作狀態：`NOT_IMPLEMENTED`）  
> **封存素材狀態**：3 件專屬裝備圖示均完整存在於 `public/assets/equipment/exclusive/`。

| 裝備 ID | 正式名稱 | 建議部位（`PENDING_DESIGN`） | 屬性加成 | 專屬被動效果（V2 定案） | 美術路徑 |
|---|---|---|---|---|---|
| `dru_amulet` | 荒野守護符（亦稱生命護符） | 防具 | `HP +30` | 依 V1 正式程式僅提供 `HP +30`（不恢復舊文案未實作之 10% 額外召喚，`KI-DRU-02`）。 | `public/assets/equipment/exclusive/荒野守護符.webp` |
| `dru_resonance` | 自然共鳴（亦稱召喚共鳴） | 飾品 | 無 | 召喚快照時，樹精最大 `HP +5`、狼 `ATK +2`（依 V1 正式程式 `KI-DRU-01`）。 | `public/assets/equipment/exclusive/自然共鳴.webp` |
| `dru_beast` | 野獸招喚（亦稱野獸裝） | 武器 | 無 | 解鎖 `dru_transform` 的「巨熊」形態，使狼人／樹人／巨熊三種形態變身機率各為 `1/3`。 | `public/assets/equipment/exclusive/野獸招喚.webp` |
