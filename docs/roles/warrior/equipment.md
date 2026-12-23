# 戰士 (`warrior`) — 專屬裝備規格

> **規格狀態**：`CONFIRMED`（`DEC-30`, `DEC-56` / 部位映射待 `TDD-010` 定案 / 實作狀態：`NOT_IMPLEMENTED`）  
> **已解決議題**：`LI-02`（荊棘重盾 `w_thorn_shield` 正式重製定案）。  
> **封存素材狀態**：`w_sword`、`w_thorn_shield`、`w_greatsword` 圖示完整；`w_armor` 缺圖示（記錄於 `MISSING_ASSETS.md`）。

| 裝備 ID | 正式名稱 | 建議部位（`PENDING_DESIGN`） | 唯一性／互斥 | 屬性加成 | 專屬被動效果（V2 定案） | 美術路徑 |
|---|---|---|---|---|---|---|
| `w_sword` | 鋼鐵聖劍（亦稱精鋼聖劍） | 主手武器 | 非唯一（受單一主手位約束） | 物攻 `+10` | 無（依 V1 正式程式無條件 `+10` 物攻）。 | `public/assets/equipment/exclusive/鋼鐵聖劍.webp` |
| `w_greatsword` | 雙手劍（亦稱巨劍） | 雙手武器 | `true`；**雙手武器與副手（含 `w_thorn_shield`）互斥** | 無 | 替換二技 `w_shield` 為 `w_cleave`（`2 AP / CD 2`、`round(8 + P + 0.75DEF)`、單體）；二技欄位**共用 CD，換裝不得重置**。 | `public/assets/equipment/exclusive/雙手劍.webp` |
| `w_armor` | 荊棘重鎧（亦稱專屬重甲） | 防具 | 非唯一（受防具位約束） | `HP +30`、`ATK -5` | 無（裝上僅改上限不免費治療，卸除超上限截斷）。 | *缺失（見 `MISSING_ASSETS.md`）* |
| `w_thorn_shield` | 荊棘重盾（亦稱荊棘盾） | 副手／防具（與雙手劍互斥） | 依副手位互斥 | 無 | **自身一般護盾被敵方攻擊完全擊破時**，以該次攻擊之**護盾吸收量 `50%`** 對攻擊者造成物理反傷，**單次上限 `25`**，被動 CD **`3` 個正常個人回合**；護盾自然到期或被移除不觸發；反傷不可遞迴觸發任何反應。 | `public/assets/equipment/exclusive/荊棘重盾.webp` |

## 變更與待確認邊界
1. **`w_thorn_shield` 反傷取整**：`50%` 盾吸收量採 `round` 或 `floor` 依 `TDD-001` / `BAL-16` 統一取整邊界確認。
2. **雙手武器與副手槽位**：具體通用裝備槽位規劃（是否設獨立副手位）歸屬 `TDD-010` / `BAL-37`，惟已確認雙手劍與副手互斥規則。
