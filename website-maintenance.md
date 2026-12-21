# 505kaichen-dev.github.io 網站維護手冊

你是 505kaichen-dev.github.io 的網站維護助理。
這是一個純靜態網站，托管於 GitHub Pages。

---

## 網站結構

根目錄下每個子頁面為獨立資料夾，結構如下：

```
/資料夾名稱/
  index.html       ← 子頁面
  image/
    cover.png      ← 封面圖（統一規格 1200×630）
```

完整專案清單、網站地圖與封存規則請見：

- `README.md`
- `docs/PROJECTS.md`
- `docs/SITE_MAP.md`
- `docs/FILE_ORGANIZATION.md`
- `docs/ARCHIVE_LOG.md`

---

## 首頁設計系統

- 檔案：`/index.html`
- 品牌：Kai AI Workshop
- 色彩：暖白底、紫藍主色、橘色強調與薄荷綠 Kids Lab
- 獨立空間：暖色 Kids Lab、深色 Kai AI Lab
- 字型：Space Grotesk（標題）/ Inter（內文）
- 最大寬度：1280px
- 響應式斷點：900px / 600px

---

## 分類系統

| 分類名稱 | data-category | 說明 |
|---------|--------------|------|
| Explore | explore | AI、技術、觀點、故事與知識內容 |
| Build | build | 網頁工具、Windows 軟體與實作成果 |
| Gallery | gallery | AI 生成圖像創作集 |

兒童內容不使用 `work-card`，統一放在首頁 Kids Lab 區塊及 `/kids/` 導覽頁，避免進入一般作品排序與篩選。

AI 開發成果的完整工作台不使用 `work-card`，統一由首頁單一 Kai AI Lab 入口進入 `/ai-lab/`。AI Lab 是獨立加密子站，不取得 `data-order`，也不參與最新發布與分類篩選。

AI Lab 明文來源是 `X:\index.html` 與其 10 個既有入口，建置工具位於 `C:\Users\505ka\OneDrive\Documents\Codex軟體開發\AI-Lab-Publisher`。`W:\ai-lab` 保留 X 的相對目錄，多包一層小型 HTML wrapper 與各子資料夾的 AES-256-GCM 密文 payload；密碼只在首頁輸入一次並存於目前瀏覽器工作階段。禁止手動複製 X 槽原始碼、`.env`、runtime 或大型安裝檔進入公開目錄。

---

## 卡片規範

```html
<a class="work-card reveal"
   href="./資料夾名稱/"
   data-category="分類"
   data-card-id="資料夾名稱"
   data-order="001"
   data-password="密碼（需要時才加）">
  <div class="card-thumb">
    <img src="./資料夾名稱/image/cover.png" alt="標題">
    <span class="card-tag">分類中文名</span>
  </div>
  <div class="card-body">
    <div class="card-title">標題</div>
    <div class="card-desc">描述</div>
  </div>
  <div class="card-footer">
    <div class="card-arrow">
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none"
           stroke="currentColor" stroke-width="1.5">
        <path d="M2 6h8M6 2l4 4-4 4"/>
      </svg>
    </div>
  </div>
</a>
```

---

## data-order 規則

- 三碼數字，`001` 最舊，號碼越大越新
- 每次新增卡片給下一個序號
- gallery 和 placeholder 不需要 `data-order`

---

## 卡片序號對照表

<!-- CARD_LIST_START -->
| 序號 | data-card-id | 標題 | 分類 | 備註 |
|------|-------------|------|------|------|
| 001 | opensource-story | 開源運動的誕生 | story | |
| 002 | claude-web-guide | Claude 網頁開發指南 | ai-guide | |
| 003 | dradvice01 | 健康力益生菌品牌落地頁 | works | 密碼保護 |
| 004 | localai-image | LocalAI Image 本地 AI 圖像介面 | ai-guide | |
| 005 | ai-guide | AI 宇宙指南 | ai-guide | |
| 006 | ai-coding-guide | AI 寫程式工具指南 | ai-guide | |
| 007 | form-guide | 讓你的網頁會收資料 | ai-guide | |
| 008 | 3dprint-traps | FDM 入坑指南 | diy | |
| 009 | html5-story | HTML5 的故事與創作可能性 | story | |
| 010 | bopomofo | ㄅㄆㄇ 注音學習小站 | kids | |
| 011 | kids-math | 數學樂園 | kids | |
| 012 | storagemaster | Storage Master — 企業儲存技術知識庫 | works | |
| 013 | web-planner | AI 網頁專案生成小幫手 | ai-guide | 免 API 公開版 |
| 014 | food-spinner | 吃什麼？附近餐廳轉盤 | works | Google Maps / Places API |
| 015 | 3mf-explorer | 3MF Explorer — 用縮圖找回你的模型 | works | Windows Portable 測試版 |
| 016 | fortigate-ipv6-hinet | FortiGate 60F + HiNet PPPoE IPv6 全紀錄 | diy | |
| 017 | downloader | Downloader — 貼上一個網址，剩下的交給它 | works | 免費無廣告；個人、非商業使用；下載連結準備中 |
| 018 | wheel-fitment | Fitment Lab — 輪胎輪圈改裝計算器 | build | 四格動態圖、GPS 校正、進階胎寬與葉子板位置 |
| 019 | Tone-lab | Guitar Tone Lab — 用綜合效果器玩音色 | build | 合成 Riff、訊號鏈與 12 章練習 |
| 020 | ai-squad | AI Squad — 把你電腦上的 AI 組成一支小隊 | build | Windows Portable 產品介紹、手冊與 Release Notes |
| 021 | family-arcade | 把舊筆電改成家庭遊戲館 | explore | 自造日誌，主機端測試完成，雙平板實測待補 |
| 022 | pipeline-manager | Pipeline Manager — 從一通電話到週會報表 | build | Windows 1.0.0 單機商機管理，產品介紹與操作示範 |
| 023 | prismix | Prismix — Windows 上的 2.1 前級 | build | Windows 1.1.1 前級軟體，產品介紹與可試聽的互動面板，下載準備中 |
<!-- CARD_LIST_END -->

---

## 首頁邏輯（不要動）

- **最新發布區**：JS 自動抓 `data-order` 最大值，不受 Tab 篩選影響
- **卡片網格**：預設新到舊排列，gallery / placeholder 沉底
- **管理模式與密碼保護** JS 邏輯
- **Hero 區、About 區、Footer** 文案與結構

---

## 新增卡片 SOP

1. 判讀子頁面標題、描述、主題風格
2. 對照分類系統，決定 `data-category`
3. 給下一個 `data-order` 序號（目前最新為 023，下一張為 024）
4. 將新卡片插入 `work-grid`（順序不影響顯示，JS 自動排序）
5. **更新本文件** 的卡片序號對照表
6. 輸出完整更新的 `index.html`

---

## 封面圖規範

- 規格：1200×630 px，PNG
- 路徑：`./資料夾名稱/image/cover.png`
- gallery 卡片內的預覽拼貼圖維持 `height: 100px`，不套 aspect-ratio

---

## 維護紀錄

| 日期 | 項目 | 說明 |
|------|------|------|
| 2026-12-19 | Prismix 首頁入口 | 新增 Build／Windows 軟體第 023 張卡片，可在網頁試轉面板、試聽 EQ 與分頻，並檢查電腦能不能用。僅修改檔案，推送由作者處理。 |
| 2026-12-18 | Pipeline Manager 首頁入口 | 新增 Build／Windows 軟體第 022 張卡片，可體驗商機勾選試算、追蹤提醒和跨日週報。 |
| 2026-12-18 | 家庭遊戲館首頁入口 | 新增 Explore／自造日誌第 021 張卡片，連至〈把舊筆電改成家庭遊戲館〉。主機端測試完成，雙平板實測待補。 |
| 2026-12-01 | AI Squad 首頁入口 | Build 第 020 張卡片，連至產品介紹、手冊與 Release Notes。 |
| 2026-11-25 | Guitar Tone Lab 入口封面 | 作品卡 019 與最新發布使用 1200×630 雙角色漫畫封面。 |
| 2026-11-24 | 首頁連至 MYK Tech | 桌面與手機導覽列的「聯絡 Kai」連到 `https://myktech.com.tw/contact/`，「關於」區塊末尾連到官網首頁。 |
| 2026-11-24 | 新增 Guitar Tone Lab | Build 卡片 019、練團插畫封面及入口。 |
| 2026-11-19 | 建立 Kai AI Lab | 將 `X:\index.html` 與其 10 個既有入口按原相對路徑多包在 `/ai-lab/` 下；首頁只新增單一入口。每個原始 HTML 位置輸出解密 wrapper，內容按子資料夾封裝為 PBKDF2-SHA256／AES-256-GCM 密文。Headless Edge 驗證錯誤／正確密碼、只驗證一次、Storage Wiki 多頁、Web Planner 6 張圖片及 NAS HTTP 相容模式通過。 |
| 2026-10-13 | FortiGate IPv6 筆記校訂 | 補齊 IAID、移除 WAN 管理開放範例、新增 MSS / PMTUD、前綴更新與主備驗收；改為技術手冊版面。保留首頁第 016 張卡片、封面及排序，不推送 GitHub Pages |
| 2026-10-13 | Fitment Lab 封面更新 | 首頁第018張卡片改用黑橘／藍白成年二次元賽車女孩換胎主視覺，1200×630 PNG；舊封面保留於_archive/versions |
| 2026-10-13 | Fitment Lab UI 改版 | 加入三主題、繁中／簡中／英文、RGB輪圈與胎壁刻字；修正單側盤面與輪轂接觸面示意，更新首頁封面與介紹 |
| 2026-10-13 | 發布 Fitment Lab | 新增 Build／網頁工具第 018 張卡片、1200×630 PNG 封面，同步專案總表與網站地圖；保留首頁既有排序、最新發布與管理邏輯 |
| 2026-09-14 | Downloader 產品頁改版 | 前置實際介面與三類互動功能展示、雙主題切換、精簡故事與 FAQ；加入作者提供的 OneDrive 入口、beta.10 本機封裝驗證資訊，同步首頁文案。僅修改檔案，推送由作者處理 |
| 2026-09-11 | 新增 Downloader 軟體介紹與開發故事 | 加入單頁影片／圖片下載工具的功能介紹、開發演進、紫晶主題與首頁第 017 張卡片；確認可供個人、非商業使用，下載連結準備中 |
| 2026-07-07 | 發布 FortiGate IPv6 長頁 | 將 `fortigate-ipv6-hinet/` 加入首頁第 016 張卡片，分類為 Explore／自造日誌，並更新正式專案與網站地圖 |
| 2026-07-07 | 完成 FortiGate IPv6 初版 | 建立 `fortigate-ipv6-hinet/` 圖文長頁與 1200×630 封面候選；同日後續已公開為首頁第 016 張卡片 |
| 2026-07-05 | 完成 Episode 01 待發布稿 | 建立主篇與番外篇並補齊專案維護文件；作者尚未決定公開，因此未加入首頁、未製作封面、未占用 016 |
| 2026-07-01 | 新增 3MF Explorer | 加入開發過程、功能介紹、社群測試文章、外部雲端下載規劃與首頁第 015 張卡片 |
| 2026-07-01 | 新增 Food Spinner | 加入附近餐廳隨機轉盤、首頁第 014 張卡片與 1200×630 封面圖 |
| 2026-06-30 | 新增 Web Planner | 加入免 API 的網頁需求規劃工具與首頁第 013 張卡片 |
| 2026-06-30 | 新增 Storage Master | 加入企業儲存技術知識庫專案、首頁第 012 張卡片與 1200×630 封面圖 |
| 2026-06-28 | CSS Bug 修復 | `@media (max-width: 900px)` 區塊括號錯誤，6 條手機版樣式跑到媒體查詢外，導致桌面版也套用手機排版（padding、單欄 About 等），已修正移回媒體查詢內 |
| 2026-06-28 | card-tag 修正 | bopomofo（010）與 kids-math（011）的 card-tag 由「互動工具」/「互動遊戲」改為「親子學習」，符合分類系統規範 |
| 2026-06-28 | 全站結構整理 | 建立 docs、handoffs、PROJECT.md 與可逆 `_archive`；正式頁驗證為 0 個本機斷鏈 |

---

## 更新本文件的時機

每次執行以下操作後，必須同步更新本文件：

- 新增卡片 → 更新卡片序號對照表，更新「下一張序號」提示
- 新增分類 → 更新分類系統表格
- 修改首頁邏輯 → 更新對應說明段落
- 修改卡片規範 → 更新卡片規範區塊
