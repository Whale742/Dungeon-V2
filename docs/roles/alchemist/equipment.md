# 煉金術士 (`alchemist`) — 專屬裝備規格

> **規格狀態**：`CONFIRMED`（`DEC-19`, `DEC-30`, `DEC-54` / 部位映射待 `TDD-010` 定案 / 實作狀態：`NOT_IMPLEMENTED`）  
> **封存素材狀態**：3 件專屬裝備圖示均完整存在於 `public/assets/equipment/exclusive/`。

| 裝備 ID | 正式名稱（保留 V1 正式 ID/名稱） | 建議部位（`PENDING_DESIGN`） | 屬性加成 | 專屬被動效果（V2 定案） | 美術路徑 |
|---|---|---|---|---|---|
| `alc_flask` | 賢者燒瓶（設計討論亦稱 DOT 強化藥瓶） | 武器 | 魔攻 `+5` | 敵方 DOT 每次傷害 `× 0.75`（最後四捨五入 `round`）、觸發次數 `+1`；**不影響友軍反噬**。 | `public/assets/equipment/exclusive/賢者燒瓶.webp` |
| `alc_robe` | 防護生化袍（設計討論亦稱防護袍） | 防具 | `HP +20` | 友軍反噬 DOT 每次傷害減半並**向下取整（`floor`）**（8→4、10→5、5→2、6→3），不改變反噬機率與觸發次數。 | `public/assets/equipment/exclusive/防護生化袍.webp` |
| `alc_burette` | 精密滴管 | 飾品 | 無 | 施放 `alc_fate` 成功轉化目標負面效果時，本次抽中之同種通用增益額外 **`+1` 層**（仍受單類 `5` 層上限限制）。 | `public/assets/equipment/exclusive/精密滴管.webp` |

## 變更與相容核對紀錄
1. **命名空間隔離**：裝備 `alc_flask`（賢者燒瓶）與一技 `alc_flask`（不穩定試劑瓶）在 V1 同名，V2 引擎層須以 `equip:alc_flask` / `skill:alc_flask` 分離。
2. **修正 V1 裝備被動錯置（解決 `KI-ALC-03`）**：V1 原碼將友軍 DOT 減半掛在 `alc_burette` 且未實作 `alc_flask` 的 DOT 修正；V2（`DEC-54`）正式將 DOT 傷害 `×0.75` + 次數 `+1` 落實於 `alc_flask`（魔攻由 +15 調為 +5）、友軍 DOT 減半回歸 `alc_robe`（保留 `HP +20`），並賦予 `alc_burette` 對應新版 `alc_fate` 之 `+1` 層轉化加成。
3. **移除舊版腐蝕**：全裝備不受腐蝕減半影響（`DEC-12`）。
