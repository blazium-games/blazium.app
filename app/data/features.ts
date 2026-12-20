import { LINKS } from "./links";

export const featuresList = {
  "Developer Tools": [{
    img: "/images/features/editor.webp",
    title: "Visual Editor",
    description: "The full-featured visual editor provides an integrated development environment available on Linux, macOS, and Windows. It includes multi-user real-time collaborative editing so multiple developers can work simultaneously on the same project, remote control protocols, MCP server integration for AI agents with hundreds of tools, and the ability to run the complete editor in VR mode.",
  }, {
    img: "https://cdn.blazium.app/articles/mcp-module/assets/mcp_prompts.jpg",
    title: "MCP Integration",
    description: "The native JustAMCP module embeds a full Model Context Protocol (MCP) server directly into the Blazium editor. AI agents gain access to up to 308 specialized tools for inspecting and modifying scenes, scripts, resources, shaders, tilemaps, themes, documentation, and more. Streamable HTTP transport, async task support, pagination, runtime endpoints, and deep editor API integration enable seamless AI-driven project automation without external bridges.",
    links: [
      linkTo("news", "Read the article", "mcp-module"),
      linkTo("gh", "MCP module tests", "justamcp_module_tests"),
    ],
  }, {
    img: "",
    title: "Blazium CLI",
    description: "The official Blazium CLI is a powerful command-line companion for installing and managing editors across release, prerelease, and nightly channels, registering local projects, self-updating, and deeply remote-controlling running editor instances. It supports deep links (blazium://), template installation, Autowork test execution, GDScript/Lua evaluation, log inspection, debugger control, and instance selection, making it ideal for automation, CI pipelines, and headless workflows.",
    links: [
      linkTo("gh", "GitHub Repo", "blazium-cli"),
    ],
  }, {
    img: "https://cdn.blazium.app/articles/autowork-testing-framework/assets/autowork.jpg",
    title: "Autowork Framework",
    description: "Autowork is a native testing framework deeply integrated into the engine for fast and reliable unit, integration, simulation, and regression testing. Write automated tests for gameplay systems, validation workflows, and project verification directly inside Blazium without external tools, enabling continuous quality assurance throughout development.",
    links: [
      linkTo("news", "Read the article", "autowork-testing-framework"),
      linkTo("gh", "Autowork module tests", "autowork_module_tests"),
      { label: "Watch the test run", url: "https://github.com/blazium-games/blazium-assets/blob/main/Marketing/Videos/modules/module-autowork-walkthrough.mp4" },
    ],
  }, {
    img: "",
    title: "Remote Control",
    description: "Remotely control the running engine or editor using the Blazium CLI and custom remote control protocols. Ideal for automation, headless servers, continuous integration pipelines, and live debugging sessions, giving developers powerful ways to interact with projects from external scripts or remote machines with instance-aware commands.",
    links: [
      linkTo("gh", "Remote Control module tests", "remote_control_module_tests"),
    ],
  }, {
    img: "/images/features/modules/assettags.webp",
    title: "Asset Tags",
    description: "Native hierarchical asset tagging system with a full registry, query engine, persistence layer, undo/redo stack, and sidecar file support. Organize, filter, and reverse-lookup assets by custom tags and hierarchies directly inside the editor and at runtime, enabling powerful asset management workflows, automated organization, and integration with semantic search.",
    links: [
      linkTo("gh", "Asset Tags module tests", "assettags_module_tests"),
      { label: "Watch the test run", url: "https://github.com/blazium-games/blazium-assets/blob/main/Marketing/Videos/modules/module-assettags-walkthrough.mp4" },
    ],
  }, {
    img: "/images/features/modules/semanticsearch.webp",
    title: "Semantic Search",
    description: "Advanced semantic and lexical search for project assets using embeddings, BM25 ranking, rank fusion, asynchronous workers, and a bridge to the Asset Tags system. Find assets by meaning rather than exact filename matches, with support for hybrid search, filters, and persistent indexes that accelerate large-project navigation and discovery.",
    links: [
      linkTo("gh", "Semantic Search module tests", "semanticsearch_module_tests"),
      { label: "Watch the test run", url: "https://github.com/blazium-games/blazium-assets/blob/main/Marketing/Videos/modules/module-semanticsearch-walkthrough.mp4" },
    ],
  }, {
    img: "https://cdn.blazium.app/articles/tiled-importer-module/assets/tiled.jpg",
    title: "Tiled Importer",
    description: "Easily import maps created with the popular Tiled map editor. Bring external level design workflows into Blazium projects with support for tilemaps, layers, objects, and properties, streamlining the transition from Tiled to the engine’s 2D systems.",
    links: [
      linkTo("news", "Read the article", "tiled-importer-module"),
      linkTo("gh", "Tiled Importer module tests", "tiled_importer_module_tests"),
      { label: "Watch the test run", url: "https://github.com/blazium-games/blazium-assets/blob/main/Marketing/Videos/modules/module-tiled-importer-walkthrough.mp4" },
    ],
  }, {
    img: "/images/features/modules/goap.webp",
    title: "GOAP System",
    description: "Native Goal-Oriented Action Planning module lets NPCs and agents select actions dynamically based on world state rather than rigid state machines. Build smarter, more flexible AI behaviors with inspectable planning, dynamic goals, and seamless integration into the scene and scripting systems.",
    links: [
      linkTo("news", "Read the article", "goap-module"),
      linkTo("gh", "GOAP module tests", "goap_module_tests"),
      { label: "Watch the test run", url: "https://github.com/blazium-games/blazium-assets/blob/main/Marketing/Videos/modules/module-goap-walkthrough.mp4" },
    ],
  }, {
    img: "",
    title: "Agent Client Protocol",
    description: "The JustAACP module runs AI coding agents such as Claude Code inside the editor over the Agent Client Protocol. The agent sees your project, proposes edits you can review, and asks before it touches files.",
    links: [
      linkTo("gh", "Test project", "justaacp_module_tests"),
    ],
  }, {
    img: "/images/features/modules/coldstorage.webp",
    title: "ColdStorage Version Control",
    description: "A version control provider for the editor's VCS panel, backed by ColdStorage. Staging, commits, diffs, history, branches and remotes work from inside Blazium, and the provider stays responsive when the server is offline.",
    links: [
      { label: "Watch the test run", url: "https://github.com/blazium-games/blazium-assets/blob/main/Marketing/Videos/modules/module-coldstorage-walkthrough.mp4" },
      linkTo("gh", "Test project", "coldstorage_module_tests"),
    ],
  }, {
    img: "/images/features/modules/trenchbroom.webp",
    title: "TrenchBroom Levels",
    description: "Build levels in TrenchBroom, J.A.C.K. or NetRadiant Custom and bring them into Blazium. The module writes FGD entity definitions and game configs from your project, and reads .map files, palettes and WAD textures.",
    links: [
      { label: "Watch the test run", url: "https://github.com/blazium-games/blazium-assets/blob/main/Marketing/Videos/modules/module-trenchbroom-walkthrough.mp4" },
      linkTo("gh", "Test project", "trenchbroom_module_tests"),
    ],
  }],
  "AI in Games": [{
    img: "/images/features/modules/ai-context.webp",
    title: "AI Context",
    description: "Builds the prompt for an in-game AI each turn from the system prompt, live game state, the character's memories and recent chat, trimmed to a token budget you set. It can also log every exchange to JSONL for review or training.",
    links: [
      { label: "Watch the test run", url: "https://github.com/blazium-games/blazium-assets/blob/main/Marketing/Videos/modules/module-ai-context-walkthrough.mp4" },
      linkTo("gh", "Test project", "ai_context_module_tests"),
    ],
  }, {
    img: "/images/features/modules/ai-controller.webp",
    title: "AI Controller",
    description: "Lets an AI player act in your game through actions you declare with JSON schemas. The module validates each choice before your code runs it, speaks the Neuro Game API over WebSocket, and includes a random backend for testing.",
    links: [
      { label: "Watch the test run", url: "https://github.com/blazium-games/blazium-assets/blob/main/Marketing/Videos/modules/module-ai-controller-walkthrough.mp4" },
      linkTo("gh", "Test project", "ai_controller_module_tests"),
    ],
  }, {
    img: "/images/features/modules/llama-cpp.webp",
    title: "Local Language Models",
    description: "Runs GGUF language models on the player's machine through llama.cpp, with no server or API key. Generate text, keep a chat session, or turn text into embeddings for search, and an export plugin ships the runtime with your game.",
    links: [
      { label: "Watch the test run", url: "https://github.com/blazium-games/blazium-assets/blob/main/Marketing/Videos/modules/module-llama-cpp-walkthrough.mp4" },
      linkTo("gh", "Test project", "llama_cpp_module_tests"),
    ],
  }, {
    img: "/images/features/modules/sherpa-onnx.webp",
    title: "Speech Recognition and Voice",
    description: "Speech to text, text to speech and voice activity detection on the player's device, through sherpa-onnx. Supports Whisper, transducer and SenseVoice models for recognition and Silero for detecting when someone is talking.",
    links: [
      { label: "Watch the test run", url: "https://github.com/blazium-games/blazium-assets/blob/main/Marketing/Videos/modules/module-sherpa-onnx-walkthrough.mp4" },
      linkTo("gh", "Test project", "sherpa_onnx_module_tests"),
    ],
  }],
  "Scripting Languages": [{
    img: "",
    title: "GDScript",
    description: "Blazium fully supports GDScript, the high-level, Python-inspired scripting language tightly integrated with the engine. Write game logic quickly and naturally with optional static typing, powerful language features, first-class functions, and seamless access to nodes, signals, and resources. Ideal for rapid prototyping and production code with excellent editor tooling and performance.",
  }, {
    img: "",
    title: "C#",
    description: "Leverage full first-class C# and .NET support for high-performance game logic, familiar libraries, and advanced tooling. Enjoy swizzle operators, VSCodium support, and cross-platform builds including Android. Perfect for teams coming from Unity or other C# ecosystems while retaining deep engine integration and GDExtension compatibility.",
  }, {
    img: "/images/features/modules/luau.webp",
    title: "Luau (Experimental)",
    description: "Experimental Luau scripting support enables high-performance Lua-based code for networking, server logic, and scriptable systems. Designed with future scriptable game servers in mind, this module allows developers to write networking and backend code directly inside the engine while remaining fully experimental and under active improvement.",
    links: [
      linkTo("gh", "Luau module tests", "luau_module_tests"),
      { label: "Watch the test run", url: "https://github.com/blazium-games/blazium-assets/blob/main/Marketing/Videos/modules/module-luau-walkthrough.mp4" },
    ],
  }],
  "Physics Systems": [{
    img: "https://cdn.blazium.app/articles/release-0-4-90/assets/joint_disable.gif",
    title: "Godot Physics",
    description: "The classic Godot physics engines for both 2D and 3D remain fully available and optimized. They provide reliable rigid body, soft body, character, and vehicle simulation with extensive configuration options, joints, and collision handling that integrate seamlessly with the scene system and scripting languages.",
  }, {
    img: "https://cdn.blazium.app/articles/release-0-4-90/assets/physics_step.gif",
    title: "Jolt Physics",
    description: "High-performance Jolt Physics is integrated as a modern alternative for 3D simulation. It delivers excellent rigid body, soft body, and vehicle physics with superior scalability and determinism, supporting advanced features such as physics interpolation, manual stepping, and inactive joints for creative gameplay mechanics.",
  }],
  "Platform Support": [{
    img: "",
    title: "Multi Platform Export",
    description: "Export your projects with one click to a comprehensive range of platforms including Windows, macOS, Linux, Android, iOS, web (HTML5), and consoles via the Blazium toolchain. Additional support extends to legacy systems such as PS1 and PS2 through custom toolchains, Discord Embedded Apps, YouTube Playables, and more, all from a single project.",
  }, {
    img: "",
    title: "Blazium Toolchain",
    description: "The official Blazium Toolchain is a dedicated CLI that fetches console compilers into a local cache and builds products for PS1, PS2, N64, and Interactive DVD. It supports setup profiles (compile, dev, iso/rom), guest runtime stubs, sample projects, ISO/ROM mastering, emulator runs, and offline modes. Compilers and SDKs are downloaded on demand while the MIT-licensed editor only spawns the binary, enabling true legacy console and Interactive DVD exports from modern Blazium projects.",
  // }, {
  //   img: "",
  //   title: "XR Experiences",
  //   description: "Built-in OpenXR and WebXR support makes creating immersive XR projects straightforward. Setting up an XR project takes only minutes, with native editor support on various headsets, hand tracking, body tracking, spatial understanding, and the ability to author experiences directly while wearing the headset for true WYSIWYG development.",
  }, {
    img: "/images/features/modules/screensaver.webp",
    title: "Screensaver, Wallpaper and Autorun",
    description: "Three Windows export targets: a .scr screensaver with its settings and unlock scenes, a live wallpaper that runs behind the desktop icons, and an autorun.inf for discs and USB sticks.",
    links: [
      { label: "Watch the test run", url: "https://github.com/blazium-games/blazium-assets/blob/main/Marketing/Videos/modules/module-screensaver-walkthrough.mp4" },
      { label: "Watch the test run", url: "https://github.com/blazium-games/blazium-assets/blob/main/Marketing/Videos/modules/module-livewallpaper-walkthrough.mp4" },
      { label: "Watch the test run", url: "https://github.com/blazium-games/blazium-assets/blob/main/Marketing/Videos/modules/module-device-autorun-walkthrough.mp4" },
      linkTo("gh", "Test project", "screensaver_module_tests"),
      linkTo("gh", "Test project", "livewallpaper_module_tests"),
      linkTo("gh", "Test project", "device_autorun_module_tests"),
    ],
  }, {
    img: "/images/features/modules/inter-dvd.webp",
    title: "Interactive DVD",
    description: "Author DVD menus, buttons and chapters as scenes and export a DVD-Video image that set-top players can run. Test the navigation in the editor before you burn a disc.",
    links: [
      { label: "Watch the test run", url: "https://github.com/blazium-games/blazium-assets/blob/main/Marketing/Videos/modules/module-inter-dvd-walkthrough.mp4" },
      linkTo("gh", "Test project", "inter_dvd_module_tests"),
    ],
  }, {
    img: "/images/features/modules/portals.webp",
    title: "Web Game Portals",
    description: "One GDScript API for the SDKs of Poki, CrazyGames, GameDistribution, Newgrounds, YouTube, TikTok, Telegram, WeChat and other web portals: ads, gameplay events and portal state. Calls are safe off the portal, so desktop testing needs no special code.",
    links: [
      { label: "Watch the test run", url: "https://github.com/blazium-games/blazium-assets/blob/main/Marketing/Videos/modules/module-portals-walkthrough.mp4" },
      linkTo("gh", "Test project", "portals_module_tests"),
    ],
  }, {
    img: "/images/features/modules/socialexports.webp",
    title: "Discord Activities and YouTube Playables",
    description: "Export targets and SDK bindings for games that run inside Discord as an Activity or on YouTube as a Playable, including the pause and resume, save data, score and language calls each host expects.",
    links: [
      { label: "Watch the test run", url: "https://github.com/blazium-games/blazium-assets/blob/main/Marketing/Videos/modules/module-socialexports-walkthrough.mp4" },
      linkTo("gh", "Test project", "socialexports_module_tests"),
    ],
  }],
  "Data Handling": [{
    img: "https://cdn.blazium.app/articles/sqlite3-module/assets/sqlite_code.jpg",
    title: "SQLite Support",
    description: "First-Party SQLite3 module provides full database capabilities with dedicated nodes, resources, backup tools, BLOB handling, and advanced query support. Ideal for local storage, save systems, structured game data, and offline-first applications with high performance and reliability improvements in recent releases.",
    links: [
      linkTo("news", "Read the article", "sqlite3-module"),
      linkTo("gh", "SQLite tests", "sqlite3_module_tests"),
      { label: "Watch the test run", url: "https://github.com/blazium-games/blazium-assets/blob/main/Marketing/Videos/modules/module-sqlite3-walkthrough.mp4" },
    ],
  }, {
    img: "https://cdn.blazium.app/articles/dotcsv-module/assets/dotcsv2.jpg",
    title: "CSV Handling",
    description: "The DotCSV module offers lightweight and flexible CSV parsing and writing directly inside the engine. Perfect for game data tables, configuration exports, spreadsheet imports, localization beyond simple translations, and any structured text data workflows with expanded import presets.",
    links: [
      linkTo("news", "Read the article", "dotcsv-module"),
      linkTo("gh", "CSV module tests", "dotcsv_module_tests"),
      { label: "Watch the test run", url: "https://github.com/blazium-games/blazium-assets/blob/main/Marketing/Videos/modules/module-dotcsv-walkthrough.mp4" },
    ],
  }, {
    img: "https://cdn.blazium.app/articles/dotini-module/assets/dotini.jpg",
    title: "INI Configuration",
    description: "DotINI provides intuitive reading and writing of INI-style configuration files with custom type checking. Manage settings, structured data, and project options cleanly while keeping configuration separate from code for easier deployment and environment-specific tuning.",
    links: [
      linkTo("news", "Read the article", "dotini-module"),
      linkTo("gh", "INI module tests", "dotini_module_tests"),
      { label: "Watch the test run", url: "https://github.com/blazium-games/blazium-assets/blob/main/Marketing/Videos/modules/module-dotini-walkthrough.mp4" },
    ],
  }, {
    img: "https://cdn.blazium.app/articles/dotenv-module/assets/dotenv2.jpg",
    title: "DotENV Support",
    description: "DotENV loads environment variables and secrets from .env files located next to the executable. Keep sensitive configuration out of source control, support different deployment environments, and simplify secret management for servers and multiplayer backends without hardcoding values.",
    links: [
      linkTo("news", "Read the article", "dotenv-module"),
      linkTo("gh", "DotENV module tests", "dotenv_module_tests"),
      { label: "Watch the test run", url: "https://github.com/blazium-games/blazium-assets/blob/main/Marketing/Videos/modules/module-dotenv-walkthrough.mp4" },
    ],
  }, {
    img: "/images/features/modules/gif.webp",
    title: "GIF Support",
    description: "Built-in GIF loading and handling allows seamless integration of animated GIF assets into your projects. Use them for UI elements, particle effects, cutscenes, or any visual content that benefits from lightweight animated image sequences without external dependencies.",
    links: [
      linkTo("gh", "GIF module tests", "gif_module_tests"),
      { label: "Watch the test run", url: "https://github.com/blazium-games/blazium-assets/blob/main/Marketing/Videos/modules/module-gif-walkthrough.mp4" },
    ],
  }, {
    img: "/images/features/modules/json.webp",
    title: "JSON, JSONC and JSONL",
    description: "JSONFile loads and saves plain JSON, JSON with comments and JSON Lines, picking the mode from the file extension, and can validate, format and query the data. The script editor highlights all three formats.",
    links: [
      { label: "Watch the test run", url: "https://github.com/blazium-games/blazium-assets/blob/main/Marketing/Videos/modules/module-json-walkthrough.mp4" },
      linkTo("gh", "Test project", "json_module_tests"),
    ],
  }, {
    img: "/images/features/modules/clickertools.webp",
    title: "Big Numbers",
    description: "BlaziumBigNum stores numbers far beyond the range of a float, with arithmetic, comparison and scientific formatting such as 1.5e300. Made for idle and incremental games where numbers keep growing.",
    links: [
      { label: "Watch the test run", url: "https://github.com/blazium-games/blazium-assets/blob/main/Marketing/Videos/modules/module-clickertools-walkthrough.mp4" },
      linkTo("gh", "Test project", "clickertools_module_tests"),
    ],
  }],
  "Networking Modules": [{
    img: "/images/features/modules/enetserver.webp",
    title: "ENet Networking",
    description: "A flexible low-level ENet implementation runs alongside the standard high-level multiplayer API. Create custom hosts, manage peers, and handle packet-level communication with full control, making it ideal for connecting to third-party ENet servers or building specialized networking architectures.",
    links: [
      linkTo("news", "Read the article", "new-enet-module"),
      linkTo("gh", "ENet module tests", "enetserver_module_tests"),
      { label: "Watch the test run", url: "https://github.com/blazium-games/blazium-assets/blob/main/Marketing/Videos/modules/module-enetserver-walkthrough.mp4" },
    ],
  }, {
    img: "https://cdn.blazium.app/articles/http-server-module/assets/http_demo.gif",
    title: "HTTP Server",
    description: "A complete HTTP server module supports REST APIs, static file serving, and Server-Sent Events. Host backend services, serve game assets, or create interactive web endpoints directly from your Blazium project for tools, multiplayer backends, or embedded servers.",
    links: [
      linkTo("news", "Read the article", "http-server-module"),
      linkTo("gh", "HTTP server module tests", "httpserver_module_tests"),
      { label: "Watch the test run", url: "https://github.com/blazium-games/blazium-assets/blob/main/Marketing/Videos/modules/module-httpserver-walkthrough.mp4" },
    ],
  }, {
    img: "https://cdn.blazium.app/articles/rcon-module/assets/rcon_demo.gif",
    title: "RCON Protocol",
    description: "Full RCON client and server support implements the standard Source RCON protocol. Authenticate, execute remote commands, and receive multi-packet responses for remote administration of dedicated servers or in-game consoles with native performance and deep engine integration.",
    links: [
      linkTo("news", "Read the article", "rcon-module"),
      linkTo("gh", "RCON module tests", "rcon_module_tests"),
      { label: "Watch the test run", url: "https://github.com/blazium-games/blazium-assets/blob/main/Marketing/Videos/modules/module-rcon-walkthrough.mp4" },
    ],
  }, {
    img: "https://cdn.blazium.app/articles/socketio-client-module/assets/socketio_connection.jpg",
    title: "Socket.IO Client",
    description: "Native Socket.IO client enables real-time bidirectional communication with any Socket.IO-compatible server. Support for namespaces, rooms, events, acknowledgments, automatic reconnection, and JSON data makes it perfect for chat, live multiplayer, or interactive web services.",
    links: [
      linkTo("news", "Read the article", "socketio-client-module"),
      linkTo("gh", "Socket.IO module tests", "socketio_module_tests"),
      { label: "Watch the test run", url: "https://github.com/blazium-games/blazium-assets/blob/main/Marketing/Videos/modules/module-socketio-walkthrough.mp4" },
    ],
  }, {
    img: "/images/features/modules/irc.webp",
    title: "IRC Client",
    description: "A full-featured IRC client with Node wrapper supports RFC 1459/2812, IRCv3 extensions, SSL/TLS, SASL, and DCC transfers. Integrate real-time chat, community features, or bot functionality directly into games with automatic polling and signal-based event handling.",
    links: [
      linkTo("news", "Read the article", "irc-client-module"),
      linkTo("gh", "IRC module tests", "irc_module_tests"),
      { label: "Watch the test run", url: "https://github.com/blazium-games/blazium-assets/blob/main/Marketing/Videos/modules/module-irc-walkthrough.mp4" },
    ],
  }, {
    img: "/images/features/modules/openssl-tls.webp",
    title: "OpenSSL TLS",
    description: "Use OpenSSL instead of mbedTLS for HTTPS, secure WebSockets, DTLS and the Crypto class. Your scripts keep the same API, and OpenSSL does the work underneath.",
    links: [
      { label: "Watch the test run", url: "https://github.com/blazium-games/blazium-assets/blob/main/Marketing/Videos/modules/module-openssl-tls-walkthrough.mp4" },
      linkTo("gh", "Test project", "openssl_tls_module_tests"),
    ],
  }, {
    img: "/images/features/modules/jwttool.webp",
    title: "JWT Tokens",
    description: "Create, sign, decode and verify JSON Web Tokens from GDScript, with HS256 and RS256 signing. Useful for game servers, account systems and anything that has to check who sent a request.",
    links: [
      { label: "Watch the test run", url: "https://github.com/blazium-games/blazium-assets/blob/main/Marketing/Videos/modules/module-jwttool-walkthrough.mp4" },
      linkTo("gh", "Test project", "jwttool_module_tests"),
    ],
  }, {
    img: "/images/features/modules/navimesh-export.webp",
    title: "Navmesh Export for Servers",
    description: "Export 2D and 3D navigation meshes from the editor as plain data, so a game server written in another language can path-find on the same mesh as the client.",
    links: [
      { label: "Watch the test run", url: "https://github.com/blazium-games/blazium-assets/blob/main/Marketing/Videos/modules/module-navimesh-export-walkthrough.mp4" },
      linkTo("gh", "Test project", "navimesh_export_module_tests"),
    ],
  }],
  "Streaming Tools": [{
    img: "https://cdn.blazium.app/articles/obs-client-module/assets/obs_connect.jpg",
    title: "OBS Client",
    description: "Control OBS Studio directly from within Blazium projects. Switch scenes, start and stop recordings or streams, manage sources, and react to OBS events for tight integration between game logic and streaming production workflows.",
    links: [
      linkTo("news", "Read the article", "obs-client-module"),
      linkTo("gh", "OBS client module tests", "obsclient_module_tests"),
      { label: "Watch the test run", url: "https://github.com/blazium-games/blazium-assets/blob/main/Marketing/Videos/modules/module-obsclient-walkthrough.mp4" },
    ],
  }, {
    img: "https://cdn.blazium.app/articles/crowd-control-module/assets/cc_code2.jpg",
    title: "Crowd Control",
    description: "Native Crowd Control integration lets streamers allow viewers to trigger real-time in-game effects. Define custom effects with parameters, organize them into game packs, and handle HTTP plus WebSocket communication for interactive livestream experiences that engage audiences directly.",
    links: [
      linkTo("news", "Read the article", "crowd-control-module"),
      linkTo("gh", "Crowd Control module tests", "crowdcontrol_module_tests"),
      { label: "Watch the test run", url: "https://github.com/blazium-games/blazium-assets/blob/main/Marketing/Videos/modules/module-crowdcontrol-walkthrough.mp4" },
    ],
  }, {
    img: "https://cdn.blazium.app/articles/twitchapi-module/assets/twitch_code2.jpg",
    title: "Twitch API",
    description: "Complete native access to the Twitch Helix API enables authenticated requests for stream data, chat integration, follower and subscriber information, and more. Build overlays, reward systems, live-event triggers, and community features without external SDKs or complex HTTP wrappers.",
    links: [
      linkTo("news", "Read the article", "twitchapi-module"),
      linkTo("gh", "Twitch API module tests", "twitchapi_module_tests"),
      { label: "Watch the test run", url: "https://github.com/blazium-games/blazium-assets/blob/main/Marketing/Videos/modules/module-twitchapi-walkthrough.mp4" },
    ],
  }, {
    img: "https://cdn.blazium.app/articles/kickapi-module/assets/kick_code2.jpg",
    title: "Kick API",
    description: "Native Kick API support brings modern streaming platform integration for chat, channel data, and interactive features. Expand audience reach beyond traditional platforms with first-class support for Kick’s growing ecosystem inside your Blazium projects.",
    links: [
      linkTo("news", "Read the article", "kickapi-module"),
      linkTo("gh", "Kick API module tests", "kickapi_module_tests"),
      { label: "Watch the test run", url: "https://github.com/blazium-games/blazium-assets/blob/main/Marketing/Videos/modules/module-kickapi-walkthrough.mp4" },
    ],
  }],
  "Platform SDKs": [{
    img: "https://cdn.blazium.app/articles/steam-module/assets/steam_code.jpg",
    title: "Steamworks Support",
    description: "First-Party Steam module provides achievements, stats, inventory, web API tickets, and backend authentication after the previous GodotSteam removal. Integrate Steam features natively for PC releases with the pieces most games need from day one without external dependencies.",
    links: [
      linkTo("news", "Read the article", "steam-module"),
      linkTo("gh", "Steam module tests", "steam_module_tests"),
      { label: "Watch the test run", url: "https://github.com/blazium-games/blazium-assets/blob/main/Marketing/Videos/modules/module-steam-walkthrough.mp4" },
    ],
  }, {
    img: "https://cdn.blazium.app/articles/discord-social-sdk-module/assets/discord_code2.jpg",
    title: "Discord Integration",
    description: "Native Discord Social SDK and Embedded App support enable rich presence, social features, and publishing games as Discord Activities. The DiscordEmbeddedAppClient node handles environment detection and seamless service integration for effortless Discord deployment.",
    links: [
      linkTo("news", "Read the article", "discord-social-sdk-module"),
      linkTo("gh", "Discord module tests", "discord_module_tests"),
      { label: "Watch the test run", url: "https://github.com/blazium-games/blazium-assets/blob/main/Marketing/Videos/modules/module-discord-walkthrough.mp4" },
    ],
  }, {
    img: "https://cdn.blazium.app/articles/gdk-module/assets/gdk.jpg",
    title: "Microsoft GDK",
    description: "Full Microsoft Game Development Kit integration includes Xbox Services (XSAPI) for achievements, presence, leaderboards, and multiplayer, plus dedicated Xbox export tooling, MicrosoftGame.config packaging, and editor plugins for shipping PC and Xbox titles from Blazium.",
    links: [
      linkTo("news", "Read the article", "gdk-module"),
      linkTo("gh", "GDK module tests", "xbox_module_tests"),
    ],
  }, {
    img: "",
    title: "Blazium Games SDK",
    description: "Connects your game to the Blazium Games platform: player sign-in, lobbies, chat, stats, achievements and item transfers. The same singleton works in the editor, in exported builds and inside the Blazium Games launcher.",
    links: [
      linkTo("gh", "Test project", "blazium_games_module_tests"),
    ],
  }],
  "Analytics Systems": [{
    img: "/images/features/modules/crash-reporter.webp",
    title: "Crash Reporting",
    description: "Native CrashReporter singleton uses Breakpad to generate minidumps on crashes, with support for in-engine HTTP upload, sidecar reporter launch, pending report management, and consent-aware workflows. Identity is shared with Analytics, and upload modes include Disabled, In-Engine, Sidecar, or Both for flexible production crash handling.",
    links: [
      linkTo("gh", "Crash Reporter module tests", "crash_reporter_module_tests"),
      { label: "Watch the test run", url: "https://github.com/blazium-games/blazium-assets/blob/main/Marketing/Videos/modules/module-crash-reporter-walkthrough.mp4" },
    ],
  }, {
    img: "/images/features/modules/analytics.webp",
    title: "General Analytics",
    description: "Opt-in Analytics singleton queues JSON events with automatic editor or game context and optionally POSTs them to a configurable ingest endpoint. Supports consent management, anonymous or identified modes, user identification, custom properties, session tracking, and on-disk queuing with flush signals for reliable telemetry collection.",
    links: [
      linkTo("gh", "Analytics module tests", "analytics_module_tests"),
      { label: "Watch the test run", url: "https://github.com/blazium-games/blazium-assets/blob/main/Marketing/Videos/modules/module-analytics-walkthrough.mp4" },
    ],
  }, {
    img: "",
    title: "POGR Integration",
    description: "Native POGRClient node simplifies integration with the POGR analytics platform. Send events and receive insights efficiently for player engagement, retention analysis, and data-driven design decisions with minimal setup.",
  }],
  "Security": [{
    img: "/images/features/modules/anticheat.webp",
    title: "Anticheat",
    description: "Loads signed anticheat runtimes shipped next to your game, carries their packets over your own netcode, and gives your server an ops channel for warnings, mutes, spectating and kicks.",
    links: [
      { label: "Watch the test run", url: "https://github.com/blazium-games/blazium-assets/blob/main/Marketing/Videos/modules/module-anticheat-walkthrough.mp4" },
      linkTo("gh", "Test project", "anticheat_module_tests"),
    ],
  }, {
    img: "/images/features/modules/obfuscation.webp",
    title: "Build Watermarking",
    description: "Marks your exported builds with an identity and a copyright claim, and scans a file later to find that evidence. Useful when a game is leaked or re-uploaded under someone else's name.",
    links: [
      { label: "Watch the test run", url: "https://github.com/blazium-games/blazium-assets/blob/main/Marketing/Videos/modules/module-obfuscation-walkthrough.mp4" },
      linkTo("gh", "Test project", "obfuscation_module_tests"),
    ],
  }],
} as const;

function linkTo<const L extends string>(what: "gh" | "news", label: L, slug: string) {
  return {
    label,
    url: `${what === "gh" ? LINKS.github : "/news"}/${slug}`,
  };
}