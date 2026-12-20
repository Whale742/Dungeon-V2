# 聖騎士 (`paladin`) — 職業專屬裝備（3 件）

| 裝備 ID | 名稱 | 槽位 | 實際程式碼數值 | 實際程式碼被動 / 技能修改 | 唯一 / 腐蝕 | 圖示 |
|---|---|---|---|---|---|---|
| `pal_hammer` | 晨曦誓約重錘 | `CLASS_EXCLUSIVE` | `bonusAtk: 5, bonusHp: 10` | 僅屬性修正（`專屬裝備.md` 稱 1 技個人盾改全體未實作） | 可疊加；攻防血均受腐蝕（`role-mechanics.js:253`） | `public/assets/equipment/exclusive/晨曦誓約重錘.webp` |
| `pal_cuirass` | 受難代贖者聖鎧 | `CLASS_EXCLUSIVE` | 無 | `pal_glory` 下回合護盾減半機率由 `40%` 降至 `15%` | `unique: true` | `public/assets/equipment/exclusive/受難代贖者聖鎧.webp` |
| `pal_banner` | 庇護之光軍旗 | `CLASS_EXCLUSIVE` | `bonusHp: 20` | **持有**任意護盾時承傷 `-15%`（與 `專屬裝備.md`「未持有」相反） | `unique: true`；HP 受腐蝕 | `public/assets/equipment/exclusive/庇護之光軍旗.webp` |
