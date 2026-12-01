// AI 幹員分析的資料。更新內容只改這個檔案（index.html 會讀它）。
// 原則：官方公開資料要附來源與查詢日期；AI Squad 的支援度來自實測（docs/research/cli-probe.md）；
// 建議要能追溯到官方資料或實測，不寫沒有根據的「誰比較強」。
// 來源標籤：official＝官方文件、test＝AI Squad 實測、rule＝AI Squad 依實測訂的做法、tip＝中立建議

window.AGENTS_DATA = {
  checked: "2026-11-30",
  versions: "Claude Code 2.1.332、Codex CLI 0.172.0、Antigravity CLI 1.5.20（Windows 11）",

  notices: [
    {
      level: "warn",
      title: "Antigravity：2026-11-30 起移除數款模型",
      text: "官方模型頁標示 Gemini 4 Argon、Gemini 3.8 Flash、GPT-OSS-120b、Claude Sonnet 4.6 與 Opus 4.6 於 2026-11-30 停止提供；Gemini 4 Hydrogen 所有方案都可用。編隊裡用到 gemini-3.8-flash 的隊員，請改成 Hydrogen。",
      src: { tag: "official", label: "Antigravity 模型", url: "https://antigravity.google/docs/models" },
    },
    {
      level: "warn",
      title: "Claude Code：非互動模式使用 Fable 可能直接計入用量點數",
      text: "官方文件說明，Fable 依方案可能改用 usage credits 計費；在 -p 非互動模式下 Claude Code 不會詢問就直接計費。AI Squad 是用 -p 模式呼叫，模型清單因此不列 fable，請不要手動填入 fable。",
      src: { tag: "official", label: "Claude Code 模型設定", url: "https://code.claude.com/docs/en/model-config" },
    },
  ],

  agents: [
    {
      id: "claude",
      name: "Claude Code",
      vendor: "Anthropic",
      codename: "沉思的撰稿人",
      color: "#D97757",
      color2: "#F5EFE6",
      image: "image/claude.png",
      account: "Claude 訂閱方案（Pro 以上）；方案內容見官方價格頁",
      summary: "Anthropic 的終端機程式助理。可讀寫程式碼、執行指令、使用 Skill 與 MCP。",
      models: {
        note: "Claude Code 用別名選模型；以下為 Anthropic 帳號下別名對應的版本與官方定位。四款都是 100 萬 token 上下文、最多輸出 12.8 萬 token。",
        rows: [
          ["haiku → Haiku 5.5", "大量、講求速度的工作，例如分類、擷取、轉送"],
          ["sonnet → Sonnet 5.5", "速度與能力的最佳平衡"],
          ["opus → Opus 5.5", "長時間的程式與知識工作；官方建議不確定時從它開始"],
          ["fable → Fable 5.2", "高難度推理與長時間代理工作；不是任何方案的預設，可能計入用量點數"],
        ],
        src: [
          { tag: "official", label: "模型總覽", url: "https://platform.claude.com/docs/en/models/overview" },
          { tag: "official", label: "Claude Code 模型設定", url: "https://code.claude.com/docs/en/model-config" },
        ],
      },
      support: {
        leader: "yes",
        writer: "partial",
        writerNote: "只能新增、修改檔案；不能刪檔、不能執行指令（保守、擴充等級）",
        quota: "yes",
        skill: "yes",
        mcp: "yes",
        sandbox: "no",
        stream: "yes",
      },
      tips: [
        { tag: "test", text: "能穩定把寫檔限制在專案資料夾內，但沒有刪檔工具；需要刪檔或跑測試的工作排給 Codex。" },
        { tag: "test", text: "要讓它自動調用 Skill，AI Squad 要開到「擴充」等級；每次呼叫約多 7 千 token（Skill 越多越高）。" },
        { tag: "test", text: "Windows 上沙盒沒有作用；「完整」等級等同直接在終端機使用。" },
        { tag: "official", text: "用 AI Squad 時不要手動填 fable（-p 模式計費不詢問）。" },
      ],
      links: [
        { label: "Claude Code 說明", url: "https://code.claude.com/docs/en/overview" },
        { label: "模型總覽", url: "https://platform.claude.com/docs/en/models/overview" },
        { label: "方案與價格", url: "https://claude.com/pricing" },
      ],
    },
    {
      id: "codex",
      name: "Codex CLI",
      vendor: "OpenAI",
      codename: "精準的工程師",
      color: "#10A37F",
      color2: "#F4F4F4",
      image: "image/codex.png",
      account: "ChatGPT 方案；方案內容見官方價格頁",
      summary: "OpenAI 的終端機程式助理。可檢查、修改、執行程式碼，支援 Skill、外掛與 MCP。",
      models: {
        note: "以下為官方「模型」頁的定位。GPT-6.2 Astra 與 Sol 最高支援 100 萬 token 上下文（Codex 預設分別為 27.2 萬與 50 萬）。思考深度 low／medium／high／xhigh，另有 Max 與 Ultra（Ultra 會用子代理平行處理）。",
        rows: [
          ["gpt-6.2-astra", "高難度、端到端的工作，例如跨服務追查問題並修好、測試"],
          ["gpt-6.2-sol", "日常工作：改程式、寫文件、整合多份資料；每個 token 用的點數比 Astra 少"],
          ["gpt-6.1-terra", "快速有效率：寫作、看懂圖片與畫面、電腦操作"],
          ["gpt-6-luna", "最有效率：明確、重複、大量的工作，例如擷取、分類、格式轉換"],
        ],
        src: [{ tag: "official", label: "ChatGPT／Codex 模型", url: "https://learn.chatgpt.com/docs/models" }],
      },
      support: {
        leader: "yes",
        writer: "yes",
        writerNote: "可以新增、修改、刪除，可以在專案內執行指令（例如跑測試）",
        quota: "yes",
        skill: "yes",
        mcp: "yes",
        sandbox: "yes",
        stream: "no",
      },
      tips: [
        { tag: "test", text: "三家中唯一在 Windows 上有可用沙盒的：寫入限制在工作資料夾，網路可以開關。" },
        { tag: "rule", text: "需要刪檔、跑測試的執行工作，AI Squad 優先排它當突擊兵。" },
        { tag: "test", text: "回答不是逐字出現，而是完成時整段出現。" },
        { tag: "official", text: "官方建議：日常用 Sol，高難度用 Astra，明確的大量工作用 Luna。" },
      ],
      links: [
        { label: "Codex CLI 說明", url: "https://learn.chatgpt.com/docs/codex/cli" },
        { label: "模型介紹", url: "https://learn.chatgpt.com/docs/models" },
        { label: "方案與價格", url: "https://chatgpt.com/pricing/" },
      ],
    },
    {
      id: "agy",
      name: "Antigravity CLI",
      vendor: "Google",
      codename: "漂浮的探險家",
      color: "#4A8CF7",
      color2: "#C9D6FF",
      image: "image/agy.png",
      account: "Google 帳號；個人版 $0／月（每週重置的基本配額），Google AI Pro／Ultra 有更高配額",
      summary: "Google 的代理開發工具 CLI，可使用 Gemini 與合作夥伴模型。",
      models: {
        note: "以下為官方「模型」頁的定位與可用方案。多數 Gemini 模型有 Low／Medium（預設）／High 思考等級，Neon 與 Hydrogen 另有 Extra（CLI 為 xhigh）。",
        rows: [
          ["Gemini 4 Hydrogen", "所有方案都可用，免費版的預設；適合不需要另外規劃的快速日常程式與維護工作"],
          ["Gemini 4 Neon", "Pro（付費）／Ultra／企業版；單一模型最大推理深度，上下文最高 51.2 萬 token"],
          ["Gemini 4 Carbon", "Pro（付費）／Ultra／企業版；高推理深度的工作"],
          ["Orchestrator", "Pro（付費）／Ultra／企業版；大模型規劃、Hydrogen 執行，同一個對話內自動交接"],
        ],
        src: [
          { tag: "official", label: "Antigravity 模型", url: "https://antigravity.google/docs/models" },
          { tag: "official", label: "Antigravity 定價", url: "https://antigravity.google/pricing" },
        ],
      },
      support: {
        leader: "yes",
        writer: "no",
        writerNote: "無法把寫檔限制在專案資料夾，AI Squad 不派寫檔工作",
        quota: "yes",
        skill: "yes",
        mcp: "partial",
        sandbox: "no",
        stream: "yes",
      },
      tips: [
        { tag: "official", text: "有免費的個人版，適合當偵察兵查資料，替主力分散額度。" },
        { tag: "test", text: "不能把寫檔限制在專案資料夾，在 AI Squad 只擔任唯讀角色（查資料、審查、統籌）。" },
        { tag: "test", text: "MCP 只能用你自己 agy mcp add 加的，AI Squad 不能單次指定；--sandbox 在 Windows 會讓指令完全不能用。" },
        { tag: "official", text: "2026-11-30 起 Gemini 3.8 Flash 停止提供，舊編隊請改用 Hydrogen。" },
      ],
      links: [
        { label: "Antigravity CLI 說明", url: "https://antigravity.google/docs/cli" },
        { label: "模型介紹", url: "https://antigravity.google/docs/models" },
        { label: "方案與價格", url: "https://antigravity.google/pricing" },
      ],
    },
  ],

  // 支援度對照表的列（AI Squad 實測，cli-probe）
  supportRows: [
    ["leader", "擔任小隊長（照 JSON 格式回答）"],
    ["writer", "擔任執行者（限制在專案資料夾內寫檔）"],
    ["quota", "不耗額度查詢額度"],
    ["skill", "自動調用 Skill"],
    ["mcp", "使用自己的 MCP"],
    ["sandbox", "Windows 上的沙盒（完整等級）"],
    ["stream", "回答逐字出現"],
  ],

  // 組隊的中立建議（每一條都能追溯到官方資料或實測）
  advice: [
    { tag: "rule", text: "審查者和執行者排不同家，交叉檢查才有意義。", why: "AI Squad 組多家小隊的出發點是減少只靠單一 AI 的盲點；讓執行者自己那一家來審查，就沒有達到這個目的。" },
    { tag: "test", text: "要刪檔、跑測試的執行工作排 Codex；只新增、修改檔案時 Claude 也可以；agy 不排寫檔位置。", why: "cli-probe 第 9 章：三家寫檔限制的實測結果。" },
    { tag: "official", text: "查資料、需要分散額度時，可以排 agy 的 Hydrogen。", why: "官方：個人版 $0，Hydrogen 所有方案都可用。" },
    { tag: "tip", text: "訂閱制的額度有限，日常先用各家的中階款，結果不夠再升級。", why: "三家官方都提供多個等級的模型與思考深度；AI Squad 的資源頁可以隨時看各家額度。" },
    { tag: "test", text: "需要「完整」權限（執行指令、安裝套件）時，Codex 有沙盒，風險最低。", why: "cli-probe 14.3：Claude、agy 在 Windows 上沒有可用的沙盒。" },
  ],

  sources: [
    { label: "Claude 模型總覽", url: "https://platform.claude.com/docs/en/models/overview" },
    { label: "Claude Code 模型設定", url: "https://code.claude.com/docs/en/model-config" },
    { label: "ChatGPT／Codex 模型", url: "https://learn.chatgpt.com/docs/models" },
    { label: "Codex CLI 說明", url: "https://learn.chatgpt.com/docs/codex/cli" },
    { label: "Antigravity 模型", url: "https://antigravity.google/docs/models" },
    { label: "Antigravity 定價", url: "https://antigravity.google/pricing" },
  ],
};
