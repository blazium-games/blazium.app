import { featuresList } from "~/data/features";

type FeatureCategory = keyof typeof featuresList;
type FeatureEntry = (typeof featuresList)[FeatureCategory][number];
type FeatureTitle = FeatureEntry["title"];
type LabelsOf<T> = T extends { readonly links: readonly { readonly label: infer L }[] }
  ? L extends string ? L : never
  : never;
type FeatureLinkLabel = LabelsOf<FeatureEntry>;

export const featureCategories = {
  "Developer Tools": "Entwicklerwerkzeuge",
  "Scripting Languages": "Skriptsprachen",
  "Physics Systems": "Physiksysteme",
  "Platform Support": "Plattformunterstützung",
  "Data Handling": "Datenverarbeitung",
  "Networking Modules": "Netzwerkmodule",
  "Streaming Tools": "Streaming-Werkzeuge",
  "Platform SDKs": "Plattform-SDKs",
  "Analytics Systems": "Analytics-Systeme",
  "AI in Games": "KI in Spielen",
  "Security": "Sicherheit",
} as const satisfies Record<FeatureCategory, string>;

export const features = {
  "Visual Editor": {
    title: "Visueller Editor",
    description: "Der funktionsreiche visuelle Editor bietet eine integrierte Entwicklungsumgebung für Linux, macOS und Windows. Mehrere Entwickler können dasselbe Projekt gleichzeitig und in Echtzeit bearbeiten. Außerdem gibt es Fernsteuerungsprotokolle, eine MCP-Server-Anbindung für KI-Agenten mit Hunderten von Werkzeugen und die Möglichkeit, den kompletten Editor im VR-Modus auszuführen.",
  },
  "MCP Integration": {
    title: "MCP-Integration",
    description: "Das native Modul JustAMCP bettet einen vollständigen Server für das Model Context Protocol (MCP) direkt in den Blazium-Editor ein. KI-Agenten erhalten Zugriff auf bis zu 308 spezialisierte Werkzeuge, um Szenen, Skripte, Ressourcen, Shader, Tilemaps, Themes, die Dokumentation und mehr zu untersuchen und zu verändern. Streamable-HTTP-Transport, Unterstützung für asynchrone Aufgaben, Paginierung, Laufzeitendpunkte und die tiefe Anbindung an die Editor-API ermöglichen eine nahtlose, KI-gesteuerte Automatisierung des Projekts ohne externe Brücken.",
  },
  "Blazium CLI": {
    title: "Blazium CLI",
    description: "Die offizielle Blazium CLI ist ein leistungsstarkes Kommandozeilenwerkzeug zur Installation und Verwaltung von Editoren in den Kanälen Release, Prerelease und Nightly, zur Registrierung lokaler Projekte, zur Selbstaktualisierung und zur tiefgehenden Fernsteuerung laufender Editor-Instanzen. Sie unterstützt Deep-Links (blazium://), die Installation von Vorlagen, das Ausführen von Autowork-Tests, das Auswerten von GDScript und Lua, das Prüfen von Logs, die Steuerung des Debuggers und die Auswahl von Instanzen. Damit eignet sie sich für Automatisierung, CI-Pipelines und Headless-Arbeitsabläufe.",
  },
  "Autowork Framework": {
    title: "Autowork-Framework",
    description: "Autowork ist ein natives Test-Framework, das tief in die Engine integriert ist und schnelle, verlässliche Unit-Tests, Integrationstests, Simulationstests und Regressionstests ermöglicht. Schreib automatisierte Tests für Gameplay-Systeme, Validierungsabläufe und die Prüfung des Projekts direkt in Blazium, ohne externe Werkzeuge, und sorge so während der gesamten Entwicklung für kontinuierliche Qualitätssicherung.",
  },
  "Remote Control": {
    title: "Fernsteuerung",
    description: "Steuere die laufende Engine oder den laufenden Editor aus der Ferne, mit der Blazium CLI und eigenen Fernsteuerungsprotokollen. Das ist ideal für Automatisierung, Headless-Server, Pipelines für kontinuierliche Integration und Sitzungen zum Live-Debugging. So kannst du aus externen Skripten oder von entfernten Rechnern mit instanzbezogenen Befehlen auf Projekte zugreifen.",
  },
  "Asset Tags": {
    title: "Asset-Tags",
    description: "Ein natives hierarchisches Tag-System für Assets, mit vollständiger Registry, Abfrage-Engine, Persistenzschicht, einem Stapel für Rückgängig und Wiederholen sowie Unterstützung für Sidecar-Dateien. Organisiere Assets, filtere sie und finde sie per Rückwärtssuche über eigene Tags und Hierarchien, direkt im Editor und zur Laufzeit. So werden leistungsstarke Arbeitsabläufe der Asset-Verwaltung, automatisches Organisieren und die Anbindung an die semantische Suche möglich.",
  },
  "Semantic Search": {
    title: "Semantische Suche",
    description: "Fortgeschrittene semantische und lexikalische Suche für Projekt-Assets, mit Embeddings, BM25-Ranking, Rangfusion, asynchronen Workern und einer Brücke zum System der Asset-Tags. Finde Assets nach ihrer Bedeutung statt über exakte Treffer im Dateinamen. Hybride Suche, Filter und dauerhafte Indizes beschleunigen die Navigation und das Auffinden in großen Projekten.",
  },
  "Tiled Importer": {
    title: "Tiled-Importer",
    description: "Importiere Karten, die mit dem verbreiteten Karteneditor Tiled erstellt wurden, ganz einfach. Bring externe Arbeitsabläufe des Leveldesigns in Blazium-Projekte, mit Unterstützung für Tilemaps, Ebenen, Objekte und Eigenschaften, und vereinfache so den Übergang von Tiled zu den 2D-Systemen der Engine.",
  },
  "GOAP System": {
    title: "GOAP-System",
    description: "Das native Modul für Goal-Oriented Action Planning lässt NPCs und Agenten ihre Aktionen dynamisch nach dem Weltzustand wählen, statt auf starre Zustandsautomaten zu setzen. Baue klügere, flexiblere KI-Verhaltensweisen, mit einsehbarer Planung, dynamischen Zielen und nahtloser Einbindung in die Systeme für Szenen und Skripte.",
  },
  "GDScript": {
    title: "GDScript",
    description: "Blazium unterstützt GDScript vollständig, die höhere, von Python inspirierte Skriptsprache, die eng mit der Engine verbunden ist. Schreib Spiellogik schnell und natürlich, mit optionaler statischer Typisierung, leistungsstarken Sprachfunktionen, Funktionen erster Klasse und nahtlosem Zugriff auf Nodes, Signale und Ressourcen. Ideal für schnelles Prototyping und für Produktionscode, mit ausgezeichneten Werkzeugen im Editor und starker Leistung.",
  },
  "C#": {
    title: "C#",
    description: "Nutze die vollwertige, erstklassige Unterstützung für C# und .NET für leistungsstarke Spiellogik, vertraute Bibliotheken und fortgeschrittene Werkzeuge. Dir stehen Swizzle-Operatoren, Unterstützung für VSCodium und plattformübergreifende Builds einschließlich Android zur Verfügung. Das passt zu Teams, die von Unity oder anderen C#-Ökosystemen kommen, und bewahrt dabei die tiefe Integration in die Engine sowie die Kompatibilität mit GDExtension.",
  },
  "Luau (Experimental)": {
    title: "Luau (experimentell)",
    description: "Die experimentelle Unterstützung für Skripte in Luau ermöglicht leistungsstarken, auf Lua aufbauenden Code für Netzwerk, Serverlogik und skriptbare Systeme. Mit Blick auf künftige skriptbare Spieleserver kannst du Netzwerk- und Backend-Code direkt in der Engine schreiben. Das Modul bleibt dabei vollständig experimentell und wird aktiv weiterentwickelt.",
  },
  "Godot Physics": {
    title: "Godot Physics",
    description: "Die klassischen Physik-Engines von Godot für 2D und 3D bleiben vollständig verfügbar und sind optimiert. Sie bieten eine verlässliche Simulation von Starrkörpern, Weichkörpern, Charakteren und Fahrzeugen, mit umfangreichen Einstellungsmöglichkeiten, Joints und Kollisionsbehandlung, die sich nahtlos in das Szenensystem und die Skriptsprachen einfügen.",
  },
  "Jolt Physics": {
    title: "Jolt Physics",
    description: "Die leistungsstarke Jolt Physics ist als moderne Alternative für die 3D-Simulation integriert. Sie liefert ausgezeichnete Physik für Starrkörper, Weichkörper und Fahrzeuge, mit überlegener Skalierbarkeit und überlegenem Determinismus, und unterstützt fortgeschrittene Funktionen wie Physikinterpolation, manuelles Stepping und inaktive Joints für kreative Spielmechaniken.",
  },
  "Multi Platform Export": {
    title: "Multiplattform-Export",
    description: "Exportiere deine Projekte mit einem Klick auf ein breites Spektrum an Plattformen, darunter Windows, macOS, Linux, Android, iOS, das Web (HTML5) und Konsolen über die Blazium-Toolchain. Zusätzlich werden mit eigenen Toolchains ältere Systeme wie PS1 und PS2 unterstützt, außerdem Discord Embedded Apps, YouTube Playables und mehr, alles aus einem einzigen Projekt.",
  },
  "Blazium Toolchain": {
    title: "Blazium-Toolchain",
    description: "Die offizielle Blazium-Toolchain ist eine eigene CLI, die Compiler für Konsolen in einen lokalen Cache holt und Builds für PS1, PS2, N64 und Interactive DVD erstellt. Sie unterstützt Einrichtungsprofile (compile, dev, iso/rom), Stubs für die Gastlaufzeit, Beispielprojekte, das Mastern von ISO und ROM, Läufe im Emulator und Offline-Modi. Compiler und SDKs werden bei Bedarf heruntergeladen, der unter der MIT-Lizenz stehende Editor startet dagegen nur die Binärdatei. So werden aus modernen Blazium-Projekten echte Exporte für ältere Konsolen und für Interactive DVD möglich.",
  },
  "SQLite Support": {
    title: "SQLite-Unterstützung",
    description: "Das offizielle Modul für SQLite3 bietet vollständige Datenbankfunktionen, mit eigenen Nodes, Ressourcen, Sicherungswerkzeugen, BLOB-Verarbeitung und erweiterter Unterstützung für Abfragen. Ideal für lokale Speicherung, Systeme für Spielstände, strukturierte Spieldaten und Offline-First-Anwendungen. Die Leistung ist hoch, und die Zuverlässigkeit wurde in den jüngsten Versionen verbessert.",
  },
  "CSV Handling": {
    title: "CSV-Verarbeitung",
    description: "Das Modul DotCSV bietet leichtgewichtiges und flexibles Einlesen und Schreiben von CSV direkt in der Engine. Perfekt für Tabellen mit Spieldaten, den Export von Konfigurationen, den Import aus Tabellenkalkulationen, Lokalisierung über einfache Übersetzungen hinaus und jeden Arbeitsablauf mit strukturierten Textdaten, samt erweiterten Importvoreinstellungen.",
  },
  "INI Configuration": {
    title: "INI-Konfiguration",
    description: "DotINI bietet intuitives Lesen und Schreiben von Konfigurationsdateien im INI-Format, mit eigener Typprüfung. Verwalte Einstellungen, strukturierte Daten und Projektoptionen übersichtlich und halte die Konfiguration vom Code getrennt, damit die Bereitstellung und das Feinjustieren je nach Umgebung leichter fallen.",
  },
  "DotENV Support": {
    title: "DotENV-Unterstützung",
    description: "DotENV lädt Umgebungsvariablen und Geheimnisse aus .env-Dateien, die neben der ausführbaren Datei liegen. Halte sensible Konfiguration außerhalb der Versionsverwaltung, unterstütze unterschiedliche Umgebungen für die Bereitstellung und vereinfache die Verwaltung von Geheimnissen für Server und Multiplayer-Backends, ohne Werte fest in den Code zu schreiben.",
  },
  "GIF Support": {
    title: "GIF-Unterstützung",
    description: "Das eingebaute Laden und Verarbeiten von GIF bindet animierte GIF-Assets nahtlos in deine Projekte ein. Nutze sie für UI-Elemente, Partikeleffekte, Cutscenes oder jeden visuellen Inhalt, der von leichten animierten Bildfolgen profitiert, ganz ohne externe Abhängigkeiten.",
  },
  "ENet Networking": {
    title: "ENet-Netzwerk",
    description: "Neben der üblichen hochrangigen Multiplayer-API läuft eine flexible Low-Level-Implementierung von ENet. Erstelle eigene Hosts, verwalte Peers und steuere die Kommunikation auf Paketebene mit voller Kontrolle. Das ist ideal, um dich mit ENet-Servern von Drittanbietern zu verbinden oder besondere Netzwerkarchitekturen aufzubauen.",
  },
  "HTTP Server": {
    title: "HTTP-Server",
    description: "Ein vollständiges Modul für einen HTTP-Server unterstützt REST-APIs, das Ausliefern statischer Dateien und Server-Sent Events. Stell Backend-Dienste bereit, liefere Spiel-Assets aus oder erstelle interaktive Web-Endpunkte direkt aus deinem Blazium-Projekt, für Werkzeuge, Multiplayer-Backends oder eingebettete Server.",
  },
  "RCON Protocol": {
    title: "RCON-Protokoll",
    description: "Die vollständige Unterstützung für RCON-Client und RCON-Server setzt das Standardprotokoll Source RCON um. Authentifiziere dich, führe Befehle aus der Ferne aus und empfange Antworten, die aus mehreren Paketen bestehen, für die Fernverwaltung dedizierter Server oder von In-Game-Konsolen, mit nativer Leistung und tiefer Integration in die Engine.",
  },
  "Socket.IO Client": {
    title: "Socket.IO-Client",
    description: "Der native Socket.IO-Client ermöglicht bidirektionale Kommunikation in Echtzeit mit jedem Server, der mit Socket.IO arbeitet. Unterstützung für Namespaces, Räume, Ereignisse, Bestätigungen, automatische Wiederverbindung und JSON-Daten macht ihn ideal für Chat, Live-Multiplayer oder interaktive Webdienste.",
  },
  "IRC Client": {
    title: "IRC-Client",
    description: "Ein voll ausgestatteter IRC-Client mit Node-Wrapper unterstützt RFC 1459/2812, Erweiterungen von IRCv3, SSL/TLS, SASL und DCC-Übertragungen. Binde Echtzeit-Chat, Funktionen für die Community oder Bots direkt in Spiele ein, mit automatischem Polling und signalbasierter Behandlung von Ereignissen.",
  },
  "OBS Client": {
    title: "OBS-Client",
    description: "Steuere OBS Studio direkt aus Blazium-Projekten heraus. Wechsle die Szene, starte und stoppe Aufnahmen oder Streams, verwalte Quellen und reagiere auf Ereignisse von OBS, für eine enge Verzahnung von Spiellogik und den Arbeitsabläufen der Streaming-Produktion.",
  },
  "Crowd Control": {
    title: "Crowd Control",
    description: "Die native Integration von Crowd Control lässt Streamer zu, dass Zuschauer in Echtzeit Effekte im Spiel auslösen. Definiere eigene Effekte mit Parametern, fasse sie zu Spielpaketen zusammen und verarbeite die Kommunikation über HTTP sowie WebSocket, für interaktive Livestreams, die das Publikum direkt einbeziehen.",
  },
  "Twitch API": {
    title: "Twitch API",
    description: "Der vollständige native Zugriff auf die Twitch Helix API ermöglicht authentifizierte Anfragen zu Stream-Daten, zur Chat-Anbindung, zu Followern und Abonnenten und zu mehr. Baue Overlays, Belohnungssysteme, Auslöser für Live-Events und Funktionen für die Community, ohne externe SDKs oder umständliche HTTP-Wrapper.",
  },
  "Kick API": {
    title: "Kick API",
    description: "Die native Unterstützung für die Kick API bringt die Anbindung an eine moderne Streaming-Plattform für Chat, Kanaldaten und interaktive Funktionen. Erweitere deine Reichweite über die herkömmlichen Plattformen hinaus, mit erstklassiger Unterstützung für das wachsende Ökosystem von Kick direkt in deinen Blazium-Projekten.",
  },
  "Steamworks Support": {
    title: "Steamworks-Unterstützung",
    description: "Das offizielle Steam-Modul bietet Errungenschaften, Statistiken, Inventar, Web-API-Tickets und Backend-Authentifizierung, nachdem das frühere GodotSteam entfernt wurde. Integriere Funktionen von Steam nativ für Veröffentlichungen auf dem PC, mit genau den Bausteinen, die die meisten Spiele vom ersten Tag an brauchen, und ohne externe Abhängigkeiten.",
  },
  "Discord Integration": {
    title: "Discord-Integration",
    description: "Die native Unterstützung für das Discord Social SDK und für Embedded Apps ermöglicht Rich Presence, soziale Funktionen und das Veröffentlichen von Spielen als Discord Activities. Der Node DiscordEmbeddedAppClient übernimmt die Erkennung der Umgebung und die nahtlose Einbindung der Dienste, damit die Bereitstellung über Discord mühelos gelingt.",
  },
  "Microsoft GDK": {
    title: "Microsoft GDK",
    description: "Die vollständige Integration des Microsoft Game Development Kit umfasst Xbox Services (XSAPI) für Errungenschaften, Präsenz, Bestenlisten und Multiplayer, dazu eigene Werkzeuge für den Export auf Xbox, das Paketieren von MicrosoftGame.config und Editor-Plugins, um PC- und Xbox-Titel aus Blazium heraus zu veröffentlichen.",
  },
  "Crash Reporting": {
    title: "Absturzberichte",
    description: "Das native Singleton CrashReporter nutzt Breakpad, um bei Abstürzen Minidumps zu erzeugen. Unterstützt werden der HTTP-Upload in der Engine, der Start eines Sidecar-Reporters, die Verwaltung ausstehender Berichte und Abläufe, die eine Einwilligung berücksichtigen. Die Identität wird mit Analytics geteilt. Als Upload-Modi stehen Disabled, In-Engine, Sidecar oder Both zur Verfügung, für eine flexible Behandlung von Abstürzen in der Produktion.",
  },
  "General Analytics": {
    title: "Allgemeine Analytics",
    description: "Das Analytics-Singleton auf Opt-in-Basis reiht JSON-Ereignisse in eine Warteschlange ein, versieht sie automatisch mit dem Kontext Editor oder Spiel und sendet sie optional per POST an einen konfigurierbaren Endpunkt zur Aufnahme. Es unterstützt die Verwaltung der Einwilligung, anonyme oder identifizierte Modi, die Identifikation von Benutzern, eigene Eigenschaften, die Verfolgung von Sitzungen und eine Warteschlange auf der Festplatte mit Flush-Signalen, damit Telemetrie verlässlich erfasst wird.",
  },
  "POGR Integration": {
    title: "POGR-Integration",
    description: "Der native Node POGRClient vereinfacht die Anbindung an die Analyseplattform POGR. Sende Ereignisse und erhalte effizient Erkenntnisse zum Engagement der Spieler, zur Verbleibsanalyse und zu datenbasierten Entscheidungen im Spieldesign, bei minimalem Einrichtungsaufwand.",
  },
  "Agent Client Protocol": {
    title: "Agent Client Protocol",
    description: "Das Modul JustAACP führt KI-Coding-Agenten wie Claude Code über das Agent Client Protocol direkt im Editor aus. Der Agent sieht dein Projekt, schlägt Änderungen vor, die du prüfen kannst, und fragt, bevor er Dateien anfasst.",
  },
  "ColdStorage Version Control": {
    title: "ColdStorage-Versionsverwaltung",
    description: "Ein Versionsverwaltungs-Anbieter für das VCS-Panel des Editors, gestützt auf ColdStorage. Stagen, Commits, Diffs, Verlauf, Branches und Remotes funktionieren direkt in Blazium, und der Anbieter reagiert auch dann, wenn der Server offline ist.",
  },
  "TrenchBroom Levels": {
    title: "TrenchBroom-Level",
    description: "Baue Level in TrenchBroom, J.A.C.K. oder NetRadiant Custom und hole sie nach Blazium. Das Modul erzeugt FGD-Entitätsdefinitionen und Spielkonfigurationen aus deinem Projekt und liest .map-Dateien, Paletten und WAD-Texturen.",
  },
  "AI Context": {
    title: "KI-Kontext",
    description: "Baut in jeder Runde den Prompt für eine Spiel-KI aus Systemprompt, aktuellem Spielzustand, den Erinnerungen der Figur und dem letzten Chat, gekürzt auf ein Token-Budget, das du festlegst. Jeder Austausch kann zur Prüfung oder fürs Training als JSONL protokolliert werden.",
  },
  "AI Controller": {
    title: "KI-Controller",
    description: "Lässt einen KI-Spieler über Aktionen handeln, die du mit JSON-Schemas festlegst. Das Modul prüft jede Wahl, bevor dein Code sie ausführt, spricht die Neuro Game API über WebSocket und bringt ein Zufalls-Backend zum Testen mit.",
  },
  "Local Language Models": {
    title: "Lokale Sprachmodelle",
    description: "Führt GGUF-Sprachmodelle über llama.cpp auf dem Rechner des Spielers aus, ohne Server und ohne API-Schlüssel. Erzeuge Text, führe eine Chat-Sitzung oder wandle Text in Embeddings für die Suche um. Ein Export-Plugin liefert die Laufzeit mit deinem Spiel aus.",
  },
  "Speech Recognition and Voice": {
    title: "Spracherkennung und Sprachausgabe",
    description: "Sprache zu Text, Text zu Sprache und Sprachaktivitätserkennung auf dem Gerät des Spielers, über sherpa-onnx. Unterstützt Whisper-, Transducer- und SenseVoice-Modelle für die Erkennung und Silero, um zu erkennen, wann jemand spricht.",
  },
  "JSON, JSONC and JSONL": {
    title: "JSON, JSONC und JSONL",
    description: "JSONFile lädt und speichert reines JSON, JSON mit Kommentaren und JSON Lines, wählt den Modus anhand der Dateiendung und kann die Daten validieren, formatieren und abfragen. Der Skripteditor hebt alle drei Formate hervor.",
  },
  "Big Numbers": {
    title: "Große Zahlen",
    description: "BlaziumBigNum speichert Zahlen weit über den Bereich eines Float hinaus, mit Arithmetik, Vergleichen und wissenschaftlicher Formatierung wie 1.5e300. Gemacht für Idle- und Incremental-Spiele, in denen Zahlen immer weiter wachsen.",
  },
  "OpenSSL TLS": {
    title: "OpenSSL TLS",
    description: "Nutze OpenSSL statt mbedTLS für HTTPS, sichere WebSockets, DTLS und die Klasse Crypto. Deine Skripte behalten dieselbe API, und OpenSSL erledigt die Arbeit darunter.",
  },
  "JWT Tokens": {
    title: "JWT-Tokens",
    description: "Erstelle, signiere, dekodiere und prüfe JSON Web Tokens aus GDScript, mit HS256- und RS256-Signaturen. Nützlich für Spielserver, Kontosysteme und alles, was prüfen muss, wer eine Anfrage geschickt hat.",
  },
  "Navmesh Export for Servers": {
    title: "Navmesh-Export für Server",
    description: "Exportiere 2D- und 3D-Navigationsnetze aus dem Editor als einfache Daten, damit ein Spielserver in einer anderen Sprache auf demselben Netz Wege findet wie der Client.",
  },
  "Screensaver, Wallpaper and Autorun": {
    title: "Bildschirmschoner, Hintergrund und Autorun",
    description: "Drei Windows-Exportziele: ein .scr-Bildschirmschoner mit Einstellungs- und Entsperrszenen, ein Live-Hintergrund, der hinter den Desktopsymbolen läuft, und eine autorun.inf für Discs und USB-Sticks.",
  },
  "Interactive DVD": {
    title: "Interaktive DVD",
    description: "Gestalte DVD-Menüs, Schaltflächen und Kapitel als Szenen und exportiere ein DVD-Video-Abbild, das DVD-Player abspielen können. Teste die Navigation im Editor, bevor du eine Disc brennst.",
  },
  "Web Game Portals": {
    title: "Webspiel-Portale",
    description: "Eine GDScript-API für die SDKs von Poki, CrazyGames, GameDistribution, Newgrounds, YouTube, TikTok, Telegram, WeChat und weiteren Webportalen: Werbung, Spielereignisse und Portalzustand. Aufrufe sind außerhalb des Portals sicher, Tests am Desktop brauchen also keinen Sondercode.",
  },
  "Discord Activities and YouTube Playables": {
    title: "Discord Activities und YouTube Playables",
    description: "Exportziele und SDK-Anbindungen für Spiele, die in Discord als Activity oder auf YouTube als Playable laufen, einschließlich der Aufrufe für Pause und Fortsetzen, Speicherdaten, Punktestand und Sprache, die jede Plattform erwartet.",
  },
  "Blazium Games SDK": {
    title: "Blazium Games SDK",
    description: "Verbindet dein Spiel mit der Plattform Blazium Games: Anmeldung, Lobbys, Chat, Statistiken, Erfolge und Gegenstandsübertragungen. Dasselbe Singleton funktioniert im Editor, in exportierten Builds und im Blazium-Games-Launcher.",
  },
  "Anticheat": {
    title: "Anticheat",
    description: "Lädt signierte Anticheat-Laufzeiten, die neben deinem Spiel ausgeliefert werden, transportiert ihre Pakete über deinen eigenen Netzcode und gibt deinem Server einen Ops-Kanal für Verwarnungen, Stummschaltungen, Zuschauen und Kicks.",
  },
  "Build Watermarking": {
    title: "Wasserzeichen für Builds",
    description: "Markiert deine exportierten Builds mit einer Identität und einem Urheberrechtsanspruch und durchsucht eine Datei später nach diesem Nachweis. Nützlich, wenn ein Spiel geleakt oder unter fremdem Namen erneut hochgeladen wird.",
  },
  "Blazium Hub": {
    title: "Blazium Hub",
    description: "Blazium Hub ist eine kostenlose Desktop-App für Windows und Linux. Installiere Editor-Versionen und wechsle zwischen ihnen, führe alle Projekte in einer Liste mit der Version, in der sie sich öffnen, starte mit Vorlagen, lies Engine-News und veröffentliche auf Blazium Games, mit Absturzberichten und Bug-Tickets im selben Fenster.",
  },
  "Multi-User Editing": {
    title: "Gemeinsames Bearbeiten",
    description: "Mehrere Personen können dasselbe Projekt gleichzeitig bearbeiten, und Geister-Cursor zeigen, wo die anderen gerade arbeiten. Jede Person tritt als Betrachter, Bearbeiter oder Admin bei, Sitzungen lassen sich mit einem Passwort schützen, und die Anmeldung kann signierte JWT-Tokens verwenden. Der Testlauf prüft Rollen, Token-Prüfungen, das Starten und Beenden einer Sitzung und das Editor-Dock.",
  },
  "Skills for AI Coding Assistants": {
    title: "Skills für KI-Coding-Assistenten",
    description: "Blazium Skills bringt Claude Code, Cursor, Codex und Grok bei, mit Blazium zu entwickeln: 113 getestete Skills in 7 Paketen, die nur APIs verwenden, die es auf der blazium_4.8-Linie wirklich gibt, mit einem Router, der nur die wenigen lädt, die eine Aufgabe braucht. Blazium Subagents ergänzt ein Spielestudio aus 51 Agenten. Kostenlos und unter MIT-Lizenz.",
  },
  "DDDBrowser Levels": {
    title: "DDDBrowser-Level",
    description: "Baue Level für DDDBrowser mit Nodes für Spawns, Portale, Volumen, Modelle, Text, Bilder, Audio und Luau-Skripte. Der Exporter prüft die Szene und schreibt scene.json mit OBJ-Meshes und Assets, und ein lokaler Vorschau-Server liefert das Ergebnis aus, damit du es im Browser ausprobieren kannst.",
  },
  "ENet over WebRTC": {
    title: "ENet über WebRTC",
    description: "Leite ENet-Multiplayer-Verkehr über WebRTC-Datenkanäle innerhalb einer Blazium-Lobby-Sitzung. Ein Signalisierungs-Client verbindet die Spieler über den Server blazium-signal, und blazium-turn ist der zugehörige Relay-Server.",
  },
  "Town SDK": {
    title: "Town SDK",
    description: "Ein Client, der dein Spiel über ENet mit einem TownServer verbindet. Die Testsuite deckt Anmeldung, Wechsel zwischen Regionen, Kämpfe, Admin-Befehle und das erneute Verbinden nach einem Verbindungsabbruch ab.",
  },
  "Warcry Voice Chat": {
    title: "Warcry-Sprachchat",
    description: "Ein Opus-Sprachchat-Client, der über ENet mit einem Warcry-Server spricht. Er übernimmt Anmeldung, Betreten und Verlassen von Kanälen, Stummschalten, Taubschalten und Push-to-Talk, eine Lautstärkeregelung und Live-Updates, wenn Leute kommen oder gehen. Die Audio-Busse für Aufnahme und Wiedergabe richtet er selbst ein.",
  },
} as const satisfies Record<FeatureTitle, { readonly title: string; readonly description: string }>;

export const featureLinkLabels = {
  "Read the article": "Artikel lesen",
  "MCP module tests": "Tests für das MCP-Modul",
  "GitHub Repo": "GitHub-Repository",
  "Autowork module tests": "Tests für das Autowork-Modul",
  "Remote Control module tests": "Tests für das Fernsteuerungsmodul",
  "Asset Tags module tests": "Tests für das Asset-Tags-Modul",
  "Semantic Search module tests": "Tests für das Modul Semantische Suche",
  "Tiled Importer module tests": "Tests für das Tiled-Importer-Modul",
  "GOAP module tests": "Tests für das GOAP-Modul",
  "Luau module tests": "Tests für das Luau-Modul",
  "SQLite tests": "SQLite-Tests",
  "CSV module tests": "Tests für das CSV-Modul",
  "INI module tests": "Tests für das INI-Modul",
  "DotENV module tests": "Tests für das DotENV-Modul",
  "GIF module tests": "Tests für das GIF-Modul",
  "ENet module tests": "Tests für das ENet-Modul",
  "HTTP server module tests": "Tests für das HTTP-Server-Modul",
  "RCON module tests": "Tests für das RCON-Modul",
  "Socket.IO module tests": "Tests für das Socket.IO-Modul",
  "IRC module tests": "Tests für das IRC-Modul",
  "OBS client module tests": "Tests für das OBS-Client-Modul",
  "Crowd Control module tests": "Tests für das Crowd-Control-Modul",
  "Twitch API module tests": "Tests für das Twitch-API-Modul",
  "Kick API module tests": "Tests für das Kick-API-Modul",
  "Steam module tests": "Tests für das Steam-Modul",
  "Discord module tests": "Tests für das Discord-Modul",
  "GDK module tests": "Tests für das GDK-Modul",
  "Crash Reporter module tests": "Tests für das Crash-Reporter-Modul",
  "Analytics module tests": "Tests für das Analytics-Modul",
  "Test project": "Testprojekt",
  "Learn more": "Mehr erfahren",
  "Multi-user editor module tests": "Tests für das Multi-User-Modul",
  "DDDBrowser module tests": "Tests für das DDDBrowser-Modul",
  "ENet over WebRTC module tests": "Tests für das ENet-über-WebRTC-Modul",
  "Town SDK module tests": "Tests für das Town-SDK-Modul",
  "Warcry module tests": "Tests für das Warcry-Modul",
} as const satisfies Record<FeatureLinkLabel, string>;
