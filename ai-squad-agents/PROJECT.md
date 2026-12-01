# AI 幹員分析（ai-squad-agents）

## 狀態

- 建立日期：2026-11-30
- 狀態：內網測試中，尚未加入首頁卡片、尚未推送 GitHub Pages
- 入口：`index.html`
- 資料：`scripts/agents.js`（更新內容只改這個檔）
- 封面：`image/cover.png`（待產圖，1200×630）
- 角色圖：`image/claude.png`、`image/codex.png`、`image/agy.png`（待產圖，640×800）
- 原始檔：AI Squad 專案的 `site/ai-squad-agents/`（版本控制在那邊），複製到 W: 工作區

## 內容定位

AI Squad（多家 AI CLI 組隊的桌面工具）的配套頁面：整理 Claude Code、Codex CLI、Antigravity CLI 的官方公開資料、AI Squad 實測的支援度，以及中立的組隊建議。AI Squad App 裡的「📖 AI 幹員分析」連結會指向這頁。

原則：
- 官方資料附來源連結與查詢日期，用自己的話整理，不整段照抄。
- 支援度來自 AI Squad 實測（專案 `docs/research/cli-probe.md`）。
- 建議都要能追溯到官方資料或實測；不寫沒有根據的「誰比較強」，也不拿廠商自行公布的測驗分數做排名。
- 標示非官方、與三家沒有合作關係；角色圖為原創擬人，只借代表色，不放 logo、品牌名、文字。

## 頁面結構

- Hero：標題、查詢日期、實測版本、非官方聲明
- 最新異動：例如 Antigravity 2026-11-30 移除的模型、Claude Code -p 模式的 Fable 計費
- 幹員：三張卡片（角色圖、官方定位的模型表、帳號、提示）
- 支援度對照表
- 組隊建議
- 資料來源

## 素材與產圖

- 圖片標記依根目錄 `image-handoff-spec.md`，寫在 `index.html`（COVER 一張、IMAGE 三張）與檔尾的產圖移交摘要。
- 移交 TXT：`W:\handoffs\ai-squad-agents_圖片移交.txt`。
- 角色延續 AI Squad App 頭像的設定（App 專案 `design/assets/art/avatars/PROMPT-*.txt`）：Claude 沉思的撰稿人、Codex 精準的工程師、agy 漂浮的探險家。
- 沒有圖時，卡片顯示代表色漸層與「角色圖準備中」。

## 更新方式

1. 改 `scripts/agents.js`（日期 `checked`、版本 `versions`、異動 `notices`、各家資料）。
2. 官方資料重新到來源頁查證，更新查詢日期。
3. 在 NAS 內網頁面確認後，再決定是否加入首頁卡片與推送（依 `website-maintenance.md`）。

## 更新紀錄

### 2026-11-30 — 初版

- 依使用者要求建立：以官方公開資料與支援度為主，加中立的建議與評論；角色圖之後交給 Codex 繪製。
- 官方資料查詢：Claude 模型總覽、Claude Code 模型設定、ChatGPT／Codex 模型、Codex CLI 說明、Antigravity 模型、Antigravity 定價。
- 未加入首頁卡片（`website-maintenance.md` 的卡片序號表未更動）、未推送。
