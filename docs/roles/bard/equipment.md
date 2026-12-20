# 吟遊詩人 (`bard`) — 職業專屬裝備（3 件）

> 依 Phase 0.5 原則，以 V1 正式程式實際行為為準；已移除裝備腐蝕（DEC-12）。

| 裝備 ID | 名稱 | 槽位 | 新版確認行為 | 唯一 | 狀態 | 圖示 |
|---|---|---|---|---|---|---|
| `b_harp` | 精靈木豎琴 | `CLASS_EXCLUSIVE` | 每件使 `b_heal` 治療 `+10%`（加算）。歷史 2 技 20% 減傷文案未實作不恢復 | 否 | `CONFIRMED` | `public/assets/equipment/exclusive/精靈木豎琴.webp` |
| `b_robe` | 祝福絲綢袍 | `CLASS_EXCLUSIVE` | `bonusHp: 10`；每回合初自動治療隊伍最低血量友軍 `floor(p.maxHp * 0.05)` | 否 | `CONFIRMED` | `public/assets/equipment/exclusive/祝福絲綢袍.webp` |
| `b_violin` | 妖精木提琴 | `CLASS_EXCLUSIVE` | `bonusAtk: 10`（魔法）；替換 1、2 技為 `b_nocturne` 與 `b_frenzy` | `unique: true` | `CONFIRMED` | `public/assets/equipment/exclusive/妖精木提琴.webp` |
