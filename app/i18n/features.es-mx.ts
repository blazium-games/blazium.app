import { featuresList } from "~/data/features";

type FeatureCategory = keyof typeof featuresList;
type FeatureEntry = (typeof featuresList)[FeatureCategory][number];
type FeatureTitle = FeatureEntry["title"];
type LabelsOf<T> = T extends { readonly links: readonly { readonly label: infer L }[] }
  ? L extends string ? L : never
  : never;
type FeatureLinkLabel = LabelsOf<FeatureEntry>;

export const featureCategories = {
  "Developer Tools": "Herramientas de desarrollo",
  "Scripting Languages": "Lenguajes de scripting",
  "Physics Systems": "Sistemas de física",
  "Platform Support": "Plataformas compatibles",
  "Data Handling": "Manejo de datos",
  "Networking Modules": "Módulos de red",
  "Streaming Tools": "Herramientas de transmisión",
  "Platform SDKs": "SDK de plataformas",
  "Analytics Systems": "Sistemas de analítica",
  "AI in Games": "IA en los juegos",
  "Security": "Seguridad",
} as const satisfies Record<FeatureCategory, string>;

export const features = {
  "Visual Editor": {
    title: "Editor visual",
    description: "El editor visual completo ofrece un entorno de desarrollo integrado disponible en Linux, macOS y Windows. Incluye edición colaborativa multiusuario en tiempo real, para que varios desarrolladores puedan trabajar al mismo tiempo en el mismo proyecto, además de protocolos de control remoto, integración con un servidor MCP para agentes de IA con cientos de herramientas, y la posibilidad de ejecutar el editor completo en modo VR.",
  },
  "MCP Integration": {
    title: "Integración con MCP",
    description: "El módulo nativo JustAMCP incorpora un servidor completo de Model Context Protocol (MCP) directamente en el editor de Blazium. Los agentes de IA tienen acceso a hasta 308 herramientas especializadas para inspeccionar y modificar escenas, scripts, recursos, shaders, tilemaps, temas, documentación y más. El transporte HTTP por streaming, el soporte de tareas asíncronas, la paginación, los endpoints de tiempo de ejecución y la integración profunda con la API del editor permiten automatizar el proyecto con IA de forma fluida, sin puentes externos.",
  },
  "Blazium CLI": {
    title: "Blazium CLI",
    description: "La Blazium CLI oficial es una compañera de línea de comandos muy capaz para instalar y administrar editores en los canales de lanzamiento, prelanzamiento y nocturno, registrar proyectos locales, actualizarse sola y controlar a fondo y a distancia las instancias del editor que están en ejecución. Es compatible con enlaces profundos (blazium://), la instalación de plantillas, la ejecución de pruebas de Autowork, la evaluación de GDScript y Lua, la revisión de registros, el control del depurador y la selección de instancias, y es ideal para la automatización, los flujos de CI y los flujos de trabajo sin interfaz gráfica.",
  },
  "Autowork Framework": {
    title: "Framework de Autowork",
    description: "Autowork es un framework de pruebas nativo, integrado a fondo en el motor, para pruebas unitarias, de integración, de simulación y de regresión, rápidas y confiables. Escribe pruebas automatizadas para los sistemas de jugabilidad, los flujos de validación y la verificación del proyecto directamente dentro de Blazium, sin herramientas externas, y así cuidas la calidad de forma continua durante todo el desarrollo.",
  },
  "Remote Control": {
    title: "Control remoto",
    description: "Controla a distancia el motor o el editor en ejecución con Blazium CLI y protocolos de control remoto personalizados. Es ideal para la automatización, los servidores sin interfaz gráfica, los flujos de integración continua y las sesiones de depuración en vivo, y les da a los desarrolladores formas potentes de interactuar con los proyectos desde scripts externos o computadoras remotas, con comandos que reconocen cada instancia.",
  },
  "Asset Tags": {
    title: "Etiquetas de assets",
    description: "Un sistema nativo de etiquetado jerárquico de assets, con un registro completo, un motor de consultas, una capa de persistencia, una pila de deshacer y rehacer, y soporte de archivos sidecar. Organiza, filtra y haz búsquedas inversas de los assets por etiquetas y jerarquías personalizadas, directamente dentro del editor y en tiempo de ejecución, para habilitar flujos potentes de gestión de assets, organización automática e integración con la búsqueda semántica.",
  },
  "Semantic Search": {
    title: "Búsqueda semántica",
    description: "Una búsqueda semántica y léxica avanzada para los assets del proyecto, con embeddings, ranking BM25, fusión de rankings, workers asíncronos y un puente hacia el sistema de etiquetas de assets. Encuentra assets por su significado, no por una coincidencia exacta del nombre del archivo, con soporte para búsqueda híbrida, filtros e índices persistentes que aceleran la navegación y el descubrimiento en proyectos grandes.",
  },
  "Tiled Importer": {
    title: "Importador de Tiled",
    description: "Importa con facilidad los mapas creados con el popular editor de mapas Tiled. Lleva los flujos externos de diseño de niveles a los proyectos de Blazium, con soporte para tilemaps, capas, objetos y propiedades, y agiliza la transición de Tiled a los sistemas 2D del motor.",
  },
  "GOAP System": {
    title: "Sistema GOAP",
    description: "El módulo nativo de Goal-Oriented Action Planning permite que los NPC y los agentes elijan acciones de forma dinámica según el estado del mundo, en lugar de máquinas de estados rígidas. Crea comportamientos de IA más inteligentes y flexibles, con planificación que puedes inspeccionar, objetivos dinámicos y una integración fluida con los sistemas de escenas y de scripting.",
  },
  "GDScript": {
    title: "GDScript",
    description: "Blazium es totalmente compatible con GDScript, el lenguaje de scripting de alto nivel inspirado en Python y muy integrado con el motor. Escribe la lógica del juego de forma rápida y natural, con tipado estático opcional, características potentes del lenguaje, funciones de primera clase y acceso directo a nodos, señales y recursos. Es ideal para el prototipado rápido y para el código de producción, con excelentes herramientas en el editor y un gran rendimiento.",
  },
  "C#": {
    title: "C#",
    description: "Aprovecha el soporte completo y de primera clase de C# y .NET para lógica de juego de alto rendimiento, bibliotecas conocidas y herramientas avanzadas. Disfruta de los operadores swizzle, el soporte de VSCodium y las compilaciones multiplataforma, incluyendo Android. Es perfecto para los equipos que vienen de Unity u otros ecosistemas de C#, sin perder la integración profunda con el motor ni la compatibilidad con GDExtension.",
  },
  "Luau (Experimental)": {
    title: "Luau (experimental)",
    description: "El soporte experimental de scripting en Luau permite código de alto rendimiento basado en Lua para redes, lógica de servidor y sistemas programables. Pensado para los futuros servidores de juego programables, este módulo permite a los desarrolladores escribir el código de redes y de backend directamente dentro del motor, y se mantiene totalmente experimental y en mejora activa.",
  },
  "Godot Physics": {
    title: "Física de Godot",
    description: "Los motores de física clásicos de Godot, tanto en 2D como en 3D, siguen completamente disponibles y optimizados. Ofrecen una simulación confiable de cuerpos rígidos, cuerpos blandos, personajes y vehículos, con amplias opciones de configuración, articulaciones y manejo de colisiones, y se integran de forma fluida con el sistema de escenas y con los lenguajes de scripting.",
  },
  "Jolt Physics": {
    title: "Física de Jolt",
    description: "Jolt Physics, de alto rendimiento, está integrado como una alternativa moderna para la simulación 3D. Ofrece una física excelente de cuerpos rígidos, cuerpos blandos y vehículos, con una escalabilidad y un determinismo superiores, y admite funciones avanzadas como la interpolación de la física, el avance manual de los pasos y las articulaciones inactivas, para mecánicas de juego creativas.",
  },
  "Multi Platform Export": {
    title: "Exportación multiplataforma",
    description: "Exporta tus proyectos con un clic a una gama amplia y completa de plataformas, entre ellas Windows, macOS, Linux, Android, iOS, web (HTML5) y consolas, a través de la cadena de herramientas de Blazium. El soporte adicional se extiende a sistemas clásicos, como PS1 y PS2, mediante cadenas de herramientas personalizadas, además de Discord Embedded Apps, YouTube Playables y más, todo desde un solo proyecto.",
  },
  "Blazium Toolchain": {
    title: "Cadena de herramientas de Blazium",
    description: "La cadena de herramientas oficial de Blazium es una CLI dedicada que obtiene los compiladores de consola, los guarda en un caché local y genera productos para PS1, PS2, N64 e Interactive DVD. Admite perfiles de configuración (compile, dev, iso/rom), stubs del entorno de ejecución invitado, proyectos de ejemplo, masterizado de ISO/ROM, ejecución en emuladores y modos sin conexión. Los compiladores y los SDK se descargan bajo demanda, mientras que el editor con licencia MIT solo lanza el binario, lo que permite exportaciones reales a consolas clásicas y a Interactive DVD desde los proyectos modernos de Blazium.",
  },
  "SQLite Support": {
    title: "Soporte de SQLite",
    description: "El módulo de primera parte de SQLite3 ofrece capacidades completas de base de datos, con nodos dedicados, recursos, herramientas de respaldo, manejo de BLOB y soporte de consultas avanzadas. Es ideal para el almacenamiento local, los sistemas de guardado, los datos de juego estructurados y las aplicaciones que priorizan funcionar sin conexión, con mejoras de rendimiento y de confiabilidad en los lanzamientos recientes.",
  },
  "CSV Handling": {
    title: "Manejo de CSV",
    description: "El módulo DotCSV ofrece una lectura y escritura de CSV ligera y flexible, directamente dentro del motor. Es perfecto para tablas de datos de juego, exportaciones de configuración, importaciones de hojas de cálculo, localización más allá de las traducciones simples y cualquier flujo de datos de texto estructurado, con preajustes de importación ampliados.",
  },
  "INI Configuration": {
    title: "Configuración INI",
    description: "DotINI permite leer y escribir de forma intuitiva archivos de configuración al estilo INI, con verificación de tipos personalizada. Administra de forma ordenada los ajustes, los datos estructurados y las opciones del proyecto, y mantén la configuración separada del código para facilitar el despliegue y los ajustes específicos de cada entorno.",
  },
  "DotENV Support": {
    title: "Soporte de DotENV",
    description: "DotENV carga variables de entorno y secretos desde archivos .env colocados junto al ejecutable. Mantén la configuración sensible fuera del control de versiones, admite distintos entornos de despliegue y simplifica el manejo de secretos en servidores y backends multijugador, sin dejar los valores escritos en el código.",
  },
  "GIF Support": {
    title: "Soporte de GIF",
    description: "La carga y el manejo de GIF integrados permiten incorporar sin complicaciones los assets de GIF animados a tus proyectos. Úsalos en elementos de la interfaz, efectos de partículas, cinemáticas o cualquier contenido visual que se beneficie de secuencias ligeras de imágenes animadas, sin dependencias externas.",
  },
  "ENet Networking": {
    title: "Redes con ENet",
    description: "Una implementación flexible de ENet de bajo nivel funciona en paralelo a la API multijugador estándar de alto nivel. Crea hosts personalizados, administra los peers y maneja la comunicación a nivel de paquete con control total, lo que la hace ideal para conectarte a servidores ENet de terceros o para construir arquitecturas de red especializadas.",
  },
  "HTTP Server": {
    title: "Servidor HTTP",
    description: "Un módulo completo de servidor HTTP admite API REST, la entrega de archivos estáticos y Server-Sent Events. Aloja servicios de backend, sirve assets del juego o crea endpoints web interactivos directamente desde tu proyecto de Blazium, para herramientas, backends multijugador o servidores embebidos.",
  },
  "RCON Protocol": {
    title: "Protocolo RCON",
    description: "El soporte completo de cliente y servidor RCON implementa el protocolo estándar Source RCON. Autentica, ejecuta comandos remotos y recibe respuestas de varios paquetes, para la administración remota de servidores dedicados o de consolas dentro del juego, con rendimiento nativo y una integración profunda con el motor.",
  },
  "Socket.IO Client": {
    title: "Cliente de Socket.IO",
    description: "El cliente nativo de Socket.IO permite la comunicación bidireccional en tiempo real con cualquier servidor compatible con Socket.IO. El soporte de namespaces, salas, eventos, confirmaciones, reconexión automática y datos JSON lo hace perfecto para el chat, el multijugador en vivo o los servicios web interactivos.",
  },
  "IRC Client": {
    title: "Cliente de IRC",
    description: "Un cliente de IRC completo, con wrapper de Node, es compatible con RFC 1459/2812, las extensiones IRCv3, SSL/TLS, SASL y las transferencias DCC. Integra el chat en tiempo real, las funciones de comunidad o la funcionalidad de bot directamente en los juegos, con sondeo automático y manejo de eventos basado en señales.",
  },
  "OBS Client": {
    title: "Cliente de OBS",
    description: "Controla OBS Studio directamente desde los proyectos de Blazium. Cambia de escena, inicia y detén grabaciones o transmisiones, administra las fuentes y reacciona a los eventos de OBS, para una integración estrecha entre la lógica del juego y los flujos de producción de las transmisiones.",
  },
  "Crowd Control": {
    title: "Crowd Control",
    description: "La integración nativa con Crowd Control permite a los streamers dejar que los espectadores disparen efectos dentro del juego en tiempo real. Define efectos personalizados con parámetros, organízalos en paquetes del juego y maneja la comunicación por HTTP y WebSocket, para experiencias interactivas de transmisión en vivo que involucran a la audiencia de forma directa.",
  },
  "Twitch API": {
    title: "API de Twitch",
    description: "El acceso nativo y completo a la Twitch Helix API permite solicitudes autenticadas de datos de la transmisión, integración con el chat, información de seguidores y de suscriptores, y más. Crea overlays, sistemas de recompensas, disparadores de eventos en vivo y funciones de comunidad, sin SDK externos ni wrappers de HTTP complejos.",
  },
  "Kick API": {
    title: "API de Kick",
    description: "El soporte nativo de la API de Kick trae la integración con una plataforma moderna de transmisión para el chat, los datos del canal y las funciones interactivas. Amplía el alcance de tu audiencia más allá de las plataformas tradicionales, con soporte de primera clase para el ecosistema en crecimiento de Kick dentro de tus proyectos de Blazium.",
  },
  "Steamworks Support": {
    title: "Soporte de Steamworks",
    description: "El módulo de primera parte de Steam ofrece logros, estadísticas, inventario, tickets de la API web y autenticación de backend, después de que se eliminara el GodotSteam anterior. Integra las funciones de Steam de forma nativa para los lanzamientos de PC, con las piezas que la mayoría de los juegos necesitan desde el primer día y sin dependencias externas.",
  },
  "Discord Integration": {
    title: "Integración con Discord",
    description: "El soporte nativo de Discord Social SDK y de Embedded App permite la presencia enriquecida, las funciones sociales y publicar juegos como Discord Activities. El nodo DiscordEmbeddedAppClient se encarga de detectar el entorno y de integrar los servicios de forma fluida, para un despliegue en Discord sin esfuerzo.",
  },
  "Microsoft GDK": {
    title: "Microsoft GDK",
    description: "La integración completa de Microsoft Game Development Kit incluye Xbox Services (XSAPI) para logros, presencia, tablas de clasificación y multijugador, además de herramientas dedicadas de exportación a Xbox, el empaquetado de MicrosoftGame.config y complementos del editor para publicar títulos de PC y Xbox desde Blazium.",
  },
  "Crash Reporting": {
    title: "Reportes de fallos",
    description: "El singleton nativo CrashReporter usa Breakpad para generar minidumps cuando ocurre un fallo, con soporte para la subida por HTTP dentro del motor, el arranque del reporter en sidecar, la gestión de reportes pendientes y flujos de trabajo que respetan el consentimiento. La identidad se comparte con Analytics, y los modos de subida incluyen Disabled, In-Engine, Sidecar o Both, para un manejo flexible de los fallos en producción.",
  },
  "General Analytics": {
    title: "Analítica general",
    description: "El singleton de Analytics, de participación voluntaria, encola eventos JSON con el contexto automático de editor o de juego y, de forma opcional, los envía con POST a un endpoint de ingesta configurable. Admite la gestión del consentimiento, los modos anónimos o identificados, la identificación de usuarios, propiedades personalizadas, el seguimiento de sesiones y una cola en disco con señales de vaciado, para recolectar la telemetría de forma confiable.",
  },
  "POGR Integration": {
    title: "Integración con POGR",
    description: "El nodo nativo POGRClient simplifica la integración con la plataforma de analítica POGR. Envía eventos y recibe información útil de forma eficiente, para la participación de los jugadores, el análisis de retención y las decisiones de diseño basadas en datos, con una configuración mínima.",
  },
  "Agent Client Protocol": {
    title: "Agent Client Protocol",
    description: "El módulo JustAACP ejecuta agentes de programación con IA, como Claude Code, dentro del editor mediante el Agent Client Protocol. El agente ve tu proyecto, propone cambios que puedes revisar y pregunta antes de tocar archivos.",
  },
  "ColdStorage Version Control": {
    title: "Control de versiones ColdStorage",
    description: "Un proveedor de control de versiones para el panel VCS del editor, basado en ColdStorage. Preparar cambios, commits, diferencias, historial, ramas y remotos funcionan desde Blazium, y el proveedor sigue respondiendo cuando el servidor está desconectado.",
  },
  "TrenchBroom Levels": {
    title: "Niveles de TrenchBroom",
    description: "Crea niveles en TrenchBroom, J.A.C.K. o NetRadiant Custom y llévalos a Blazium. El módulo genera definiciones de entidades FGD y configuraciones de juego a partir de tu proyecto, y lee archivos .map, paletas y texturas WAD.",
  },
  "AI Context": {
    title: "Contexto de IA",
    description: "Arma en cada turno el prompt de una IA del juego con el prompt de sistema, el estado actual del juego, los recuerdos del personaje y la conversación reciente, recortado al presupuesto de tokens que definas. También puede registrar cada intercambio en JSONL para revisarlo o entrenar.",
  },
  "AI Controller": {
    title: "Controlador de IA",
    description: "Permite que un jugador de IA actúe en tu juego mediante acciones que declaras con esquemas JSON. El módulo valida cada elección antes de que tu código la ejecute, habla la Neuro Game API por WebSocket e incluye un backend aleatorio para pruebas.",
  },
  "Local Language Models": {
    title: "Modelos de lenguaje locales",
    description: "Ejecuta modelos de lenguaje GGUF en la computadora del jugador con llama.cpp, sin servidor ni clave de API. Genera texto, mantén una sesión de chat o convierte texto en embeddings para búsquedas. Un plugin de exportación incluye el runtime con tu juego.",
  },
  "Speech Recognition and Voice": {
    title: "Reconocimiento y síntesis de voz",
    description: "Voz a texto, texto a voz y detección de actividad de voz en el dispositivo del jugador, con sherpa-onnx. Admite modelos Whisper, transducer y SenseVoice para el reconocimiento, y Silero para detectar cuándo alguien habla.",
  },
  "JSON, JSONC and JSONL": {
    title: "JSON, JSONC y JSONL",
    description: "JSONFile carga y guarda JSON normal, JSON con comentarios y JSON Lines, elige el modo según la extensión del archivo y puede validar, formatear y consultar los datos. El editor de scripts resalta los tres formatos.",
  },
  "Big Numbers": {
    title: "Números grandes",
    description: "BlaziumBigNum guarda números muy por encima del rango de un float, con aritmética, comparaciones y formato científico como 1.5e300. Hecho para juegos idle e incrementales donde los números no paran de crecer.",
  },
  "OpenSSL TLS": {
    title: "OpenSSL TLS",
    description: "Usa OpenSSL en lugar de mbedTLS para HTTPS, WebSockets seguros, DTLS y la clase Crypto. Tus scripts mantienen la misma API y OpenSSL hace el trabajo por debajo.",
  },
  "JWT Tokens": {
    title: "Tokens JWT",
    description: "Crea, firma, decodifica y verifica JSON Web Tokens desde GDScript, con firmas HS256 y RS256. Útil para servidores de juego, sistemas de cuentas y cualquier cosa que deba comprobar quién envió una solicitud.",
  },
  "Navmesh Export for Servers": {
    title: "Exportación de navmesh para servidores",
    description: "Exporta mallas de navegación 2D y 3D desde el editor como datos simples, para que un servidor de juego escrito en otro lenguaje calcule rutas sobre la misma malla que el cliente.",
  },
  "Screensaver, Wallpaper and Autorun": {
    title: "Protector de pantalla, fondo y autorun",
    description: "Tres destinos de exportación para Windows: un protector de pantalla .scr con escenas de ajustes y desbloqueo, un fondo animado que corre detrás de los íconos del escritorio y un autorun.inf para discos y memorias USB.",
  },
  "Interactive DVD": {
    title: "DVD interactivo",
    description: "Diseña menús, botones y capítulos de DVD como escenas y exporta una imagen DVD-Video que pueden reproducir los reproductores de salón. Prueba la navegación en el editor antes de grabar un disco.",
  },
  "Web Game Portals": {
    title: "Portales de juegos web",
    description: "Una sola API de GDScript para los SDK de Poki, CrazyGames, GameDistribution, Newgrounds, YouTube, TikTok, Telegram, WeChat y otros portales: anuncios, eventos de juego y estado del portal. Las llamadas son seguras fuera del portal, así que probar en escritorio no requiere código especial.",
  },
  "Discord Activities and YouTube Playables": {
    title: "Discord Activities y YouTube Playables",
    description: "Destinos de exportación y enlaces de SDK para juegos que corren dentro de Discord como Activity o en YouTube como Playable, incluidas las llamadas de pausa y reanudación, datos guardados, puntuación e idioma que espera cada plataforma.",
  },
  "Blazium Games SDK": {
    title: "SDK de Blazium Games",
    description: "Conecta tu juego con la plataforma Blazium Games: inicio de sesión, salas, chat, estadísticas, logros y transferencias de objetos. El mismo singleton funciona en el editor, en las compilaciones exportadas y dentro del launcher de Blazium Games.",
  },
  "Anticheat": {
    title: "Anticheat",
    description: "Carga runtimes anticheat firmados que se distribuyen junto a tu juego, lleva sus paquetes por tu propio código de red y da a tu servidor un canal de operaciones para advertencias, silencios, modo espectador y expulsiones.",
  },
  "Build Watermarking": {
    title: "Marcado de compilaciones",
    description: "Marca tus compilaciones exportadas con una identidad y una reclamación de derechos de autor, y luego analiza un archivo para encontrar esa prueba. Útil cuando un juego se filtra o se vuelve a subir con el nombre de otra persona.",
  },
  "Blazium Hub": {
    title: "Blazium Hub",
    description: "Blazium Hub es una aplicación de escritorio gratuita para Windows y Linux. Instala versiones del editor y cambia entre ellas, ten todos tus proyectos en una lista con la versión con la que se abren, empieza desde plantillas, lee las noticias del motor y publica en Blazium Games, con informes de fallos y tickets de errores en la misma ventana.",
  },
  "Multi-User Editing": {
    title: "Edición multiusuario",
    description: "Varias personas pueden editar el mismo proyecto a la vez, y unos cursores fantasma muestran dónde trabajan los demás. Cada persona entra como lector, editor o administrador, las sesiones pueden protegerse con contraseña y el acceso puede usar tokens JWT firmados. La prueba cubre los roles, la comprobación de tokens, iniciar y detener una sesión y el panel del editor.",
  },
  "Skills for AI Coding Assistants": {
    title: "Skills para asistentes de código con IA",
    description: "Blazium Skills enseña a Claude Code, Cursor, Codex y Grok a crear con Blazium: 113 skills probadas en 7 paquetes que usan las API que existen de verdad en la línea blazium_4.8, con un router que carga solo las pocas que necesita cada tarea. Blazium Subagents añade un estudio de juegos de 51 agentes. Gratis y con licencia MIT.",
  },
  "DDDBrowser Levels": {
    title: "Niveles de DDDBrowser",
    description: "Crea niveles para DDDBrowser con nodos para puntos de aparición, portales, volúmenes, modelos, textos, imágenes, audio y scripts de Luau. El exportador revisa la escena y genera scene.json con mallas OBJ y recursos, y un servidor de vista previa local sirve el resultado para probarlo en el navegador.",
  },
  "ENet over WebRTC": {
    title: "ENet sobre WebRTC",
    description: "Envía el tráfico multijugador de ENet por canales de datos WebRTC dentro de una sesión de lobby de Blazium. Un cliente de señalización conecta a los jugadores a través del servidor blazium-signal, y blazium-turn es el servidor de retransmisión que lo acompaña.",
  },
  "Town SDK": {
    title: "Town SDK",
    description: "Un cliente que conecta tu juego a un TownServer mediante ENet. Las pruebas cubren el inicio de sesión, el paso entre regiones, los combates, los comandos de administración y la reconexión tras un corte.",
  },
  "Warcry Voice Chat": {
    title: "Chat de voz Warcry",
    description: "Un cliente de chat de voz Opus que habla con un servidor Warcry mediante ENet. Gestiona el inicio de sesión, entrar y salir de canales, silenciar, ensordecer y pulsar para hablar, el volumen y las actualizaciones en directo cuando alguien entra o sale. Configura por ti los buses de audio de captura y reproducción.",
  },
} as const satisfies Record<FeatureTitle, { readonly title: string; readonly description: string }>;

export const featureLinkLabels = {
  "Read the article": "Leer el artículo",
  "MCP module tests": "Pruebas del módulo MCP",
  "GitHub Repo": "Repositorio de GitHub",
  "Autowork module tests": "Pruebas del módulo Autowork",
  "Remote Control module tests": "Pruebas del módulo de control remoto",
  "Asset Tags module tests": "Pruebas del módulo de etiquetas de assets",
  "Semantic Search module tests": "Pruebas del módulo de búsqueda semántica",
  "Tiled Importer module tests": "Pruebas del módulo importador de Tiled",
  "GOAP module tests": "Pruebas del módulo GOAP",
  "Luau module tests": "Pruebas del módulo Luau",
  "SQLite tests": "Pruebas de SQLite",
  "CSV module tests": "Pruebas del módulo CSV",
  "INI module tests": "Pruebas del módulo INI",
  "DotENV module tests": "Pruebas del módulo DotENV",
  "GIF module tests": "Pruebas del módulo GIF",
  "ENet module tests": "Pruebas del módulo ENet",
  "HTTP server module tests": "Pruebas del módulo de servidor HTTP",
  "RCON module tests": "Pruebas del módulo RCON",
  "Socket.IO module tests": "Pruebas del módulo Socket.IO",
  "IRC module tests": "Pruebas del módulo IRC",
  "OBS client module tests": "Pruebas del módulo cliente de OBS",
  "Crowd Control module tests": "Pruebas del módulo Crowd Control",
  "Twitch API module tests": "Pruebas del módulo de la API de Twitch",
  "Kick API module tests": "Pruebas del módulo de la API de Kick",
  "Steam module tests": "Pruebas del módulo Steam",
  "Discord module tests": "Pruebas del módulo Discord",
  "GDK module tests": "Pruebas del módulo GDK",
  "Crash Reporter module tests": "Pruebas del módulo de reportes de fallos",
  "Analytics module tests": "Pruebas del módulo de analítica",
  "Test project": "Proyecto de pruebas",
  "Learn more": "Más información",
  "Multi-user editor module tests": "Pruebas del módulo multiusuario",
  "DDDBrowser module tests": "Pruebas del módulo DDDBrowser",
  "ENet over WebRTC module tests": "Pruebas del módulo ENet sobre WebRTC",
  "Town SDK module tests": "Pruebas del módulo Town SDK",
  "Warcry module tests": "Pruebas del módulo Warcry",
} as const satisfies Record<FeatureLinkLabel, string>;
