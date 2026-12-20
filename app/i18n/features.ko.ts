import { featuresList } from "~/data/features";

type FeatureCategory = keyof typeof featuresList;
type FeatureEntry = (typeof featuresList)[FeatureCategory][number];
type FeatureTitle = FeatureEntry["title"];
type LabelsOf<T> = T extends { readonly links: readonly { readonly label: infer L }[] }
  ? L extends string ? L : never
  : never;
type FeatureLinkLabel = LabelsOf<FeatureEntry>;

export const featureCategories = {
  "Developer Tools": "개발 도구",
  "Scripting Languages": "스크립트 언어",
  "Physics Systems": "물리 시스템",
  "Platform Support": "플랫폼 지원",
  "Data Handling": "데이터 처리",
  "Networking Modules": "네트워킹 모듈",
  "Streaming Tools": "스트리밍 도구",
  "Platform SDKs": "플랫폼 SDK",
  "Analytics Systems": "분석 시스템",
  "AI in Games": "게임 속 AI",
  "Security": "보안",
} as const satisfies Record<FeatureCategory, string>;

export const features = {
  "Visual Editor": {
    title: "비주얼 에디터",
    description: "기능이 풍부한 비주얼 에디터는 Linux, macOS, Windows에서 사용할 수 있는 통합 개발 환경을 제공합니다. 여러 개발자가 같은 프로젝트에서 동시에 작업할 수 있는 다중 사용자 실시간 협업 편집, 원격 제어 프로토콜, 수백 가지 도구를 갖춘 AI 에이전트용 MCP 서버 연동, 그리고 에디터 전체를 VR 모드로 실행하는 기능을 포함합니다.",
  },
  "MCP Integration": {
    title: "MCP 연동",
    description: "네이티브 JustAMCP 모듈은 완전한 Model Context Protocol(MCP) 서버를 Blazium 에디터에 직접 내장합니다. AI 에이전트는 씬, 스크립트, 리소스, 셰이더, 타일맵, 테마, 문서 등을 검사하고 수정하는 최대 308개의 전용 도구를 사용할 수 있습니다. 스트리밍 가능한 HTTP 전송, 비동기 작업 지원, 페이지네이션, 런타임 엔드포인트, 에디터 API와의 깊은 통합으로 외부 브리지 없이 AI 기반 프로젝트 자동화를 매끄럽게 수행할 수 있습니다.",
  },
  "Blazium CLI": {
    title: "Blazium CLI",
    description: "공식 Blazium CLI는 릴리스, 프리릴리스, 나이틀리 채널에서 에디터를 설치하고 관리하고, 로컬 프로젝트를 등록하고, 스스로 업데이트하고, 실행 중인 에디터 인스턴스를 세밀하게 원격 제어하는 강력한 명령줄 도구입니다. 딥 링크(blazium://), 템플릿 설치, Autowork 테스트 실행, GDScript/Lua 평가, 로그 검사, 디버거 제어, 인스턴스 선택을 지원하여 자동화, CI 파이프라인, 헤드리스 워크플로에 적합합니다.",
  },
  "Autowork Framework": {
    title: "Autowork 프레임워크",
    description: "Autowork는 유닛, 통합, 시뮬레이션, 회귀 테스트를 빠르고 신뢰할 수 있게 수행하도록 엔진에 깊이 통합된 네이티브 테스트 프레임워크입니다. 게임플레이 시스템, 검증 워크플로, 프로젝트 확인을 위한 자동화 테스트를 외부 도구 없이 Blazium 안에서 직접 작성하여, 개발 내내 지속적인 품질 보증을 할 수 있습니다.",
  },
  "Remote Control": {
    title: "원격 제어",
    description: "Blazium CLI와 사용자 지정 원격 제어 프로토콜로 실행 중인 엔진이나 에디터를 원격으로 제어합니다. 자동화, 헤드리스 서버, 지속적 통합 파이프라인, 실시간 디버깅 세션에 적합하며, 외부 스크립트나 원격 머신에서 인스턴스를 인식하는 명령으로 프로젝트와 상호작용할 수 있는 강력한 방법을 개발자에게 제공합니다.",
  },
  "Asset Tags": {
    title: "에셋 태그",
    description: "전체 레지스트리, 쿼리 엔진, 영속성 계층, 실행 취소/다시 실행 스택, 사이드카 파일 지원을 갖춘 네이티브 계층형 에셋 태그 시스템입니다. 에디터 안과 런타임에서 사용자 지정 태그와 계층으로 에셋을 정리하고, 필터링하고, 역방향 조회할 수 있어, 강력한 에셋 관리 워크플로, 자동화된 정리, 시맨틱 검색과의 연동이 가능합니다.",
  },
  "Semantic Search": {
    title: "시맨틱 검색",
    description: "임베딩, BM25 순위, 순위 융합, 비동기 워커, 에셋 태그 시스템과의 브리지를 사용하는 프로젝트 에셋용 고급 시맨틱 및 어휘 검색입니다. 정확한 파일 이름 일치가 아니라 의미로 에셋을 찾을 수 있으며, 대규모 프로젝트의 탐색과 발견을 빠르게 하는 하이브리드 검색, 필터, 영속 인덱스를 지원합니다.",
  },
  "Tiled Importer": {
    title: "Tiled 임포터",
    description: "널리 쓰이는 맵 에디터 Tiled에서 만든 맵을 쉽게 가져옵니다. 타일맵, 레이어, 오브젝트, 프로퍼티를 지원하여 외부 레벨 디자인 워크플로를 Blazium 프로젝트로 가져오고, Tiled에서 엔진의 2D 시스템으로 넘어가는 과정을 간소화합니다.",
  },
  "GOAP System": {
    title: "GOAP 시스템",
    description: "네이티브 Goal-Oriented Action Planning 모듈을 사용하면 NPC와 에이전트가 고정된 상태 머신 대신 월드 상태에 따라 행동을 동적으로 선택합니다. 검사 가능한 계획, 동적 목표, 씬 및 스크립트 시스템과의 매끄러운 통합으로 더 똑똑하고 유연한 AI 행동을 만들 수 있습니다.",
  },
  "GDScript": {
    title: "GDScript",
    description: "Blazium은 엔진과 긴밀히 통합된, 고수준이면서 Python에서 영감을 받은 스크립트 언어 GDScript를 완전히 지원합니다. 선택적 정적 타이핑, 강력한 언어 기능, 일급 함수, 노드, 시그널, 리소스에 대한 매끄러운 접근으로 게임 로직을 빠르고 자연스럽게 작성할 수 있습니다. 뛰어난 에디터 도구와 성능을 갖추어, 빠른 프로토타이핑과 프로덕션 코드 모두에 적합합니다.",
  },
  "C#": {
    title: "C#",
    description: "고성능 게임 로직, 익숙한 라이브러리, 고급 도구를 위한 완전한 일급 C# 및 .NET 지원을 활용합니다. 스위즐 연산자, VSCodium 지원, Android를 포함한 크로스 플랫폼 빌드를 사용할 수 있습니다. 엔진과의 깊은 통합과 GDExtension 호환을 유지하면서, Unity나 다른 C# 생태계에서 오는 팀에 적합합니다.",
  },
  "Luau (Experimental)": {
    title: "Luau(실험적)",
    description: "실험적인 Luau 스크립트 지원으로 네트워킹, 서버 로직, 스크립트 가능한 시스템을 위한 고성능 Lua 기반 코드를 작성할 수 있습니다. 앞으로의 스크립트 가능한 게임 서버를 염두에 두고 설계되었으며, 이 모듈로 개발자는 네트워킹과 백엔드 코드를 엔진 안에서 직접 작성할 수 있습니다. 여전히 완전히 실험적이며, 활발히 개선되고 있습니다.",
  },
  "Godot Physics": {
    title: "Godot 물리",
    description: "2D와 3D 모두를 위한 전통적인 Godot 물리 엔진은 그대로 완전히 사용할 수 있으며, 최적화되어 있습니다. 안정적인 강체, 소프트 바디, 캐릭터, 차량 시뮬레이션과 폭넓은 설정 옵션, 조인트, 충돌 처리를 제공하며, 씬 시스템 및 스크립트 언어와 매끄럽게 통합됩니다.",
  },
  "Jolt Physics": {
    title: "Jolt 물리",
    description: "고성능 Jolt Physics가 3D 시뮬레이션의 현대적인 대안으로 통합되어 있습니다. 뛰어난 확장성과 결정성으로 우수한 강체, 소프트 바디, 차량 물리를 제공하며, 물리 보간, 수동 스텝, 비활성 조인트처럼 창의적인 게임플레이 메커니즘을 위한 고급 기능을 지원합니다.",
  },
  "Multi Platform Export": {
    title: "멀티 플랫폼 내보내기",
    description: "한 번의 클릭으로 Windows, macOS, Linux, Android, iOS, 웹(HTML5), 그리고 Blazium 툴체인을 통한 콘솔을 포함한 폭넓은 플랫폼으로 프로젝트를 내보냅니다. 커스텀 툴체인을 통한 PS1과 PS2 같은 레거시 시스템, Discord Embedded Apps, YouTube Playables 등에 대한 지원도 더해지며, 모두 하나의 프로젝트에서 이뤄집니다.",
  },
  "Blazium Toolchain": {
    title: "Blazium 툴체인",
    description: "공식 Blazium 툴체인은 콘솔용 컴파일러를 로컬 캐시로 가져와 PS1, PS2, N64, Interactive DVD용 산출물을 빌드하는 전용 CLI입니다. 설정 프로필(compile, dev, iso/rom), 게스트 런타임 스텁, 샘플 프로젝트, ISO/ROM 마스터링, 에뮬레이터 실행, 오프라인 모드를 지원합니다. 컴파일러와 SDK는 필요할 때 다운로드되고, MIT 라이선스의 에디터는 바이너리를 실행할 뿐이어서, 현대적인 Blazium 프로젝트에서 진정한 레거시 콘솔과 Interactive DVD 내보내기가 가능합니다.",
  },
  "SQLite Support": {
    title: "SQLite 지원",
    description: "퍼스트 파티 SQLite3 모듈은 전용 노드, 리소스, 백업 도구, BLOB 처리, 고급 쿼리 지원을 갖춘 완전한 데이터베이스 기능을 제공합니다. 로컬 저장소, 세이브 시스템, 구조화된 게임 데이터, 오프라인 우선 애플리케이션에 적합하며, 최근 릴리스에서 성능과 안정성도 향상되었습니다.",
  },
  "CSV Handling": {
    title: "CSV 처리",
    description: "DotCSV 모듈은 엔진 안에서 CSV를 가볍고 유연하게 파싱하고 기록합니다. 게임 데이터 표, 설정 내보내기, 스프레드시트 가져오기, 단순한 번역을 넘는 현지화, 그리고 확장된 임포트 프리셋을 갖춘 구조화 텍스트 데이터 워크플로 전반에 적합합니다.",
  },
  "INI Configuration": {
    title: "INI 설정",
    description: "DotINI는 사용자 지정 타입 검사와 함께 INI 형식의 설정 파일을 직관적으로 읽고 씁니다. 설정, 구조화된 데이터, 프로젝트 옵션을 코드와 분리해 깔끔하게 관리하므로, 배포와 환경별 조정이 쉬워집니다.",
  },
  "DotENV Support": {
    title: "DotENV 지원",
    description: "DotENV는 실행 파일 옆에 있는 .env 파일에서 환경 변수와 시크릿을 불러옵니다. 민감한 설정을 소스 관리 밖에 두고, 서로 다른 배포 환경을 지원하며, 값을 하드코딩하지 않고 서버와 멀티플레이어 백엔드의 시크릿 관리를 단순하게 할 수 있습니다.",
  },
  "GIF Support": {
    title: "GIF 지원",
    description: "내장 GIF 로딩과 처리로 애니메이션 GIF 에셋을 프로젝트에 매끄럽게 넣을 수 있습니다. UI 요소, 파티클 효과, 컷신, 또는 외부 의존성 없이 가벼운 애니메이션 이미지 시퀀스가 도움이 되는 모든 시각 콘텐츠에 사용할 수 있습니다.",
  },
  "ENet Networking": {
    title: "ENet 네트워킹",
    description: "유연한 저수준 ENet 구현이 표준 고수준 멀티플레이어 API와 나란히 동작합니다. 사용자 지정 호스트를 만들고, 피어를 관리하고, 패킷 단위 통신을 완전히 제어할 수 있어, 서드 파티 ENet 서버에 연결하거나 특화된 네트워킹 구조를 만들기에 적합합니다.",
  },
  "HTTP Server": {
    title: "HTTP 서버",
    description: "완전한 HTTP 서버 모듈이 REST API, 정적 파일 제공, Server-Sent Events를 지원합니다. 도구, 멀티플레이어 백엔드, 내장 서버를 위해 백엔드 서비스를 호스팅하고, 게임 에셋을 제공하고, 대화형 웹 엔드포인트를 Blazium 프로젝트에서 직접 만들 수 있습니다.",
  },
  "RCON Protocol": {
    title: "RCON 프로토콜",
    description: "완전한 RCON 클라이언트와 서버 지원이 표준 Source RCON 프로토콜을 구현합니다. 인증하고, 원격 명령을 실행하고, 다중 패킷 응답을 받아, 네이티브 성능과 깊은 엔진 통합으로 전용 서버나 게임 내 콘솔을 원격 관리할 수 있습니다.",
  },
  "Socket.IO Client": {
    title: "Socket.IO 클라이언트",
    description: "네이티브 Socket.IO 클라이언트로 Socket.IO와 호환되는 모든 서버와 실시간 양방향 통신을 할 수 있습니다. 네임스페이스, 룸, 이벤트, 확인 응답, 자동 재연결, JSON 데이터를 지원하여 채팅, 실시간 멀티플레이, 대화형 웹 서비스에 적합합니다.",
  },
  "IRC Client": {
    title: "IRC 클라이언트",
    description: "Node 래퍼를 갖춘 본격적인 IRC 클라이언트가 RFC 1459/2812, IRCv3 확장, SSL/TLS, SASL, DCC 전송을 지원합니다. 자동 폴링과 시그널 기반 이벤트 처리로 실시간 채팅, 커뮤니티 기능, 봇 기능을 게임에 직접 넣을 수 있습니다.",
  },
  "OBS Client": {
    title: "OBS 클라이언트",
    description: "Blazium 프로젝트 안에서 OBS Studio를 직접 제어합니다. 씬을 전환하고, 녹화나 방송을 시작하거나 중지하고, 소스를 관리하고, OBS 이벤트에 반응하여 게임 로직과 스트리밍 제작 워크플로를 긴밀히 통합합니다.",
  },
  "Crowd Control": {
    title: "Crowd Control",
    description: "네이티브 Crowd Control 연동으로 스트리머가 시청자에게 실시간 인게임 효과를 발동하게 할 수 있습니다. 매개변수가 있는 사용자 지정 효과를 정의하고, 게임 팩으로 정리하고, HTTP와 WebSocket 통신을 처리하여 시청자가 직접 참여하는 인터랙티브 라이브스트림을 만들 수 있습니다.",
  },
  "Twitch API": {
    title: "Twitch API",
    description: "Twitch Helix API에 대한 완전한 네이티브 접근으로 스트림 데이터, 채팅 연동, 팔로워와 구독자 정보 등을 인증된 요청으로 가져올 수 있습니다. 외부 SDK나 복잡한 HTTP 래퍼 없이 오버레이, 보상 시스템, 라이브 이벤트 트리거, 커뮤니티 기능을 만들 수 있습니다.",
  },
  "Kick API": {
    title: "Kick API",
    description: "네이티브 Kick API 지원으로 채팅, 채널 데이터, 인터랙티브 기능을 현대적인 스트리밍 플랫폼과 연동합니다. Blazium 프로젝트 안에서 Kick의 성장하는 생태계를 일급으로 지원하여, 전통적인 플랫폼을 넘어 도달 범위를 넓힐 수 있습니다.",
  },
  "Steamworks Support": {
    title: "Steamworks 지원",
    description: "이전의 GodotSteam을 제거한 뒤 제공되는 퍼스트 파티 Steam 모듈이 업적, 통계, 인벤토리, 웹 API 티켓, 백엔드 인증을 제공합니다. 대부분의 게임이 첫날부터 필요로 하는 Steam 기능을, 외부 의존성 없이 PC 릴리스에 네이티브로 넣을 수 있습니다.",
  },
  "Discord Integration": {
    title: "Discord 연동",
    description: "네이티브 Discord Social SDK와 Embedded App 지원으로 리치 프레즌스, 소셜 기능, Discord Activities로의 게임 게시가 가능합니다. DiscordEmbeddedAppClient 노드가 환경 감지와 매끄러운 서비스 연동을 맡아, Discord 배포를 수월하게 합니다.",
  },
  "Microsoft GDK": {
    title: "Microsoft GDK",
    description: "완전한 Microsoft Game Development Kit 통합에는 업적, 프레즌스, 리더보드, 멀티플레이를 위한 Xbox Services(XSAPI)와 함께, 전용 Xbox 내보내기 도구, MicrosoftGame.config 패키징, 에디터 플러그인이 포함되어 Blazium에서 PC와 Xbox 타이틀을 출시할 수 있습니다.",
  },
  "Crash Reporting": {
    title: "크래시 리포트",
    description: "네이티브 CrashReporter 싱글톤은 Breakpad를 사용해 크래시 시 미니덤프를 생성하며, 엔진 내부 HTTP 업로드, 사이드카 리포터 실행, 대기 중인 리포트 관리, 동의에 따른 워크플로를 지원합니다. 식별 정보는 Analytics와 공유되며, 업로드 모드는 Disabled, In-Engine, Sidecar 또는 Both 중에서 고를 수 있어 프로덕션 크래시를 유연하게 처리할 수 있습니다.",
  },
  "General Analytics": {
    title: "범용 분석",
    description: "옵트인 Analytics 싱글톤은 에디터 또는 게임 맥락을 자동으로 붙인 JSON 이벤트를 대기열에 넣고, 설정 가능한 수집 엔드포인트로 선택적으로 POST합니다. 동의 관리, 익명 또는 식별 모드, 사용자 식별, 사용자 지정 속성, 세션 추적, 안정적인 텔레메트리 수집을 위한 플러시 시그널이 있는 디스크 대기열을 지원합니다.",
  },
  "POGR Integration": {
    title: "POGR 연동",
    description: "네이티브 POGRClient 노드는 POGR 분석 플랫폼과의 연동을 간단하게 합니다. 최소한의 설정으로 이벤트를 보내고, 플레이어 참여, 잔존 분석, 데이터 기반 설계 결정에 쓸 수 있는 인사이트를 효율적으로 받습니다.",
  },
  "Agent Client Protocol": {
    title: "Agent Client Protocol",
    description: "JustAACP 모듈은 Claude Code 같은 AI 코딩 에이전트를 Agent Client Protocol로 에디터 안에서 실행합니다. 에이전트는 프로젝트를 보고, 검토할 수 있는 변경을 제안하며, 파일을 건드리기 전에 먼저 묻습니다.",
  },
  "ColdStorage Version Control": {
    title: "ColdStorage 버전 관리",
    description: "ColdStorage 기반의 에디터 VCS 패널용 버전 관리 공급자입니다. 스테이징, 커밋, 차이 비교, 기록, 브랜치, 원격 저장소를 Blazium 안에서 다루며, 서버가 오프라인이어도 멈추지 않습니다.",
  },
  "TrenchBroom Levels": {
    title: "TrenchBroom 레벨",
    description: "TrenchBroom, J.A.C.K., NetRadiant Custom에서 레벨을 만들고 Blazium으로 가져옵니다. 프로젝트에서 FGD 엔티티 정의와 게임 설정을 만들어 주고, .map 파일, 팔레트, WAD 텍스처를 읽습니다.",
  },
  "AI Context": {
    title: "AI 컨텍스트",
    description: "시스템 프롬프트, 현재 게임 상태, 캐릭터의 기억, 최근 대화로 매 턴 게임 AI의 프롬프트를 만들고, 지정한 토큰 예산에 맞게 줄입니다. 모든 대화를 JSONL로 기록해 검토하거나 학습에 쓸 수도 있습니다.",
  },
  "AI Controller": {
    title: "AI 컨트롤러",
    description: "JSON 스키마로 선언한 액션을 통해 AI 플레이어가 게임을 플레이하게 합니다. 코드가 실행하기 전에 모든 선택을 검증하고, WebSocket으로 Neuro Game API를 지원하며, 테스트용 무작위 백엔드도 포함합니다.",
  },
  "Local Language Models": {
    title: "로컬 언어 모델",
    description: "llama.cpp로 GGUF 언어 모델을 플레이어의 컴퓨터에서 실행합니다. 서버도 API 키도 필요 없습니다. 텍스트 생성, 채팅 세션, 검색용 임베딩을 지원하며, 내보내기 플러그인이 런타임을 게임에 함께 넣어 줍니다.",
  },
  "Speech Recognition and Voice": {
    title: "음성 인식과 음성 합성",
    description: "sherpa-onnx로 음성-텍스트 변환, 텍스트 읽기, 음성 활동 감지를 플레이어의 기기에서 처리합니다. 인식에는 Whisper, transducer, SenseVoice 모델을, 말하는지 감지하는 데는 Silero를 씁니다.",
  },
  "JSON, JSONC and JSONL": {
    title: "JSON, JSONC, JSONL",
    description: "JSONFile은 일반 JSON, 주석이 있는 JSON, JSON Lines를 읽고 저장하며, 파일 확장자로 모드를 고르고, 데이터를 검증하고 정리하고 조회할 수 있습니다. 스크립트 에디터가 세 형식 모두 강조 표시합니다.",
  },
  "Big Numbers": {
    title: "아주 큰 수",
    description: "BlaziumBigNum은 float 범위를 훨씬 넘는 수를 저장하고, 사칙연산, 비교, 1.5e300 같은 지수 표기를 지원합니다. 숫자가 계속 커지는 방치형, 증분형 게임을 위해 만들었습니다.",
  },
  "OpenSSL TLS": {
    title: "OpenSSL TLS",
    description: "HTTPS, 보안 WebSocket, DTLS, Crypto 클래스에 mbedTLS 대신 OpenSSL을 씁니다. 스크립트의 API는 그대로이고 실제 처리는 OpenSSL이 맡습니다.",
  },
  "JWT Tokens": {
    title: "JWT 토큰",
    description: "GDScript에서 JSON Web Token을 만들고, 서명하고, 디코딩하고, 검증합니다. HS256과 RS256 서명을 지원합니다. 게임 서버, 계정 시스템, 요청을 보낸 쪽을 확인해야 하는 곳에 유용합니다.",
  },
  "Navmesh Export for Servers": {
    title: "서버용 내비메시 내보내기",
    description: "에디터에서 2D와 3D 내비게이션 메시를 단순한 데이터로 내보냅니다. 다른 언어로 작성한 게임 서버도 클라이언트와 같은 메시로 길을 찾을 수 있습니다.",
  },
  "Screensaver, Wallpaper and Autorun": {
    title: "화면 보호기, 배경화면, 자동 실행",
    description: "Windows용 내보내기 대상 세 가지: 설정과 잠금 해제 장면이 있는 .scr 화면 보호기, 바탕화면 아이콘 뒤에서 도는 라이브 배경화면, 디스크와 USB용 autorun.inf입니다.",
  },
  "Interactive DVD": {
    title: "인터랙티브 DVD",
    description: "DVD 메뉴, 버튼, 챕터를 장면으로 만들고 일반 DVD 플레이어에서 재생되는 DVD-Video 이미지를 내보냅니다. 디스크를 굽기 전에 에디터에서 탐색을 시험할 수 있습니다.",
  },
  "Web Game Portals": {
    title: "웹 게임 포털",
    description: "Poki, CrazyGames, GameDistribution, Newgrounds, YouTube, TikTok, Telegram, WeChat 등의 SDK를 하나의 GDScript API로 씁니다. 광고, 게임플레이 이벤트, 포털 상태를 다룹니다. 포털 밖에서는 호출이 안전하게 무시되므로 데스크톱 테스트에 별도 코드가 필요 없습니다.",
  },
  "Discord Activities and YouTube Playables": {
    title: "Discord Activities와 YouTube Playables",
    description: "Discord의 Activity나 YouTube의 Playable로 실행되는 게임을 위한 내보내기 대상과 SDK 바인딩입니다. 각 플랫폼이 요구하는 일시정지와 재개, 저장 데이터, 점수, 언어 호출을 포함합니다.",
  },
  "Blazium Games SDK": {
    title: "Blazium Games SDK",
    description: "게임을 Blazium Games 플랫폼에 연결합니다. 로그인, 로비, 채팅, 통계, 업적, 아이템 전송을 지원합니다. 같은 싱글톤이 에디터, 내보낸 빌드, Blazium Games 런처 안에서 동작합니다.",
  },
  "Anticheat": {
    title: "안티치트",
    description: "게임과 함께 배포하는 서명된 안티치트 런타임을 불러오고, 그 패킷을 직접 만든 네트워크 코드로 전달하며, 서버에 경고, 음소거, 관전, 추방을 위한 운영 채널을 제공합니다.",
  },
  "Build Watermarking": {
    title: "빌드 워터마크",
    description: "내보낸 빌드에 신원과 저작권 주장을 표시해 두고, 나중에 파일을 검사해 그 증거를 찾습니다. 게임이 유출되거나 다른 사람 이름으로 다시 올라왔을 때 유용합니다.",
  },
  "Blazium Hub": {
    title: "Blazium Hub",
    description: "Blazium Hub는 Windows와 Linux용 무료 데스크톱 앱입니다. 에디터 버전을 설치하고 전환하며, 모든 프로젝트를 여는 버전과 함께 한 목록에서 관리하고, 템플릿으로 시작하고, 엔진 소식을 읽고, Blazium Games에 게시할 수 있습니다. 크래시 리포트와 버그 티켓도 같은 창에서 다룹니다.",
  },
  "Multi-User Editing": {
    title: "다중 사용자 편집",
    description: "여러 사람이 같은 프로젝트를 동시에 편집할 수 있고, 고스트 커서로 다른 사람이 어디서 작업 중인지 보입니다. 각자 뷰어, 편집자, 관리자로 참여하며, 세션에 비밀번호를 걸 수 있고 로그인에 서명된 JWT 토큰을 쓸 수 있습니다. 테스트는 역할, 토큰 검증, 세션 시작과 종료, 에디터 독을 다룹니다.",
  },
  "Skills for AI Coding Assistants": {
    title: "AI 코딩 어시스턴트용 스킬",
    description: "Blazium Skills는 Claude Code, Cursor, Codex, Grok에게 Blazium으로 개발하는 법을 알려 줍니다. blazium_4.8 라인에 실제로 있는 API만 쓰는 7개 팩, 113개의 테스트된 스킬과 작업에 필요한 것만 불러오는 라우터가 있습니다. Blazium Subagents는 51개 에이전트로 된 게임 스튜디오를 더합니다. 무료이며 MIT 라이선스입니다.",
  },
  "DDDBrowser Levels": {
    title: "DDDBrowser 레벨",
    description: "스폰, 포털, 볼륨, 모델, 텍스트, 이미지, 오디오, Luau 스크립트용 노드로 DDDBrowser 레벨을 만듭니다. 익스포터가 씬을 검사해 OBJ 메시와 에셋을 담은 scene.json을 쓰고, 로컬 미리보기 서버가 결과를 제공해 브라우저에서 바로 해 볼 수 있습니다.",
  },
  "ENet over WebRTC": {
    title: "WebRTC 기반 ENet",
    description: "Blazium 로비 세션 안에서 ENet 멀티플레이어 트래픽을 WebRTC 데이터 채널로 보냅니다. 시그널링 클라이언트가 blazium-signal 서버를 통해 플레이어를 연결하고, blazium-turn이 함께 쓰는 릴레이 서버입니다.",
  },
  "Town SDK": {
    title: "Town SDK",
    description: "ENet으로 게임을 TownServer에 연결하는 클라이언트입니다. 테스트는 로그인, 지역 간 이동, 전투, 관리자 명령, 연결이 끊긴 뒤 재접속을 다룹니다.",
  },
  "Warcry Voice Chat": {
    title: "Warcry 음성 채팅",
    description: "ENet으로 Warcry 서버와 통신하는 Opus 음성 채팅 클라이언트입니다. 로그인, 채널 입장과 퇴장, 음소거, 헤드셋 음소거, 눌러서 말하기, 볼륨, 누가 들어오거나 나갈 때의 실시간 업데이트를 처리하고, 녹음과 재생용 오디오 버스도 알아서 설정합니다.",
  },
} as const satisfies Record<FeatureTitle, { readonly title: string; readonly description: string }>;

export const featureLinkLabels = {
  "Read the article": "기사 읽기",
  "MCP module tests": "MCP 모듈 테스트",
  "GitHub Repo": "GitHub 저장소",
  "Autowork module tests": "Autowork 모듈 테스트",
  "Remote Control module tests": "원격 제어 모듈 테스트",
  "Asset Tags module tests": "에셋 태그 모듈 테스트",
  "Semantic Search module tests": "시맨틱 검색 모듈 테스트",
  "Tiled Importer module tests": "Tiled 임포터 모듈 테스트",
  "GOAP module tests": "GOAP 모듈 테스트",
  "Luau module tests": "Luau 모듈 테스트",
  "SQLite tests": "SQLite 테스트",
  "CSV module tests": "CSV 모듈 테스트",
  "INI module tests": "INI 모듈 테스트",
  "DotENV module tests": "DotENV 모듈 테스트",
  "GIF module tests": "GIF 모듈 테스트",
  "ENet module tests": "ENet 모듈 테스트",
  "HTTP server module tests": "HTTP 서버 모듈 테스트",
  "RCON module tests": "RCON 모듈 테스트",
  "Socket.IO module tests": "Socket.IO 모듈 테스트",
  "IRC module tests": "IRC 모듈 테스트",
  "OBS client module tests": "OBS 클라이언트 모듈 테스트",
  "Crowd Control module tests": "Crowd Control 모듈 테스트",
  "Twitch API module tests": "Twitch API 모듈 테스트",
  "Kick API module tests": "Kick API 모듈 테스트",
  "Steam module tests": "Steam 모듈 테스트",
  "Discord module tests": "Discord 모듈 테스트",
  "GDK module tests": "GDK 모듈 테스트",
  "Crash Reporter module tests": "크래시 리포터 모듈 테스트",
  "Analytics module tests": "분석 모듈 테스트",
  "Test project": "테스트 프로젝트",
  "Learn more": "자세히 보기",
  "Multi-user editor module tests": "다중 사용자 모듈 테스트",
  "DDDBrowser module tests": "DDDBrowser 모듈 테스트",
  "ENet over WebRTC module tests": "WebRTC 기반 ENet 모듈 테스트",
  "Town SDK module tests": "Town SDK 모듈 테스트",
  "Warcry module tests": "Warcry 모듈 테스트",
} as const satisfies Record<FeatureLinkLabel, string>;
