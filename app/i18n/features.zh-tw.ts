import { featuresList } from "~/data/features";

type FeatureCategory = keyof typeof featuresList;
type FeatureEntry = (typeof featuresList)[FeatureCategory][number];
type FeatureTitle = FeatureEntry["title"];
type LabelsOf<T> = T extends { readonly links: readonly { readonly label: infer L }[] }
  ? L extends string ? L : never
  : never;
type FeatureLinkLabel = LabelsOf<FeatureEntry>;

export const featureCategories = {
  "Developer Tools": "開發工具",
  "Scripting Languages": "腳本語言",
  "Physics Systems": "物理系統",
  "Platform Support": "平台支援",
  "Data Handling": "資料處理",
  "Networking Modules": "網路模組",
  "Streaming Tools": "直播工具",
  "Platform SDKs": "平台 SDK",
  "Analytics Systems": "分析系統",
  "AI in Games": "遊戲中的 AI",
  "Security": "安全性",
} as const satisfies Record<FeatureCategory, string>;

export const features = {
  "Visual Editor": {
    title: "視覺化編輯器",
    description: "這套功能完整的視覺化編輯器，是可在 Linux、macOS 與 Windows 上使用的整合式開發環境。它支援多位使用者即時協同編輯，讓好幾位開發者能同時處理同一個專案；也包含遠端控制協定、供 AI 代理使用並內含數百項工具的 MCP 伺服器整合，以及在 VR 模式中執行完整編輯器的能力。",
  },
  "MCP Integration": {
    title: "MCP 整合",
    description: "原生的 JustAMCP 模組把完整的 Model Context Protocol（MCP）伺服器直接嵌進 Blazium 編輯器。AI 代理最多可以使用 308 個專門工具，檢查並修改場景、腳本、資源、著色器、圖塊地圖、主題、說明文件等。可串流的 HTTP 傳輸、非同步工作支援、分頁、執行階段端點，以及與編輯器 API 的深度整合，讓你不需要外部橋接，就能順暢地以 AI 推動專案自動化。",
  },
  "Blazium CLI": {
    title: "Blazium CLI",
    description: "官方的 Blazium CLI 是強大的命令列夥伴，能在正式版、預發行版與每夜建置頻道安裝並管理編輯器、登錄本機專案、自行更新，並深入遠端控制執行中的編輯器執行個體。它支援深層連結（blazium://）、安裝範本、執行 Autowork 測試、對 GDScript／Lua 求值、檢視日誌、控制除錯器，以及選擇執行個體，很適合自動化、CI 管線與無頭工作流程。",
  },
  "Autowork Framework": {
    title: "Autowork 框架",
    description: "Autowork 是深度整合進引擎的原生測試框架，用來快速且可靠地進行單元測試、整合測試、模擬測試與迴歸測試。你可以直接在 Blazium 裡，為玩法系統、驗證流程與專案檢查撰寫自動化測試，不需要外部工具，讓整個開發過程都能持續確保品質。",
  },
  "Remote Control": {
    title: "遠端控制",
    description: "透過 Blazium CLI 與自訂的遠端控制協定，可以遠端控制執行中的引擎或編輯器。它適合自動化、無頭伺服器、持續整合管線，以及即時除錯的工作階段，讓開發者能從外部腳本或遠端機器，用認得執行個體的指令與專案互動。",
  },
  "Asset Tags": {
    title: "素材標籤",
    description: "原生的階層式素材標籤系統，具備完整的登錄庫、查詢引擎、保存層、復原／重做堆疊，以及附屬檔支援。你可以依自訂標籤和階層，在編輯器裡和執行階段整理、篩選並反向查找素材，從而帶出強大的素材管理工作流程、自動整理，以及與語意搜尋的整合。",
  },
  "Semantic Search": {
    title: "語意搜尋",
    description: "藉由嵌入向量、BM25 排序、排序融合、非同步工作者，以及通往素材標籤系統的橋接，為專案素材提供進階的語意搜尋與詞彙搜尋。可以依照意思找素材，而不只是檔名完全相符，並支援混合搜尋、篩選條件，以及會保留下來的索引，加快大型專案裡的瀏覽與發現。",
  },
  "Tiled Importer": {
    title: "Tiled 匯入工具",
    description: "可以輕鬆匯入以熱門地圖編輯器 Tiled 製作的地圖。支援圖塊地圖、圖層、物件與屬性，把外部的關卡設計流程帶進 Blazium 專案，讓你順暢銜接到引擎的 2D 系統。",
  },
  "GOAP System": {
    title: "GOAP 系統",
    description: "原生的 GOAP（目標導向行動規劃）模組，讓 NPC 與代理依照世界狀態動態選擇行動，而不是依賴僵硬的狀態機。你可以做出更聰明、更有彈性的 AI 行為：規劃過程可以檢視，目標可以隨時改變，並與場景和腳本系統無縫接在一起。",
  },
  "GDScript": {
    title: "GDScript",
    description: "Blazium 完整支援 GDScript。這是與引擎緊密整合、受 Python 啟發的高階腳本語言。藉由可選的靜態型別、強大的語言特性、一級函式，以及對節點、訊號和資源的無縫存取，你可以又快又自然地撰寫遊戲邏輯。它既適合快速原型，也適合正式環境的程式碼，並配有出色的編輯器工具與執行效能。",
  },
  "C#": {
    title: "C#",
    description: "藉由完整的一級 C# 與 .NET 支援，撰寫高效能的遊戲邏輯，使用熟悉的函式庫和進階工具。你可以使用分量重排運算子與 VSCodium，並進行包含 Android 在內的跨平台建置。很適合從 Unity 或其他 C# 生態系過來的團隊，同時保留與引擎的深度整合，以及 GDExtension 相容性。",
  },
  "Luau (Experimental)": {
    title: "Luau（實驗性）",
    description: "實驗性的 Luau 腳本支援，讓你用高效能、以 Lua 為基礎的程式，撰寫網路、伺服器邏輯與可腳本化的系統。這個模組著眼於未來可腳本化的遊戲伺服器，讓開發者能直接在引擎裡撰寫網路與後端程式；目前仍完全處於實驗階段，並且持續改進中。",
  },
  "Godot Physics": {
    title: "Godot Physics",
    description: "經典的 Godot 物理引擎在 2D 與 3D 都仍然完整可用，而且經過最佳化。它們提供可靠的剛體、柔體、角色與載具模擬，具備豐富的設定選項、關節與碰撞處理，並能與場景系統及腳本語言無縫接在一起。",
  },
  "Jolt Physics": {
    title: "Jolt Physics",
    description: "高效能的 Jolt Physics 已整合進來，作為 3D 模擬的現代選擇。它帶來出色的剛體、柔體與載具物理，擴充性與確定性更好，並支援物理內插、手動步進，以及未啟用的關節等進階特性，方便你做出有創意的玩法機制。",
  },
  "Multi Platform Export": {
    title: "多平台匯出",
    description: "只要一鍵，就能把專案匯出到一連串平台，包括 Windows、macOS、Linux、Android、iOS、網頁（HTML5），以及透過 Blazium 工具鏈匯出到遊戲主機。藉由自訂工具鏈，還能進一步支援 PS1、PS2 這類舊型平台、Discord Embedded Apps、YouTube Playables 等，全部來自同一個專案。",
  },
  "Blazium Toolchain": {
    title: "Blazium 工具鏈",
    description: "官方的 Blazium 工具鏈是專用的命令列工具，會把主機編譯器抓回本機快取，並為 PS1、PS2、N64 與 Interactive DVD 建置成品。它支援設定檔（compile、dev、iso/rom）、客端執行階段的虛設程式、範例專案、ISO／ROM 母片製作、用模擬器執行，以及離線模式。編譯器與 SDK 會在需要時才下載，而採用 MIT 授權的編輯器只負責啟動該二進位檔，讓現代的 Blazium 專案能真正匯出到舊型主機與 Interactive DVD。",
  },
  "SQLite Support": {
    title: "SQLite 支援",
    description: "第一方的 SQLite3 模組提供完整的資料庫能力，包含專用節點、資源、備份工具、BLOB 處理，以及進階查詢支援。它適合本機儲存、存檔系統、結構化的遊戲資料，以及以離線為先的應用程式；近期版本也提升了效能與可靠度。",
  },
  "CSV Handling": {
    title: "CSV 處理",
    description: "DotCSV 模組在引擎裡直接提供輕量、有彈性的 CSV 剖析與寫入。它很適合遊戲資料表、設定匯出、試算表匯入、不只是簡單翻譯的在地化，以及任何結構化文字資料的工作流程，並擴充了匯入預設。",
  },
  "INI Configuration": {
    title: "INI 設定",
    description: "DotINI 可以直覺地讀寫 INI 形式的設定檔，並帶有自訂型別檢查。你可以清楚地管理設定、結構化資料與專案選項，同時讓設定與程式碼分開，方便部署，也能依各個環境調整。",
  },
  "DotENV Support": {
    title: "DotENV 支援",
    description: "DotENV 會從執行檔旁邊的 .env 檔案載入環境變數與機密。把敏感設定留在版控之外，對應不同的部署環境，並簡化伺服器與多人連線後端的機密管理，不必把值寫死在程式裡。",
  },
  "GIF Support": {
    title: "GIF 支援",
    description: "內建的 GIF 載入與處理，讓你把動畫 GIF 素材順暢地放進專案。它們可以用在介面元件、粒子效果、過場，或任何適合輕量動畫影像序列的視覺內容，而且不需要外部相依。",
  },
  "ENet Networking": {
    title: "ENet 網路",
    description: "一套有彈性的低階 ENet 實作，與標準的高階多人連線 API 一起運作。你可以建立自訂主機、管理對等端，並完全自己掌控封包層級的通訊，很適合連接第三方 ENet 伺服器，或搭建專門的網路架構。",
  },
  "HTTP Server": {
    title: "HTTP 伺服器",
    description: "完整的 HTTP 伺服器模組支援 REST API、靜態檔案服務，以及 Server-Sent Events。你可以直接從 Blazium 專案代管後端服務、提供遊戲素材，或建立互動式網頁端點，用於工具、多人連線後端或嵌入式伺服器。",
  },
  "RCON Protocol": {
    title: "RCON 協定",
    description: "完整的 RCON 用戶端與伺服器支援，實作了標準的 Source RCON 協定。你可以驗證身分、執行遠端指令，並接收由多個封包組成的回應，以原生效能和深度的引擎整合，遠端管理專用伺服器或遊戲內主控台。",
  },
  "Socket.IO Client": {
    title: "Socket.IO 用戶端",
    description: "原生的 Socket.IO 用戶端，可以和任何相容於 Socket.IO 的伺服器進行即時雙向通訊。它支援命名空間、房間、事件、確認回執、自動重新連線與 JSON 資料，很適合聊天、即時多人連線，或互動式網路服務。",
  },
  "IRC Client": {
    title: "IRC 用戶端",
    description: "功能完整的 IRC 用戶端附有 Node 包裝，支援 RFC 1459/2812、IRCv3 擴充、SSL/TLS、SASL 與 DCC 傳輸。藉由自動輪詢，以及以訊號驅動的事件處理，可以把即時聊天、社群功能或機器人直接做進遊戲裡。",
  },
  "OBS Client": {
    title: "OBS 用戶端",
    description: "可以直接在 Blazium 專案裡控制 OBS Studio。切換場景，開始或停止錄製影片與直播，管理來源，並對 OBS 事件做出反應，讓遊戲邏輯與直播製作流程緊密搭配。",
  },
  "Crowd Control": {
    title: "Crowd Control",
    description: "原生的 Crowd Control 整合，讓實況主可以開放觀眾即時觸發遊戲內效果。你可以定義帶有參數的自訂效果，把它們整理成遊戲套件，並處理 HTTP 與 WebSocket 通訊，做出讓觀眾直接參與的互動直播。",
  },
  "Twitch API": {
    title: "Twitch API",
    description: "可以完整、原生地使用 Twitch Helix API，發出通過驗證的請求，取得直播資料、串接聊天、查詢追隨者與訂閱者的資訊等。不需要外部 SDK 或複雜的 HTTP 包裝，就能做出覆疊畫面、獎勵系統、直播活動觸發與社群功能。",
  },
  "Kick API": {
    title: "Kick API",
    description: "原生的 Kick API 支援，把聊天、頻道資料與互動功能接到現代的直播平台。在 Blazium 專案裡以一級支援接上 Kick 日益成長的生態系，把受眾延伸到傳統平台之外。",
  },
  "Steamworks Support": {
    title: "Steamworks 支援",
    description: "在先前移除 GodotSteam 之後，第一方的 Steam 模組提供成就、統計、物品庫、Web API 票證，以及後端身分驗證。你可以不靠外部相依，為 PC 發行版原生整合多數遊戲從第一天就需要的 Steam 功能。",
  },
  "Discord Integration": {
    title: "Discord 整合",
    description: "原生的 Discord Social SDK 與 Embedded App 支援，可以做出豐富狀態、社交功能，以及把遊戲以 Discord Activities 的形式推出。DiscordEmbeddedAppClient 節點負責環境偵測與順暢的服務整合，讓部署到 Discord 毫不費力。",
  },
  "Microsoft GDK": {
    title: "Microsoft GDK",
    description: "完整整合 Microsoft Game Development Kit，包含用於成就、上線狀態、排行榜與多人連線的 Xbox Services（XSAPI），以及專用的 Xbox 匯出工具、MicrosoftGame.config 封裝和編輯器外掛，方便從 Blazium 推出 PC 與 Xbox 遊戲。",
  },
  "Crash Reporting": {
    title: "當機回報",
    description: "原生的 CrashReporter 單例使用 Breakpad，在當機時產生 minidump，並支援引擎內的 HTTP 上傳、啟動 sidecar 回報程式、管理尚未送出的報告，以及會尊重同意的流程。身分識別與 Analytics 共用，上傳模式包括 Disabled、In-Engine、Sidecar 或 Both，以便在正式環境彈性處理當機。",
  },
  "General Analytics": {
    title: "通用分析",
    description: "選擇加入的 Analytics 單例會把 JSON 事件排進佇列，並自動附上編輯器或遊戲的情境，也可以選擇用 POST 送到可設定的收集端點。它支援同意管理、匿名或具名模式、使用者識別、自訂屬性、工作階段追蹤，以及附帶排清訊號的磁碟佇列，從而可靠地收集遙測資料。",
  },
  "POGR Integration": {
    title: "POGR 整合",
    description: "原生的 POGRClient 節點簡化了與 POGR 分析平台的整合。只需很少的設定，就能送出事件並有效率地取得洞察，用來了解玩家參與、分析留存，以及依資料做設計決定。",
  },
  "Agent Client Protocol": {
    title: "Agent Client Protocol",
    description: "JustAACP 模組透過 Agent Client Protocol 在編輯器中執行 Claude Code 等 AI 程式設計代理。代理能看到你的專案，提出可供審閱的修改，並在變更檔案前先徵求同意。",
  },
  "ColdStorage Version Control": {
    title: "ColdStorage 版本控制",
    description: "以 ColdStorage 為基礎的編輯器 VCS 面板版本控制提供者。暫存、提交、差異、歷史、分支與遠端都能在 Blazium 中操作，伺服器離線時也不會卡住。",
  },
  "TrenchBroom Levels": {
    title: "TrenchBroom 關卡",
    description: "在 TrenchBroom、J.A.C.K. 或 NetRadiant Custom 中製作關卡，再匯入 Blazium。模組會依專案產生 FGD 實體定義與遊戲設定，並讀取 .map 檔、調色盤與 WAD 材質。",
  },
  "AI Context": {
    title: "AI 情境",
    description: "每一回合都以系統提示詞、目前遊戲狀態、角色記憶與最近對話，為遊戲內 AI 組出提示詞，並控制在你設定的 token 預算內。也能把每次對話記錄成 JSONL，供審閱或訓練使用。",
  },
  "AI Controller": {
    title: "AI 控制器",
    description: "讓 AI 玩家透過你用 JSON Schema 宣告的動作來玩遊戲。模組會在你的程式碼執行前驗證每個選擇，支援以 WebSocket 傳輸的 Neuro Game API，並附有測試用的隨機後端。",
  },
  "Local Language Models": {
    title: "本機語言模型",
    description: "透過 llama.cpp 在玩家電腦上執行 GGUF 語言模型，不需要伺服器或 API 金鑰。可以產生文字、維持聊天工作階段，或把文字轉成搜尋用的嵌入向量。匯出外掛會把執行環境一起打包進遊戲。",
  },
  "Speech Recognition and Voice": {
    title: "語音辨識與語音合成",
    description: "透過 sherpa-onnx 在玩家裝置上完成語音轉文字、文字轉語音與語音活動偵測。辨識支援 Whisper、transducer 與 SenseVoice 模型，並以 Silero 判斷是否有人在說話。",
  },
  "JSON, JSONC and JSONL": {
    title: "JSON、JSONC 與 JSONL",
    description: "JSONFile 可讀寫一般 JSON、含註解的 JSON 與 JSON Lines，依副檔名選擇模式，也能驗證、格式化與查詢資料。指令碼編輯器會為三種格式加上語法醒目提示。",
  },
  "Big Numbers": {
    title: "大數",
    description: "BlaziumBigNum 能儲存遠超 float 範圍的數字，支援算術、比較與 1.5e300 這類科學記號。專為數字持續成長的放置型與增量型遊戲設計。",
  },
  "OpenSSL TLS": {
    title: "OpenSSL TLS",
    description: "在 HTTPS、安全 WebSocket、DTLS 與 Crypto 類別中以 OpenSSL 取代 mbedTLS。指令碼 API 不變，底層由 OpenSSL 處理。",
  },
  "JWT Tokens": {
    title: "JWT 權杖",
    description: "在 GDScript 中建立、簽署、解碼與驗證 JSON Web Token，支援 HS256 與 RS256 簽章。適合遊戲伺服器、帳號系統，以及任何需要確認請求來源的情境。",
  },
  "Navmesh Export for Servers": {
    title: "為伺服器匯出導航網格",
    description: "從編輯器把 2D 與 3D 導航網格匯出成簡單資料，讓以其他語言撰寫的遊戲伺服器能在與用戶端相同的網格上尋路。",
  },
  "Screensaver, Wallpaper and Autorun": {
    title: "螢幕保護程式、動態桌布與自動執行",
    description: "三個 Windows 匯出目標：附設定與解鎖場景的 .scr 螢幕保護程式、在桌面圖示後方執行的動態桌布，以及光碟與隨身碟用的 autorun.inf。",
  },
  "Interactive DVD": {
    title: "互動式 DVD",
    description: "把 DVD 選單、按鈕與章節做成場景，匯出可在家用播放器上執行的 DVD-Video 映像檔。燒錄前可先在編輯器中測試導覽。",
  },
  "Web Game Portals": {
    title: "網頁遊戲平台",
    description: "以一套 GDScript API 呼叫 Poki、CrazyGames、GameDistribution、Newgrounds、YouTube、TikTok、Telegram、微信等平台的 SDK：廣告、遊戲事件與平台狀態。不在平台上時呼叫是安全的，所以桌面測試不需要額外程式碼。",
  },
  "Discord Activities and YouTube Playables": {
    title: "Discord Activities 與 YouTube Playables",
    description: "為在 Discord 中以 Activity 或在 YouTube 上以 Playable 執行的遊戲提供匯出目標與 SDK 繫結，包含各平台要求的暫停與繼續、存檔、分數與語言呼叫。",
  },
  "Blazium Games SDK": {
    title: "Blazium Games SDK",
    description: "把遊戲接上 Blazium Games 平台：玩家登入、大廳、聊天、統計、成就與物品轉移。同一個單例可在編輯器、匯出的建置與 Blazium Games 啟動器中使用。",
  },
  "Anticheat": {
    title: "反作弊",
    description: "載入隨遊戲一起散布的已簽署反作弊執行環境，透過你自己的網路程式碼傳遞其封包，並為伺服器提供用於警告、禁言、觀戰與踢除的營運通道。",
  },
  "Build Watermarking": {
    title: "建置浮水印",
    description: "為匯出的建置加上身分與著作權聲明標記，之後可掃描檔案找回這些證據。適用於遊戲外流或被他人冒名重新上傳的情況。",
  },
  "Blazium Hub": {
    title: "Blazium Hub",
    description: "Blazium Hub 是免費的 Windows 與 Linux 桌面應用程式。安裝並切換編輯器版本，把所有專案連同開啟它們的版本放在同一個清單，從範本開始，閱讀引擎新聞，並發布到 Blazium Games，當機回報與錯誤單也在同一個視窗處理。",
  },
  "Multi-User Editing": {
    title: "多人協同編輯",
    description: "多人可以同時編輯同一個專案，幽靈游標會顯示其他人正在哪裡工作。每個人以檢視者、編輯者或管理員身分加入，工作階段可以設定密碼，登入可以使用簽署的 JWT 權杖。測試涵蓋角色、權杖驗證、啟動與停止工作階段，以及編輯器面板。",
  },
  "Skills for AI Coding Assistants": {
    title: "給 AI 程式助理的技能",
    description: "Blazium Skills 教 Claude Code、Cursor、Codex 與 Grok 如何用 Blazium 開發：7 個套件共 113 個經過測試的技能，只使用 blazium_4.8 線上真正存在的 API，並由路由器只載入任務需要的幾個。Blazium Subagents 另外提供由 51 個代理組成的遊戲工作室。免費，MIT 授權。",
  },
  "DDDBrowser Levels": {
    title: "DDDBrowser 關卡",
    description: "用出生點、傳送門、區域、模型、文字、圖片、音訊與 Luau 腳本節點為 DDDBrowser 製作關卡。匯出器會檢查場景，寫出含 OBJ 網格與資源的 scene.json，本機預覽伺服器會提供結果，方便在瀏覽器裡試玩。",
  },
  "ENet over WebRTC": {
    title: "透過 WebRTC 的 ENet",
    description: "在 Blazium 大廳工作階段中透過 WebRTC 資料通道傳輸 ENet 多人遊戲流量。信令用戶端透過 blazium-signal 伺服器連接玩家，blazium-turn 是配套的中繼伺服器。",
  },
  "Town SDK": {
    title: "Town SDK",
    description: "透過 ENet 把遊戲連到 TownServer 的用戶端。測試涵蓋登入、在區域間移動、戰鬥、管理指令，以及斷線後重新連線。",
  },
  "Warcry Voice Chat": {
    title: "Warcry 語音聊天",
    description: "透過 ENet 與 Warcry 伺服器通訊的 Opus 語音聊天用戶端。它處理登入、加入與離開頻道、靜音、拒聽與按鍵通話、音量，以及有人加入或離開時的即時更新，也會自動設定錄音與播放用的音訊匯流排。",
  },
} as const satisfies Record<FeatureTitle, { readonly title: string; readonly description: string }>;

export const featureLinkLabels = {
  "Read the article": "閱讀文章",
  "MCP module tests": "MCP 模組測試",
  "GitHub Repo": "GitHub 存放庫",
  "Autowork module tests": "Autowork 模組測試",
  "Remote Control module tests": "遠端控制模組測試",
  "Asset Tags module tests": "素材標籤模組測試",
  "Semantic Search module tests": "語意搜尋模組測試",
  "Tiled Importer module tests": "Tiled 匯入工具模組測試",
  "GOAP module tests": "GOAP 模組測試",
  "Luau module tests": "Luau 模組測試",
  "SQLite tests": "SQLite 測試",
  "CSV module tests": "CSV 模組測試",
  "INI module tests": "INI 模組測試",
  "DotENV module tests": "DotENV 模組測試",
  "GIF module tests": "GIF 模組測試",
  "ENet module tests": "ENet 模組測試",
  "HTTP server module tests": "HTTP 伺服器模組測試",
  "RCON module tests": "RCON 模組測試",
  "Socket.IO module tests": "Socket.IO 模組測試",
  "IRC module tests": "IRC 模組測試",
  "OBS client module tests": "OBS 用戶端模組測試",
  "Crowd Control module tests": "Crowd Control 模組測試",
  "Twitch API module tests": "Twitch API 模組測試",
  "Kick API module tests": "Kick API 模組測試",
  "Steam module tests": "Steam 模組測試",
  "Discord module tests": "Discord 模組測試",
  "GDK module tests": "GDK 模組測試",
  "Crash Reporter module tests": "當機回報模組測試",
  "Analytics module tests": "分析模組測試",
  "Test project": "測試專案",
  "Learn more": "了解更多",
  "Multi-user editor module tests": "多人編輯模組測試",
  "DDDBrowser module tests": "DDDBrowser 模組測試",
  "ENet over WebRTC module tests": "透過 WebRTC 的 ENet 模組測試",
  "Town SDK module tests": "Town SDK 模組測試",
  "Warcry module tests": "Warcry 模組測試",
} as const satisfies Record<FeatureLinkLabel, string>;
