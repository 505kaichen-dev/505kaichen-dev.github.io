// 每版新增一筆。下載公開前，狀態為 development，download 為 null。
globalThis.AI_SQUAD_RELEASES = [
  {"date":"2026-12-01","status":"development","download":null,"version":"0.17.0","title":"選單開始說英文了","changes":["加入內建繁體中文與英文語言包。選單、分頁、設定和職位用語可切換英文，其餘畫面仍陸續翻譯。","可匯出範本，把自訂語言包放進 data/lang。翻譯漏掉的項目會顯示繁體中文。"]},
  {"date":"2026-12-01","status":"development","download":null,"version":"0.16.1","title":"標準主題的小隊有自己的造型了","changes":["標準深色和淺色共用新的主視覺與四張職位插畫。","首頁、對話、任務與派對有了共用的空狀態插畫。"],"art":[{"src":"image/standard/leader.png","label":"統籌"},{"src":"image/standard/assault.png","label":"執行"},{"src":"image/standard/support.png","label":"審查"},{"src":"image/standard/recon.png","label":"查資料"}]},
  {"date":"2026-12-01","status":"development","download":null,"version":"0.16.0","title":"「統籌」還是「小隊長」？你決定","changes":["外觀和介面用語拆開。可以保留標準深色外觀，單獨換成戰術用語。","從「檢視」選單或設定切換，用語也會套用到待決定小視窗和 App 手冊。"]},
  { version: "0.15.0", date: "2026-12-01", status: "development", title: "手冊有自己的視窗", changes: ["F1 或「說明 → 使用手冊」會另開手冊視窗，方便一邊看、一邊操作。", "可以從 App 手冊直接進入演習。"], download: null },
  {"version":"0.14.1","date":"2026-12-01","status":"development","title":"App 裡按 F1 就能看手冊","changes":["使用說明已放入 App，可以按 F1 開啟並捲動閱讀。"],"download":null},
  {"version":"0.14.0","date":"2026-12-01","status":"development","title":"把常用功能放回選單列","changes":["新增「檔案、檢視、工具、說明」選單，集中放置設定、切換主題、快捷鍵、說明與關於。","新對話和新派對也能從選單開啟。"],"download":null},
  {"version":"0.13.2","date":"2026-12-01","status":"development","title":"設定有分類，第一次開啟少一張提示","changes":["設定依 AI CLI、外觀、權限等級、本機知識庫及其他分類。","合併首頁首次提示，調整人才庫過長的代號顯示。"],"download":null},
  {"version":"0.13.1","date":"2026-12-01","status":"development","title":"最近活動可以直接點回去","changes":["首頁可直接打開最近的任務、對話和派對。需要處理的任務排在清單前面。","任務時間軸增加圖示和狀態色，派對用不同顏色辨識發言者。"],"download":null},
  {"version":"0.13.0","date":"2026-12-01","status":"development","title":"換個皮，連用語都能換","changes":["加入標準深色和標準淺色，設定可以預覽主題。既有戰術主題可繼續使用。","AI 回答支援 Markdown 排版，標題、清單和行內程式碼直接顯示。"],"download":null},
  {"version":"0.12.0","date":"2026-12-01","status":"development","title":"派對模式：群聊亂鬥","changes":["讓幾位 AI 互相說話，用觀眾或神的身分插話，開啟上帝視角可看內心話。","可暫停和接續，並設定 token 及輪數上限。「比賽」和「劇本殺」目前顯示敬請期待。"],"download":null},
  { version: "0.11.0", date: "2026-12-01", status: "development", title: "六關內建演習", changes: ["加入單兵問答、三家比對、組建小隊、作戰會議、實際派工與權限確認的逐步導覽。", "教材使用內建示範紀錄。演習全程不呼叫 AI，也不消耗額度。"], guide: "first-mission", download: null },
  { version: "0.10.0", date: "2026-12-01", status: "development", title: "先選模型，編隊時再定職位", changes: ["人才庫保存 CLI、模型與思考深度。隊員可以拖到編隊位置，同一位也可分派到多個位置。"], upgrade: "舊版編隊資料會先備份，再自動轉換。", guide: "squad", download: null },
  { version: "0.9.2", date: "2026-12-01", status: "development", title: "編隊另存與改名", changes: ["輸入名稱後即可另存。既有編隊使用鉛筆按鈕改名。"], guide: "squad", download: null },
  { version: "0.9.1", date: "2026-12-01", status: "development", title: "更新模型選擇提示", changes: ["調整 Antigravity 預設模型，並更新模型欄提示與原廠說明入口。"], guide: "squad", download: null },
  { version: "0.9.0", date: "2026-11-30", status: "development", title: "組隊精靈", changes: ["按用途與可用 CLI 建議編隊，列出每個建議的依據，並保留調整各位置的選擇。"], guide: "squad", download: null },
  { version: "0.8.0", date: "2026-11-30", status: "development", title: "多家比對與額度提示", changes: ["同一個問題可交給 2 至 3 家 AI 獨立回答，並排查看，或指定一家整理共識與分歧。", "額度快用完時提示其他可用 CLI。"], guide: "compare", download: null },
  { version: "0.7.0", date: "2026-11-30", status: "development", title: "成員權限等級", changes: ["新增保守、擴充與完整三種等級，控制 CLI 在對話與任務中可使用的能力。"], guide: "resources", download: null },
  { version: "0.6.3", date: "2026-11-30", status: "development", title: "可切換對話頭像", changes: ["對話頭像可選方塊、AI 擬人或關閉。"], guide: "compare", download: null }
];
