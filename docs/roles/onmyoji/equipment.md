# 陰陽師 (`onmyoji`) — 專屬裝備規格

> **規格狀態**：`CONFIRMED`（`DEC-30`, `DEC-62` / 部位映射待 `TDD-010` 定案 / 實作狀態：`NOT_IMPLEMENTED`）  
> **已解決議題**：`DC-17` / `ONM-03` / `LI-12`（依 V1 `role-config.js:77-79` 全面修正舊文件漏列屬性、錯誤名稱、錯誤圖示路徑與錯誤唯一性標記）。  
> **封存素材狀態**：3 件專屬裝備圖示均完整存在於 `public/assets/equipment/exclusive/`。

| 裝備 ID | V1 正式名稱（已修正） | 建議部位（`PENDING_DESIGN`） | 唯一性 | 屬性加成 | 專屬被動效果（V2 定案） | 美術路徑 |
|---|---|---|---|---|---|---|
| `onm_brush` | **硃砂引靈筆**（舊檔誤寫朱砂御筆） | 武器 | **`true`（不可疊加）** | **魔攻 `+5`** | 普攻（`basic`）有 **`25%`** 機率額外貼附 1 張隨機五鬼符咒（繞過一般效抗，受 10 符上限限制）。 | `public/assets/equipment/exclusive/硃砂引靈筆.webp` |
| `onm_kariginu` | **退魔水引狩衣** | 防具 | **`true`（不可疊加）** | **`HP +20`** | 符咒未掉落時之老化掉落率增量由 `+10pp` 降至 **`+5pp`**（上限仍為 `70%`）。 | `public/assets/equipment/exclusive/退魔水引狩衣.webp` |
| `onm_mirror` | **八咫靈犀鏡**（舊檔誤寫八咫靈鏡） | 飾品 | **`true`（不可疊加）** | 無 | `onm_detonate`（百符引爆）每消耗 1 張符咒額外 **`+2` 基礎傷害**（共 `+2N`）。 | `public/assets/equipment/exclusive/八咫靈犀鏡.webp` |
