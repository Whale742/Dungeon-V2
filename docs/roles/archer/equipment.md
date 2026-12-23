# 弓箭手 (`archer`) — 專屬裝備規格

> **規格狀態**：`CONFIRMED`（`DEC-18`, `DEC-30`, `DEC-59` / 部位映射待 `TDD-010` 定案 / 實作狀態：`NOT_IMPLEMENTED`）  
> **封存素材狀態**：`a_bow`、`a_cloak`、`a_crossbow` 圖示完整；`a_archangel_bow` 缺圖示（記錄於 `MISSING_ASSETS.md`）。

| 裝備 ID | 正式名稱 | 建議部位（`PENDING_DESIGN`） | 唯一性／互斥 | 屬性加成 | 專屬被動效果（V2 定案） | 美術路徑 |
|---|---|---|---|---|---|---|
| `a_bow` | 破甲獵弓（亦稱一般長弓） | 武器 | 共武器位互斥 | 物攻 `+12` | 攻擊時**忽略目標 `25% DEF`**（與技能扣防比例乘算，例：箭雨 `DEF × 0.25 × 0.75`）；**無閃避懲罰（`DEC-18`）**。 | `public/assets/equipment/exclusive/破甲獵弓.webp` |
| `a_archangel_bow` | 大天使重弓（亦稱大天使之弓） | 武器 | 共武器位互斥 | 物攻 `+20`、`SPD -10` | **無閃避懲罰（`DEC-18`）**。 | *缺失（見 `MISSING_ASSETS.md`）* |
| `a_cloak` | 靈巧披風（亦稱斗篷） | 防具／飾品 | 非唯一（受部位約束） | `HP +10`、`SPD +5` | 無（**不恢復**未實作的額外攻擊段數，`KI-ARC-02`）。 | `public/assets/equipment/exclusive/靈巧披風.webp` |
| `a_crossbow` | 改良型重弩（亦稱重弩） | 武器 | `true`；與弓類共武器位互斥 | 無額外屬性 | 替換既有技能欄位為重弩彈匣模式（上限 3 發、分級 AP 齊射、單發／快速裝填與蹲伏）；卸除重弩清空彈藥；戰中換裝繼承技能欄位 CD，禁止刷 CD。 | `public/assets/equipment/exclusive/改良型重弩.webp` |
