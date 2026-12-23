# 卜者 (`augur`) — 專屬裝備規格

> **規格狀態**：`CONFIRMED`（`DEC-11`, `DEC-30`, `DEC-61` / 部位映射待 `TDD-010` 定案 / 實作狀態：`NOT_IMPLEMENTED`）  
> **封存素材狀態**：3 件專屬裝備圖示均完整存在於 `public/assets/equipment/exclusive/`。

| 裝備 ID | 正式名稱 | 建議部位（`PENDING_DESIGN`） | 唯一性 | 屬性加成 | 專屬被動效果（V2 定案） | 美術路徑 |
|---|---|---|---|---|---|---|
| `aug_amethyst` | 無瑕紫晶球 | 飾品／武器（待定） | 依固定部位定案 | 無 | 命運加護技能基礎值額外 **`+5%`**（常態 25%、強化 30%）；普攻額外清償 **`4`** 點命債（共 12 點）。 | `public/assets/equipment/exclusive/無瑕紫晶球.webp` |
| `aug_gilded_box` | 鎏金諭示牌盒 | 防具／飾品（待定） | `true` | `HP +15` | 逆位產生命債 **`-5`（最低 `5`）**；正位干涉幅度 **`+5pp`**。 | `public/assets/equipment/exclusive/鎏金諭示牌盒.webp` |
| `aug_forbidden_tome` | 禁忌厄運聖契 | 武器／副手（待定） | `true` | `HP -10` | 命債期限縮短為 **完整 `1` 個全局回合（`100` 虛擬時間）**；凶兆逆位易傷由 `10%` 提升至 **`18%`**；**實際獲得命債或透過技能清償命債時**，對合法敵人 `instanceId`（不用 `currentMonster`）造成 **`round(abs(實際債變動) × 0.5)` 真實傷害**（適用凶兆、不遞迴；**普通治療抵債不觸發**）。 | `public/assets/equipment/exclusive/禁忌厄運聖契.webp` |

## 待確認事項（`PENDING_DESIGN`）
1. **聖契無特定敵來源時之多敵選取**：當觀測目標因非敵方事件（如煉金反噬、法師走火）觸發逆位獲得命債時，聖契真傷對多敵之選取規則（建議依 V1 備援或隨機／最低血存活敵 `instanceId`）。
2. **紫晶球舊重複裝備疊加 vs 新版固定部位（`DC-04`）**：歸屬 `TDD-010` / `BAL-37` 統一確認。
