import { featuresList } from "~/data/features";

type FeatureCategory = keyof typeof featuresList;
type FeatureEntry = (typeof featuresList)[FeatureCategory][number];
type FeatureTitle = FeatureEntry["title"];
type LabelsOf<T> = T extends { readonly links: readonly { readonly label: infer L }[] }
  ? L extends string ? L : never
  : never;
type FeatureLinkLabel = LabelsOf<FeatureEntry>;

export const featureCategories = {
  "Developer Tools": "Outils de développement",
  "Scripting Languages": "Langages de script",
  "Physics Systems": "Systèmes de physique",
  "Platform Support": "Plateformes prises en charge",
  "Data Handling": "Traitement des données",
  "Networking Modules": "Modules réseau",
  "Streaming Tools": "Outils de streaming",
  "Platform SDKs": "SDK de plateformes",
  "Analytics Systems": "Systèmes d'analytique",
  "AI in Games": "IA dans les jeux",
  "Security": "Sécurité",
} as const satisfies Record<FeatureCategory, string>;

export const features = {
  "Visual Editor": {
    title: "Éditeur visuel",
    description: "L'éditeur visuel, riche en fonctions, fournit un environnement de développement intégré disponible sur Linux, macOS et Windows. Il comprend l'édition collaborative multi-utilisateur en temps réel, afin que plusieurs développeurs puissent travailler simultanément sur le même projet, des protocoles de contrôle à distance, l'intégration d'un serveur MCP pour des agents d'IA disposant de centaines d'outils, ainsi que la possibilité d'exécuter l'éditeur complet en mode VR.",
  },
  "MCP Integration": {
    title: "Intégration MCP",
    description: "Le module natif JustAMCP intègre un serveur Model Context Protocol (MCP) complet directement dans l'éditeur Blazium. Les agents d'IA obtiennent l'accès à un maximum de 308 outils spécialisés pour inspecter et modifier les scènes, les scripts, les ressources, les shaders, les tilemaps, les thèmes, la documentation et plus encore. Le transport Streamable HTTP, la prise en charge des tâches asynchrones, la pagination, les points de terminaison d'exécution et l'intégration profonde à l'API de l'éditeur permettent une automatisation fluide des projets par l'IA, sans passerelle externe.",
  },
  "Blazium CLI": {
    title: "Blazium CLI",
    description: "Blazium CLI, l'outil officiel, est un compagnon en ligne de commande puissant : il installe et gère les éditeurs sur les canaux stable, préversion et nocturne, enregistre les projets locaux, se met à jour tout seul et contrôle en profondeur, à distance, les instances d'éditeur en cours d'exécution. Il prend en charge les liens profonds (blazium://), l'installation de modèles, l'exécution des tests Autowork, l'évaluation de GDScript et de Lua, l'inspection des journaux, le contrôle du débogueur et la sélection d'instance, ce qui le rend idéal pour l'automatisation, les pipelines CI et les flux de travail sans interface.",
  },
  "Autowork Framework": {
    title: "Framework Autowork",
    description: "Autowork est un framework de tests natif, profondément intégré au moteur, pour des tests unitaires, d'intégration, de simulation et de régression à la fois rapides et fiables. Écrivez des tests automatisés pour les systèmes de jeu, les flux de validation et la vérification du projet directement dans Blazium, sans outils externes, et assurez ainsi la qualité en continu pendant tout le développement.",
  },
  "Remote Control": {
    title: "Contrôle à distance",
    description: "Contrôlez à distance le moteur ou l'éditeur en cours d'exécution grâce à Blazium CLI et à des protocoles de contrôle à distance personnalisés. Idéal pour l'automatisation, les serveurs sans interface, les pipelines d'intégration continue et les sessions de débogage en direct, il offre aux développeurs des moyens puissants d'interagir avec les projets depuis des scripts externes ou des machines distantes, avec des commandes qui tiennent compte de l'instance.",
  },
  "Asset Tags": {
    title: "Tags d'assets",
    description: "Système natif d'étiquetage hiérarchique des assets, avec un registre complet, un moteur de requêtes, une couche de persistance, une pile d'annulation et de rétablissement, et la prise en charge des fichiers auxiliaires (sidecar). Organisez, filtrez et recherchez en sens inverse les assets selon des tags personnalisés et des hiérarchies, directement dans l'éditeur et à l'exécution, pour des flux de gestion d'assets puissants, une organisation automatisée et l'intégration à la recherche sémantique.",
  },
  "Semantic Search": {
    title: "Recherche sémantique",
    description: "Recherche sémantique et lexicale avancée des assets du projet, à l'aide de plongements, du classement BM25, de la fusion de rangs, de processus asynchrones et d'une passerelle vers le système de tags d'assets. Trouvez des assets d'après leur sens plutôt que par le nom de fichier exact, avec la recherche hybride, des filtres et des index persistants qui accélèrent la navigation et la découverte dans les grands projets.",
  },
  "Tiled Importer": {
    title: "Importateur Tiled",
    description: "Importez facilement les cartes créées avec Tiled, le célèbre éditeur de cartes. Faites entrer dans vos projets Blazium les flux externes de conception de niveaux, avec la prise en charge des tilemaps, des calques, des objets et des propriétés, afin de fluidifier le passage de Tiled aux systèmes 2D du moteur.",
  },
  "GOAP System": {
    title: "Système GOAP",
    description: "Le module natif de Goal-Oriented Action Planning permet aux PNJ et aux agents de choisir leurs actions dynamiquement, d'après l'état du monde, plutôt qu'avec des machines à états rigides. Construisez des comportements d'IA plus intelligents et plus souples, avec une planification que vous pouvez inspecter, des objectifs dynamiques et une intégration naturelle aux systèmes de scènes et de script.",
  },
  "GDScript": {
    title: "GDScript",
    description: "Blazium prend entièrement en charge GDScript, le langage de script de haut niveau inspiré de Python et étroitement intégré au moteur. Écrivez la logique de jeu rapidement et naturellement, avec un typage statique facultatif, des fonctionnalités de langage puissantes, des fonctions de première classe et un accès direct aux nœuds, aux signaux et aux ressources. Idéal pour le prototypage rapide comme pour le code de production, avec un excellent outillage dans l'éditeur et d'excellentes performances.",
  },
  "C#": {
    title: "C#",
    description: "Tirez parti d'une prise en charge complète et de premier ordre de C# et de .NET, pour une logique de jeu très performante, des bibliothèques familières et un outillage avancé. Profitez des opérateurs swizzle, de la prise en charge de VSCodium et de compilations multiplateformes, y compris Android. Parfait pour les équipes venues d'Unity ou d'autres écosystèmes C#, tout en conservant une intégration profonde au moteur et la compatibilité GDExtension.",
  },
  "Luau (Experimental)": {
    title: "Luau (expérimental)",
    description: "La prise en charge expérimentale de Luau permet d'écrire du code performant, fondé sur Lua, pour le réseau, la logique serveur et les systèmes scriptables. Pensé pour de futurs serveurs de jeu scriptables, ce module permet aux développeurs d'écrire le code réseau et le code back-end directement dans le moteur, tout en restant pleinement expérimental et en faisant l'objet d'améliorations actives.",
  },
  "Godot Physics": {
    title: "Godot Physics",
    description: "Les moteurs physiques classiques de Godot, en 2D comme en 3D, restent pleinement disponibles et optimisés. Ils offrent une simulation fiable des corps rigides, des corps souples, des personnages et des véhicules, avec un large choix d'options de configuration, des joints et une gestion des collisions, le tout intégré naturellement au système de scènes et aux langages de script.",
  },
  "Jolt Physics": {
    title: "Jolt Physics",
    description: "Jolt Physics, haute performance, est intégré comme alternative moderne pour la simulation 3D. Il fournit une excellente physique des corps rigides, des corps souples et des véhicules, avec une montée en charge et un déterminisme supérieurs, et prend en charge des fonctions avancées comme l'interpolation de la physique, le pas manuel de simulation et les joints inactifs, au service de mécaniques de jeu créatives.",
  },
  "Multi Platform Export": {
    title: "Export multiplateforme",
    description: "Exportez vos projets en un clic vers un large éventail de plateformes, dont Windows, macOS, Linux, Android, iOS, le web (HTML5) et les consoles via la chaîne d'outils Blazium. La prise en charge va aussi jusqu'aux systèmes anciens, comme la PS1 et la PS2, grâce à des chaînes d'outils personnalisées, ainsi qu'aux Discord Embedded Apps, aux YouTube Playables et à d'autres cibles, le tout depuis un seul projet.",
  },
  "Blazium Toolchain": {
    title: "Chaîne d'outils Blazium",
    description: "La chaîne d'outils officielle Blazium est un outil en ligne de commande dédié, qui récupère les compilateurs de console dans un cache local et construit les produits pour la PS1, la PS2, la N64 et l'Interactive DVD. Elle prend en charge les profils de configuration (compile, dev, iso/rom), les stubs du runtime invité, les projets d'exemple, la finalisation des images ISO et ROM, l'exécution dans un émulateur et les modes hors ligne. Les compilateurs et les SDK sont téléchargés à la demande, tandis que l'éditeur sous licence MIT se contente de lancer le binaire, ce qui permet de véritables exports vers les consoles anciennes et vers l'Interactive DVD depuis des projets Blazium modernes.",
  },
  "SQLite Support": {
    title: "Prise en charge de SQLite",
    description: "Le module SQLite3 de première partie offre des fonctions complètes de base de données, avec des nœuds dédiés, des ressources, des outils de sauvegarde de la base, la gestion des BLOB et la prise en charge de requêtes avancées. Idéal pour le stockage local, les systèmes de sauvegarde de partie, les données de jeu structurées et les applications pensées d'abord pour le hors-ligne, avec des gains de performance et de fiabilité dans les versions récentes.",
  },
  "CSV Handling": {
    title: "Traitement CSV",
    description: "Le module DotCSV offre une lecture et une écriture CSV légères et souples, directement dans le moteur. Parfait pour les tables de données de jeu, les exports de configuration, les imports de feuilles de calcul, la localisation au-delà de la simple traduction et tout flux de texte structuré, avec des préréglages d'importation étendus.",
  },
  "INI Configuration": {
    title: "Configuration INI",
    description: "DotINI permet de lire et d'écrire intuitivement des fichiers de configuration de type INI, avec une vérification de types personnalisée. Gérez proprement les réglages, les données structurées et les options du projet, tout en gardant la configuration séparée du code, pour un déploiement plus simple et des ajustements propres à chaque environnement.",
  },
  "DotENV Support": {
    title: "Prise en charge de DotENV",
    description: "DotENV charge les variables d'environnement et les secrets depuis des fichiers .env placés à côté de l'exécutable. Gardez la configuration sensible hors du contrôle de version, prenez en charge différents environnements de déploiement et simplifiez la gestion des secrets pour les serveurs et les back-ends multijoueurs, sans écrire les valeurs en dur.",
  },
  "GIF Support": {
    title: "Prise en charge des GIF",
    description: "Le chargement et la gestion des GIF, intégrés au moteur, permettent d'incorporer sans friction des assets GIF animés à vos projets. Utilisez-les pour des éléments d'interface, des effets de particules, des cinématiques ou tout contenu visuel qui tire parti de séquences d'images animées légères, sans dépendances externes.",
  },
  "ENet Networking": {
    title: "Réseau ENet",
    description: "Une implémentation ENet souple, de bas niveau, fonctionne en parallèle de l'API multijoueur standard de haut niveau. Créez des hôtes personnalisés, gérez les pairs et traitez la communication au niveau des paquets avec un contrôle total, ce qui convient parfaitement pour se connecter à des serveurs ENet tiers ou pour bâtir des architectures réseau spécialisées.",
  },
  "HTTP Server": {
    title: "Serveur HTTP",
    description: "Un module de serveur HTTP complet prend en charge les API REST, la diffusion de fichiers statiques et les Server-Sent Events. Hébergez des services back-end, servez des assets de jeu ou créez des points de terminaison web interactifs directement depuis votre projet Blazium, pour des outils, des back-ends multijoueurs ou des serveurs intégrés.",
  },
  "RCON Protocol": {
    title: "Protocole RCON",
    description: "La prise en charge complète du client et du serveur RCON implémente le protocole Source RCON standard. Authentifiez-vous, exécutez des commandes à distance et recevez des réponses en plusieurs paquets, pour administrer à distance des serveurs dédiés ou des consoles de commande en jeu, avec des performances natives et une intégration profonde au moteur.",
  },
  "Socket.IO Client": {
    title: "Client Socket.IO",
    description: "Le client Socket.IO natif permet une communication bidirectionnelle en temps réel avec n'importe quel serveur compatible Socket.IO. La prise en charge des espaces de noms, des salles, des événements, des accusés de réception, de la reconnexion automatique et des données JSON le rend parfait pour le chat, le multijoueur en direct ou les services web interactifs.",
  },
  "IRC Client": {
    title: "Client IRC",
    description: "Un client IRC complet, avec un wrapper Node, prend en charge les RFC 1459/2812, les extensions IRCv3, SSL/TLS, SASL et les transferts DCC. Intégrez un chat en temps réel, des fonctions communautaires ou un bot directement dans vos jeux, avec une scrutation automatique et une gestion des événements par signaux.",
  },
  "OBS Client": {
    title: "Client OBS",
    description: "Contrôlez OBS Studio directement depuis vos projets Blazium. Changez de scène, démarrez et arrêtez les enregistrements ou les diffusions, gérez les sources et réagissez aux événements d'OBS, pour une intégration étroite entre la logique de jeu et les flux de production du streaming.",
  },
  "Crowd Control": {
    title: "Crowd Control",
    description: "L'intégration native de Crowd Control permet aux streamers de laisser les spectateurs déclencher, en temps réel, des effets dans le jeu. Définissez des effets personnalisés avec des paramètres, regroupez-les en packs de jeu et gérez la communication HTTP ainsi que WebSocket, pour des expériences de direct interactives qui font participer le public directement.",
  },
  "Twitch API": {
    title: "Twitch API",
    description: "L'accès natif et complet à l'API Twitch Helix permet des requêtes authentifiées pour les données de stream, l'intégration du chat, les informations sur les followers et les abonnés, et plus encore. Créez des overlays, des systèmes de récompenses, des déclencheurs d'événements en direct et des fonctions communautaires, sans SDK externes ni wrappers HTTP complexes.",
  },
  "Kick API": {
    title: "Kick API",
    description: "La prise en charge native de l'API Kick apporte une intégration moderne des plateformes de streaming, pour le chat, les données de chaîne et les fonctions interactives. Élargissez votre portée au-delà des plateformes traditionnelles, avec une prise en charge de premier ordre de l'écosystème grandissant de Kick au sein de vos projets Blazium.",
  },
  "Steamworks Support": {
    title: "Prise en charge de Steamworks",
    description: "Le module Steam de première partie fournit les succès, les statistiques, l'inventaire, les tickets d'API web et l'authentification back-end, après le retrait de l'ancien GodotSteam. Intégrez les fonctions Steam de façon native pour les sorties PC, avec ce dont la plupart des jeux ont besoin dès le premier jour, sans dépendances externes.",
  },
  "Discord Integration": {
    title: "Intégration Discord",
    description: "La prise en charge native du Discord Social SDK et des Embedded Apps permet la présence enrichie, les fonctions sociales et la publication de jeux sous forme de Discord Activities. Le nœud DiscordEmbeddedAppClient gère la détection de l'environnement et l'intégration fluide des services, pour un déploiement sur Discord sans effort.",
  },
  "Microsoft GDK": {
    title: "Microsoft GDK",
    description: "L'intégration complète du Microsoft Game Development Kit comprend Xbox Services (XSAPI) pour les succès, la présence, les classements et le multijoueur, ainsi que des outils d'export Xbox dédiés, l'empaquetage de MicrosoftGame.config et des plugins d'éditeur, afin de publier des titres PC et Xbox depuis Blazium.",
  },
  "Crash Reporting": {
    title: "Rapports de plantage",
    description: "Le singleton natif CrashReporter s'appuie sur Breakpad pour générer des minidumps en cas de plantage, avec la prise en charge de l'envoi HTTP dans le moteur, du lancement d'un rapporteur sidecar, de la gestion des rapports en attente et de parcours qui tiennent compte du consentement. L'identité est partagée avec Analytics, et les modes d'envoi comprennent Disabled, In-Engine, Sidecar ou Both, pour une gestion souple des plantages en production.",
  },
  "General Analytics": {
    title: "Analytique générale",
    description: "Le singleton Analytics, activé sur consentement, met en file d'attente des événements JSON avec le contexte automatique de l'éditeur ou du jeu, et peut les envoyer en POST vers un point de terminaison d'ingestion configurable. Il prend en charge la gestion du consentement, les modes anonyme ou identifié, l'identification des utilisateurs, les propriétés personnalisées, le suivi de session et une file d'attente sur disque avec des signaux de vidage, pour une collecte fiable de la télémétrie.",
  },
  "POGR Integration": {
    title: "Intégration POGR",
    description: "Le nœud natif POGRClient simplifie l'intégration à la plateforme d'analytique POGR. Envoyez des événements et recevez efficacement des informations exploitables pour l'engagement des joueurs, l'analyse de la rétention et des décisions de conception fondées sur les données, avec une mise en place minimale.",
  },
  "Agent Client Protocol": {
    title: "Agent Client Protocol",
    description: "Le module JustAACP exécute des agents de code IA comme Claude Code dans l'éditeur via l'Agent Client Protocol. L'agent voit votre projet, propose des modifications que vous pouvez relire et demande avant de toucher aux fichiers.",
  },
  "ColdStorage Version Control": {
    title: "Gestion de versions ColdStorage",
    description: "Un fournisseur de gestion de versions pour le panneau VCS de l'éditeur, basé sur ColdStorage. Indexation, commits, diffs, historique, branches et dépôts distants fonctionnent depuis Blazium, et le fournisseur reste réactif quand le serveur est hors ligne.",
  },
  "TrenchBroom Levels": {
    title: "Niveaux TrenchBroom",
    description: "Créez des niveaux dans TrenchBroom, J.A.C.K. ou NetRadiant Custom et importez-les dans Blazium. Le module génère les définitions d'entités FGD et les configurations de jeu depuis votre projet, et lit les fichiers .map, les palettes et les textures WAD.",
  },
  "AI Context": {
    title: "Contexte IA",
    description: "Construit à chaque tour le prompt d'une IA de jeu à partir du prompt système, de l'état du jeu en direct, des souvenirs du personnage et de la conversation récente, réduit au budget de tokens que vous fixez. Chaque échange peut aussi être journalisé en JSONL pour relecture ou entraînement.",
  },
  "AI Controller": {
    title: "Contrôleur IA",
    description: "Permet à un joueur IA d'agir dans votre jeu via des actions que vous déclarez avec des schémas JSON. Le module valide chaque choix avant que votre code ne l'exécute, parle la Neuro Game API par WebSocket et inclut un backend aléatoire pour les tests.",
  },
  "Local Language Models": {
    title: "Modèles de langage locaux",
    description: "Exécute des modèles de langage GGUF sur la machine du joueur grâce à llama.cpp, sans serveur ni clé d'API. Générez du texte, tenez une session de discussion ou transformez du texte en embeddings pour la recherche. Un plugin d'export livre le runtime avec votre jeu.",
  },
  "Speech Recognition and Voice": {
    title: "Reconnaissance et synthèse vocales",
    description: "Reconnaissance vocale, synthèse vocale et détection d'activité vocale sur l'appareil du joueur, via sherpa-onnx. Prend en charge les modèles Whisper, transducer et SenseVoice pour la reconnaissance, et Silero pour détecter quand quelqu'un parle.",
  },
  "JSON, JSONC and JSONL": {
    title: "JSON, JSONC et JSONL",
    description: "JSONFile charge et enregistre du JSON simple, du JSON avec commentaires et du JSON Lines, choisit le mode selon l'extension du fichier, et peut valider, formater et interroger les données. L'éditeur de script colore les trois formats.",
  },
  "Big Numbers": {
    title: "Grands nombres",
    description: "BlaziumBigNum stocke des nombres bien au-delà de la plage d'un float, avec l'arithmétique, les comparaisons et un format scientifique comme 1.5e300. Conçu pour les jeux idle et incrémentaux où les nombres ne cessent de grandir.",
  },
  "OpenSSL TLS": {
    title: "OpenSSL TLS",
    description: "Utilisez OpenSSL au lieu de mbedTLS pour HTTPS, les WebSockets sécurisés, DTLS et la classe Crypto. Vos scripts gardent la même API, et OpenSSL fait le travail en dessous.",
  },
  "JWT Tokens": {
    title: "Jetons JWT",
    description: "Créez, signez, décodez et vérifiez des JSON Web Tokens depuis GDScript, avec les signatures HS256 et RS256. Utile pour les serveurs de jeu, les systèmes de comptes et tout ce qui doit vérifier l'auteur d'une requête.",
  },
  "Navmesh Export for Servers": {
    title: "Export de navmesh pour serveurs",
    description: "Exportez des maillages de navigation 2D et 3D depuis l'éditeur sous forme de données simples, pour qu'un serveur de jeu écrit dans un autre langage calcule ses chemins sur le même maillage que le client.",
  },
  "Screensaver, Wallpaper and Autorun": {
    title: "Écran de veille, fond d'écran et autorun",
    description: "Trois cibles d'export Windows : un écran de veille .scr avec ses scènes de réglages et de déverrouillage, un fond d'écran animé qui tourne derrière les icônes du bureau, et un autorun.inf pour disques et clés USB.",
  },
  "Interactive DVD": {
    title: "DVD interactif",
    description: "Concevez des menus, boutons et chapitres de DVD sous forme de scènes et exportez une image DVD-Video lisible sur les lecteurs de salon. Testez la navigation dans l'éditeur avant de graver un disque.",
  },
  "Web Game Portals": {
    title: "Portails de jeux web",
    description: "Une seule API GDScript pour les SDK de Poki, CrazyGames, GameDistribution, Newgrounds, YouTube, TikTok, Telegram, WeChat et d'autres portails web : publicités, événements de jeu et état du portail. Les appels sont sans danger hors du portail, donc les tests sur ordinateur ne demandent aucun code spécial.",
  },
  "Discord Activities and YouTube Playables": {
    title: "Discord Activities et YouTube Playables",
    description: "Cibles d'export et liaisons SDK pour les jeux qui tournent dans Discord en tant qu'Activity ou sur YouTube en tant que Playable, y compris les appels de pause et reprise, de sauvegarde, de score et de langue attendus par chaque plateforme.",
  },
  "Blazium Games SDK": {
    title: "SDK Blazium Games",
    description: "Relie votre jeu à la plateforme Blazium Games : connexion du joueur, salons, discussion, statistiques, succès et transferts d'objets. Le même singleton fonctionne dans l'éditeur, dans les builds exportés et dans le lanceur Blazium Games.",
  },
  "Anticheat": {
    title: "Anticheat",
    description: "Charge des runtimes anticheat signés livrés à côté de votre jeu, transporte leurs paquets via votre propre code réseau et donne à votre serveur un canal d'opérations pour les avertissements, mises en sourdine, observations et expulsions.",
  },
  "Build Watermarking": {
    title: "Marquage des builds",
    description: "Marque vos builds exportés avec une identité et une revendication de droits d'auteur, et analyse plus tard un fichier pour retrouver cette preuve. Utile quand un jeu fuite ou est remis en ligne sous le nom de quelqu'un d'autre.",
  },
  "Blazium Hub": {
    title: "Blazium Hub",
    description: "Blazium Hub est une application de bureau gratuite pour Windows et Linux. Installez des versions de l'éditeur et passez de l'une à l'autre, gardez tous vos projets dans une liste avec la version qui les ouvre, partez d'un modèle, lisez les actualités du moteur et publiez sur Blazium Games, avec rapports de plantage et tickets de bug dans la même fenêtre.",
  },
  "Multi-User Editing": {
    title: "Édition à plusieurs",
    description: "Plusieurs personnes peuvent modifier le même projet en même temps, et des curseurs fantômes montrent où travaillent les autres. Chacun rejoint la session comme lecteur, éditeur ou admin, les sessions peuvent être protégées par mot de passe et la connexion peut utiliser des jetons JWT signés. Le test couvre les rôles, la vérification des jetons, le lancement et l'arrêt d'une session et le dock de l'éditeur.",
  },
  "Skills for AI Coding Assistants": {
    title: "Skills pour assistants de code IA",
    description: "Blazium Skills apprend à Claude Code, Cursor, Codex et Grok à créer avec Blazium : 113 skills testés en 7 packs qui utilisent les API qui existent vraiment sur la ligne blazium_4.8, avec un routeur qui ne charge que ceux dont une tâche a besoin. Blazium Subagents ajoute un studio de jeu de 51 agents. Gratuit et sous licence MIT.",
  },
  "DDDBrowser Levels": {
    title: "Niveaux DDDBrowser",
    description: "Créez des niveaux pour DDDBrowser avec des nœuds pour les points d'apparition, portails, volumes, modèles, textes, images, sons et scripts Luau. L'exportateur vérifie la scène et écrit scene.json avec les maillages OBJ et les ressources, et un serveur d'aperçu local sert le résultat pour l'essayer dans un navigateur.",
  },
  "ENet over WebRTC": {
    title: "ENet sur WebRTC",
    description: "Faites passer le trafic multijoueur ENet par des canaux de données WebRTC dans une session de lobby Blazium. Un client de signalisation relie les joueurs via le serveur blazium-signal, et blazium-turn est le serveur relais associé.",
  },
  "Town SDK": {
    title: "Town SDK",
    description: "Un client qui connecte votre jeu à un TownServer via ENet. Les tests couvrent la connexion, le passage d'une région à l'autre, les combats, les commandes d'administration et la reconnexion après une coupure.",
  },
  "Warcry Voice Chat": {
    title: "Chat vocal Warcry",
    description: "Un client de chat vocal Opus qui communique avec un serveur Warcry via ENet. Il gère la connexion, l'entrée et la sortie des salons, la sourdine, le mode sourd et le push-to-talk, le volume et les mises à jour en direct quand quelqu'un arrive ou part. Il configure lui-même les bus audio de capture et de lecture.",
  },
} as const satisfies Record<FeatureTitle, { readonly title: string; readonly description: string }>;

export const featureLinkLabels = {
  "Read the article": "Lire l'article",
  "MCP module tests": "Tests du module MCP",
  "GitHub Repo": "Dépôt GitHub",
  "Autowork module tests": "Tests du module Autowork",
  "Remote Control module tests": "Tests du module de contrôle à distance",
  "Asset Tags module tests": "Tests du module de tags d'assets",
  "Semantic Search module tests": "Tests du module de recherche sémantique",
  "Tiled Importer module tests": "Tests du module importateur Tiled",
  "GOAP module tests": "Tests du module GOAP",
  "Luau module tests": "Tests du module Luau",
  "SQLite tests": "Tests de SQLite",
  "CSV module tests": "Tests du module CSV",
  "INI module tests": "Tests du module INI",
  "DotENV module tests": "Tests du module DotENV",
  "GIF module tests": "Tests du module GIF",
  "ENet module tests": "Tests du module ENet",
  "HTTP server module tests": "Tests du module de serveur HTTP",
  "RCON module tests": "Tests du module RCON",
  "Socket.IO module tests": "Tests du module Socket.IO",
  "IRC module tests": "Tests du module IRC",
  "OBS client module tests": "Tests du module client OBS",
  "Crowd Control module tests": "Tests du module Crowd Control",
  "Twitch API module tests": "Tests du module Twitch API",
  "Kick API module tests": "Tests du module Kick API",
  "Steam module tests": "Tests du module Steam",
  "Discord module tests": "Tests du module Discord",
  "GDK module tests": "Tests du module GDK",
  "Crash Reporter module tests": "Tests du module de rapports de plantage",
  "Analytics module tests": "Tests du module d'analytique",
  "Test project": "Projet de test",
  "Learn more": "En savoir plus",
  "Multi-user editor module tests": "Tests du module multi-utilisateur",
  "DDDBrowser module tests": "Tests du module DDDBrowser",
  "ENet over WebRTC module tests": "Tests du module ENet sur WebRTC",
  "Town SDK module tests": "Tests du module Town SDK",
  "Warcry module tests": "Tests du module Warcry",
} as const satisfies Record<FeatureLinkLabel, string>;
