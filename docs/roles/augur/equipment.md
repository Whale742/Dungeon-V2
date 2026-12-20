# 卜者 (`augur`) — 職業專屬裝備（3 件）

| 裝備 ID | 名稱 | 槽位 | 實際程式碼數值 | 實際程式碼被動 / 技能修改 | 唯一 / 腐蝕 | 圖示 |
|---|---|---|---|---|---|---|
| `aug_amethyst` | 無瑕紫晶球 | `CLASS_EXCLUSIVE` | 無 | 每件命運加護 `+5%`；普攻清債首件 `+4`、每加一件 `+2` | 可疊加；不受腐蝕 | `public/assets/equipment/exclusive/無瑕紫晶球.webp` |
| `aug_gilded_box` | 鎏金諭示牌盒 | `CLASS_EXCLUSIVE` | `bonusHp: 15` | 逆位命債 `-5`（下限 5）、正位 `+5pp`（`專屬裝備.md` 舊案為常駐降全敵 15% 抗性） | `unique: true`；HP 未受 `p8RefreshEquipment` 腐蝕 | `public/assets/equipment/exclusive/鎏金諭示牌盒.webp` |
| `aug_forbidden_tome` | 禁忌厄運聖契 | `CLASS_EXCLUSIVE` | `bonusHp: -10` | 命債到期縮為 `+1` 回合；凶兆易傷 `10%→18%`；命債新增或技能償還時對主目標造成 `augmentOmenDamage(round(abs(delta)*0.5))` 真傷 | `unique: true`；HP 未受腐蝕 | `public/assets/equipment/exclusive/禁忌厄運聖契.webp` |
