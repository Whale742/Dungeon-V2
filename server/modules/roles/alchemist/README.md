# Role Module: 鍊金術士 (`alchemist`)

- **狀態**: Phase 0 規劃保留（尚未實作可執行邏輯）
- **完整設計規格**: [docs/roles/alchemist/](../../../../docs/roles/alchemist/)
- **對應演出目錄**: `public/js/presentation/roles/alchemist/`, `public/css/presentation/roles/alchemist/`, `public/assets/combat-fx/alchemist/`

## 未來模組責任邊界

此目錄將承載 `alchemist`（鍊金術士）的所有職業專屬規則，與 `server/engine/` 保持解耦。依實際複雜度規劃拆分（不強制固定檔案數），例如：

- 職業基本定義與數值資料
- 專屬被動、資源與狀態鉤子
- 主動技能、變體技能、反擊／追擊邏輯
- 隊長技能與專屬裝備效果修正
- 職業專屬單元測試與 Golden Tests
