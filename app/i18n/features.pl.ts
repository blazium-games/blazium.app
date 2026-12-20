import { featuresList } from "~/data/features";

type FeatureCategory = keyof typeof featuresList;
type FeatureEntry = (typeof featuresList)[FeatureCategory][number];
type FeatureTitle = FeatureEntry["title"];
type LabelsOf<T> = T extends { readonly links: readonly { readonly label: infer L }[] }
  ? L extends string ? L : never
  : never;
type FeatureLinkLabel = LabelsOf<FeatureEntry>;

export const featureCategories = {
  "Developer Tools": "Narzędzia deweloperskie",
  "Scripting Languages": "Języki skryptowe",
  "Physics Systems": "Systemy fizyki",
  "Platform Support": "Obsługiwane platformy",
  "Data Handling": "Obsługa danych",
  "Networking Modules": "Moduły sieciowe",
  "Streaming Tools": "Narzędzia transmisji",
  "Platform SDKs": "SDK platform",
  "Analytics Systems": "Systemy analityki",
  "AI in Games": "SI w grach",
  "Security": "Bezpieczeństwo",
} as const satisfies Record<FeatureCategory, string>;

export const features = {
  "Visual Editor": {
    title: "Edytor wizualny",
    description: "Rozbudowany edytor wizualny to zintegrowane środowisko programistyczne dostępne w systemach Linux, macOS i Windows. Obejmuje wieloosobową edycję współpracującą w czasie rzeczywistym, dzięki której wielu twórców może jednocześnie pracować nad tym samym projektem, protokoły zdalnego sterowania, integrację serwera MCP dla agentów AI z setkami narzędzi oraz możliwość uruchomienia całego edytora w trybie VR.",
  },
  "MCP Integration": {
    title: "Integracja MCP",
    description: "Natywny moduł JustAMCP osadza pełny serwer Model Context Protocol (MCP) bezpośrednio w edytorze Blazium. Agenci AI dostają dostęp nawet do 308 wyspecjalizowanych narzędzi do przeglądania i zmieniania scen, skryptów, zasobów, shaderów, map kafelków, motywów, dokumentacji i nie tylko. Transport HTTP ze strumieniowaniem, obsługa zadań asynchronicznych, stronicowanie, punkty końcowe dostępne w czasie działania oraz głęboka integracja z API edytora pozwalają płynnie automatyzować projekt przy pomocy AI, bez zewnętrznych mostków.",
  },
  "Blazium CLI": {
    title: "Blazium CLI",
    description: "Blazium CLI to oficjalne, rozbudowane narzędzie wiersza poleceń do instalowania edytorów i zarządzania nimi w kanałach wydania, przedwydania i kompilacji nocnej, rejestrowania lokalnych projektów, samodzielnej aktualizacji oraz szczegółowego zdalnego sterowania uruchomionymi instancjami edytora. Obsługuje łącza głębokie (blazium://), instalację szablonów, uruchamianie testów Autowork, wykonywanie kodu GDScript i Lua, podgląd logów, sterowanie debuggerem oraz wybór instancji. Dobrze nadaje się do automatyzacji, potoków ciągłej integracji i pracy bez interfejsu graficznego.",
  },
  "Autowork Framework": {
    title: "Framework Autowork",
    description: "Autowork to natywny framework testowy, głęboko wbudowany w silnik, do szybkich i niezawodnych testów jednostkowych, integracyjnych, symulacyjnych i regresyjnych. Pisz automatyczne testy systemów rozgrywki, ścieżek walidacji i weryfikacji projektu bezpośrednio w Blazium, bez zewnętrznych narzędzi, i utrzymuj ciągłą kontrolę jakości przez cały rozwój.",
  },
  "Remote Control": {
    title: "Zdalne sterowanie",
    description: "Zdalnie steruj uruchomionym silnikiem albo edytorem przez Blazium CLI i własne protokoły zdalnego sterowania. Przyda się do automatyzacji, serwerów bez interfejsu, potoków ciągłej integracji i sesji debugowania na żywo. Daje twórcom skuteczne sposoby pracy z projektami ze skryptów zewnętrznych albo ze zdalnych maszyn, z poleceniami uwzględniającymi konkretną instancję.",
  },
  "Asset Tags": {
    title: "Tagi zasobów",
    description: "Natywny, hierarchiczny system tagowania zasobów ma pełny rejestr, silnik zapytań, warstwę trwałości, stos cofania i ponawiania oraz obsługę plików towarzyszących. Porządkuj, filtruj i wyszukuj odwrotnie zasoby według własnych tagów i hierarchii, bezpośrednio w edytorze oraz w czasie działania. Dzięki temu możliwe są rozbudowane procesy zarządzania zasobami, automatyczne porządkowanie i integracja z wyszukiwaniem semantycznym.",
  },
  "Semantic Search": {
    title: "Wyszukiwanie semantyczne",
    description: "Zaawansowane wyszukiwanie semantyczne i leksykalne zasobów projektu korzysta z osadzeń, rankingu BM25, łączenia rankingów, asynchronicznych procesów roboczych i mostu do systemu tagów zasobów. Znajduj zasoby po znaczeniu, a nie po dokładnym dopasowaniu nazwy pliku. Obsługa obejmuje wyszukiwanie hybrydowe, filtry i trwałe indeksy, które przyspieszają nawigację w dużych projektach i odkrywanie zasobów.",
  },
  "Tiled Importer": {
    title: "Importer Tiled",
    description: "Łatwo importuj mapy utworzone w popularnym edytorze map Tiled. Przenoś zewnętrzne procesy projektowania poziomów do projektów Blazium, z obsługą map kafelków, warstw, obiektów i właściwości, co ułatwia przejście z Tiled do systemów 2D silnika.",
  },
  "GOAP System": {
    title: "System GOAP",
    description: "Natywny moduł GOAP (zorientowane na cele planowanie działań) pozwala postaciom niezależnym i agentom dynamicznie wybierać działania na podstawie stanu świata, zamiast sztywnych maszyn stanów. Buduj mądrzejsze i bardziej elastyczne zachowania AI, z planowaniem, które da się podejrzeć, z dynamicznymi celami i z płynnym wpięciem w system scen oraz systemy skryptowe.",
  },
  "GDScript": {
    title: "GDScript",
    description: "Blazium w pełni obsługuje GDScript, wysokopoziomowy język skryptowy wzorowany na Pythonie i ściśle zintegrowany z silnikiem. Pisz logikę gry szybko i naturalnie, z opcjonalnym typowaniem statycznym, bogatymi mechanizmami języka, funkcjami pierwszej klasy oraz bezpośrednim dostępem do węzłów, sygnałów i zasobów. GDScript nadaje się i do szybkiego prototypowania, i do kodu produkcyjnego, przy bardzo dobrym wsparciu edytora i wysokiej wydajności.",
  },
  "C#": {
    title: "C#",
    description: "Skorzystaj z pełnoprawnej obsługi C# i .NET przy wydajnej logice gry, znanych bibliotekach i zaawansowanych narzędziach. Dostępne są operatory przestawiania składowych (swizzle), wsparcie VSCodium oraz kompilacje wieloplatformowe, w tym na platformę Android. Świetnie pasuje zespołom, które przychodzą z Unity albo innych ekosystemów C#, i zachowuje głęboką integrację z silnikiem oraz zgodność z GDExtension.",
  },
  "Luau (Experimental)": {
    title: "Luau (eksperymentalnie)",
    description: "Eksperymentalna obsługa skryptów Luau pozwala pisać wydajny kod oparty na Lua do sieci, logiki serwera i systemów sterowanych skryptami. Moduł powstał z myślą o przyszłych serwerach gier, które da się oskryptować, i pozwala tworzyć kod sieciowy oraz serwerowy bezpośrednio w silniku. Nadal jest w pełni eksperymentalny i jest aktywnie ulepszany.",
  },
  "Godot Physics": {
    title: "Godot Physics",
    description: "Klasyczne silniki fizyki Godot, zarówno 2D, jak i 3D, pozostają w pełni dostępne i zoptymalizowane. Dają niezawodną symulację ciał sztywnych, ciał miękkich, postaci i pojazdów, z rozbudowaną konfiguracją, złączami i obsługą kolizji, które płynnie łączą się z systemem scen i językami skryptowymi.",
  },
  "Jolt Physics": {
    title: "Jolt Physics",
    description: "Wydajny Jolt Physics jest wbudowany jako nowoczesna alternatywa do symulacji 3D. Daje bardzo dobrą fizykę ciał sztywnych, ciał miękkich i pojazdów, z lepszą skalowalnością i determinizmem. Obsługuje zaawansowane mechanizmy, takie jak interpolacja fizyki, ręczne kroki symulacji i nieaktywne złącza, przydatne przy autorskich mechanikach rozgrywki.",
  },
  "Multi Platform Export": {
    title: "Eksport na wiele platform",
    description: "Eksportuj projekty jednym kliknięciem na szeroki zestaw platform: Windows, macOS, Linux, Android, iOS, WWW (HTML5) oraz konsole przez łańcuch narzędzi Blazium. Dodatkowo obsługiwane są starsze systemy, takie jak PS1 i PS2, przez własne łańcuchy narzędzi, a także Discord Embedded Apps, YouTube Playables i inne cele. Wszystko z jednego projektu.",
  },
  "Blazium Toolchain": {
    title: "Łańcuch narzędzi Blazium",
    description: "Oficjalny łańcuch narzędzi Blazium to osobne narzędzie wiersza poleceń, które pobiera kompilatory konsolowe do lokalnej pamięci podręcznej i buduje produkty na PS1, PS2, N64 oraz Interactive DVD. Obsługuje profile konfiguracji (compile, dev, iso/rom), zaślepki środowiska uruchomieniowego gościa, projekty przykładowe, tworzenie wzorcowych obrazów ISO/ROM, uruchamianie w emulatorze i tryby offline. Kompilatory i SDK są pobierane na żądanie, a edytor na licencji MIT tylko uruchamia pobrany plik binarny. Dzięki temu ze współczesnych projektów Blazium da się naprawdę eksportować na konsole starszej generacji i na Interactive DVD.",
  },
  "SQLite Support": {
    title: "Obsługa SQLite",
    description: "Dostarczany z silnikiem moduł SQLite3 daje pełne możliwości bazy danych: osobne węzły, zasoby, narzędzia kopii zapasowych, obsługę BLOB i zaawansowane zapytania. Dobrze nadaje się do lokalnego przechowywania, systemów zapisu, ustrukturyzowanych danych gry i aplikacji zaprojektowanych do pracy bez sieci. W ostatnich wydaniach poprawiono też jego wydajność i niezawodność.",
  },
  "CSV Handling": {
    title: "Obsługa CSV",
    description: "Moduł DotCSV daje lekkie i elastyczne odczytywanie oraz zapisywanie CSV bezpośrednio w silniku. Przyda się do tabel danych gry, eksportu konfiguracji, importu arkuszy, lokalizacji wykraczającej poza proste tłumaczenia i dowolnych przepływów ustrukturyzowanego tekstu, z rozszerzonymi ustawieniami wstępnymi importu.",
  },
  "INI Configuration": {
    title: "Konfiguracja INI",
    description: "DotINI wygodnie odczytuje i zapisuje pliki konfiguracyjne w stylu INI, z własnym mechanizmem sprawdzania typów. Przejrzyście zarządzaj ustawieniami, danymi ustrukturyzowanymi i opcjami projektu, trzymając konfigurację z dala od kodu, co ułatwia wdrażanie i dostrajanie pod konkretne środowisko.",
  },
  "DotENV Support": {
    title: "Obsługa DotENV",
    description: "DotENV wczytuje zmienne środowiskowe i sekrety z plików .env leżących obok pliku wykonywalnego. Trzymaj wrażliwą konfigurację poza kontrolą wersji, obsługuj różne środowiska wdrożenia i uprość zarządzanie sekretami na serwerach oraz w zapleczu gier wieloosobowych, bez wpisywania wartości na stałe w kodzie.",
  },
  "GIF Support": {
    title: "Obsługa GIF",
    description: "Wbudowana obsługa wczytywania GIF pozwala płynnie dodawać animowane zasoby GIF do projektów. Używaj ich w elementach interfejsu, efektach cząsteczkowych, przerywnikach i wszędzie tam, gdzie wystarczy lekka animowana sekwencja obrazów, bez zewnętrznych zależności.",
  },
  "ENet Networking": {
    title: "Sieć ENet",
    description: "Elastyczna, niskopoziomowa implementacja ENet działa obok standardowego, wysokopoziomowego API rozgrywki wieloosobowej. Twórz własne hosty, zarządzaj uczestnikami połączenia i prowadź komunikację na poziomie pakietów z pełną kontrolą. Dzięki temu łatwo łączyć się z zewnętrznymi serwerami ENet albo budować wyspecjalizowane architektury sieciowe.",
  },
  "HTTP Server": {
    title: "Serwer HTTP",
    description: "Kompletny moduł serwera HTTP obsługuje API REST, udostępnianie plików statycznych i Server-Sent Events. Uruchamiaj usługi serwerowe, udostępniaj zasoby gry albo twórz interaktywne punkty końcowe WWW bezpośrednio z projektu Blazium, do narzędzi, zaplecza gier wieloosobowych albo serwerów osadzonych.",
  },
  "RCON Protocol": {
    title: "Protokół RCON",
    description: "Pełna obsługa klienta i serwera RCON realizuje standardowy protokół Source RCON. Uwierzytelniaj się, wykonuj zdalne polecenia i odbieraj odpowiedzi złożone z wielu pakietów, żeby zdalnie administrować serwerami dedykowanymi albo konsolami w grze, z natywną wydajnością i głęboką integracją z silnikiem.",
  },
  "Socket.IO Client": {
    title: "Klient Socket.IO",
    description: "Natywny klient Socket.IO umożliwia dwukierunkową komunikację w czasie rzeczywistym z dowolnym serwerem zgodnym z Socket.IO. Obsługa przestrzeni nazw, pokoi, zdarzeń, potwierdzeń, automatycznego ponownego łączenia i danych JSON sprawia, że dobrze nadaje się do czatu, wieloosobowej rozgrywki na żywo i interaktywnych usług WWW.",
  },
  "IRC Client": {
    title: "Klient IRC",
    description: "Rozbudowany klient IRC z opakowaniem w węzeł Node obsługuje RFC 1459/2812, rozszerzenia IRCv3, SSL/TLS, SASL i transfery DCC. Wbuduj czat na żywo, funkcje społecznościowe albo działanie bota bezpośrednio w grach, z automatycznym odpytywaniem i obsługą zdarzeń przez sygnały.",
  },
  "OBS Client": {
    title: "Klient OBS",
    description: "Steruj OBS Studio bezpośrednio z projektów Blazium. Przełączaj sceny, uruchamiaj i zatrzymuj nagrania albo transmisje, zarządzaj źródłami i reaguj na zdarzenia OBS, żeby ściśle połączyć logikę gry z produkcją transmisji.",
  },
  "Crowd Control": {
    title: "Crowd Control",
    description: "Natywna integracja Crowd Control pozwala prowadzącym transmisję umożliwić widzom wywoływanie efektów w grze w czasie rzeczywistym. Definiuj własne efekty z parametrami, grupuj je w paczki gry i obsługuj komunikację HTTP oraz WebSocket, żeby tworzyć interaktywne transmisje na żywo, które bezpośrednio angażują odbiorców.",
  },
  "Twitch API": {
    title: "Twitch API",
    description: "Pełny, natywny dostęp do Twitch Helix API umożliwia uwierzytelnione zapytania o dane transmisji, integrację czatu, informacje o obserwujących i subskrybentach oraz inne dane. Twórz nakładki, systemy nagród, wyzwalacze wydarzeń na żywo i funkcje społecznościowe bez zewnętrznych SDK i bez skomplikowanych opakowań HTTP.",
  },
  "Kick API": {
    title: "Kick API",
    description: "Natywna obsługa API Kick wnosi integrację ze współczesną platformą transmisji: czat, dane kanału i funkcje interaktywne. Poszerz zasięg odbiorców poza tradycyjne platformy dzięki pełnoprawnej obsłudze rosnącego ekosystemu Kick w projektach Blazium.",
  },
  "Steamworks Support": {
    title: "Obsługa Steamworks",
    description: "Dostarczany z silnikiem moduł Steam, dodany po usunięciu wcześniejszego GodotSteam, zapewnia osiągnięcia, statystyki, ekwipunek, bilety Web API i uwierzytelnianie po stronie serwera. Wbuduj funkcje Steam natywnie w wydania na PC, z tym, czego większość gier potrzebuje od pierwszego dnia, bez zewnętrznych zależności.",
  },
  "Discord Integration": {
    title: "Integracja Discord",
    description: "Natywny Discord Social SDK i obsługa Embedded App dają rozszerzoną obecność, funkcje społecznościowe oraz publikowanie gier jako Discord Activities. Węzeł DiscordEmbeddedAppClient odpowiada za wykrywanie środowiska i płynną integrację z usługą, dzięki czemu wdrożenie na Discordzie nie wymaga dodatkowej pracy.",
  },
  "Microsoft GDK": {
    title: "Microsoft GDK",
    description: "Pełna integracja Microsoft Game Development Kit obejmuje usługi Xbox (XSAPI) do osiągnięć, obecności, tabel wyników i rozgrywki wieloosobowej, a do tego osobne narzędzia eksportu na Xbox, pakowanie MicrosoftGame.config oraz wtyczki edytora. Z Blazium da się dzięki temu wydawać tytuły na PC i Xbox.",
  },
  "Crash Reporting": {
    title: "Raportowanie awarii",
    description: "Natywny singleton CrashReporter używa Breakpad, żeby przy awarii generować minidumpy. Obsługuje wysyłkę HTTP z poziomu silnika, uruchamianie reportera towarzyszącego, zarządzanie oczekującymi raportami i przepływy, które uwzględniają zgodę. Tożsamość jest współdzielona z Analytics, a tryby wysyłki to wyłączony (Disabled), w silniku (In-Engine), towarzyszący (Sidecar) albo oba (Both), co pozwala elastycznie obsługiwać awarie w środowisku produkcyjnym.",
  },
  "General Analytics": {
    title: "Ogólna analityka",
    description: "Singleton Analytics, włączany za zgodą, kolejkuje zdarzenia JSON i sam dopisuje kontekst edytora albo gry, a opcjonalnie wysyła je metodą POST na ustawiony punkt przyjęcia danych. Obsługuje zarządzanie zgodą, tryb anonimowy albo zidentyfikowany, identyfikację użytkownika, własne właściwości, śledzenie sesji oraz kolejkę na dysku z sygnałami opróżnienia, żeby telemetria dochodziła niezawodnie.",
  },
  "POGR Integration": {
    title: "Integracja POGR",
    description: "Natywny węzeł POGRClient upraszcza integrację z platformą analityczną POGR. Przy niewielkiej konfiguracji sprawnie wysyłaj zdarzenia i odbieraj wnioski potrzebne do analizy zaangażowania graczy, ich utrzymania oraz decyzji projektowych opartych na danych.",
  },
  "Agent Client Protocol": {
    title: "Agent Client Protocol",
    description: "Moduł JustAACP uruchamia agentów SI do programowania, takich jak Claude Code, w edytorze przez Agent Client Protocol. Agent widzi twój projekt, proponuje zmiany do przejrzenia i pyta, zanim dotknie plików.",
  },
  "ColdStorage Version Control": {
    title: "Kontrola wersji ColdStorage",
    description: "Dostawca kontroli wersji dla panelu VCS edytora, oparty na ColdStorage. Przygotowanie zmian, commity, różnice, historia, gałęzie i zdalne repozytoria działają w Blazium, a dostawca odpowiada także wtedy, gdy serwer jest offline.",
  },
  "TrenchBroom Levels": {
    title: "Poziomy z TrenchBroom",
    description: "Buduj poziomy w TrenchBroom, J.A.C.K. lub NetRadiant Custom i przenoś je do Blazium. Moduł tworzy definicje encji FGD i konfiguracje gry z twojego projektu oraz wczytuje pliki .map, palety i tekstury WAD.",
  },
  "AI Context": {
    title: "Kontekst SI",
    description: "W każdej turze buduje prompt dla SI w grze z promptu systemowego, bieżącego stanu gry, wspomnień postaci i ostatniej rozmowy, przycięty do ustalonego przez ciebie budżetu tokenów. Każdą wymianę może też zapisać do JSONL do przeglądu lub trenowania.",
  },
  "AI Controller": {
    title: "Kontroler SI",
    description: "Pozwala graczowi SI działać w grze przez akcje, które opisujesz schematami JSON. Moduł sprawdza każdy wybór, zanim twój kod go wykona, obsługuje Neuro Game API przez WebSocket i ma losowy backend do testów.",
  },
  "Local Language Models": {
    title: "Lokalne modele językowe",
    description: "Uruchamia modele językowe GGUF na komputerze gracza przez llama.cpp, bez serwera i klucza API. Generuj tekst, prowadź sesję czatu lub zamieniaj tekst na embeddingi do wyszukiwania. Wtyczka eksportu dołącza środowisko uruchomieniowe do gry.",
  },
  "Speech Recognition and Voice": {
    title: "Rozpoznawanie i synteza mowy",
    description: "Zamiana mowy na tekst, tekstu na mowę i wykrywanie aktywności głosowej na urządzeniu gracza, przez sherpa-onnx. Obsługuje modele Whisper, transducer i SenseVoice do rozpoznawania oraz Silero do wykrywania, kiedy ktoś mówi.",
  },
  "JSON, JSONC and JSONL": {
    title: "JSON, JSONC i JSONL",
    description: "JSONFile wczytuje i zapisuje zwykły JSON, JSON z komentarzami i JSON Lines, wybiera tryb na podstawie rozszerzenia pliku oraz potrafi walidować, formatować i odpytywać dane. Edytor skryptów podświetla wszystkie trzy formaty.",
  },
  "Big Numbers": {
    title: "Duże liczby",
    description: "BlaziumBigNum przechowuje liczby daleko poza zakresem typu float, z arytmetyką, porównaniami i zapisem naukowym, na przykład 1.5e300. Stworzony dla gier idle i inkrementalnych, w których liczby stale rosną.",
  },
  "OpenSSL TLS": {
    title: "OpenSSL TLS",
    description: "Używaj OpenSSL zamiast mbedTLS dla HTTPS, bezpiecznych WebSocketów, DTLS i klasy Crypto. Skrypty zachowują to samo API, a pracę wykonuje OpenSSL.",
  },
  "JWT Tokens": {
    title: "Tokeny JWT",
    description: "Twórz, podpisuj, dekoduj i weryfikuj JSON Web Tokens z poziomu GDScript, z podpisami HS256 i RS256. Przydatne dla serwerów gier, systemów kont i wszystkiego, co musi sprawdzić nadawcę żądania.",
  },
  "Navmesh Export for Servers": {
    title: "Eksport navmesh dla serwerów",
    description: "Eksportuj siatki nawigacyjne 2D i 3D z edytora jako proste dane, aby serwer gry napisany w innym języku wyznaczał ścieżki na tej samej siatce co klient.",
  },
  "Screensaver, Wallpaper and Autorun": {
    title: "Wygaszacz, tapeta i autorun",
    description: "Trzy cele eksportu dla Windows: wygaszacz .scr ze scenami ustawień i odblokowania, animowana tapeta działająca za ikonami pulpitu oraz plik autorun.inf dla płyt i pendrive'ów.",
  },
  "Interactive DVD": {
    title: "Interaktywne DVD",
    description: "Twórz menu, przyciski i rozdziały DVD jako sceny i eksportuj obraz DVD-Video, który odtworzą zwykłe odtwarzacze. Przetestuj nawigację w edytorze, zanim wypalisz płytę.",
  },
  "Web Game Portals": {
    title: "Portale gier przeglądarkowych",
    description: "Jedno API GDScript dla SDK Poki, CrazyGames, GameDistribution, Newgrounds, YouTube, TikTok, Telegram, WeChat i innych portali: reklamy, zdarzenia rozgrywki i stan portalu. Wywołania są bezpieczne poza portalem, więc testy na komputerze nie wymagają specjalnego kodu.",
  },
  "Discord Activities and YouTube Playables": {
    title: "Discord Activities i YouTube Playables",
    description: "Cele eksportu i powiązania SDK dla gier działających w Discordzie jako Activity lub na YouTube jako Playable, w tym wywołania pauzy i wznowienia, zapisu danych, wyniku i języka, których oczekuje każda platforma.",
  },
  "Blazium Games SDK": {
    title: "SDK Blazium Games",
    description: "Łączy grę z platformą Blazium Games: logowanie gracza, lobby, czat, statystyki, osiągnięcia i przekazywanie przedmiotów. Ten sam singleton działa w edytorze, w wyeksportowanych buildach i w launcherze Blazium Games.",
  },
  "Anticheat": {
    title: "Anticheat",
    description: "Wczytuje podpisane środowiska anticheat dostarczane obok gry, przesyła ich pakiety twoim własnym kodem sieciowym i daje serwerowi kanał operacyjny do ostrzeżeń, wyciszeń, obserwacji i wyrzucania graczy.",
  },
  "Build Watermarking": {
    title: "Znakowanie buildów",
    description: "Oznacza wyeksportowane buildy tożsamością i roszczeniem praw autorskich, a później skanuje plik, aby odnaleźć ten dowód. Przydatne, gdy gra wycieknie lub zostanie ponownie opublikowana pod cudzym nazwiskiem.",
  },
  "Blazium Hub": {
    title: "Blazium Hub",
    description: "Blazium Hub to darmowa aplikacja na Windows i Linux. Instaluj wersje edytora i przełączaj się między nimi, trzymaj wszystkie projekty na jednej liście razem z wersją, w której się otwierają, zaczynaj od szablonów, czytaj wiadomości o silniku i publikuj w Blazium Games, z raportami awarii i zgłoszeniami błędów w tym samym oknie.",
  },
  "Multi-User Editing": {
    title: "Wspólna edycja",
    description: "Kilka osób może edytować ten sam projekt jednocześnie, a kursory-duchy pokazują, gdzie pracują inni. Każdy dołącza jako widz, edytor lub admin, sesje można chronić hasłem, a logowanie może używać podpisanych tokenów JWT. Test obejmuje role, sprawdzanie tokenów, uruchamianie i zatrzymywanie sesji oraz panel edytora.",
  },
  "Skills for AI Coding Assistants": {
    title: "Skille dla asystentów AI",
    description: "Blazium Skills uczy Claude Code, Cursor, Codex i Grok tworzenia w Blazium: 113 przetestowanych skilli w 7 pakietach, które używają API naprawdę istniejących w linii blazium_4.8, z routerem ładującym tylko te, których potrzebuje zadanie. Blazium Subagents dodaje studio gier z 51 agentów. Za darmo, na licencji MIT.",
  },
  "DDDBrowser Levels": {
    title: "Poziomy DDDBrowser",
    description: "Twórz poziomy dla DDDBrowser z węzłami dla punktów startu, portali, obszarów, modeli, tekstu, obrazów, dźwięku i skryptów Luau. Eksporter sprawdza scenę i zapisuje scene.json z siatkami OBJ i zasobami, a lokalny serwer podglądu udostępnia wynik, by wypróbować go w przeglądarce.",
  },
  "ENet over WebRTC": {
    title: "ENet przez WebRTC",
    description: "Przesyłaj ruch multiplayer ENet kanałami danych WebRTC w ramach sesji lobby Blazium. Klient sygnalizacyjny łączy graczy przez serwer blazium-signal, a blazium-turn to towarzyszący mu serwer przekaźnikowy.",
  },
  "Town SDK": {
    title: "Town SDK",
    description: "Klient, który łączy grę z TownServerem przez ENet. Testy obejmują logowanie, przechodzenie między regionami, walki, polecenia administratora i ponowne łączenie po zerwaniu połączenia.",
  },
  "Warcry Voice Chat": {
    title: "Czat głosowy Warcry",
    description: "Klient czatu głosowego Opus, który komunikuje się z serwerem Warcry przez ENet. Obsługuje logowanie, wchodzenie i wychodzenie z kanałów, wyciszanie, ogłuszanie i push-to-talk, głośność oraz bieżące informacje, gdy ktoś dołącza lub wychodzi. Sam konfiguruje magistrale audio do nagrywania i odtwarzania.",
  },
} as const satisfies Record<FeatureTitle, { readonly title: string; readonly description: string }>;

export const featureLinkLabels = {
  "Read the article": "Przeczytaj artykuł",
  "MCP module tests": "Testy modułu MCP",
  "GitHub Repo": "Repozytorium GitHub",
  "Autowork module tests": "Testy modułu Autowork",
  "Remote Control module tests": "Testy modułu zdalnego sterowania",
  "Asset Tags module tests": "Testy modułu tagów zasobów",
  "Semantic Search module tests": "Testy modułu wyszukiwania semantycznego",
  "Tiled Importer module tests": "Testy modułu importera Tiled",
  "GOAP module tests": "Testy modułu GOAP",
  "Luau module tests": "Testy modułu Luau",
  "SQLite tests": "Testy SQLite",
  "CSV module tests": "Testy modułu CSV",
  "INI module tests": "Testy modułu INI",
  "DotENV module tests": "Testy modułu DotENV",
  "GIF module tests": "Testy modułu GIF",
  "ENet module tests": "Testy modułu ENet",
  "HTTP server module tests": "Testy modułu serwera HTTP",
  "RCON module tests": "Testy modułu RCON",
  "Socket.IO module tests": "Testy modułu Socket.IO",
  "IRC module tests": "Testy modułu IRC",
  "OBS client module tests": "Testy modułu klienta OBS",
  "Crowd Control module tests": "Testy modułu Crowd Control",
  "Twitch API module tests": "Testy modułu Twitch API",
  "Kick API module tests": "Testy modułu Kick API",
  "Steam module tests": "Testy modułu Steam",
  "Discord module tests": "Testy modułu Discord",
  "GDK module tests": "Testy modułu GDK",
  "Crash Reporter module tests": "Testy modułu raportowania awarii",
  "Analytics module tests": "Testy modułu analityki",
  "Test project": "Projekt testowy",
  "Learn more": "Dowiedz się więcej",
  "Multi-user editor module tests": "Testy modułu wspólnej edycji",
  "DDDBrowser module tests": "Testy modułu DDDBrowser",
  "ENet over WebRTC module tests": "Testy modułu ENet przez WebRTC",
  "Town SDK module tests": "Testy modułu Town SDK",
  "Warcry module tests": "Testy modułu Warcry",
} as const satisfies Record<FeatureLinkLabel, string>;
