# 法師 (`mage`) — 專屬裝備規格

> **規格狀態**：`CONFIRMED`（`DEC-13`, `DEC-30`, `DEC-47`, `DEC-58` / 部位映射待 `TDD-010` 定案 / 實作狀態：`NOT_IMPLEMENTED`）  
> **封存素材狀態**：3 件專屬裝備圖示均完整存在於 `public/assets/equipment/exclusive/`。

| 裝備 ID | 正式名稱 | 建議部位（`PENDING_DESIGN`） | 屬性加成 | 專屬被動效果（V2 定案） | 美術路徑 |
|---|---|---|---|---|---|
| `m_wand` | 虛空魔杖（亦稱法杖） | 武器 | 魔攻 `+15` | 無（**不恢復**未實作之疊加降魔抗，`KI-MAG-01`）。 | `public/assets/equipment/exclusive/虛空魔杖.webp` |
| `m_amulet` | 大魔導護符（亦稱護符） | 飾品 | `HP +20` | 每個**正常個人回合開始**時等機率獲得 **`1～10` 臨時魔攻**，持續至下個正常個人回合；不疊加；**額外行動不重骰**。 | `public/assets/equipment/exclusive/大魔導護符.webp` |
| `m_robe` | 嗜血法袍（亦稱法袍） | 防具 | `HP -20`、魔攻 `+20` | 完成一技（`m_blast`）或二技（`m_drain`）後，若施術者與主目標均存活且主目標仍合法可攻擊，對主目標追加 **`min(floor(0.1 × 敵方最大HP), round(1.5M))`** 真實傷害（可被適用護盾吸收）；**每主動技最多觸發 1 次、不疊加、不依段數與敵人數增加**；隨後每名存活隊友治療 **`floor(0.5 × 追加實際HP損失)`**（排除盾吸收與溢出，無超量轉盾）。法師反噬死亡不觸發追加。 | `public/assets/equipment/exclusive/嗜血法袍.webp` |
