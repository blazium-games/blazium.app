import { featuresList } from "~/data/features";

type FeatureCategory = keyof typeof featuresList;
type FeatureEntry = (typeof featuresList)[FeatureCategory][number];
type FeatureTitle = FeatureEntry["title"];
type LabelsOf<T> = T extends { readonly links: readonly { readonly label: infer L }[] }
  ? L extends string ? L : never
  : never;
type FeatureLinkLabel = LabelsOf<FeatureEntry>;

export const featureCategories = {
  "Developer Tools": "Mga Kagamitan ng Developer",
  "Scripting Languages": "Mga Wika ng Script",
  "Physics Systems": "Mga Sistema ng Pisika",
  "Platform Support": "Suporta sa mga Platform",
  "Data Handling": "Paghawak ng Data",
  "Networking Modules": "Mga Module ng Networking",
  "Streaming Tools": "Mga Kagamitan sa Streaming",
  "Platform SDKs": "Mga SDK ng Platform",
  "Analytics Systems": "Mga Sistema ng Analytics",
  "AI in Games": "AI sa mga laro",
  "Security": "Seguridad",
} as const satisfies Record<FeatureCategory, string>;

export const features = {
  "Visual Editor": {
    title: "Biswal na Editor",
    description: "Ang kumpletong biswal na editor ay isang pinagsamang kapaligiran sa pagde-develop na magagamit sa Linux, macOS, at Windows. Kasama rito ang real-time na sabayang pag-edit ng maraming user para makapagtrabaho nang sabay ang ilang developer sa iisang proyekto, mga protocol ng malayuang kontrol, integrasyon ng server ng MCP para sa mga AI agent na may daan-daang tool, at ang kakayahang patakbuhin ang buong editor sa mode na VR.",
  },
  "MCP Integration": {
    title: "Integrasyon ng MCP",
    description: "Ang nakapaloob na module na JustAMCP ay naglalagay ng buong server ng Model Context Protocol (MCP) direkta sa editor ng Blazium. May access ang mga AI agent sa hanggang 308 na espesyal na tool para suriin at baguhin ang mga scene, script, resource, shader, tilemap, theme, dokumentasyon, at iba pa. Ang transport na Streamable HTTP, suporta sa mga async na gawain, pagination, mga endpoint sa runtime, at malalim na integrasyon sa API ng editor ay nagbibigay-daan sa tuluy-tuloy na automation ng proyekto sa tulong ng AI, nang walang panlabas na tulay.",
  },
  "Blazium CLI": {
    title: "Blazium CLI",
    description: "Ang opisyal na Blazium CLI ay isang malakas na kasangkapan sa command line para mag-install at mamahala ng mga editor sa mga channel na lathala, bago ilathala, at pang-gabi, magrehistro ng mga lokal na proyekto, mag-update ng sarili, at kontrolin nang malalim at malayuan ang mga tumatakbong instance ng editor. Sinusuportahan nito ang mga deep link (blazium://), pag-install ng mga template, pagpapatakbo ng mga test ng Autowork, pagsusuri ng GDScript at Lua, pagtingin sa mga log, kontrol ng debugger, at pagpili ng instance. Bagay ito sa automation, mga pipeline ng CI, at mga headless na workflow.",
  },
  "Autowork Framework": {
    title: "Framework ng Autowork",
    description: "Ang Autowork ay isang nakapaloob na testing framework na malalim na isinama sa engine para sa mabilis at maaasahang unit test, integration test, simulation, at regression test. Magsulat ng mga awtomatikong test para sa mga sistema ng gameplay, mga daloy ng validation, at pagpapatunay ng proyekto direkta sa loob ng Blazium nang walang panlabas na tool, para tuloy-tuloy ang pagtiyak ng kalidad sa buong pagde-develop.",
  },
  "Remote Control": {
    title: "Malayuang Kontrol",
    description: "Kontrolin nang malayuan ang tumatakbong engine o editor gamit ang Blazium CLI at mga pasadyang protocol ng malayuang kontrol. Bagay ito sa automation, mga headless na server, mga pipeline ng continuous integration, at mga live na sesyon ng debugging. Binibigyan nito ang mga developer ng malalakas na paraan para makipag-ugnayan sa mga proyekto mula sa panlabas na script o malalayong makina, gamit ang mga utos na nakakaalam kung aling instance ang tinutukoy.",
  },
  "Asset Tags": {
    title: "Mga Tag ng Asset",
    description: "Nakapaloob na sistemang hierarchical ng pag-tag ng mga asset, na may buong registry, query engine, layer ng persistence, stack ng undo/redo, at suporta sa mga sidecar file. Ayusin, salain, at hanapin nang pabaliktad ang mga asset ayon sa mga pasadyang tag at hierarchy, direkta sa editor at sa runtime. Nagbubukas ito ng malalakas na daloy ng pamamahala ng asset, awtomatikong pag-aayos, at integrasyon sa semantic search.",
  },
  "Semantic Search": {
    title: "Semantikong Paghahanap",
    description: "Masusing paghahanap na semantiko at lexical para sa mga asset ng proyekto, gamit ang mga embedding, pagraranggo ng BM25, rank fusion, mga asynchronous na worker, at tulay patungo sa sistemang Asset Tags. Maghanap ng mga asset ayon sa kahulugan sa halip na eksaktong tugma ng pangalan ng file, na may suporta sa hybrid na paghahanap, mga filter, at mga persistent na index na nagpapabilis ng pag-navigate at pagtuklas sa malalaking proyekto.",
  },
  "Tiled Importer": {
    title: "Importer ng Tiled",
    description: "Madaling mag-import ng mga mapa na ginawa sa kilalang map editor na Tiled. Dalhin ang mga panlabas na daloy ng level design sa mga proyekto ng Blazium, na may suporta sa mga tilemap, layer, object, at property, para maging maayos ang paglipat mula sa Tiled papunta sa mga 2D na sistema ng engine.",
  },
  "GOAP System": {
    title: "Sistema ng GOAP",
    description: "Ang nakapaloob na module ng Goal-Oriented Action Planning ay hinahayaan ang mga NPC at agent na pumili ng mga aksyon nang pabago-bago ayon sa kalagayan ng mundo, sa halip na mahigpit na state machine. Bumuo ng mas matalino at mas nababagay na ugali ng AI, na may pagpaplanong masusuri, mga layuning nagbabago, at tuluy-tuloy na pagsasama sa mga sistema ng scene at scripting.",
  },
  "GDScript": {
    title: "GDScript",
    description: "Ganap na sinusuportahan ng Blazium ang GDScript, ang mataas na antas na wika ng scripting na hango sa Python at mahigpit na kasama sa engine. Magsulat ng lohika ng laro nang mabilis at natural, gamit ang opsyonal na static typing, malalakas na tampok ng wika, mga first-class na function, at tuluy-tuloy na access sa mga node, signal, at resource. Bagay ito sa mabilis na prototyping at sa production code, na may mahusay na mga tool sa editor at magandang performance.",
  },
  "C#": {
    title: "C#",
    description: "Samantalahin ang ganap na first-class na suporta sa C# at .NET para sa mabilis na lohika ng laro, mga pamilyar na library, at masulong na mga tool. May mga swizzle operator, suporta sa VSCodium, at mga cross-platform na build kasama ang Android. Bagay ito sa mga team na galing sa Unity o iba pang ecosystem ng C#, habang nananatili ang malalim na integrasyon sa engine at ang pagiging tugma sa GDExtension.",
  },
  "Luau (Experimental)": {
    title: "Luau (Eksperimental)",
    description: "Ang eksperimental na suporta sa scripting ng Luau ay nagbibigay-daan sa mabilis na code na batay sa Lua para sa networking, lohika ng server, at mga sistemang puwedeng i-script. Idinisenyo ito nang iniisip ang mga scriptable na game server sa hinaharap. Sa module na ito, makakasulat ang mga developer ng code para sa networking at backend direkta sa loob ng engine, habang nananatili itong ganap na eksperimental at patuloy na pinapahusay.",
  },
  "Godot Physics": {
    title: "Pisika ng Godot",
    description: "Ang mga klasikong physics engine ng Godot para sa 2D at 3D ay nananatiling ganap na magagamit at naka-optimize. Nagbibigay ang mga ito ng maaasahang simulation ng rigid body, soft body, character, at vehicle, na may malawak na mga opsyon sa configuration, mga joint, at paghawak ng collision na tuluy-tuloy na kasama sa sistema ng scene at sa mga wika ng scripting.",
  },
  "Jolt Physics": {
    title: "Pisika ng Jolt",
    description: "Ang mataas na performance na Jolt Physics ay isinama bilang modernong alternatibo para sa 3D simulation. Naghahatid ito ng mahusay na pisika ng rigid body, soft body, at vehicle, na may higit na scalability at determinism. Sinusuportahan nito ang mga masulong na tampok gaya ng physics interpolation, manual stepping, at mga inactive na joint para sa malikhaing mekanika ng gameplay.",
  },
  "Multi Platform Export": {
    title: "Pag-export sa Maraming Platform",
    description: "I-export ang mga proyekto mo sa isang click patungo sa malawak na hanay ng mga platform, kabilang ang Windows, macOS, Linux, Android, iOS, web (HTML5), at mga console sa pamamagitan ng toolchain ng Blazium. Umaabot din ang suporta sa mga lumang sistema gaya ng PS1 at PS2 sa pamamagitan ng mga pasadyang toolchain, sa Discord Embedded Apps, YouTube Playables, at iba pa, lahat mula sa iisang proyekto.",
  },
  "Blazium Toolchain": {
    title: "Toolchain ng Blazium",
    description: "Ang opisyal na Toolchain ng Blazium ay isang nakalaang CLI na kumukuha ng mga compiler ng console papunta sa lokal na cache at bumubuo ng mga produkto para sa PS1, PS2, N64, at Interactive DVD. Sinusuportahan nito ang mga setup profile (compile, dev, iso/rom), mga stub ng guest runtime, mga sample na proyekto, pag-master ng ISO/ROM, pagpapatakbo sa emulator, at mga offline na mode. Ang mga compiler at SDK ay dina-download kapag kailangan, habang ang editor na lisensyado sa ilalim ng MIT ay nagpapatakbo lang ng binary. Dahil dito, makakapag-export ka ng tunay na legacy console at Interactive DVD mula sa mga modernong proyekto ng Blazium.",
  },
  "SQLite Support": {
    title: "Suporta sa SQLite",
    description: "Ang module ng SQLite3 na galing mismo sa Blazium ay nagbibigay ng buong kakayahan ng database, na may mga nakalaang node, resource, mga kagamitan sa backup, paghawak ng BLOB, at masulong na suporta sa query. Bagay ito sa lokal na imbakan, mga sistema ng save, nakabalangkas na data ng laro, at mga aplikasyong inuuna ang offline, na may mas mataas na performance at mas maaasahan sa mga kamakailang lathala.",
  },
  "CSV Handling": {
    title: "Paghawak ng CSV",
    description: "Ang module na DotCSV ay nag-aalok ng magaan at nababagay na pagbabasa at pagsusulat ng CSV direkta sa loob ng engine. Bagay ito sa mga talahanayan ng data ng laro, pag-export ng configuration, pag-import mula sa spreadsheet, localization na higit pa sa simpleng pagsasalin, at anumang daloy ng nakabalangkas na data na teksto, na may pinalawak na mga preset sa pag-import.",
  },
  "INI Configuration": {
    title: "Configuration ng INI",
    description: "Ang DotINI ay nagbibigay ng madaling pagbabasa at pagsusulat ng mga file ng configuration na istilong INI, na may pasadyang type checking. Pamahalaan nang malinis ang mga setting, nakabalangkas na data, at mga opsyon ng proyekto, habang hiwalay ang configuration sa code para mas madali ang deployment at ang pag-aayos ayon sa bawat kapaligiran.",
  },
  "DotENV Support": {
    title: "Suporta sa DotENV",
    description: "Ang DotENV ay naglo-load ng mga environment variable at mga sikreto mula sa mga file na .env na katabi ng executable. Ilayo ang sensitibong configuration sa source control, suportahan ang iba't ibang kapaligiran ng deployment, at gawing simple ang pamamahala ng mga sikreto para sa mga server at backend ng multiplayer nang hindi naka-hardcode ang mga halaga.",
  },
  "GIF Support": {
    title: "Suporta sa GIF",
    description: "Ang nakapaloob na pag-load at paghawak ng GIF ay nagpapahintulot na maisama nang maayos ang mga animated na asset na GIF sa mga proyekto mo. Gamitin ang mga ito para sa mga elemento ng UI, mga particle effect, cutscene, o anumang biswal na nilalaman na nababagay sa magagaang na sunod-sunod na gumagalaw na larawan, nang walang panlabas na dependency.",
  },
  "ENet Networking": {
    title: "Networking ng ENet",
    description: "Isang nababagay na mababang antas na implementasyon ng ENet ang tumatakbo kasabay ng karaniwang mataas na antas na API ng multiplayer. Gumawa ng mga pasadyang host, pamahalaan ang mga peer, at hawakan ang komunikasyon sa antas ng packet nang may buong kontrol. Bagay ito sa pagkonekta sa mga third-party na server ng ENet, o sa pagbuo ng mga espesyal na arkitektura ng networking.",
  },
  "HTTP Server": {
    title: "Server ng HTTP",
    description: "Ang kumpletong module ng server ng HTTP ay sumusuporta sa mga REST API, paghahatid ng mga static na file, at Server-Sent Events. Mag-host ng mga serbisyo ng backend, maghatid ng mga asset ng laro, o gumawa ng mga interactive na endpoint sa web direkta mula sa proyekto mo sa Blazium, para sa mga tool, backend ng multiplayer, o mga server na naka-embed.",
  },
  "RCON Protocol": {
    title: "Protocol ng RCON",
    description: "Ang buong suporta sa client at server ng RCON ay nagpapatupad ng karaniwang protocol na Source RCON. Magpatunay ng pagkakakilanlan, magpatakbo ng mga malayuang utos, at tumanggap ng mga tugon na mahahati sa maraming packet para sa malayuang pamamahala ng mga dedicated server o mga console sa loob ng laro. May performance ito na galing mismo sa engine, at malalim ang integrasyon.",
  },
  "Socket.IO Client": {
    title: "Client ng Socket.IO",
    description: "Ang nakapaloob na client ng Socket.IO ay nagbibigay-daan sa real-time na komunikasyon sa dalawang direksyon sa anumang server na tugma sa Socket.IO. Ang suporta sa mga namespace, room, event, acknowledgment, awtomatikong muling pagkonekta, at data na JSON ay ginagawa itong angkop sa chat, live na multiplayer, o mga interactive na serbisyo sa web.",
  },
  "IRC Client": {
    title: "Client ng IRC",
    description: "Ang puspusang client ng IRC na may Node wrapper ay sumusuporta sa RFC 1459/2812, mga extension ng IRCv3, SSL/TLS, SASL, at mga transfer ng DCC. Isama ang real-time na chat, mga tampok ng komunidad, o kakayahan ng bot direkta sa mga laro, na may awtomatikong polling at paghawak ng event batay sa signal.",
  },
  "OBS Client": {
    title: "Client ng OBS",
    description: "Kontrolin ang OBS Studio direkta mula sa loob ng mga proyekto ng Blazium. Magpalit ng scene, simulan at itigil ang mga recording o stream, pamahalaan ang mga source, at tumugon sa mga event ng OBS para magkadikit ang lohika ng laro at ang daloy ng produksyon ng streaming.",
  },
  "Crowd Control": {
    title: "Crowd Control",
    description: "Ang nakapaloob na integrasyon ng Crowd Control ay hinahayaan ang mga streamer na payagan ang mga manonood na mag-trigger ng mga real-time na epekto sa loob ng laro. Magtakda ng mga pasadyang epekto na may mga parameter, ayusin ang mga ito sa mga game pack, at hawakan ang komunikasyon sa HTTP at WebSocket para sa mga interactive na livestream na direktang nagsasali sa mga manonood.",
  },
  "Twitch API": {
    title: "Twitch API",
    description: "Ang ganap na nakapaloob na access sa Twitch Helix API ay nagbibigay-daan sa mga authenticated na request para sa data ng stream, integrasyon ng chat, impormasyon ng mga follower at subscriber, at iba pa. Bumuo ng mga overlay, sistema ng reward, mga trigger ng live na event, at mga tampok ng komunidad nang walang panlabas na SDK o masalimuot na wrapper ng HTTP.",
  },
  "Kick API": {
    title: "Kick API",
    description: "Ang nakapaloob na suporta sa Kick API ay nagdadala ng modernong integrasyon sa platform ng streaming para sa chat, data ng channel, at mga interactive na tampok. Palawakin ang abot sa mga manonood lampas sa mga tradisyonal na platform, na may first-class na suporta sa lumalaking ecosystem ng Kick sa loob ng mga proyekto mo sa Blazium.",
  },
  "Steamworks Support": {
    title: "Suporta sa Steamworks",
    description: "Ang module ng Steam na galing mismo sa Blazium ay nagbibigay ng mga achievement, stat, inventory, mga ticket ng web API, at pagpapatunay ng backend, matapos alisin ang dating GodotSteam. Isama nang direkta ang mga tampok ng Steam para sa mga lathala sa PC, kasama ang mga bahaging kailangan ng karamihan sa mga laro mula pa sa unang araw, nang walang panlabas na dependency.",
  },
  "Discord Integration": {
    title: "Integrasyon ng Discord",
    description: "Ang nakapaloob na Discord Social SDK at suporta sa Embedded App ay nagbibigay-daan sa rich presence, mga tampok na panlipunan, at paglalathala ng mga laro bilang Discord Activities. Hinahawakan ng node na DiscordEmbeddedAppClient ang pagtukoy ng kapaligiran at ang tuluy-tuloy na integrasyon ng serbisyo, para maging madali ang pag-deploy sa Discord.",
  },
  "Microsoft GDK": {
    title: "Microsoft GDK",
    description: "Ang ganap na integrasyon ng Microsoft Game Development Kit ay may kasamang Xbox Services (XSAPI) para sa mga achievement, presence, leaderboard, at multiplayer, pati ang mga nakalaang tool sa pag-export sa Xbox, packaging ng MicrosoftGame.config, at mga plugin ng editor para mailabas ang mga titulo sa PC at Xbox mula sa Blazium.",
  },
  "Crash Reporting": {
    title: "Pag-uulat ng Crash",
    description: "Ang nakapaloob na singleton na CrashReporter ay gumagamit ng Breakpad para gumawa ng mga minidump kapag may crash. Sinusuportahan nito ang pag-upload sa pamamagitan ng HTTP sa loob ng engine, paglulunsad ng sidecar reporter, pamamahala ng mga nakabinbing ulat, at mga daloy na isinasaalang-alang ang pahintulot. Ibinabahagi ang pagkakakilanlan sa Analytics, at ang mga mode ng pag-upload ay Disabled, In-Engine, Sidecar, o Both, para nababagay ang paghawak ng crash sa production.",
  },
  "General Analytics": {
    title: "Pangkalahatang Analytics",
    description: "Ang opt-in na singleton ng Analytics ay naglalagay sa pila ng mga event na JSON na may awtomatikong konteksto ng editor o ng laro, at opsyonal na ipinapadala ang mga ito gamit ang POST sa isang ingest endpoint na puwedeng i-configure. Sinusuportahan nito ang pamamahala ng pahintulot, mga mode na anonymous o may pagkakakilanlan, pagkilala sa user, mga pasadyang property, pagsubaybay ng session, at pagpila sa disk na may mga flush signal, para maaasahan ang pangongolekta ng telemetry.",
  },
  "POGR Integration": {
    title: "Integrasyon ng POGR",
    description: "Ang nakapaloob na node na POGRClient ay nagpapasimple ng integrasyon sa analytics platform ng POGR. Magpadala ng mga event at tumanggap ng mga insight nang mahusay para sa pakikilahok ng mga manlalaro, pagsusuri ng retention, at mga desisyon sa disenyo na batay sa data, nang kaunti lang ang kailangang i-setup.",
  },
  "Agent Client Protocol": {
    title: "Agent Client Protocol",
    description: "Pinapatakbo ng module na JustAACP ang mga AI coding agent gaya ng Claude Code sa loob ng editor gamit ang Agent Client Protocol. Nakikita ng agent ang project mo, nagmumungkahi ng mga pagbabagong masusuri mo, at nagtatanong bago galawin ang mga file.",
  },
  "ColdStorage Version Control": {
    title: "ColdStorage version control",
    description: "Isang version control provider para sa VCS panel ng editor, na gumagamit ng ColdStorage. Gumagana sa loob ng Blazium ang staging, commit, diff, history, branch at remote, at hindi nagha-hang ang provider kapag offline ang server.",
  },
  "TrenchBroom Levels": {
    title: "Mga level mula sa TrenchBroom",
    description: "Gumawa ng mga level sa TrenchBroom, J.A.C.K. o NetRadiant Custom at dalhin ang mga ito sa Blazium. Gumagawa ang module ng FGD entity definitions at game config mula sa project mo, at nagbabasa ng .map file, palette at WAD texture.",
  },
  "AI Context": {
    title: "AI Context",
    description: "Binubuo bawat turn ang prompt para sa AI sa laro mula sa system prompt, kasalukuyang estado ng laro, mga alaala ng karakter at huling usapan, na pinaiikli sa token budget na itinakda mo. Kaya rin nitong i-log ang bawat palitan sa JSONL para sa review o training.",
  },
  "AI Controller": {
    title: "AI Controller",
    description: "Hinahayaan ang isang AI player na kumilos sa laro mo sa pamamagitan ng mga action na idinedeklara mo gamit ang JSON schema. Sinusuri ng module ang bawat pili bago ito patakbuhin ng code mo, gumagamit ng Neuro Game API sa WebSocket, at may random na backend para sa testing.",
  },
  "Local Language Models": {
    title: "Mga lokal na language model",
    description: "Pinapatakbo ang mga GGUF language model sa computer ng player gamit ang llama.cpp, nang walang server o API key. Gumawa ng text, magpatuloy ng chat session, o gawing embeddings ang text para sa paghahanap. Isinasama ng isang export plugin ang runtime sa laro mo.",
  },
  "Speech Recognition and Voice": {
    title: "Speech recognition at boses",
    description: "Speech to text, text to speech at voice activity detection sa device ng player, gamit ang sherpa-onnx. Sinusuportahan ang Whisper, transducer at SenseVoice na model para sa recognition, at Silero para malaman kung may nagsasalita.",
  },
  "JSON, JSONC and JSONL": {
    title: "JSON, JSONC at JSONL",
    description: "Naglo-load at nagse-save ang JSONFile ng karaniwang JSON, JSON na may comment at JSON Lines, pinipili ang mode batay sa file extension, at kaya nitong i-validate, i-format at i-query ang data. Hina-highlight ng script editor ang tatlong format.",
  },
  "Big Numbers": {
    title: "Malalaking numero",
    description: "Nag-iimbak ang BlaziumBigNum ng mga numerong lampas sa kaya ng float, na may arithmetic, paghahambing at scientific na format gaya ng 1.5e300. Ginawa para sa mga idle at incremental na laro kung saan patuloy na lumalaki ang mga numero.",
  },
  "OpenSSL TLS": {
    title: "OpenSSL TLS",
    description: "Gamitin ang OpenSSL sa halip na mbedTLS para sa HTTPS, secure WebSocket, DTLS at ang Crypto class. Pareho pa rin ang API ng mga script mo, at OpenSSL ang gumagawa ng trabaho sa ilalim.",
  },
  "JWT Tokens": {
    title: "Mga JWT token",
    description: "Gumawa, pumirma, mag-decode at mag-verify ng JSON Web Token mula sa GDScript, gamit ang HS256 at RS256 na pirma. Kapaki-pakinabang para sa game server, account system at anumang kailangang tiyakin kung sino ang nagpadala ng request.",
  },
  "Navmesh Export for Servers": {
    title: "Navmesh export para sa server",
    description: "I-export ang 2D at 3D navigation mesh mula sa editor bilang simpleng data, para makahanap ng daan ang game server na nakasulat sa ibang wika gamit ang parehong mesh ng client.",
  },
  "Screensaver, Wallpaper and Autorun": {
    title: "Screensaver, wallpaper at autorun",
    description: "Tatlong export target para sa Windows: isang .scr screensaver na may settings at unlock na scene, isang live wallpaper na tumatakbo sa likod ng mga desktop icon, at isang autorun.inf para sa disc at USB stick.",
  },
  "Interactive DVD": {
    title: "Interactive DVD",
    description: "Gumawa ng mga DVD menu, button at chapter bilang mga scene at mag-export ng DVD-Video image na kayang patakbuhin ng mga DVD player. Subukan ang navigation sa editor bago mag-burn ng disc.",
  },
  "Web Game Portals": {
    title: "Mga web game portal",
    description: "Iisang GDScript API para sa SDK ng Poki, CrazyGames, GameDistribution, Newgrounds, YouTube, TikTok, Telegram, WeChat at iba pang portal: ads, gameplay event at estado ng portal. Ligtas ang mga tawag kahit wala sa portal, kaya walang espesyal na code para mag-test sa desktop.",
  },
  "Discord Activities and YouTube Playables": {
    title: "Discord Activities at YouTube Playables",
    description: "Mga export target at SDK binding para sa mga larong tumatakbo sa Discord bilang Activity o sa YouTube bilang Playable, kasama ang mga tawag para sa pause at resume, save data, score at wika na hinihingi ng bawat host.",
  },
  "Blazium Games SDK": {
    title: "Blazium Games SDK",
    description: "Ikinokonekta ang laro mo sa Blazium Games platform: pag-sign in ng player, lobby, chat, stats, achievement at paglilipat ng item. Gumagana ang parehong singleton sa editor, sa mga exported build at sa loob ng Blazium Games launcher.",
  },
  "Anticheat": {
    title: "Anticheat",
    description: "Naglo-load ng mga pirmadong anticheat runtime na kasama ng laro mo, dinadala ang mga packet nito sa sarili mong netcode, at binibigyan ang server mo ng ops channel para sa babala, mute, spectate at kick.",
  },
  "Build Watermarking": {
    title: "Pagmamarka ng build",
    description: "Minamarkahan ang mga exported build mo ng pagkakakilanlan at copyright claim, at sinusuri ang isang file sa ibang pagkakataon para mahanap ang ebidensyang iyon. Kapaki-pakinabang kapag na-leak ang laro o in-upload muli sa pangalan ng iba.",
  },
  "Blazium Hub": {
    title: "Blazium Hub",
    description: "Ang Blazium Hub ay libreng desktop app para sa Windows at Linux. Mag-install at magpalit ng bersyon ng editor, ilagay ang lahat ng project sa iisang listahan kasama ang bersyong nagbubukas dito, magsimula sa template, magbasa ng balita tungkol sa engine, at mag-publish sa Blazium Games, kasama ang crash report at bug ticket sa parehong window.",
  },
  "Multi-User Editing": {
    title: "Sabayang pag-edit",
    description: "Puwedeng sabay-sabay na i-edit ng ilang tao ang iisang project, at ipinapakita ng ghost cursor kung saan nagtatrabaho ang iba. Sumasali ang bawat isa bilang viewer, editor o admin, puwedeng lagyan ng password ang session, at puwedeng gumamit ng signed JWT token sa pag-sign in. Saklaw ng test ang mga role, pag-check ng token, pagsisimula at paghinto ng session, at ang dock ng editor.",
  },
  "Skills for AI Coding Assistants": {
    title: "Skills para sa mga AI coding assistant",
    description: "Tinuturuan ng Blazium Skills ang Claude Code, Cursor, Codex at Grok kung paano gumawa gamit ang Blazium: 113 na nasubok na skill sa 7 pack na gumagamit lang ng mga API na talagang nasa blazium_4.8 line, at isang router na naglo-load lang ng iilang kailangan ng isang task. Nagdadagdag ang Blazium Subagents ng game studio na may 51 agent. Libre at MIT licensed.",
  },
  "DDDBrowser Levels": {
    title: "Mga level ng DDDBrowser",
    description: "Gumawa ng mga level para sa DDDBrowser gamit ang mga node para sa spawn, portal, volume, model, text, larawan, audio at Luau script. Sinusuri ng exporter ang scene at isinusulat ang scene.json kasama ang mga OBJ mesh at asset, at may lokal na preview server para masubukan mo ito sa browser.",
  },
  "ENet over WebRTC": {
    title: "ENet sa WebRTC",
    description: "Ipadaan ang multiplayer traffic ng ENet sa mga WebRTC data channel sa loob ng isang Blazium lobby session. Ikinokonekta ng signalling client ang mga player sa pamamagitan ng blazium-signal server, at ang blazium-turn ang kasamang relay server.",
  },
  "Town SDK": {
    title: "Town SDK",
    description: "Isang client na nagkokonekta ng iyong laro sa isang TownServer gamit ang ENet. Saklaw ng mga test ang pag-sign in, paglipat sa pagitan ng mga region, mga laban, mga admin command at muling pagkonekta pagkatapos maputol ang koneksyon.",
  },
  "Warcry Voice Chat": {
    title: "Warcry voice chat",
    description: "Isang Opus voice chat client na nakikipag-usap sa isang Warcry server gamit ang ENet. Hinahawakan nito ang pag-sign in, pagpasok at pag-alis sa mga channel, mute, deafen at push-to-talk, volume, at live na update kapag may pumapasok o umaalis. Ito na rin ang nagse-set up ng mga audio bus para sa pag-record at pag-play.",
  },
} as const satisfies Record<FeatureTitle, { readonly title: string; readonly description: string }>;

export const featureLinkLabels = {
  "Read the article": "Basahin ang artikulo",
  "MCP module tests": "Mga test ng module ng MCP",
  "GitHub Repo": "Repo sa GitHub",
  "Autowork module tests": "Mga test ng module ng Autowork",
  "Remote Control module tests": "Mga test ng module ng Remote Control",
  "Asset Tags module tests": "Mga test ng module ng Asset Tags",
  "Semantic Search module tests": "Mga test ng module ng Semantic Search",
  "Tiled Importer module tests": "Mga test ng module ng Tiled Importer",
  "GOAP module tests": "Mga test ng module ng GOAP",
  "Luau module tests": "Mga test ng module ng Luau",
  "SQLite tests": "Mga test ng SQLite",
  "CSV module tests": "Mga test ng module ng CSV",
  "INI module tests": "Mga test ng module ng INI",
  "DotENV module tests": "Mga test ng module ng DotENV",
  "GIF module tests": "Mga test ng module ng GIF",
  "ENet module tests": "Mga test ng module ng ENet",
  "HTTP server module tests": "Mga test ng module ng server ng HTTP",
  "RCON module tests": "Mga test ng module ng RCON",
  "Socket.IO module tests": "Mga test ng module ng Socket.IO",
  "IRC module tests": "Mga test ng module ng IRC",
  "OBS client module tests": "Mga test ng module ng client ng OBS",
  "Crowd Control module tests": "Mga test ng module ng Crowd Control",
  "Twitch API module tests": "Mga test ng module ng Twitch API",
  "Kick API module tests": "Mga test ng module ng Kick API",
  "Steam module tests": "Mga test ng module ng Steam",
  "Discord module tests": "Mga test ng module ng Discord",
  "GDK module tests": "Mga test ng module ng GDK",
  "Crash Reporter module tests": "Mga test ng module ng Crash Reporter",
  "Analytics module tests": "Mga test ng module ng Analytics",
  "Test project": "Test project",
  "Learn more": "Alamin pa",
  "Multi-user editor module tests": "Mga test ng multi-user module",
  "DDDBrowser module tests": "Mga test ng DDDBrowser module",
  "ENet over WebRTC module tests": "Mga test ng ENet over WebRTC module",
  "Town SDK module tests": "Mga test ng Town SDK module",
  "Warcry module tests": "Mga test ng Warcry module",
} as const satisfies Record<FeatureLinkLabel, string>;
