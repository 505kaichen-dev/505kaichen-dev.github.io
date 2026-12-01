(() => {
  "use strict";
  const demo = document.getElementById("practice");
  if (!demo) return;
  const get = (id) => document.getElementById("practice-" + id);
  const picker = get("cli");
  const next = get("next");
  const tools = {
    claude: { name: "Claude Code", section: "claude-code", bin: "claude", login: "claude\nClaude Code > /login", auth: "Claude 帳號" },
    codex: { name: "Codex CLI", section: "codex-cli", bin: "codex", login: "codex login", auth: "ChatGPT 帳號" },
    agy: { name: "Antigravity CLI", section: "antigravity-cli", bin: "agy", login: "agy", auth: "Google 帳號" }
  };
  const states = ["未安裝", "未登入", "未登入", "可用"];
  const actions = ["模擬安裝", "模擬在瀏覽器登入", "重新檢查", "再演練一次"];
  let step = 0;

  function render() {
    const tool = tools[picker.value];
    const install = document.querySelector("#" + tool.section + " pre code").textContent.trim();
    const terminal = [
      "PS> " + tool.bin + " --version\n找不到指令（模擬）",
      "PS> " + install + "\n安裝完成後，重開 PowerShell。\nPS> " + tool.bin + " --version\n<顯示已安裝版本>",
      "PS> " + tool.login + "\n已在瀏覽器完成登入（模擬）",
      "PS> " + tool.bin + " --version\n<顯示已安裝版本>"
    ];
    const hints = [
      "起點：App 尚未偵測到這家 CLI。先在 PowerShell 安裝。",
      "已偵測到 CLI。接著用 " + tool.auth + " 完成登入。",
      "CLI 已登入。切回 App 按「重新檢查」，更新畫面上的狀態。",
      "環境檢查已顯示「可用」。現在可以在 AI Squad 選用這家 CLI。"
    ];
    get("name").textContent = tool.name;
    get("terminal").textContent = terminal[step];
    get("status").textContent = states[step];
    get("status").classList.toggle("is-ready", step === 3);
    get("version").textContent = step === 0 ? "—" : "已偵測（示意）";
    get("location").textContent = step === 0 ? "—" : "本機 CLI 安裝位置（示意）";
    get("note").textContent = hints[step];
    next.textContent = actions[step];
  }
  picker.addEventListener("change", () => { step = 0; render(); });
  next.addEventListener("click", () => { step = (step + 1) % states.length; render(); });
  render();
  demo.hidden = false;
})();