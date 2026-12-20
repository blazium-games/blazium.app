import { featuresList } from "~/data/features";

type FeatureCategory = keyof typeof featuresList;
type FeatureEntry = (typeof featuresList)[FeatureCategory][number];
type FeatureTitle = FeatureEntry["title"];
type LabelsOf<T> = T extends { readonly links: readonly { readonly label: infer L }[] }
  ? L extends string ? L : never
  : never;
type FeatureLinkLabel = LabelsOf<FeatureEntry>;

export const featureCategories = {
  "Developer Tools": "Ferramentas de desenvolvimento",
  "Scripting Languages": "Linguagens de script",
  "Physics Systems": "Sistemas de física",
  "Platform Support": "Suporte a plataformas",
  "Data Handling": "Tratamento de dados",
  "Networking Modules": "Módulos de rede",
  "Streaming Tools": "Ferramentas de transmissão",
  "Platform SDKs": "SDKs de plataforma",
  "Analytics Systems": "Sistemas de análise",
  "AI in Games": "IA nos jogos",
  "Security": "Segurança",
} as const satisfies Record<FeatureCategory, string>;

export const features = {
  "Visual Editor": {
    title: "Editor visual",
    description: "O editor visual completo oferece um ambiente de desenvolvimento integrado disponível no Linux, no macOS e no Windows. Ele inclui edição colaborativa em tempo real para vários usuários, para que vários desenvolvedores possam trabalhar ao mesmo tempo no mesmo projeto, protocolos de controle remoto, integração com servidor MCP para agentes de IA com centenas de ferramentas e a capacidade de executar o editor inteiro no modo VR.",
  },
  "MCP Integration": {
    title: "Integração com MCP",
    description: "O módulo nativo JustAMCP incorpora um servidor completo de Model Context Protocol (MCP) diretamente no editor do Blazium. Os agentes de IA passam a ter acesso a até 308 ferramentas especializadas para inspecionar e modificar cenas, scripts, recursos, shaders, tilemaps, temas, documentação e muito mais. Transporte HTTP em fluxo, suporte a tarefas assíncronas, paginação, endpoints de tempo de execução e a integração profunda com a API do editor permitem automatizar o projeto com IA de forma contínua, sem pontes externas.",
  },
  "Blazium CLI": {
    title: "Blazium CLI",
    description: "O Blazium CLI oficial é uma ferramenta de linha de comando poderosa para instalar e gerenciar editores nos canais de lançamento, de pré-lançamento e noturno, registrar projetos locais, se atualizar e controlar remotamente, em profundidade, as instâncias do editor em execução. Ele oferece links profundos (blazium://), instalação de modelos, execução de testes do Autowork, avaliação de GDScript e Lua, inspeção de logs, controle do depurador e seleção de instância, sendo ideal para automação, pipelines de integração contínua e fluxos de trabalho sem interface.",
  },
  "Autowork Framework": {
    title: "Framework Autowork",
    description: "O Autowork é um framework de testes nativo, integrado em profundidade ao motor, para testes de unidade, de integração, de simulação e de regressão rápidos e confiáveis. Escreva testes automatizados para sistemas de jogabilidade, fluxos de validação e verificação do projeto diretamente no Blazium, sem ferramentas externas, e mantenha a garantia de qualidade de forma contínua durante todo o desenvolvimento.",
  },
  "Remote Control": {
    title: "Controle remoto",
    description: "Controle à distância o motor ou o editor em execução usando o Blazium CLI e protocolos personalizados de controle remoto. É ideal para automação, servidores sem interface, pipelines de integração contínua e sessões de depuração ao vivo, e oferece aos desenvolvedores formas poderosas de interagir com os projetos a partir de scripts externos ou de máquinas remotas, com comandos que reconhecem a instância.",
  },
  "Asset Tags": {
    title: "Tags de assets",
    description: "Sistema nativo de tags hierárquicas para assets, com registro completo, mecanismo de consulta, camada de persistência, pilha de desfazer e refazer e suporte a arquivos auxiliares (sidecar). Organize, filtre e faça a busca reversa de assets por tags e hierarquias personalizadas, direto no editor e em tempo de execução. Isso permite fluxos poderosos de gestão de assets, organização automática e integração com a busca semântica.",
  },
  "Semantic Search": {
    title: "Busca semântica",
    description: "Busca semântica e lexical avançada para os assets do projeto, usando embeddings, classificação BM25, fusão de classificações, processos de trabalho assíncronos e uma ponte com o sistema de tags de assets. Encontre assets pelo significado, em vez da correspondência exata do nome do arquivo, com suporte a busca híbrida, filtros e índices persistentes que aceleram a navegação e a descoberta em projetos grandes.",
  },
  "Tiled Importer": {
    title: "Importador do Tiled",
    description: "Importe com facilidade mapas criados no popular editor de mapas Tiled. Traga fluxos externos de design de níveis para os projetos do Blazium, com suporte a tilemaps, camadas, objetos e propriedades, simplificando a passagem do Tiled para os sistemas 2D do motor.",
  },
  "GOAP System": {
    title: "Sistema GOAP",
    description: "O módulo nativo de planejamento de ações orientado a objetivos (GOAP) permite que NPCs e agentes escolham ações de forma dinâmica, com base no estado do mundo, em vez de máquinas de estados rígidas. Crie comportamentos de IA mais inteligentes e flexíveis, com planejamento inspecionável, objetivos dinâmicos e integração natural aos sistemas de cenas e de script.",
  },
  "GDScript": {
    title: "GDScript",
    description: "O Blazium oferece suporte completo a GDScript, a linguagem de script de alto nível inspirada em Python e integrada de perto ao motor. Escreva a lógica do jogo com rapidez e naturalidade, com tipagem estática opcional, recursos poderosos da linguagem, funções de primeira classe e acesso direto a nós, sinais e recursos. É ideal para prototipagem rápida e para código de produção, com ótimas ferramentas no editor e excelente desempenho.",
  },
  "C#": {
    title: "C#",
    description: "Aproveite o suporte completo e de primeira classe a C# e .NET para lógica de jogo de alto desempenho, bibliotecas conhecidas e ferramentas avançadas. Use operadores swizzle, suporte ao VSCodium e compilações multiplataforma, incluindo Android. É perfeito para equipes que vêm do Unity ou de outros ecossistemas de C#, mantendo a integração profunda com o motor e a compatibilidade com GDExtension.",
  },
  "Luau (Experimental)": {
    title: "Luau (experimental)",
    description: "O suporte experimental a scripts em Luau permite código de alto desempenho baseado em Lua para rede, lógica de servidor e sistemas programáveis. Pensado para os futuros servidores de jogo programáveis, este módulo permite que os desenvolvedores escrevam código de rede e de back-end diretamente no motor, e continua totalmente experimental e em melhoria ativa.",
  },
  "Godot Physics": {
    title: "Física do Godot",
    description: "Os motores de física clássicos do Godot, tanto em 2D quanto em 3D, continuam totalmente disponíveis e otimizados. Eles oferecem simulação confiável de corpos rígidos, corpos macios, personagens e veículos, com muitas opções de configuração, juntas e tratamento de colisão, e se integram de forma natural ao sistema de cenas e às linguagens de script.",
  },
  "Jolt Physics": {
    title: "Jolt Physics",
    description: "O Jolt Physics de alto desempenho vem integrado como uma alternativa moderna para simulação 3D. Ele traz excelente física de corpos rígidos, corpos macios e veículos, com escalabilidade e determinismo superiores, e suporta recursos avançados como interpolação de física, passo manual da simulação e juntas inativas para mecânicas de jogabilidade criativas.",
  },
  "Multi Platform Export": {
    title: "Exportação multiplataforma",
    description: "Exporte seus projetos com um clique para uma ampla variedade de plataformas, incluindo Windows, macOS, Linux, Android, iOS, web (HTML5) e consoles pela Blazium Toolchain. O suporte também alcança sistemas legados, como PS1 e PS2, por meio de toolchains personalizadas, além de Discord Embedded Apps, YouTube Playables e mais, tudo a partir de um único projeto.",
  },
  "Blazium Toolchain": {
    title: "Blazium Toolchain",
    description: "A Blazium Toolchain oficial é uma CLI dedicada que obtém os compiladores de console para um cache local e gera produtos para PS1, PS2, N64 e Interactive DVD. Ela aceita perfis de configuração (compile, dev, iso/rom), stubs de runtime convidado, projetos de exemplo, masterização de ISO/ROM, execução em emulador e modos offline. Os compiladores e os SDKs são baixados sob demanda, enquanto o editor licenciado sob MIT apenas inicia o binário, o que permite exportar de verdade para consoles legados e para Interactive DVD a partir de projetos modernos do Blazium.",
  },
  "SQLite Support": {
    title: "Suporte a SQLite",
    description: "O módulo próprio de SQLite3 oferece recursos completos de banco de dados, com nós dedicados, recursos, ferramentas de backup, tratamento de BLOB e suporte a consultas avançadas. É ideal para armazenamento local, sistemas de salvamento, dados de jogo estruturados e aplicativos pensados para funcionar primeiro sem conexão, com melhorias de desempenho e de confiabilidade nas versões recentes.",
  },
  "CSV Handling": {
    title: "Manipulação de CSV",
    description: "O módulo DotCSV oferece leitura e escrita de CSV de forma leve e flexível, direto no motor. É perfeito para tabelas de dados de jogo, exportação de configurações, importação de planilhas, localização que vai além de traduções simples e qualquer fluxo de dados em texto estruturado, com predefinições de importação ampliadas.",
  },
  "INI Configuration": {
    title: "Configuração INI",
    description: "O DotINI oferece leitura e escrita intuitivas de arquivos de configuração no estilo INI, com verificação de tipos personalizada. Gerencie configurações, dados estruturados e opções do projeto com clareza, mantendo a configuração separada do código para facilitar a implantação e o ajuste específico de cada ambiente.",
  },
  "DotENV Support": {
    title: "Suporte a DotENV",
    description: "O DotENV carrega variáveis de ambiente e segredos a partir de arquivos .env colocados ao lado do executável. Mantenha a configuração sensível fora do controle de versão, atenda a diferentes ambientes de implantação e simplifique a gestão de segredos em servidores e back-ends multijogador, sem fixar os valores no código.",
  },
  "GIF Support": {
    title: "Suporte a GIF",
    description: "O carregamento e o tratamento de GIF integrados ao motor permitem usar GIFs animados nos seus projetos sem complicação. Use-os em elementos de interface, efeitos de partículas, cinemáticas ou qualquer conteúdo visual que se beneficie de sequências leves de imagens animadas, sem dependências externas.",
  },
  "ENet Networking": {
    title: "Rede ENet",
    description: "Uma implementação flexível de ENet em baixo nível funciona junto com a API padrão de multijogador de alto nível. Crie hosts personalizados, gerencie os peers e trate a comunicação no nível do pacote, com controle total. É ideal para conectar a servidores ENet de terceiros ou montar arquiteturas de rede especializadas.",
  },
  "HTTP Server": {
    title: "Servidor HTTP",
    description: "Um módulo completo de servidor HTTP oferece APIs REST, entrega de arquivos estáticos e Server-Sent Events. Hospede serviços de back-end, sirva assets de jogo ou crie endpoints web interativos direto do seu projeto no Blazium, para ferramentas, back-ends multijogador ou servidores embutidos.",
  },
  "RCON Protocol": {
    title: "Protocolo RCON",
    description: "O suporte completo a cliente e servidor RCON implementa o protocolo padrão Source RCON. Autentique, execute comandos remotos e receba respostas em vários pacotes para administrar à distância servidores dedicados ou consoles dentro do jogo, com desempenho nativo e integração profunda com o motor.",
  },
  "Socket.IO Client": {
    title: "Cliente Socket.IO",
    description: "O cliente nativo de Socket.IO permite comunicação bidirecional em tempo real com qualquer servidor compatível com Socket.IO. O suporte a namespaces, salas, eventos, confirmações, reconexão automática e dados JSON o torna perfeito para chat, multijogador ao vivo ou serviços web interativos.",
  },
  "IRC Client": {
    title: "Cliente IRC",
    description: "Um cliente IRC completo, com wrapper de Node, oferece suporte a RFC 1459/2812, extensões IRCv3, SSL/TLS, SASL e transferências DCC. Integre chat em tempo real, recursos de comunidade ou funções de bot direto nos jogos, com consulta automática e tratamento de eventos baseado em sinais.",
  },
  "OBS Client": {
    title: "Cliente OBS",
    description: "Controle o OBS Studio direto de dentro dos projetos do Blazium. Troque de cena, inicie e pare gravações ou transmissões, gerencie fontes e reaja a eventos do OBS para uma integração estreita entre a lógica do jogo e os fluxos de produção da transmissão.",
  },
  "Crowd Control": {
    title: "Crowd Control",
    description: "A integração nativa com o Crowd Control permite que quem transmite deixe a audiência disparar efeitos dentro do jogo em tempo real. Defina efeitos personalizados com parâmetros, organize-os em pacotes do jogo e trate a comunicação por HTTP e WebSocket para experiências de transmissão ao vivo interativas, em que o público participa direto.",
  },
  "Twitch API": {
    title: "API da Twitch",
    description: "O acesso nativo e completo à Twitch Helix API permite requisições autenticadas para dados da transmissão, integração com o chat, informações de seguidores e de inscritos e muito mais. Crie overlays, sistemas de recompensa, gatilhos de eventos ao vivo e recursos de comunidade sem SDKs externos nem encapsulamentos HTTP complexos.",
  },
  "Kick API": {
    title: "API do Kick",
    description: "O suporte nativo à API do Kick traz a integração com uma plataforma moderna de transmissão, para chat, dados do canal e recursos interativos. Amplie o alcance do público para além das plataformas tradicionais, com suporte de primeira classe ao ecossistema em crescimento do Kick dentro dos seus projetos no Blazium.",
  },
  "Steamworks Support": {
    title: "Suporte a Steamworks",
    description: "O módulo próprio de Steam oferece conquistas, estatísticas, inventário, tíquetes da API web e autenticação de back-end, depois da remoção do GodotSteam anterior. Integre os recursos do Steam de forma nativa nos lançamentos para PC, com o que a maioria dos jogos precisa desde o primeiro dia, sem dependências externas.",
  },
  "Discord Integration": {
    title: "Integração com o Discord",
    description: "O suporte nativo ao Discord Social SDK e ao Embedded App permite presença rica, recursos sociais e a publicação de jogos como Discord Activities. O nó DiscordEmbeddedAppClient cuida da detecção do ambiente e da integração fluida com o serviço, para publicar no Discord sem esforço.",
  },
  "Microsoft GDK": {
    title: "Microsoft GDK",
    description: "A integração completa com o Microsoft Game Development Kit inclui o Xbox Services (XSAPI) para conquistas, presença, placares e multijogador, além de ferramentas dedicadas de exportação para Xbox, empacotamento do MicrosoftGame.config e plugins do editor para lançar títulos de PC e de Xbox a partir do Blazium.",
  },
  "Crash Reporting": {
    title: "Relatório de falhas",
    description: "O singleton nativo CrashReporter usa o Breakpad para gerar minidumps quando o programa falha, com suporte a envio HTTP dentro do motor, inicialização do relator sidecar, gestão de relatos pendentes e fluxos que levam o consentimento em conta. A identidade é compartilhada com o Analytics, e os modos de envio incluem Disabled, In-Engine, Sidecar ou Both, para tratar falhas em produção com flexibilidade.",
  },
  "General Analytics": {
    title: "Análise geral",
    description: "O singleton de Analytics, com adesão voluntária, enfileira eventos JSON já com o contexto automático de editor ou de jogo e, opcionalmente, os envia por POST para um endpoint de ingestão configurável. Oferece gestão de consentimento, modos anônimo ou identificado, identificação do usuário, propriedades personalizadas, acompanhamento de sessão e fila em disco com sinais de descarga, para uma coleta de telemetria confiável.",
  },
  "POGR Integration": {
    title: "Integração com o POGR",
    description: "O nó nativo POGRClient simplifica a integração com a plataforma de análise do POGR. Envie eventos e receba informações com eficiência sobre o engajamento dos jogadores, a análise de retenção e decisões de design baseadas em dados, com o mínimo de configuração.",
  },
  "Agent Client Protocol": {
    title: "Agent Client Protocol",
    description: "O módulo JustAACP executa agentes de programação com IA, como o Claude Code, dentro do editor pelo Agent Client Protocol. O agente vê seu projeto, propõe alterações que você pode revisar e pergunta antes de mexer em arquivos.",
  },
  "ColdStorage Version Control": {
    title: "Controle de versão ColdStorage",
    description: "Um provedor de controle de versão para o painel VCS do editor, baseado no ColdStorage. Preparar alterações, commits, diffs, histórico, branches e remotos funcionam dentro do Blazium, e o provedor continua respondendo quando o servidor está offline.",
  },
  "TrenchBroom Levels": {
    title: "Fases do TrenchBroom",
    description: "Crie fases no TrenchBroom, J.A.C.K. ou NetRadiant Custom e traga-as para o Blazium. O módulo gera definições de entidades FGD e configurações de jogo a partir do seu projeto e lê arquivos .map, paletas e texturas WAD.",
  },
  "AI Context": {
    title: "Contexto de IA",
    description: "Monta a cada turno o prompt de uma IA do jogo com o prompt de sistema, o estado atual do jogo, as memórias do personagem e a conversa recente, cortado ao orçamento de tokens que você definir. Também pode registrar cada troca em JSONL para revisão ou treino.",
  },
  "AI Controller": {
    title: "Controlador de IA",
    description: "Permite que um jogador de IA aja no seu jogo por meio de ações que você declara com esquemas JSON. O módulo valida cada escolha antes de o seu código executá-la, fala a Neuro Game API via WebSocket e inclui um backend aleatório para testes.",
  },
  "Local Language Models": {
    title: "Modelos de linguagem locais",
    description: "Executa modelos de linguagem GGUF no computador do jogador com llama.cpp, sem servidor nem chave de API. Gere texto, mantenha uma sessão de chat ou transforme texto em embeddings para busca. Um plugin de exportação inclui o runtime no seu jogo.",
  },
  "Speech Recognition and Voice": {
    title: "Reconhecimento e síntese de voz",
    description: "Fala para texto, texto para fala e detecção de atividade de voz no dispositivo do jogador, com sherpa-onnx. Suporta modelos Whisper, transducer e SenseVoice para reconhecimento e Silero para detectar quando alguém está falando.",
  },
  "JSON, JSONC and JSONL": {
    title: "JSON, JSONC e JSONL",
    description: "JSONFile carrega e salva JSON comum, JSON com comentários e JSON Lines, escolhe o modo pela extensão do arquivo e pode validar, formatar e consultar os dados. O editor de scripts destaca os três formatos.",
  },
  "Big Numbers": {
    title: "Números grandes",
    description: "BlaziumBigNum guarda números muito além do alcance de um float, com aritmética, comparações e formatação científica como 1.5e300. Feito para jogos idle e incrementais em que os números não param de crescer.",
  },
  "OpenSSL TLS": {
    title: "OpenSSL TLS",
    description: "Use OpenSSL em vez de mbedTLS para HTTPS, WebSockets seguros, DTLS e a classe Crypto. Seus scripts mantêm a mesma API, e o OpenSSL faz o trabalho por baixo.",
  },
  "JWT Tokens": {
    title: "Tokens JWT",
    description: "Crie, assine, decodifique e verifique JSON Web Tokens pelo GDScript, com assinaturas HS256 e RS256. Útil para servidores de jogo, sistemas de contas e tudo que precisa confirmar quem enviou uma requisição.",
  },
  "Navmesh Export for Servers": {
    title: "Exportação de navmesh para servidores",
    description: "Exporte malhas de navegação 2D e 3D do editor como dados simples, para que um servidor de jogo escrito em outra linguagem encontre caminhos na mesma malha que o cliente.",
  },
  "Screensaver, Wallpaper and Autorun": {
    title: "Protetor de tela, papel de parede e autorun",
    description: "Três destinos de exportação para Windows: um protetor de tela .scr com cenas de configuração e desbloqueio, um papel de parede animado que roda atrás dos ícones da área de trabalho e um autorun.inf para discos e pendrives.",
  },
  "Interactive DVD": {
    title: "DVD interativo",
    description: "Crie menus, botões e capítulos de DVD como cenas e exporte uma imagem DVD-Video que aparelhos de DVD conseguem reproduzir. Teste a navegação no editor antes de gravar um disco.",
  },
  "Web Game Portals": {
    title: "Portais de jogos web",
    description: "Uma única API em GDScript para os SDKs de Poki, CrazyGames, GameDistribution, Newgrounds, YouTube, TikTok, Telegram, WeChat e outros portais: anúncios, eventos de jogo e estado do portal. As chamadas são seguras fora do portal, então testar no desktop não exige código especial.",
  },
  "Discord Activities and YouTube Playables": {
    title: "Discord Activities e YouTube Playables",
    description: "Destinos de exportação e integrações de SDK para jogos que rodam no Discord como Activity ou no YouTube como Playable, incluindo as chamadas de pausa e retomada, dados salvos, pontuação e idioma que cada plataforma espera.",
  },
  "Blazium Games SDK": {
    title: "SDK do Blazium Games",
    description: "Conecta seu jogo à plataforma Blazium Games: login do jogador, salas, chat, estatísticas, conquistas e transferência de itens. O mesmo singleton funciona no editor, nas builds exportadas e dentro do launcher do Blazium Games.",
  },
  "Anticheat": {
    title: "Anticheat",
    description: "Carrega runtimes anticheat assinados distribuídos junto com o seu jogo, leva os pacotes deles pelo seu próprio código de rede e dá ao seu servidor um canal de operações para avisos, silenciamentos, modo espectador e expulsões.",
  },
  "Build Watermarking": {
    title: "Marcação de builds",
    description: "Marca suas builds exportadas com uma identidade e uma reivindicação de direitos autorais e depois analisa um arquivo para encontrar essa prova. Útil quando um jogo vaza ou é republicado com o nome de outra pessoa.",
  },
  "Blazium Hub": {
    title: "Blazium Hub",
    description: "O Blazium Hub é um app de desktop gratuito para Windows e Linux. Instale versões do editor e alterne entre elas, mantenha todos os projetos em uma lista com a versão em que abrem, comece a partir de templates, leia as notícias do motor e publique no Blazium Games, com relatórios de falhas e tickets de bugs na mesma janela.",
  },
  "Multi-User Editing": {
    title: "Edição multiusuário",
    description: "Várias pessoas podem editar o mesmo projeto ao mesmo tempo, e cursores fantasmas mostram onde os outros estão trabalhando. Cada pessoa entra como leitor, editor ou admin, as sessões podem ter senha e o login pode usar tokens JWT assinados. O teste cobre papéis, verificação de tokens, iniciar e encerrar uma sessão e o painel do editor.",
  },
  "Skills for AI Coding Assistants": {
    title: "Skills para assistentes de código com IA",
    description: "O Blazium Skills ensina Claude Code, Cursor, Codex e Grok a criar com o Blazium: 113 skills testadas em 7 pacotes que usam as APIs que realmente existem na linha blazium_4.8, com um roteador que carrega só as poucas que cada tarefa precisa. O Blazium Subagents adiciona um estúdio de jogos com 51 agentes. Gratuito e com licença MIT.",
  },
  "DDDBrowser Levels": {
    title: "Níveis do DDDBrowser",
    description: "Crie níveis para o DDDBrowser com nós para spawns, portais, volumes, modelos, textos, imagens, áudio e scripts Luau. O exportador verifica a cena e gera scene.json com malhas OBJ e assets, e um servidor de prévia local serve o resultado para você testar no navegador.",
  },
  "ENet over WebRTC": {
    title: "ENet sobre WebRTC",
    description: "Envie o tráfego multijogador do ENet por canais de dados WebRTC dentro de uma sessão de lobby do Blazium. Um cliente de sinalização conecta os jogadores pelo servidor blazium-signal, e o blazium-turn é o servidor de retransmissão que o acompanha.",
  },
  "Town SDK": {
    title: "Town SDK",
    description: "Um cliente que conecta seu jogo a um TownServer via ENet. Os testes cobrem login, troca de regiões, batalhas, comandos de admin e reconexão depois de uma queda.",
  },
  "Warcry Voice Chat": {
    title: "Chat de voz Warcry",
    description: "Um cliente de chat de voz Opus que conversa com um servidor Warcry via ENet. Ele cuida do login, de entrar e sair de canais, de mudo, ensurdecer e push-to-talk, do volume e das atualizações ao vivo quando alguém entra ou sai. Ele mesmo configura os barramentos de áudio de captura e reprodução.",
  },
} as const satisfies Record<FeatureTitle, { readonly title: string; readonly description: string }>;

export const featureLinkLabels = {
  "Read the article": "Ler o artigo",
  "MCP module tests": "Testes do módulo MCP",
  "GitHub Repo": "Repositório no GitHub",
  "Autowork module tests": "Testes do módulo Autowork",
  "Remote Control module tests": "Testes do módulo de controle remoto",
  "Asset Tags module tests": "Testes do módulo de tags de assets",
  "Semantic Search module tests": "Testes do módulo de busca semântica",
  "Tiled Importer module tests": "Testes do módulo importador do Tiled",
  "GOAP module tests": "Testes do módulo GOAP",
  "Luau module tests": "Testes do módulo Luau",
  "SQLite tests": "Testes do SQLite",
  "CSV module tests": "Testes do módulo CSV",
  "INI module tests": "Testes do módulo INI",
  "DotENV module tests": "Testes do módulo DotENV",
  "GIF module tests": "Testes do módulo GIF",
  "ENet module tests": "Testes do módulo ENet",
  "HTTP server module tests": "Testes do módulo de servidor HTTP",
  "RCON module tests": "Testes do módulo RCON",
  "Socket.IO module tests": "Testes do módulo Socket.IO",
  "IRC module tests": "Testes do módulo IRC",
  "OBS client module tests": "Testes do módulo de cliente OBS",
  "Crowd Control module tests": "Testes do módulo Crowd Control",
  "Twitch API module tests": "Testes do módulo da API da Twitch",
  "Kick API module tests": "Testes do módulo da API do Kick",
  "Steam module tests": "Testes do módulo Steam",
  "Discord module tests": "Testes do módulo Discord",
  "GDK module tests": "Testes do módulo GDK",
  "Crash Reporter module tests": "Testes do módulo de relatório de falhas",
  "Analytics module tests": "Testes do módulo de análise",
  "Test project": "Projeto de testes",
  "Learn more": "Saiba mais",
  "Multi-user editor module tests": "Testes do módulo multiusuário",
  "DDDBrowser module tests": "Testes do módulo DDDBrowser",
  "ENet over WebRTC module tests": "Testes do módulo ENet sobre WebRTC",
  "Town SDK module tests": "Testes do módulo Town SDK",
  "Warcry module tests": "Testes do módulo Warcry",
} as const satisfies Record<FeatureLinkLabel, string>;
