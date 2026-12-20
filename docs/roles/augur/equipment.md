# 卜者 (`augur`) — 職業專屬裝備（3 件）

> 依 Phase 0.5 原則，以 V1 正式程式實際行為為準；已移除裝備腐蝕（DEC-12）。

| 裝備 ID | 名稱 | 槽位 | 新版確認行為 | 唯一 | 狀態 | 圖示 |
|---|---|---|---|---|---|---|
| `aug_amethyst` | 無瑕紫晶球 | `CLASS_EXCLUSIVE` | 每件命運加護 `+5%`；普攻清債首件 `+4`、每加一件 `+2` | 否（可疊加） | `CONFIRMED` | `public/assets/equipment/exclusive/無瑕紫晶球.webp` |
| `aug_gilded_box` | 鎏金諭示牌盒 | `CLASS_EXCLUSIVE` | `bonusHp: 15`；逆位命債 `-5`（下限 5）、正位 `+5pp`（依 V1 正式程式定案） | `unique: true` | `CONFIRMED` | `public/assets/equipment/exclusive/鎏金諭示牌盒.webp` |
| `aug_forbidden_tome` | 禁忌厄運聖契 | `CLASS_EXCLUSIVE` | `bonusHp: -10`；命債到期縮為 `+1` 回合；凶兆易傷 `10%→18%`；命債新增或技能償還時對目標敵人實例（`instanceId`）造成 `round(abs(delta)*0.5)`（含凶兆）真傷 | `unique: true` | `CONFIRMED` | `public/assets/equipment/exclusive/禁忌厄運聖契.webp` |
