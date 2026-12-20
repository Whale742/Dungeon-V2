# 戰士 (`warrior`) — 職業專屬裝備（4 件）

> 依 Phase 0.5 原則，以 V1 正式程式實際行為為準；已移除裝備效果減半（腐蝕）機制（DEC-12）。

| 裝備 ID | 名稱 | 槽位 | 新版確認行為（依 V1 正式程式） | 唯一 | 狀態 | 圖示 |
|---|---|---|---|---|---|---|
| `w_sword` | 鋼鐵聖劍 | `CLASS_EXCLUSIVE` | `bonusAtk: 10`（物理，無條件生效） | 否 | `CONFIRMED` | `public/assets/equipment/exclusive/鋼鐵聖劍.webp` |
| `w_thorn_shield` | 荊棘重盾 | `CLASS_EXCLUSIVE` | V1 正式程式無任何屬性與被動效果（歷史文案反傷未實作，不得擅自恢復） | 否 | `PENDING_DESIGN`（現行無功能，待確認保留或重設計） | `public/assets/equipment/exclusive/荊棘重盾.webp` |
| `w_armor` | 荊棘重鎧 | `CLASS_EXCLUSIVE` | `bonusHp: 30, bonusAtk: -5` | 否 | `CONFIRMED` | **缺失**（見 `MISSING_ASSETS.md`） |
| `w_greatsword` | 雙手劍 | `CLASS_EXCLUSIVE` | 替換 `w_shield` 為 `w_cleave`（初始 25；不修改 `w_strike`） | `unique: true` | `CONFIRMED` | `public/assets/equipment/exclusive/雙手劍.webp` |
