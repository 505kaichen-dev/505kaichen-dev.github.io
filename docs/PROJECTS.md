# 專案總表

## 正式發布專案

| 資料夾 | 類型 | 正式入口 | 首頁卡片 | 補充頁面 |
|---|---|---|---|---|
| `opensource-story/` | Explore／技術故事 | `index.html` | 001 | — |
| `claude-web-guide/` | Explore／AI 實戰 | `index.html` | 002 | 舊版本已封存 |
| `dradvice01/` | Build／品牌網頁 | `index.html` | 003，密碼保護 | 重複頁已封存 |
| `localai-image/` | AI 指南 | `index.html` | 004 | `ai_image_slides.html` |
| `ai-guide/` | AI 指南 | `index.html` | 005 | — |
| `ai-coding-guide/` | AI 指南 | `index.html` | 006 | — |
| `form-guide/` | AI 指南 | `index.html` | 007 | `presentation.html` |
| `3dprint-traps/` | 自造日誌 | `index.html` | 008 | — |
| `html5-story/` | 故事文章 | `index.html` | 009 | — |
| `kids/` | Kids Lab 導覽 | `index.html` | 獨立分區 | 兒童子站入口 |
| `bopomofo/` | Kids Lab／親子學習 | `index.html` | 原序號 010 | 總表、教學、兩款遊戲 |
| `kids-math/` | Kids Lab／親子學習 | `index.html` | 原序號 011 | 五類教學與遊戲 |
| `storagemaster/` | Explore／技術知識庫 | `index.html` | 012 | — |
| `web-planner/` | Build／網頁工具 | `index.html` | 013 | 免 API 公開版 |
| `food-spinner/` | Build／網頁工具 | `index.html` | 014 | Google Maps / Places API |
| `3mf-explorer/` | Build／Windows 軟體 | `index.html` | 015 | Windows Portable 測試版 |
| `fortigate-ipv6-hinet/` | Explore／自造日誌／網路技術戰報 | `index.html` | 016 | `PROJECT.md` |
| `downloader/` | Build／Windows 軟體／開發故事 | `index.html` | 017 | 個人、非商業使用；beta.10 介紹與 OneDrive 下載入口 |
| `pipeline-manager/` | Build／Windows 軟體 | `index.html` | 022 | 1.0.0 單機商機管理，產品介紹、操作導覽與互動示範 |
| `prismix/` | Build／Windows 軟體 | `index.html` | 023 | 1.1.1 Windows 2.1 前級，產品介紹與可試聽的互動面板，下載準備中 |
| `family-arcade/` | Explore／自造日誌 | `index.html` | 021 | 〈把舊筆電改成家庭遊戲館〉，主機端測試完成，雙平板實測待補 |
| `ai-squad/` | Build／Windows 軟體 | `index.html` | 020 | 產品介紹、App 風格手冊、Release Notes 與下載狀態 |
| `Tone-lab/` | Build／互動音色實驗室 | `index.html` | 019 | 電吉他教材、A/B 辨聽與訊號鏈 Builder |
| `wheel-fitment/` | Build／網頁工具 | `index.html` | 018 | 輪胎輪圈尺寸、ET、GPS 校正、進階胎寬與葉子板位置比較 |
| `gallery/` | 創作圖集 | `index.html` | 無序號 | — |

## 完成、待決定是否公開

| 資料夾 | 類型 | 本機入口 | 首頁卡片 | 補充頁面 |
|---|---|---|---|---|
| `episode-01/` | Explore／人物敘事／AI 工作方式 | `index.html` | 尚未建立 | `extra.html` 番外篇 |

`episode-01/` 已完成主篇與番外篇，但作者尚未決定是否公開。它不占用首頁卡片序號，也不應在未確認前加入根目錄首頁。發布步驟與內容依據見 `episode-01/PROJECT.md`。

## 獨立展示空間

| 資料夾 | 類型 | 正式入口 | 首頁呈現 | 補充 |
|---|---|---|---|---|
| `ai-lab/` | 個人 AI 實作與工作應用展示 | `index.html` | 獨立入口，不使用作品卡片序號 | `X:\` 原路徑多包一層；一次分享密碼、分資料夾 AES-256-GCM payload、`noindex` |

`ai-lab/` 類似 Kids Lab，是另一個完整空間，不併入 Explore／Build／Gallery 卡片排序。明文來源與建置紀錄由 `AI-Lab-Publisher` 專案維護，W 只保存可部署密文。

## 本機管理資料

| 路徑 | 用途 | 是否為公開卡片 |
|---|---|---|
| `handoffs/` | 圖片、語音移交資料；Git 忽略 | 否 |
| `docs/` | 全站管理文件 | 否 |
| `_archive/` | 可逆封存；Git 忽略 | 否 |

`edgetts.html` 與 `AI Prompt/` 已確認為轉移後殘留的內部工具，已從公開同步根目錄移除。

## 下一張首頁卡片

下一個正式專案使用 `data-order="024"`，並同步更新 `website-maintenance.md`。
