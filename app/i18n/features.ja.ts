import { featuresList } from "~/data/features";

type FeatureCategory = keyof typeof featuresList;
type FeatureEntry = (typeof featuresList)[FeatureCategory][number];
type FeatureTitle = FeatureEntry["title"];
type LabelsOf<T> = T extends { readonly links: readonly { readonly label: infer L }[] }
  ? L extends string ? L : never
  : never;
type FeatureLinkLabel = LabelsOf<FeatureEntry>;

export const featureCategories = {
  "Developer Tools": "開発ツール",
  "Scripting Languages": "スクリプト言語",
  "Physics Systems": "物理システム",
  "Platform Support": "対応プラットフォーム",
  "Data Handling": "データ処理",
  "Networking Modules": "ネットワーク",
  "Streaming Tools": "配信ツール",
  "Platform SDKs": "プラットフォーム SDK",
  "Analytics Systems": "アナリティクス",
  "AI in Games": "ゲームの AI",
  "Security": "セキュリティ",
} as const satisfies Record<FeatureCategory, string>;

export const features = {
  "Visual Editor": {
    title: "ビジュアルエディタ",
    description: "Linux、macOS、Windows で使える、機能一式を備えたビジュアルエディタです。複数の開発者が同じプロジェクトを同時に編集できるマルチユーザーのリアルタイム共同編集、リモート制御プロトコル、数百のツールを備えた AI エージェント向け MCP サーバー連携、そしてエディタ全体を VR で動かす機能を備えています。",
  },
  "MCP Integration": {
    title: "MCP 連携",
    description: "ネイティブの JustAMCP モジュールが、Model Context Protocol（MCP）サーバーを Blazium エディタへ直接組み込みます。AI エージェントは、シーン、スクリプト、リソース、シェーダー、タイルマップ、テーマ、ドキュメントなどの検査と編集に使える、最大 308 の専用ツールへアクセスできます。ストリーミング可能な HTTP トランスポート、非同期タスク、ページネーション、ランタイムエンドポイント、エディタ API との深い統合により、外部ブリッジなしで AI によるプロジェクト自動化が行えます。",
  },
  "Blazium CLI": {
    title: "Blazium CLI",
    description: "公式の Blazium CLI は、リリース、プレリリース、ナイトリーの各チャンネルでエディタをインストール・管理し、ローカルプロジェクトを登録し、自身を更新し、起動中のエディタを細かくリモート制御するコマンドラインツールです。ディープリンク（blazium://）、テンプレートのインストール、Autowork のテスト実行、GDScript / Lua の評価、ログの確認、デバッガー制御、インスタンス選択に対応し、自動化、CI、ヘッドレスな作業に向いています。",
  },
  "Autowork Framework": {
    title: "Autowork フレームワーク",
    description: "Autowork は、ユニットテスト、結合テスト、シミュレーション、回帰テストをすばやく確実に行うための、エンジンに深く統合されたネイティブのテストフレームワークです。ゲームプレイのシステム、検証の流れ、プロジェクトの確認を、外部ツールなしで Blazium の中に書けます。開発のあいだ、継続的に品質を保てます。",
  },
  "Remote Control": {
    title: "リモート制御",
    description: "Blazium CLI と専用のリモート制御プロトコルで、起動中のエンジンやエディタを遠隔から操作できます。自動化、ヘッドレスサーバー、継続的インテグレーション、ライブデバッグに向いており、外部スクリプトや別のマシンから、インスタンスを指定してプロジェクトを操作できます。",
  },
  "Asset Tags": {
    title: "アセットタグ",
    description: "レジストリ、クエリエンジン、永続化、アンドゥ／リドゥ、サイドカーファイルを備えた、ネイティブの階層型アセットタグです。カスタムのタグと階層でアセットを整理し、絞り込み、逆引きできます。エディタ上でも実行時でも使え、アセット管理の自動化やセマンティック検索との連携に役立ちます。",
  },
  "Semantic Search": {
    title: "セマンティック検索",
    description: "埋め込み、BM25 ランキング、ランク融合、非同期ワーカー、アセットタグとの橋渡しによる、プロジェクトアセットの意味検索と字句検索です。ファイル名の完全一致ではなく、意味でアセットを探せます。ハイブリッド検索、フィルター、永続インデックスに対応し、大規模なプロジェクトでの探索を速くします。",
  },
  "Tiled Importer": {
    title: "Tiled インポーター",
    description: "定番のマップエディタ Tiled で作ったマップを取り込めます。タイルマップ、レイヤー、オブジェクト、プロパティに対応し、外部のレベルデザインを Blazium の 2D システムへスムーズに渡せます。",
  },
  "GOAP System": {
    title: "GOAP システム",
    description: "ネイティブの Goal-Oriented Action Planning モジュールにより、NPC やエージェントが固定のステートマシンではなく、世界の状態に応じて行動を選べます。計画の中身を確認でき、目標を動的に変えられ、シーンとスクリプトへ自然に組み込める、より柔軟な AI を作れます。",
  },
  "GDScript": {
    title: "GDScript",
    description: "Blazium は、エンジンと密に統合された高水準の Python 風言語 GDScript に完全対応しています。任意の静的型、豊富な言語機能、第一級関数、ノード・シグナル・リソースへの直接アクセスで、ゲームロジックをすばやく自然に書けます。試作にも本番のコードにも向き、エディタの支援と実行性能も優れています。",
  },
  "C#": {
    title: "C#",
    description: "高性能なゲームロジック、使い慣れたライブラリ、高度なツールのための、第一級の C# / .NET 対応です。スウィズル演算子、VSCodium 対応、Android を含むクロスプラットフォームビルドを利用できます。エンジンとの深い統合と GDExtension 互換を保ったまま、Unity など C# の環境から移るチームに向いています。",
  },
  "Luau (Experimental)": {
    title: "Luau（実験的）",
    description: "実験的な Luau 対応により、ネットワーク、サーバーロジック、スクリプト可能なシステムを、高性能な Lua 系のコードで書けます。将来のスクリプト可能なゲームサーバーを見据えており、ネットワーキングやバックエンドのコードをエンジン内に直接書けます。まだ実験的で、改善が続いています。",
  },
  "Godot Physics": {
    title: "Godot Physics",
    description: "定番の Godot 物理エンジン（2D と 3D）を、そのまま最適化された状態で利用できます。剛体、軟体、キャラクター、ビークルのシミュレーションに加え、豊富な設定、ジョイント、衝突処理が、シーンとスクリプトへ自然につながります。",
  },
  "Jolt Physics": {
    title: "Jolt Physics",
    description: "高性能な Jolt Physics を、3D シミュレーションの現代的な選択肢として統合しています。剛体、軟体、ビークル物理のスケーラビリティと決定性に優れ、物理補間、手動ステップ、無効化したジョイントなど、遊びの工夫に使える高度な機能に対応しています。",
  },
  "Multi Platform Export": {
    title: "マルチプラットフォーム出力",
    description: "ワンクリックで、Windows、macOS、Linux、Android、iOS、Web（HTML5）、そして Blazium ツールチェーン経由のコンソールへ出力できます。カスタムツールチェーンによる PS1 や PS2 などのレガシー機、Discord Embedded Apps、YouTube Playables などにも、一つのプロジェクトから対応します。",
  },
  "Blazium Toolchain": {
    title: "Blazium ツールチェーン",
    description: "公式の Blazium ツールチェーンは、コンソール用コンパイラをローカルキャッシュへ取得し、PS1、PS2、N64、Interactive DVD 向けの成果物をビルドする専用 CLI です。セットアッププロファイル（compile、dev、iso/rom）、ゲストランタイムのスタブ、サンプルプロジェクト、ISO/ROM のマスター、エミュレータ実行、オフラインモードに対応します。コンパイラと SDK は必要になったときにダウンロードされ、MIT ライセンスのエディタはバイナリを起動するだけです。いまの Blazium プロジェクトから、レガシーコンソールと Interactive DVD へ出力できます。",
  },
  "SQLite Support": {
    title: "SQLite 対応",
    description: "ファーストパーティの SQLite3 モジュールが、専用ノード、リソース、バックアップ、BLOB 処理、高度なクエリを備えたデータベース機能を提供します。ローカル保存、セーブ、構造化されたゲームデータ、オフライン前提のアプリケーションに向いており、最近のリリースで性能と信頼性も向上しています。",
  },
  "CSV Handling": {
    title: "CSV 処理",
    description: "DotCSV モジュールは、エンジン内で軽量かつ柔軟に CSV を読み書きします。ゲームデータの表、設定の書き出し、スプレッドシートの取り込み、単純な翻訳にとどまらないローカライズ、その他の構造化テキストに向いており、インポートプリセットも拡張されています。",
  },
  "INI Configuration": {
    title: "INI 設定",
    description: "DotINI は、独自の型チェック付きで INI 形式の設定ファイルを読み書きします。設定、構造化データ、プロジェクトのオプションをコードから切り離して扱え、デプロイや環境ごとの調整がしやすくなります。",
  },
  "DotENV Support": {
    title: "DotENV 対応",
    description: "DotENV は、実行ファイルの隣にある .env ファイルから環境変数とシークレットを読み込みます。機密の設定をソース管理の外に置き、デプロイ環境を分け、サーバーやマルチプレイヤーのバックエンドで値をハードコードせずにシークレットを扱えます。",
  },
  "GIF Support": {
    title: "GIF 対応",
    description: "GIF の読み込みに標準対応しており、アニメーション GIF をプロジェクトへそのまま組み込めます。UI、パーティクル、カットシーンなど、外部依存なしで軽いアニメーション画像を使いたいときに向いています。",
  },
  "ENet Networking": {
    title: "ENet ネットワーキング",
    description: "標準の高レベルマルチプレイヤー API と並行して、柔軟な低レベルの ENet 実装が動きます。カスタムホストの作成、ピアの管理、パケット単位の通信を自分で制御でき、サードパーティの ENet サーバーへの接続や、独自のネットワーク構成に向いています。",
  },
  "HTTP Server": {
    title: "HTTP サーバー",
    description: "HTTP サーバーモジュールは、REST API、静的ファイルの配信、Server-Sent Events に対応します。バックエンド、ゲームアセットの配信、対話的な Web エンドポイントを、Blazium プロジェクトから直接ホストできます。ツール、マルチプレイヤーのバックエンド、組み込みサーバーに使えます。",
  },
  "RCON Protocol": {
    title: "RCON プロトコル",
    description: "標準の Source RCON プロトコルに対応した、クライアントとサーバーの両方を備えています。認証、リモートコマンドの実行、複数パケットの応答受信ができ、専用サーバーやゲーム内コンソールを、ネイティブの性能とエンジン統合で遠隔管理できます。",
  },
  "Socket.IO Client": {
    title: "Socket.IO クライアント",
    description: "ネイティブの Socket.IO クライアントで、対応するサーバーとリアルタイムの双方向通信ができます。名前空間、ルーム、イベント、確認応答、自動再接続、JSON データに対応し、チャット、ライブマルチプレイヤー、対話的な Web サービスに向いています。",
  },
  "IRC Client": {
    title: "IRC クライアント",
    description: "Node ラッパー付きの本格的な IRC クライアントです。RFC 1459/2812、IRCv3 拡張、SSL/TLS、SASL、DCC 転送に対応します。自動ポーリングとシグナルによるイベント処理で、リアルタイムチャット、コミュニティ機能、ボットをゲームに組み込めます。",
  },
  "OBS Client": {
    title: "OBS クライアント",
    description: "Blazium プロジェクトから OBS Studio を直接制御できます。シーンの切り替え、録画や配信の開始と停止、ソースの管理、OBS のイベントへの反応により、ゲームロジックと配信制作を密に連携できます。",
  },
  "Crowd Control": {
    title: "Crowd Control",
    description: "ネイティブの Crowd Control 連携により、配信者が視聴者にゲーム内の効果をリアルタイムで発動させられます。パラメータ付きの独自エフェクトを定義し、ゲームパックにまとめ、HTTP と WebSocket で通信して、視聴者が直接参加する配信を作れます。",
  },
  "Twitch API": {
    title: "Twitch API",
    description: "Twitch Helix API へネイティブにアクセスし、認証付きで配信データ、チャット連携、フォロワーやサブスクライバーの情報などを取得できます。外部 SDK や複雑な HTTP ラッパーなしで、オーバーレイ、リワード、ライブイベント、コミュニティ機能を作れます。",
  },
  "Kick API": {
    title: "Kick API",
    description: "ネイティブの Kick API 対応により、チャット、チャンネルデータ、対話機能を現代的な配信プラットフォームへつなげます。Kick のエコシステムを Blazium プロジェクトから第一級で扱い、届ける相手を広げられます。",
  },
  "Steamworks Support": {
    title: "Steamworks 対応",
    description: "以前の GodotSteam を外したあとに用意された、ファーストパーティの Steam モジュールです。実績、統計、インベントリ、Web API チケット、バックエンド認証を提供します。多くのゲームが最初から必要とする Steam 機能を、外部依存なしで PC 向けに組み込めます。",
  },
  "Discord Integration": {
    title: "Discord 連携",
    description: "ネイティブの Discord Social SDK と Embedded App 対応により、リッチプレゼンス、ソーシャル機能、Discord Activities としての公開ができます。DiscordEmbeddedAppClient ノードが環境の検出とサービス連携を担い、Discord への展開を容易にします。",
  },
  "Microsoft GDK": {
    title: "Microsoft GDK",
    description: "Microsoft Game Development Kit を統合しています。実績、プレゼンス、リーダーボード、マルチプレイヤー向けの Xbox Services（XSAPI）に加え、専用の Xbox 出力ツール、MicrosoftGame.config のパッケージング、エディタプラグインにより、Blazium から PC と Xbox のタイトルを出荷できます。",
  },
  "Crash Reporting": {
    title: "クラッシュレポート",
    description: "ネイティブの CrashReporter シングルトンが、Breakpad でクラッシュ時のミニダンプを生成します。エンジン内の HTTP アップロード、サイドカーレポーターの起動、未送信レポートの管理、同意に応じた処理に対応します。識別情報は Analytics と共有され、アップロード方式は Disabled、In-Engine、Sidecar、Both から選べます。",
  },
  "General Analytics": {
    title: "汎用アナリティクス",
    description: "オプトインの Analytics シングルトンが、エディタかゲームかの文脈を自動で付けた JSON イベントをキューに入れ、設定した取り込みエンドポイントへ任意で POST します。同意の管理、匿名または識別モード、ユーザー識別、カスタムプロパティ、セッション追跡、ディスク上のキューとフラッシュのシグナルに対応し、テレメトリを確実に集められます。",
  },
  "POGR Integration": {
    title: "POGR 連携",
    description: "ネイティブの POGRClient ノードが、POGR のアナリティクス基盤との連携を簡単にします。少ない準備でイベントを送り、プレイヤーの参加や継続の分析、データに基づく設計判断に使える知見を受け取れます。",
  },
  "Agent Client Protocol": {
    title: "Agent Client Protocol",
    description: "JustAACP モジュールは、Claude Code などの AI コーディングエージェントを Agent Client Protocol でエディター内で動かします。エージェントはプロジェクトを読み、確認できる形で変更を提案し、ファイルに触れる前に許可を求めます。",
  },
  "ColdStorage Version Control": {
    title: "ColdStorage バージョン管理",
    description: "ColdStorage を使った、エディターの VCS パネル向けバージョン管理プロバイダーです。ステージ、コミット、差分、履歴、ブランチ、リモートを Blazium の中で扱え、サーバーがオフラインでも固まりません。",
  },
  "TrenchBroom Levels": {
    title: "TrenchBroom のレベル",
    description: "TrenchBroom、J.A.C.K.、NetRadiant Custom でレベルを作り、Blazium に取り込めます。プロジェクトから FGD エンティティ定義とゲーム設定を書き出し、.map ファイル、パレット、WAD テクスチャを読み込みます。",
  },
  "AI Context": {
    title: "AI コンテキスト",
    description: "システムプロンプト、現在のゲーム状態、キャラクターの記憶、直近の会話から、ゲーム内 AI 用のプロンプトを毎ターン組み立て、指定したトークン予算に収めます。やり取りを JSONL に記録して、確認や学習に使うこともできます。",
  },
  "AI Controller": {
    title: "AI コントローラー",
    description: "JSON スキーマで宣言したアクションを通じて、AI プレイヤーがゲームを操作できるようにします。選択はコードが実行する前に検証され、WebSocket で Neuro Game API を話し、テスト用のランダムなバックエンドも付いています。",
  },
  "Local Language Models": {
    title: "ローカル言語モデル",
    description: "llama.cpp で GGUF 言語モデルをプレイヤーのマシン上で動かします。サーバーも API キーも不要です。テキスト生成、チャットセッション、検索用の埋め込みに対応し、エクスポートプラグインがランタイムをゲームに同梱します。",
  },
  "Speech Recognition and Voice": {
    title: "音声認識と音声合成",
    description: "sherpa-onnx により、音声のテキスト化、テキストの読み上げ、発話検出をプレイヤーの端末上で行います。認識には Whisper、transducer、SenseVoice のモデル、発話検出には Silero を使えます。",
  },
  "JSON, JSONC and JSONL": {
    title: "JSON、JSONC、JSONL",
    description: "JSONFile は通常の JSON、コメント付き JSON、JSON Lines を読み書きし、拡張子でモードを選び、データの検証、整形、クエリもできます。スクリプトエディターは 3 つの形式すべてを色分けします。",
  },
  "Big Numbers": {
    title: "巨大な数値",
    description: "BlaziumBigNum は float の範囲をはるかに超える数値を扱い、四則演算、比較、1.5e300 のような指数表記に対応します。数値が増え続ける放置ゲームやインクリメンタルゲーム向けです。",
  },
  "OpenSSL TLS": {
    title: "OpenSSL TLS",
    description: "HTTPS、セキュア WebSocket、DTLS、Crypto クラスで mbedTLS の代わりに OpenSSL を使えます。スクリプトの API は変わらず、処理は OpenSSL が担います。",
  },
  "JWT Tokens": {
    title: "JWT トークン",
    description: "GDScript から JSON Web Token の作成、署名、デコード、検証ができます。署名は HS256 と RS256 に対応。ゲームサーバー、アカウント管理、リクエストの送信元を確かめる処理に役立ちます。",
  },
  "Navmesh Export for Servers": {
    title: "サーバー向けナビメッシュ書き出し",
    description: "エディターから 2D と 3D のナビゲーションメッシュを単純なデータとして書き出します。別の言語で書かれたゲームサーバーでも、クライアントと同じメッシュで経路探索できます。",
  },
  "Screensaver, Wallpaper and Autorun": {
    title: "スクリーンセーバー、壁紙、自動実行",
    description: "Windows 向けのエクスポート先が 3 つ。設定とロック解除のシーンを持つ .scr スクリーンセーバー、デスクトップアイコンの後ろで動くライブ壁紙、ディスクや USB メモリ用の autorun.inf です。",
  },
  "Interactive DVD": {
    title: "インタラクティブ DVD",
    description: "DVD のメニュー、ボタン、チャプターをシーンとして作り、家庭用プレーヤーで再生できる DVD-Video イメージを書き出します。ディスクに焼く前にエディターで操作を確認できます。",
  },
  "Web Game Portals": {
    title: "Web ゲームポータル",
    description: "Poki、CrazyGames、GameDistribution、Newgrounds、YouTube、TikTok、Telegram、WeChat などの SDK を 1 つの GDScript API で扱えます。広告、ゲームプレイイベント、ポータルの状態に対応。ポータル外では呼び出しが安全に何もしないので、デスクトップでのテストに特別なコードは不要です。",
  },
  "Discord Activities and YouTube Playables": {
    title: "Discord Activities と YouTube Playables",
    description: "Discord の Activity や YouTube の Playable として動くゲーム向けのエクスポート先と SDK バインディングです。一時停止と再開、セーブデータ、スコア、言語など、各プラットフォームが求める呼び出しを含みます。",
  },
  "Blazium Games SDK": {
    title: "Blazium Games SDK",
    description: "ゲームを Blazium Games プラットフォームにつなぎます。ログイン、ロビー、チャット、統計、実績、アイテムの受け渡しに対応。同じシングルトンがエディター、書き出したビルド、Blazium Games ランチャーの中で動きます。",
  },
  "Anticheat": {
    title: "アンチチート",
    description: "ゲームと一緒に配布する署名付きアンチチートランタイムを読み込み、そのパケットを自前のネットコードで運び、警告、ミュート、観戦、キックのための運用チャネルをサーバーに提供します。",
  },
  "Build Watermarking": {
    title: "ビルドの透かし",
    description: "書き出したビルドに身元と著作権の主張を埋め込み、あとでファイルをスキャンしてその証拠を見つけます。ゲームが流出したり、他人の名前で再アップロードされたりしたときに役立ちます。",
  },
  "Blazium Hub": {
    title: "Blazium Hub",
    description: "Blazium HubはWindowsとLinux向けの無料デスクトップアプリです。エディターのバージョンをインストールして切り替え、すべてのプロジェクトを開くバージョンと一緒に一覧で管理し、テンプレートから始め、エンジンのニュースを読み、Blazium Gamesに公開できます。クラッシュレポートやバグチケットも同じウィンドウで扱えます。",
  },
  "Multi-User Editing": {
    title: "複数人での同時編集",
    description: "複数の人が同じプロジェクトを同時に編集でき、ゴーストカーソルで他の人の作業場所がわかります。参加者は閲覧者、編集者、管理者のいずれかとして参加し、セッションにはパスワードを設定でき、サインインには署名付きJWTトークンを使えます。テストではロール、トークンの検証、セッションの開始と終了、エディターのドックを確認しています。",
  },
  "Skills for AI Coding Assistants": {
    title: "AIコーディングアシスタント向けスキル",
    description: "Blazium Skillsは、Claude Code、Cursor、Codex、GrokにBlaziumでの開発方法を教えます。blazium_4.8系に実在するAPIだけを使う、7パック・113個のテスト済みスキルと、タスクに必要なものだけを読み込むルーターがあります。Blazium Subagentsは51エージェントのゲームスタジオを追加します。無料、MITライセンスです。",
  },
  "DDDBrowser Levels": {
    title: "DDDBrowserのレベル",
    description: "スポーン、ポータル、ボリューム、モデル、テキスト、画像、音声、Luauスクリプト用のノードでDDDBrowserのレベルを作れます。エクスポーターはシーンを検証してOBJメッシュやアセットと一緒にscene.jsonを書き出し、ローカルのプレビューサーバーで結果をブラウザで試せます。",
  },
  "ENet over WebRTC": {
    title: "WebRTC経由のENet",
    description: "BlaziumのロビーセッションでENetのマルチプレイヤー通信をWebRTCデータチャネルに流します。シグナリングクライアントがblazium-signalサーバー経由でプレイヤーをつなぎ、blazium-turnが対になるリレーサーバーです。",
  },
  "Town SDK": {
    title: "Town SDK",
    description: "ENetでゲームをTownServerにつなぐクライアントです。テストではサインイン、リージョン間の移動、バトル、管理コマンド、切断後の再接続を確認しています。",
  },
  "Warcry Voice Chat": {
    title: "Warcryボイスチャット",
    description: "ENetでWarcryサーバーと通信するOpusボイスチャットクライアントです。サインイン、チャンネルへの参加と退出、ミュート、スピーカーミュート、プッシュトゥトーク、音量、参加や退出のリアルタイム更新を扱います。録音と再生用のオーディオバスも自動で設定します。",
  },
} as const satisfies Record<FeatureTitle, { readonly title: string; readonly description: string }>;

export const featureLinkLabels = {
  "Read the article": "記事を読む",
  "MCP module tests": "MCP モジュールのテスト",
  "GitHub Repo": "GitHub リポジトリ",
  "Autowork module tests": "Autowork モジュールのテスト",
  "Remote Control module tests": "リモート制御モジュールのテスト",
  "Asset Tags module tests": "アセットタグモジュールのテスト",
  "Semantic Search module tests": "セマンティック検索モジュールのテスト",
  "Tiled Importer module tests": "Tiled インポーターモジュールのテスト",
  "GOAP module tests": "GOAP モジュールのテスト",
  "Luau module tests": "Luau モジュールのテスト",
  "SQLite tests": "SQLite のテスト",
  "CSV module tests": "CSV モジュールのテスト",
  "INI module tests": "INI モジュールのテスト",
  "DotENV module tests": "DotENV モジュールのテスト",
  "GIF module tests": "GIF モジュールのテスト",
  "ENet module tests": "ENet モジュールのテスト",
  "HTTP server module tests": "HTTP サーバーモジュールのテスト",
  "RCON module tests": "RCON モジュールのテスト",
  "Socket.IO module tests": "Socket.IO モジュールのテスト",
  "IRC module tests": "IRC モジュールのテスト",
  "OBS client module tests": "OBS クライアントモジュールのテスト",
  "Crowd Control module tests": "Crowd Control モジュールのテスト",
  "Twitch API module tests": "Twitch API モジュールのテスト",
  "Kick API module tests": "Kick API モジュールのテスト",
  "Steam module tests": "Steam モジュールのテスト",
  "Discord module tests": "Discord モジュールのテスト",
  "GDK module tests": "GDK モジュールのテスト",
  "Crash Reporter module tests": "クラッシュレポーターモジュールのテスト",
  "Analytics module tests": "アナリティクスモジュールのテスト",
  "Test project": "テストプロジェクト",
  "Learn more": "詳しく見る",
  "Multi-user editor module tests": "同時編集モジュールのテスト",
  "DDDBrowser module tests": "DDDBrowserモジュールのテスト",
  "ENet over WebRTC module tests": "WebRTC経由ENetモジュールのテスト",
  "Town SDK module tests": "Town SDKモジュールのテスト",
  "Warcry module tests": "Warcryモジュールのテスト",
} as const satisfies Record<FeatureLinkLabel, string>;
