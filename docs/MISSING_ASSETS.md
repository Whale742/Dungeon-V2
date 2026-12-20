# Dungeon Abyss 2.0 — 缺失、去重與待修復素材清單 (`MISSING_ASSETS.md`)

> 資料來源：`archive/v1/manifests/ASSET_MANIFEST.json`（來源 Commit `70243eadd5a9265312f4c29d0e08aedb66de6bcd`）  
> **Phase 0 原則**：嚴禁對原始圖片進行黑色閾值去背等破壞性處理；所有原始素材原樣保存，僅記錄後續待修復與最佳化項目。

---

## 一、明確缺失之資產（4 項）

| 資產 ID | 所屬職業 | 類型 | 預期路徑 / 符號 | 缺失原因與備註 |
|---|---|---|---|---|
| `equipment.exclusive.w_armor` | `warrior` | 專屬裝備圖示 | `public/assets/equipment/exclusive/荊棘重鎧.webp` | V1 `game/constants.js:149-157` 未定義 `icon` 欄位，本地亦無對應圖檔。 |
| `equipment.exclusive.a_archangel_bow` | `archer` | 專屬裝備圖示 | `public/assets/equipment/exclusive/大天使重弓.webp` | V1 `game/constants.js:226-234` 未定義 `icon` 欄位，本地亦無對應圖檔。 |
| `sfx.augur.shadow_strike` | `augur` | 合成音效定義 | `SFXManager.playSynth('shadow_strike')` | `augur-presentation.js:649` 呼叫此音效，但 V1 `SFX_ASSETS`、`SFX_ALIASES` 與 `playSynth()` 均無此鍵值。 |
| `prototype.sage.temp_momentum_v2` | `sage` | 暫存原型檔 | `temp/sage_skill_prototype/momentum-v2.js` | `game/Room.test.js:271` 嘗試讀取該暫存檔但原始 Repo 未收錄（**正式版 `public/js/presentation/sage-momentum-v2.js` 已完整封存**）。 |

---

## 二、去重整理之重複資產（2 項）

| 略過之重複檔 | 保留之正式路徑 | 說明 |
|---|---|---|
| `public/assets/characters/portraits/Onmyōji.webp` | `public/assets/characters/portraits/Onmyoji.webp` | SHA-256 完全一致（74,006 bytes）；保留純 ASCII 檔名避免跨平台編碼問題。 |
| `public/assets/equipment/exclusive/流浪占星師的粗呢斗篷.webp` | `public/assets/equipment/exclusive/流浪占星師的斗篷.webp` | SHA-256 完全一致；`role-config.js:59` 實際引用 `流浪占星師的斗篷.webp`。 |

---

## 三、待最佳化／待修復素材（14 項，原檔已完整保留）

Phase 0 依規範保留原始檔案，以下項目建議於未來美術管線階段進行壓縮最佳化（不採破壞性去背）：

1. **`public/assets/characters/portraits/Paladin.webp`**（**5.57 MB**）：遠大於其餘 14 個職業頭像（58 KB – 604 KB），需於未來重新壓縮為標準 WebP。
2. **13 張未壓縮大尺寸 PNG 狀態圖示（每張 > 500 KB，位於 `public/assets/icons/status/`）**：
   `凶兆逆位.png`、`嗜血戰歌.png`、`巨熊型態.png`、`星芒破障.png`、`晶甲共鳴.png`、`暈眩.png`、`榮耀戰歌-蓄力中.png`、`死鬥宣告.png`、`深淵腐化.png`、`狼人型態.png`、`神聖嘲諷.png`、`虛空掩護.png`、`鼓舞.png`（總計逾 14 MB，可於後續統一轉為最佳化 WebP）。

---

## 四、雲端資產狀態與授權備註

- **雲端讀取狀態**：V1 原始專案於 `studio/asset-source.js` 預設為 `local_only`，且全部 15 職業之演出與角色素材均已存在於本地 `public/assets/`，無任何硬編碼之 Supabase 雲端 URL 依賴。Phase 0 未存取、未修改亦未上傳任何雲端 Storage 物件。
- **未使用之磁碟音效**：`public/assets/sound/sfx/mage-basic-short.mp3` 與 `sage-gear.mp3` 存在於本地但未在 V1 `SFX_ASSETS` 註冊；本次仍一併封存於 `public/assets/sound/sfx/` 並標記 `unused_variant`。
- **授權與來源確認**：全部 227 個封存素材目前標記為「原始專案自有素材（待確認外部生成／授權紀錄）」，建議於正式發布前由專案負責人確認第三方音效與美術之授權歸屬。
