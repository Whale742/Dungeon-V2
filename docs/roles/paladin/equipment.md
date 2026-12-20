# 聖騎士 (`paladin`) — 職業專屬裝備（3 件）

> 依 Phase 0.5 原則，以 V1 正式程式實際行為為準；已移除裝備腐蝕（DEC-12）。

| 裝備 ID | 名稱 | 槽位 | 新版確認行為（依 V1 正式程式） | 唯一 | 狀態 | 圖示 |
|---|---|---|---|---|---|---|
| `pal_hammer` | 晨曦誓約重錘 | `CLASS_EXCLUSIVE` | `bonusAtk: 5, bonusHp: 10`（歷史全體盾設計稿未實作不恢復） | 否 | `CONFIRMED` | `public/assets/equipment/exclusive/晨曦誓約重錘.webp` |
| `pal_cuirass` | 受難代贖者聖鎧 | `CLASS_EXCLUSIVE` | `pal_glory` 下回合團隊護盾減半機率由 `40%` 降至 `15%`（DEC-20） | `unique: true` | `CONFIRMED` | `public/assets/equipment/exclusive/受難代贖者聖鎧.webp` |
| `pal_banner` | 庇護之光軍旗 | `CLASS_EXCLUSIVE` | `bonusHp: 20`；**持有**任意護盾時承傷 `-15%`（依 V1 正式程式定案） | `unique: true` | `CONFIRMED` | `public/assets/equipment/exclusive/庇護之光軍旗.webp` |
