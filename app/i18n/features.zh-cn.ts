import { featuresList } from "~/data/features";

type FeatureCategory = keyof typeof featuresList;
type FeatureEntry = (typeof featuresList)[FeatureCategory][number];
type FeatureTitle = FeatureEntry["title"];
type LabelsOf<T> = T extends { readonly links: readonly { readonly label: infer L }[] }
  ? L extends string ? L : never
  : never;
type FeatureLinkLabel = LabelsOf<FeatureEntry>;

export const featureCategories = {
  "Developer Tools": "开发工具",
  "Scripting Languages": "脚本语言",
  "Physics Systems": "物理系统",
  "Platform Support": "平台支持",
  "Data Handling": "数据处理",
  "Networking Modules": "网络模块",
  "Streaming Tools": "直播工具",
  "Platform SDKs": "平台 SDK",
  "Analytics Systems": "数据分析",
  "AI in Games": "游戏中的 AI",
  "Security": "安全",
} as const satisfies Record<FeatureCategory, string>;

export const features = {
  "Visual Editor": {
    title: "可视化编辑器",
    description: "这套功能完备的可视化编辑器是可在 Linux、macOS 和 Windows 上使用的集成开发环境。它支持多用户实时协作编辑，多名开发者可以同时处理同一个项目；还包含远程控制协议、面向 AI 智能体的 MCP 服务器集成（提供数百个工具），以及在 VR 模式下运行完整编辑器的能力。",
  },
  "MCP Integration": {
    title: "MCP 集成",
    description: "原生 JustAMCP 模块把完整的 Model Context Protocol（MCP）服务器直接嵌入 Blazium 编辑器。AI 智能体最多可以使用 308 个专用工具，检查并修改场景、脚本、资源、着色器、图块地图、主题、文档等。支持流式 HTTP 传输、异步任务、分页、运行时端点，以及与编辑器 API 的深度集成，从而无需外部桥接，即可顺畅实现由 AI 驱动的项目自动化。",
  },
  "Blazium CLI": {
    title: "Blazium CLI",
    description: "官方 Blazium CLI 是强大的命令行配套工具，可在正式版、预发布和每日构建渠道中安装并管理编辑器，注册本地项目，自行更新，并深度远程控制正在运行的编辑器实例。它支持深度链接（blazium://）、模板安装、Autowork 测试执行、GDScript/Lua 求值、日志检查、调试器控制以及实例选择，非常适合自动化、CI 流水线和无头工作流。",
  },
  "Autowork Framework": {
    title: "Autowork 框架",
    description: "Autowork 是深度集成于引擎的原生测试框架，用于快速、可靠地进行单元测试、集成测试、模拟测试和回归测试。你可以直接在 Blazium 中为玩法系统、验证流程和项目核验编写自动化测试，无需外部工具，从而在整个开发过程中持续保证质量。",
  },
  "Remote Control": {
    title: "远程控制",
    description: "借助 Blazium CLI 和自定义远程控制协议，可以远程控制正在运行的引擎或编辑器。它适合自动化、无头服务器、持续集成流水线以及实时调试会话，让开发者能用可识别具体实例的命令，从外部脚本或远程机器与项目交互。",
  },
  "Asset Tags": {
    title: "资源标签",
    description: "原生的层级式资源标签系统，带有完整的注册表、查询引擎、持久化层、撤销/重做栈以及伴随文件支持。你可以按自定义标签和层级，在编辑器内和运行时整理、筛选并反向查找资源，从而实现强大的资源管理工作流、自动化整理，以及与语义搜索的集成。",
  },
  "Semantic Search": {
    title: "语义搜索",
    description: "借助嵌入向量、BM25 排序、排序融合、异步工作线程，以及与资源标签系统的桥接，为项目资源提供高级的语义搜索和词法搜索。可以按含义而不是精确的文件名来查找资源，并支持混合搜索、筛选器和持久化索引，加快大型项目中的浏览与发现。",
  },
  "Tiled Importer": {
    title: "Tiled 导入器",
    description: "可以轻松导入用流行的 Tiled 地图编辑器制作的地图。支持图块地图、图层、对象和属性，把外部关卡设计流程带入 Blazium 项目，从而顺畅过渡到引擎的 2D 系统。",
  },
  "GOAP System": {
    title: "GOAP 系统",
    description: "原生的 Goal-Oriented Action Planning 模块让 NPC 和智能体根据世界状态动态选择行动，而不是依赖僵硬的状态机。你可以构建更聪明、更灵活的 AI 行为：规划过程可检查，目标可动态变化，并能无缝融入场景与脚本系统。",
  },
  "GDScript": {
    title: "GDScript",
    description: "Blazium 完整支持 GDScript。这是一门与引擎紧密集成、受 Python 启发的高层脚本语言。借助可选的静态类型、强大的语言特性、一等函数，以及对节点、信号和资源的无缝访问，你可以快速而自然地编写游戏逻辑。它既适合快速原型，也适合正式产品代码，并配有出色的编辑器工具与运行性能。",
  },
  "C#": {
    title: "C#",
    description: "借助完整的一等 C# 与 .NET 支持，编写高性能游戏逻辑，使用熟悉的库和先进的工具链。你可以使用 swizzle 运算符和 VSCodium，并进行包括 Android 在内的跨平台构建。非常适合从 Unity 或其他 C# 生态过来的团队，同时保留与引擎的深度集成以及 GDExtension 兼容性。",
  },
  "Luau (Experimental)": {
    title: "Luau（实验性）",
    description: "实验性的 Luau 脚本支持让你用高性能的 Lua 系代码编写网络、服务器逻辑和可脚本化系统。该模块着眼于未来可脚本化的游戏服务器，允许开发者直接在引擎内编写网络与后端代码；目前仍完全处于实验阶段，并在持续改进中。",
  },
  "Godot Physics": {
    title: "Godot Physics",
    description: "经典的 Godot 物理引擎在 2D 和 3D 中仍然完整可用，并经过优化。它们提供可靠的刚体、软体、角色和载具模拟，具备丰富的配置选项、关节和碰撞处理，并能与场景系统及脚本语言无缝集成。",
  },
  "Jolt Physics": {
    title: "Jolt Physics",
    description: "高性能的 Jolt Physics 已作为 3D 模拟的现代替代方案集成进来。它带来出色的刚体、软体和载具物理，可扩展性与确定性更优，并支持物理插值、手动步进和未激活关节等高级特性，便于实现富有创意的玩法机制。",
  },
  "Multi Platform Export": {
    title: "多平台导出",
    description: "只需一键，即可将项目导出到一系列平台，包括 Windows、macOS、Linux、Android、iOS、Web（HTML5），以及经由 Blazium 工具链导出到主机。通过自定义工具链，还进一步支持 PS1 和 PS2 等老平台、Discord Embedded Apps、YouTube Playables 等，全部来自同一个项目。",
  },
  "Blazium Toolchain": {
    title: "Blazium 工具链",
    description: "官方 Blazium 工具链是专用的 CLI，会把主机编译器拉取到本地缓存，并为 PS1、PS2、N64 和 Interactive DVD 构建产物。它支持配置方案（compile、dev、iso/rom）、来宾运行时存根、示例项目、ISO/ROM 母盘制作、模拟器运行以及离线模式。编译器和 SDK 按需下载，而采用 MIT 许可的编辑器只负责启动该二进制文件，从而让现代 Blazium 项目能够真正导出到老式主机和 Interactive DVD。",
  },
  "SQLite Support": {
    title: "SQLite 支持",
    description: "第一方 SQLite3 模块提供完整的数据库能力，包含专用节点、资源、备份工具、BLOB 处理以及高级查询支持。它适合本地存储、存档系统、结构化游戏数据和离线优先的应用程序，近期版本还提升了性能与可靠性。",
  },
  "CSV Handling": {
    title: "CSV 处理",
    description: "DotCSV 模块在引擎内直接提供轻量、灵活的 CSV 解析与写入。它非常适合游戏数据表、配置导出、电子表格导入、不止于简单翻译的本地化，以及任何结构化文本数据工作流，并扩展了导入预设。",
  },
  "INI Configuration": {
    title: "INI 配置",
    description: "DotINI 可以直观地读写 INI 风格的配置文件，并带有自定义类型检查。你可以清楚地管理设置、结构化数据和项目选项，同时让配置与代码分离，便于部署以及按环境调优。",
  },
  "DotENV Support": {
    title: "DotENV 支持",
    description: "DotENV 从可执行文件旁边的 .env 文件加载环境变量和密钥。把敏感配置留在版本控制之外，支持不同的部署环境，并简化服务器和多人游戏后端的密钥管理，而无需把数值硬编码进代码。",
  },
  "GIF Support": {
    title: "GIF 支持",
    description: "内置的 GIF 加载与处理让你把动画 GIF 资源无缝放进项目。它们可用于界面元素、粒子效果、过场动画，或任何适合轻量动画图像序列的视觉内容，且不需要外部依赖。",
  },
  "ENet Networking": {
    title: "ENet 网络",
    description: "一套灵活的底层 ENet 实现与标准的高层多人游戏 API 并行运行。你可以创建自定义主机、管理对等端，并完全自行控制数据包级通信，非常适合连接第三方 ENet 服务器，或搭建专门的网络架构。",
  },
  "HTTP Server": {
    title: "HTTP 服务器",
    description: "完整的 HTTP 服务器模块支持 REST API、静态文件服务以及 Server-Sent Events。你可以直接从 Blazium 项目托管后端服务、提供游戏资源，或创建交互式 Web 端点，用于工具、多人游戏后端或嵌入式服务器。",
  },
  "RCON Protocol": {
    title: "RCON 协议",
    description: "完整的 RCON 客户端与服务器实现了标准的 Source RCON 协议。你可以进行身份验证、执行远程命令并接收多数据包响应，以原生性能和深度引擎集成，远程管理专用服务器或游戏内控制台。",
  },
  "Socket.IO Client": {
    title: "Socket.IO 客户端",
    description: "原生 Socket.IO 客户端可以与任何兼容 Socket.IO 的服务器进行实时双向通信。它支持命名空间、房间、事件、确认回执、自动重连和 JSON 数据，非常适合聊天、实时多人游戏或交互式 Web 服务。",
  },
  "IRC Client": {
    title: "IRC 客户端",
    description: "功能完备的 IRC 客户端带有 Node 包装器，支持 RFC 1459/2812、IRCv3 扩展、SSL/TLS、SASL 和 DCC 传输。借助自动轮询和基于信号的事件处理，可以把实时聊天、社区功能或机器人功能直接做进游戏里。",
  },
  "OBS Client": {
    title: "OBS 客户端",
    description: "可以直接在 Blazium 项目中控制 OBS Studio。切换场景，开始或停止录制与直播，管理来源，并响应 OBS 事件，让游戏逻辑与直播制作流程紧密配合。",
  },
  "Crowd Control": {
    title: "Crowd Control",
    description: "原生 Crowd Control 集成让主播允许观众实时触发游戏内效果。你可以定义带参数的自定义效果，把它们整理成游戏包，并通过 HTTP 与 WebSocket 通信，打造观众能直接参与的互动直播体验。",
  },
  "Twitch API": {
    title: "Twitch API",
    description: "可完整、原生地访问 Twitch Helix API，发起经过身份验证的请求，获取直播数据、接入聊天、查询关注者与订阅者信息等。无需外部 SDK 或复杂的 HTTP 包装，就能构建叠加层、奖励系统、直播活动触发器和社区功能。",
  },
  "Kick API": {
    title: "Kick API",
    description: "原生 Kick API 支持把聊天、频道数据和互动功能接到现代直播平台。借助对 Kick 不断成长的生态系统的一等支持，把 Blazium 项目的受众扩展到传统平台之外。",
  },
  "Steamworks Support": {
    title: "Steamworks 支持",
    description: "在移除原先的 GodotSteam 之后，第一方 Steam 模块提供成就、统计、库存、Web API 票据以及后端身份验证。你可以不依赖外部组件，为 PC 版本原生集成大多数游戏从第一天起就需要的 Steam 功能。",
  },
  "Discord Integration": {
    title: "Discord 集成",
    description: "原生 Discord Social SDK 与 Embedded App 支持可实现丰富在线状态、社交功能，以及把游戏作为 Discord Activities 发布。DiscordEmbeddedAppClient 节点负责环境检测和无缝的服务集成，让部署到 Discord 毫不费力。",
  },
  "Microsoft GDK": {
    title: "Microsoft GDK",
    description: "完整集成 Microsoft Game Development Kit，包括用于成就、在线状态、排行榜和多人游戏的 Xbox Services（XSAPI），以及专用的 Xbox 导出工具、MicrosoftGame.config 打包和编辑器插件，便于从 Blazium 发行 PC 与 Xbox 游戏。",
  },
  "Crash Reporting": {
    title: "崩溃报告",
    description: "原生 CrashReporter 单例使用 Breakpad 在崩溃时生成小型转储，并支持引擎内 HTTP 上传、启动伴随报告程序、管理待处理报告，以及遵循用户同意的工作流。身份信息与 Analytics 共享，上传模式包括 Disabled、In-Engine、Sidecar 或 Both，以便灵活处理正式环境中的崩溃。",
  },
  "General Analytics": {
    title: "通用数据分析",
    description: "可选加入的 Analytics 单例会把自动附带编辑器或游戏上下文的 JSON 事件排入队列，并可选择将它们 POST 到可配置的采集端点。它支持同意管理、匿名或实名模式、用户标识、自定义属性、会话跟踪，以及带刷新信号的磁盘队列，从而可靠地收集遥测数据。",
  },
  "POGR Integration": {
    title: "POGR 集成",
    description: "原生 POGRClient 节点简化了与 POGR 数据分析平台的集成。只需极少的配置，就能发送事件并高效接收洞察，用于玩家参与度、留存分析，以及由数据驱动的设计决策。",
  },
  "Agent Client Protocol": {
    title: "Agent Client Protocol",
    description: "JustAACP 模块通过 Agent Client Protocol 在编辑器中运行 Claude Code 等 AI 编程代理。代理能看到你的项目，提出可供审阅的修改，并在改动文件前征求同意。",
  },
  "ColdStorage Version Control": {
    title: "ColdStorage 版本控制",
    description: "基于 ColdStorage 的编辑器 VCS 面板版本控制提供程序。暂存、提交、差异、历史、分支和远程仓库都可在 Blazium 中操作，服务器离线时也不会卡住。",
  },
  "TrenchBroom Levels": {
    title: "TrenchBroom 关卡",
    description: "在 TrenchBroom、J.A.C.K. 或 NetRadiant Custom 中制作关卡，再导入 Blazium。模块会根据项目生成 FGD 实体定义和游戏配置，并读取 .map 文件、调色板和 WAD 贴图。",
  },
  "AI Context": {
    title: "AI 上下文",
    description: "每一轮都用系统提示词、当前游戏状态、角色记忆和最近对话为游戏内 AI 组装提示词，并控制在你设定的 token 预算内。还可以把每次对话记录为 JSONL，供审阅或训练使用。",
  },
  "AI Controller": {
    title: "AI 控制器",
    description: "让 AI 玩家通过你用 JSON Schema 声明的动作来玩游戏。模块会在你的代码执行前校验每个选择，支持基于 WebSocket 的 Neuro Game API，并带有用于测试的随机后端。",
  },
  "Local Language Models": {
    title: "本地语言模型",
    description: "通过 llama.cpp 在玩家电脑上运行 GGUF 语言模型，无需服务器或 API 密钥。可以生成文本、保持聊天会话，或把文本转成用于搜索的嵌入向量。导出插件会把运行时随游戏一起打包。",
  },
  "Speech Recognition and Voice": {
    title: "语音识别与语音合成",
    description: "通过 sherpa-onnx 在玩家设备上完成语音转文字、文字转语音和语音活动检测。识别支持 Whisper、transducer 和 SenseVoice 模型，并用 Silero 判断是否有人在说话。",
  },
  "JSON, JSONC and JSONL": {
    title: "JSON、JSONC 与 JSONL",
    description: "JSONFile 可读写普通 JSON、带注释的 JSON 和 JSON Lines，按文件扩展名选择模式，还能校验、格式化和查询数据。脚本编辑器会为这三种格式提供语法高亮。",
  },
  "Big Numbers": {
    title: "大数",
    description: "BlaziumBigNum 能存储远超 float 范围的数字，支持算术、比较和 1.5e300 这样的科学计数法。专为数字不断增长的放置类和增量类游戏设计。",
  },
  "OpenSSL TLS": {
    title: "OpenSSL TLS",
    description: "在 HTTPS、安全 WebSocket、DTLS 和 Crypto 类中使用 OpenSSL 代替 mbedTLS。脚本 API 保持不变，底层由 OpenSSL 完成。",
  },
  "JWT Tokens": {
    title: "JWT 令牌",
    description: "在 GDScript 中创建、签名、解码和验证 JSON Web Token，支持 HS256 和 RS256 签名。适用于游戏服务器、账号系统以及任何需要确认请求来源的场景。",
  },
  "Navmesh Export for Servers": {
    title: "为服务器导出导航网格",
    description: "从编辑器把 2D 和 3D 导航网格导出为简单数据，让用其他语言编写的游戏服务器能在与客户端相同的网格上寻路。",
  },
  "Screensaver, Wallpaper and Autorun": {
    title: "屏幕保护程序、动态壁纸与自动运行",
    description: "三个 Windows 导出目标：带设置和解锁场景的 .scr 屏幕保护程序、在桌面图标后运行的动态壁纸，以及用于光盘和 U 盘的 autorun.inf。",
  },
  "Interactive DVD": {
    title: "交互式 DVD",
    description: "把 DVD 菜单、按钮和章节做成场景，导出可在家用播放器上运行的 DVD-Video 镜像。刻录之前可以先在编辑器里测试导航。",
  },
  "Web Game Portals": {
    title: "网页游戏平台",
    description: "用一套 GDScript API 调用 Poki、CrazyGames、GameDistribution、Newgrounds、YouTube、TikTok、Telegram、微信等平台的 SDK：广告、游戏事件和平台状态。不在平台上时调用是安全的，所以桌面测试无需额外代码。",
  },
  "Discord Activities and YouTube Playables": {
    title: "Discord Activities 与 YouTube Playables",
    description: "为在 Discord 中作为 Activity 或在 YouTube 上作为 Playable 运行的游戏提供导出目标和 SDK 绑定，包括各平台要求的暂停与恢复、存档、分数和语言调用。",
  },
  "Blazium Games SDK": {
    title: "Blazium Games SDK",
    description: "把游戏接入 Blazium Games 平台：玩家登录、大厅、聊天、统计、成就和物品转移。同一个单例可在编辑器、导出的构建和 Blazium Games 启动器中使用。",
  },
  "Anticheat": {
    title: "反作弊",
    description: "加载随游戏一起分发的已签名反作弊运行时，通过你自己的网络代码传递其数据包，并为服务器提供用于警告、禁言、观战和踢出的运维通道。",
  },
  "Build Watermarking": {
    title: "构建水印",
    description: "为导出的构建打上身份和版权声明标记，之后可扫描文件找回这些证据。适用于游戏泄露或被他人冒名重新上传的情况。",
  },
  "Blazium Hub": {
    title: "Blazium Hub",
    description: "Blazium Hub 是一款免费的 Windows 和 Linux 桌面应用。安装并切换编辑器版本，把所有项目连同打开它们的版本放在一个列表里，从模板开始，阅读引擎新闻，并发布到 Blazium Games，崩溃报告和缺陷工单也在同一个窗口里处理。",
  },
  "Multi-User Editing": {
    title: "多人协同编辑",
    description: "多人可以同时编辑同一个项目，幽灵光标会显示其他人正在哪里工作。每个人以查看者、编辑者或管理员身份加入，会话可以设置密码，登录可以使用签名的 JWT 令牌。测试覆盖角色、令牌校验、启动和停止会话以及编辑器面板。",
  },
  "Skills for AI Coding Assistants": {
    title: "面向 AI 编程助手的技能",
    description: "Blazium Skills 教 Claude Code、Cursor、Codex 和 Grok 如何用 Blazium 开发：7 个包共 113 个经过测试的技能，只使用 blazium_4.8 线上真实存在的 API，并由一个路由器只加载任务需要的那几个。Blazium Subagents 还提供一个由 51 个智能体组成的游戏工作室。免费，MIT 许可。",
  },
  "DDDBrowser Levels": {
    title: "DDDBrowser 关卡",
    description: "用出生点、传送门、区域、模型、文字、图片、音频和 Luau 脚本节点为 DDDBrowser 制作关卡。导出器会检查场景，写出包含 OBJ 网格和资源的 scene.json，本地预览服务器会提供结果，方便在浏览器里试玩。",
  },
  "ENet over WebRTC": {
    title: "基于 WebRTC 的 ENet",
    description: "在 Blazium 大厅会话中通过 WebRTC 数据通道传输 ENet 多人游戏流量。信令客户端通过 blazium-signal 服务器连接玩家，blazium-turn 是配套的中继服务器。",
  },
  "Town SDK": {
    title: "Town SDK",
    description: "通过 ENet 把游戏连接到 TownServer 的客户端。测试覆盖登录、在区域间移动、战斗、管理命令以及断线后重连。",
  },
  "Warcry Voice Chat": {
    title: "Warcry 语音聊天",
    description: "通过 ENet 与 Warcry 服务器通信的 Opus 语音聊天客户端。它处理登录、加入和离开频道、静音、闭听和按键说话、音量，以及有人加入或离开时的实时更新，还会自动设置录音和播放用的音频总线。",
  },
} as const satisfies Record<FeatureTitle, { readonly title: string; readonly description: string }>;

export const featureLinkLabels = {
  "Read the article": "阅读文章",
  "MCP module tests": "MCP 模块测试",
  "GitHub Repo": "GitHub 仓库",
  "Autowork module tests": "Autowork 模块测试",
  "Remote Control module tests": "远程控制模块测试",
  "Asset Tags module tests": "资源标签模块测试",
  "Semantic Search module tests": "语义搜索模块测试",
  "Tiled Importer module tests": "Tiled 导入器模块测试",
  "GOAP module tests": "GOAP 模块测试",
  "Luau module tests": "Luau 模块测试",
  "SQLite tests": "SQLite 测试",
  "CSV module tests": "CSV 模块测试",
  "INI module tests": "INI 模块测试",
  "DotENV module tests": "DotENV 模块测试",
  "GIF module tests": "GIF 模块测试",
  "ENet module tests": "ENet 模块测试",
  "HTTP server module tests": "HTTP 服务器模块测试",
  "RCON module tests": "RCON 模块测试",
  "Socket.IO module tests": "Socket.IO 模块测试",
  "IRC module tests": "IRC 模块测试",
  "OBS client module tests": "OBS 客户端模块测试",
  "Crowd Control module tests": "Crowd Control 模块测试",
  "Twitch API module tests": "Twitch API 模块测试",
  "Kick API module tests": "Kick API 模块测试",
  "Steam module tests": "Steam 模块测试",
  "Discord module tests": "Discord 模块测试",
  "GDK module tests": "GDK 模块测试",
  "Crash Reporter module tests": "崩溃报告模块测试",
  "Analytics module tests": "数据分析模块测试",
  "Test project": "测试项目",
  "Learn more": "了解更多",
  "Multi-user editor module tests": "多人编辑模块测试",
  "DDDBrowser module tests": "DDDBrowser 模块测试",
  "ENet over WebRTC module tests": "基于 WebRTC 的 ENet 模块测试",
  "Town SDK module tests": "Town SDK 模块测试",
  "Warcry module tests": "Warcry 模块测试",
} as const satisfies Record<FeatureLinkLabel, string>;
