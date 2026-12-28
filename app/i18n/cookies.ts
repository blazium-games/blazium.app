import type { Locale } from "./locale";

type Row = { purpose: string; lifetime: string };

export type CookieCopy = {
  /** Also the heading of the list. */
  nav: string;
  intro: string;
  head: { name: string; purpose: string; lifetime: string; consent: string };
  kinds: { cookie: string; local: string; session: string };
  no: string;
  link: string;
  rows: { cloudflare: Row; locale: Row; health: Row; scroll: Row; reload: Row };
};

/** All that this site keeps in a browser. A new cookie or stored value needs a row here; none of these needs consent. */
export const STORED: { name: string; kind: keyof CookieCopy["kinds"]; row: keyof CookieCopy["rows"] }[] = [
  { name: "__cf_bm", kind: "cookie", row: "cloudflare" },
  { name: "blazium_locale", kind: "cookie", row: "locale" },
  { name: "blazium-page-health", kind: "local", row: "health" },
  { name: "react-router-scroll-positions", kind: "session", row: "scroll" },
  { name: "react-router-manifest-version", kind: "session", row: "reload" },
];

export const cookies: Record<Locale, CookieCopy> = {
  "en": {
    nav: "Cookies",
    intro: "This website sets no advertising or analytics cookies. The table lists everything it keeps in your browser. You can delete it in your browser's settings at any time.",
    head: { name: "Name", purpose: "Purpose", lifetime: "Lifetime", consent: "Needs consent" },
    kinds: { cookie: "Cookie", local: "Local storage", session: "Session storage" },
    no: "No",
    link: "See everything this website keeps in your browser",
    rows: {
      cloudflare: { purpose: "Tells people from bots. It is set by Cloudflare, whose network our hosting provider DigitalOcean uses, not by us. blazium.app and cdn.blazium.app each set their own. Page scripts cannot read it.", lifetime: "30 minutes after your last visit" },
      locale: { purpose: "Remembers the language you chose, so that the home page opens in it. It is set only when you choose a language.", lifetime: "1 year" },
      health: { purpose: "Remembers that you allowed page errors and page speed. It is set only when you tick the box on this page.", lifetime: "Until you clear the box" },
      scroll: { purpose: "Remembers how far you scrolled, so that going back takes you to the same place.", lifetime: "Until you close the tab" },
      reload: { purpose: "Stops a page from reloading again and again after we update the website.", lifetime: "Until you close the tab" },
    },
  },
  "ja": {
    nav: "Cookie",
    intro: "このサイトは広告用や分析用の Cookie を使用しません。ブラウザに保存するものは、すべて下の表に載せています。ブラウザの設定からいつでも削除できます。",
    head: { name: "名前", purpose: "目的", lifetime: "保存期間", consent: "同意が必要" },
    kinds: { cookie: "Cookie", local: "ローカルストレージ", session: "セッションストレージ" },
    no: "いいえ",
    link: "このサイトがブラウザに保存するものをすべて見る",
    rows: {
      cloudflare: { purpose: "人とボットを見分けます。設定するのは当社ではなく Cloudflare です。当社のホスティング事業者 DigitalOcean が同社のネットワークを使っています。blazium.app と cdn.blazium.app がそれぞれ別に設定します。ページのスクリプトからは読み取れません。", lifetime: "最後のアクセスから 30 分" },
      locale: { purpose: "選んだ言語を記憶し、ホームページをその言語で開きます。言語を選んだときだけ保存します。", lifetime: "1 年" },
      health: { purpose: "ページのエラーと速度の送信を許可したことを記憶します。このページのチェックボックスをオンにしたときだけ保存します。", lifetime: "チェックを外すまで" },
      scroll: { purpose: "スクロールした位置を記憶し、前のページに戻ったときに同じ場所を表示します。", lifetime: "タブを閉じるまで" },
      reload: { purpose: "サイトの更新後に、ページが何度も再読み込みされるのを防ぎます。", lifetime: "タブを閉じるまで" },
    },
  },
  "zh-cn": {
    nav: "Cookie",
    intro: "本网站不使用广告或分析 Cookie。下表列出了它保存在你浏览器中的所有内容。你可以随时在浏览器设置中删除。",
    head: { name: "名称", purpose: "用途", lifetime: "保存时间", consent: "需要同意" },
    kinds: { cookie: "Cookie", local: "本地存储", session: "会话存储" },
    no: "否",
    link: "查看本网站保存在你浏览器中的所有内容",
    rows: {
      cloudflare: { purpose: "用于区分真人和机器人。它由 Cloudflare 设置，而不是我们；我们的托管服务商 DigitalOcean 使用 Cloudflare 的网络。blazium.app 和 cdn.blazium.app 各自设置一个。页面脚本无法读取它。", lifetime: "你最后一次访问后 30 分钟" },
      locale: { purpose: "记住你选择的语言，以便用该语言打开首页。只有在你选择语言时才会保存。", lifetime: "1 年" },
      health: { purpose: "记住你已允许发送页面错误和页面速度。只有在你勾选本页的复选框时才会保存。", lifetime: "直到你取消勾选" },
      scroll: { purpose: "记住你滚动到的位置，返回时会回到同一处。", lifetime: "直到你关闭标签页" },
      reload: { purpose: "防止网站更新后页面反复重新加载。", lifetime: "直到你关闭标签页" },
    },
  },
  "ko": {
    nav: "쿠키",
    intro: "이 웹사이트는 광고나 분석용 쿠키를 사용하지 않습니다. 브라우저에 저장하는 모든 항목을 표에 적었습니다. 브라우저 설정에서 언제든지 삭제할 수 있습니다.",
    head: { name: "이름", purpose: "목적", lifetime: "보관 기간", consent: "동의 필요" },
    kinds: { cookie: "쿠키", local: "로컬 저장소", session: "세션 저장소" },
    no: "아니요",
    link: "이 웹사이트가 브라우저에 저장하는 모든 항목 보기",
    rows: {
      cloudflare: { purpose: "사람과 봇을 구분합니다. 저희가 아니라 Cloudflare가 설정합니다. 저희 호스팅 업체인 DigitalOcean이 Cloudflare의 네트워크를 사용합니다. blazium.app과 cdn.blazium.app이 각각 따로 설정합니다. 페이지 스크립트는 읽을 수 없습니다.", lifetime: "마지막 방문 후 30분" },
      locale: { purpose: "선택한 언어를 기억해 홈페이지를 그 언어로 엽니다. 언어를 선택할 때만 저장합니다.", lifetime: "1년" },
      health: { purpose: "페이지 오류와 속도 전송을 허용했다는 것을 기억합니다. 이 페이지의 확인란을 선택할 때만 저장합니다.", lifetime: "확인란을 해제할 때까지" },
      scroll: { purpose: "스크롤한 위치를 기억해 뒤로 갔을 때 같은 곳을 보여 줍니다.", lifetime: "탭을 닫을 때까지" },
      reload: { purpose: "웹사이트를 업데이트한 뒤 페이지가 계속 새로고침되지 않게 합니다.", lifetime: "탭을 닫을 때까지" },
    },
  },
  "ru": {
    nav: "Файлы cookie",
    intro: "Этот сайт не использует рекламные и аналитические файлы cookie. В таблице указано всё, что он хранит в вашем браузере. Вы можете удалить это в любой момент в настройках браузера.",
    head: { name: "Название", purpose: "Назначение", lifetime: "Срок хранения", consent: "Нужно согласие" },
    kinds: { cookie: "Файл cookie", local: "Локальное хранилище", session: "Хранилище сеанса" },
    no: "Нет",
    link: "Посмотреть всё, что сайт хранит в вашем браузере",
    rows: {
      cloudflare: { purpose: "Отличает людей от ботов. Его устанавливает Cloudflare, сетью которой пользуется наш хостинг-провайдер DigitalOcean, а не мы. blazium.app и cdn.blazium.app устанавливают каждый свой. Скрипты страницы не могут его прочитать.", lifetime: "30 минут после вашего последнего посещения" },
      locale: { purpose: "Запоминает выбранный язык, чтобы главная страница открывалась на нём. Сохраняется, только когда вы выбираете язык.", lifetime: "1 год" },
      health: { purpose: "Запоминает, что вы разрешили отправлять ошибки и скорость страниц. Сохраняется, только когда вы ставите галочку на этой странице.", lifetime: "Пока вы не снимете галочку" },
      scroll: { purpose: "Запоминает, докуда вы прокрутили страницу, чтобы при возврате открыть то же место.", lifetime: "Пока вы не закроете вкладку" },
      reload: { purpose: "Не даёт странице перезагружаться снова и снова после обновления сайта.", lifetime: "Пока вы не закроете вкладку" },
    },
  },
  "uk": {
    nav: "Файли cookie",
    intro: "Цей сайт не використовує рекламні й аналітичні файли cookie. У таблиці вказано все, що він зберігає у вашому браузері. Ви можете видалити це будь-коли в налаштуваннях браузера.",
    head: { name: "Назва", purpose: "Призначення", lifetime: "Термін зберігання", consent: "Потрібна згода" },
    kinds: { cookie: "Файл cookie", local: "Локальне сховище", session: "Сховище сеансу" },
    no: "Ні",
    link: "Переглянути все, що сайт зберігає у вашому браузері",
    rows: {
      cloudflare: { purpose: "Відрізняє людей від ботів. Його встановлює Cloudflare, мережею якої користується наш хостинг-провайдер DigitalOcean, а не ми. blazium.app і cdn.blazium.app встановлюють кожен свій. Скрипти сторінки не можуть його прочитати.", lifetime: "30 хвилин після вашого останнього відвідування" },
      locale: { purpose: "Запам'ятовує вибрану мову, щоб головна сторінка відкривалася нею. Зберігається, лише коли ви вибираєте мову.", lifetime: "1 рік" },
      health: { purpose: "Запам'ятовує, що ви дозволили надсилати помилки та швидкість сторінок. Зберігається, лише коли ви ставите позначку на цій сторінці.", lifetime: "Поки ви не знімете позначку" },
      scroll: { purpose: "Запам'ятовує, докуди ви прокрутили сторінку, щоб після повернення відкрити те саме місце.", lifetime: "Поки ви не закриєте вкладку" },
      reload: { purpose: "Не дає сторінці перезавантажуватися знову і знову після оновлення сайту.", lifetime: "Поки ви не закриєте вкладку" },
    },
  },
  "es-mx": {
    nav: "Cookies",
    intro: "Este sitio web no usa cookies de publicidad ni de análisis. La tabla muestra todo lo que guarda en tu navegador. Puedes borrarlo cuando quieras en la configuración del navegador.",
    head: { name: "Nombre", purpose: "Para qué sirve", lifetime: "Duración", consent: "Requiere permiso" },
    kinds: { cookie: "Cookie", local: "Almacenamiento local", session: "Almacenamiento de sesión" },
    no: "No",
    link: "Ver todo lo que este sitio web guarda en tu navegador",
    rows: {
      cloudflare: { purpose: "Distingue a las personas de los bots. La pone Cloudflare, cuya red usa nuestro proveedor de alojamiento DigitalOcean, no nosotros. blazium.app y cdn.blazium.app ponen cada uno la suya. Los scripts de la página no pueden leerla.", lifetime: "30 minutos después de tu última visita" },
      locale: { purpose: "Recuerda el idioma que elegiste para que la página de inicio se abra en él. Solo se guarda cuando eliges un idioma.", lifetime: "1 año" },
      health: { purpose: "Recuerda que permitiste enviar los errores y la velocidad de las páginas. Solo se guarda cuando marcas la casilla de esta página.", lifetime: "Hasta que desmarques la casilla" },
      scroll: { purpose: "Recuerda hasta dónde te desplazaste, para que al volver atrás llegues al mismo lugar.", lifetime: "Hasta que cierres la pestaña" },
      reload: { purpose: "Evita que una página se recargue una y otra vez después de actualizar el sitio web.", lifetime: "Hasta que cierres la pestaña" },
    },
  },
  "es-es": {
    nav: "Cookies",
    intro: "Este sitio web no usa cookies de publicidad ni de análisis. La tabla muestra todo lo que guarda en tu navegador. Puedes borrarlo cuando quieras en los ajustes del navegador.",
    head: { name: "Nombre", purpose: "Para qué sirve", lifetime: "Duración", consent: "Requiere permiso" },
    kinds: { cookie: "Cookie", local: "Almacenamiento local", session: "Almacenamiento de sesión" },
    no: "No",
    link: "Ver todo lo que este sitio web guarda en tu navegador",
    rows: {
      cloudflare: { purpose: "Distingue a las personas de los bots. La pone Cloudflare, cuya red usa nuestro proveedor de alojamiento DigitalOcean, no nosotros. blazium.app y cdn.blazium.app ponen cada uno la suya. Los scripts de la página no pueden leerla.", lifetime: "30 minutos después de tu última visita" },
      locale: { purpose: "Recuerda el idioma que elegiste para que la página de inicio se abra en él. Solo se guarda cuando eliges un idioma.", lifetime: "1 año" },
      health: { purpose: "Recuerda que permitiste enviar los errores y la velocidad de las páginas. Solo se guarda cuando marcas la casilla de esta página.", lifetime: "Hasta que desmarques la casilla" },
      scroll: { purpose: "Recuerda hasta dónde te desplazaste, para que al volver atrás llegues al mismo sitio.", lifetime: "Hasta que cierres la pestaña" },
      reload: { purpose: "Evita que una página se recargue una y otra vez después de actualizar el sitio web.", lifetime: "Hasta que cierres la pestaña" },
    },
  },
  "pt-br": {
    nav: "Cookies",
    intro: "Este site não usa cookies de publicidade nem de análise. A tabela mostra tudo o que ele guarda no seu navegador. Você pode apagar quando quiser nas configurações do navegador.",
    head: { name: "Nome", purpose: "Para que serve", lifetime: "Duração", consent: "Precisa de permissão" },
    kinds: { cookie: "Cookie", local: "Armazenamento local", session: "Armazenamento da sessão" },
    no: "Não",
    link: "Ver tudo o que este site guarda no seu navegador",
    rows: {
      cloudflare: { purpose: "Diferencia pessoas de bots. Ele é criado pela Cloudflare, cuja rede é usada pelo nosso provedor de hospedagem DigitalOcean, e não por nós. blazium.app e cdn.blazium.app criam cada um o seu. Os scripts da página não conseguem lê-lo.", lifetime: "30 minutos depois da sua última visita" },
      locale: { purpose: "Lembra o idioma que você escolheu, para que a página inicial abra nele. Só é criado quando você escolhe um idioma.", lifetime: "1 ano" },
      health: { purpose: "Lembra que você permitiu o envio de erros e da velocidade das páginas. Só é criado quando você marca a caixa nesta página.", lifetime: "Até você desmarcar a caixa" },
      scroll: { purpose: "Lembra até onde você rolou a página, para que ao voltar você caia no mesmo lugar.", lifetime: "Até você fechar a aba" },
      reload: { purpose: "Evita que uma página recarregue várias vezes seguidas depois que atualizamos o site.", lifetime: "Até você fechar a aba" },
    },
  },
  "de": {
    nav: "Cookies",
    intro: "Diese Website setzt keine Werbe- oder Analyse-Cookies. Die Tabelle nennt alles, was sie in deinem Browser speichert. Du kannst es jederzeit in den Einstellungen deines Browsers löschen.",
    head: { name: "Name", purpose: "Zweck", lifetime: "Dauer", consent: "Einwilligung nötig" },
    kinds: { cookie: "Cookie", local: "Lokaler Speicher", session: "Sitzungsspeicher" },
    no: "Nein",
    link: "Alles ansehen, was diese Website in deinem Browser speichert",
    rows: {
      cloudflare: { purpose: "Unterscheidet Menschen von Bots. Es kommt nicht von uns, sondern von Cloudflare, dessen Netz unser Hosting-Anbieter DigitalOcean nutzt. blazium.app und cdn.blazium.app setzen je ein eigenes. Skripte auf der Seite können es nicht lesen.", lifetime: "30 Minuten nach deinem letzten Besuch" },
      locale: { purpose: "Merkt sich die Sprache, die du gewählt hast, damit die Startseite darin öffnet. Es wird nur gesetzt, wenn du eine Sprache wählst.", lifetime: "1 Jahr" },
      health: { purpose: "Merkt sich, dass du Seitenfehler und Ladezeiten erlaubt hast. Der Eintrag entsteht nur, wenn du das Kästchen auf dieser Seite ankreuzt.", lifetime: "Bis du das Häkchen entfernst" },
      scroll: { purpose: "Merkt sich, wie weit du gescrollt hast, damit du beim Zurückgehen an derselben Stelle landest.", lifetime: "Bis du den Tab schließt" },
      reload: { purpose: "Verhindert, dass eine Seite nach einer Aktualisierung der Website immer wieder neu lädt.", lifetime: "Bis du den Tab schließt" },
    },
  },
  "fr": {
    nav: "Cookies",
    intro: "Ce site ne dépose aucun cookie publicitaire ou d'analyse. Le tableau indique tout ce qu'il conserve dans votre navigateur. Vous pouvez le supprimer à tout moment dans les réglages de votre navigateur.",
    head: { name: "Nom", purpose: "Rôle", lifetime: "Durée", consent: "Accord nécessaire" },
    kinds: { cookie: "Cookie", local: "Stockage local", session: "Stockage de session" },
    no: "Non",
    link: "Voir tout ce que ce site conserve dans votre navigateur",
    rows: {
      cloudflare: { purpose: "Distingue les personnes des robots. Il est déposé par Cloudflare, dont notre hébergeur DigitalOcean utilise le réseau, et non par nous. blazium.app et cdn.blazium.app déposent chacun le leur. Les scripts des pages ne peuvent pas le lire.", lifetime: "30 minutes après votre dernière visite" },
      locale: { purpose: "Retient la langue que vous avez choisie, pour que la page d'accueil s'ouvre dans cette langue. Il n'est déposé que si vous choisissez une langue.", lifetime: "1 an" },
      health: { purpose: "Retient que vous avez autorisé l'envoi des erreurs et de la vitesse des pages. Il n'est enregistré que si vous cochez la case sur cette page.", lifetime: "Jusqu'à ce que vous décochiez la case" },
      scroll: { purpose: "Retient où vous en étiez dans la page, pour vous y ramener quand vous revenez en arrière.", lifetime: "Jusqu'à la fermeture de l'onglet" },
      reload: { purpose: "Évite qu'une page se recharge sans cesse après une mise à jour du site.", lifetime: "Jusqu'à la fermeture de l'onglet" },
    },
  },
  "pl": {
    nav: "Pliki cookie",
    intro: "Ta strona nie używa reklamowych ani analitycznych plików cookie. Tabela pokazuje wszystko, co strona zapisuje w twojej przeglądarce. Możesz to usunąć w każdej chwili w ustawieniach przeglądarki.",
    head: { name: "Nazwa", purpose: "Cel", lifetime: "Czas przechowywania", consent: "Wymaga zgody" },
    kinds: { cookie: "Plik cookie", local: "Pamięć lokalna", session: "Pamięć sesji" },
    no: "Nie",
    link: "Zobacz wszystko, co ta strona zapisuje w twojej przeglądarce",
    rows: {
      cloudflare: { purpose: "Odróżnia ludzi od botów. Ustawia go Cloudflare, z którego sieci korzysta nasz dostawca hostingu DigitalOcean, a nie my. blazium.app i cdn.blazium.app ustawiają osobne pliki. Skrypty na stronie nie mogą go odczytać.", lifetime: "30 minut po twojej ostatniej wizycie" },
      locale: { purpose: "Zapamiętuje wybrany język, aby strona główna otwierała się w tym języku. Jest zapisywany tylko wtedy, gdy wybierzesz język.", lifetime: "1 rok" },
      health: { purpose: "Zapamiętuje zgodę na wysyłanie błędów i szybkości stron. Jest zapisywany tylko wtedy, gdy zaznaczysz pole na tej stronie.", lifetime: "Do odznaczenia pola" },
      scroll: { purpose: "Zapamiętuje, jak daleko przewinięto stronę, aby po powrocie pokazać to samo miejsce.", lifetime: "Do zamknięcia karty" },
      reload: { purpose: "Zapobiega ciągłemu przeładowywaniu strony po aktualizacji witryny.", lifetime: "Do zamknięcia karty" },
    },
  },
  "zh-tw": {
    nav: "Cookie",
    intro: "本網站不使用廣告或分析 Cookie。下表列出它儲存在你瀏覽器中的所有內容。你可以隨時在瀏覽器設定中刪除。",
    head: { name: "名稱", purpose: "用途", lifetime: "保存時間", consent: "需要同意" },
    kinds: { cookie: "Cookie", local: "本機儲存空間", session: "工作階段儲存空間" },
    no: "否",
    link: "查看本網站儲存在你瀏覽器中的所有內容",
    rows: {
      cloudflare: { purpose: "用來分辨真人和機器人。它由 Cloudflare 設定，而不是我們；我們的主機服務商 DigitalOcean 使用 Cloudflare 的網路。blazium.app 和 cdn.blazium.app 各自設定一個。頁面指令碼無法讀取它。", lifetime: "你最後一次造訪後 30 分鐘" },
      locale: { purpose: "記住你選擇的語言，讓首頁以該語言開啟。只有在你選擇語言時才會儲存。", lifetime: "1 年" },
      health: { purpose: "記住你已允許傳送頁面錯誤和頁面速度。只有在你勾選本頁的核取方塊時才會儲存。", lifetime: "直到你取消勾選" },
      scroll: { purpose: "記住你捲動到的位置，返回時會回到同一處。", lifetime: "直到你關閉分頁" },
      reload: { purpose: "避免網站更新後頁面一再重新載入。", lifetime: "直到你關閉分頁" },
    },
  },
  "vi": {
    nav: "Cookie",
    intro: "Trang web này không đặt cookie quảng cáo hay phân tích. Bảng này liệt kê mọi thứ trang lưu trong trình duyệt của bạn. Bạn có thể xóa bất cứ lúc nào trong phần cài đặt của trình duyệt.",
    head: { name: "Tên", purpose: "Mục đích", lifetime: "Thời hạn", consent: "Cần bạn cho phép" },
    kinds: { cookie: "Cookie", local: "Bộ nhớ cục bộ", session: "Bộ nhớ phiên" },
    no: "Không",
    link: "Xem mọi thứ trang web này lưu trong trình duyệt của bạn",
    rows: {
      cloudflare: { purpose: "Phân biệt người với bot. Cookie này do Cloudflare đặt, không phải chúng tôi; nhà cung cấp máy chủ DigitalOcean của chúng tôi dùng mạng của họ. blazium.app và cdn.blazium.app mỗi nơi đặt một cookie riêng. Tập lệnh trên trang không đọc được cookie này.", lifetime: "30 phút sau lần truy cập cuối của bạn" },
      locale: { purpose: "Ghi nhớ ngôn ngữ bạn đã chọn để trang chủ mở bằng ngôn ngữ đó. Chỉ được lưu khi bạn chọn ngôn ngữ.", lifetime: "1 năm" },
      health: { purpose: "Ghi nhớ rằng bạn đã cho phép gửi lỗi trang và tốc độ trang. Chỉ được lưu khi bạn đánh dấu ô trên trang này.", lifetime: "Đến khi bạn bỏ đánh dấu ô" },
      scroll: { purpose: "Ghi nhớ bạn đã cuộn đến đâu để khi quay lại bạn về đúng chỗ đó.", lifetime: "Đến khi bạn đóng thẻ" },
      reload: { purpose: "Giúp trang không tải lại liên tục sau khi chúng tôi cập nhật trang web.", lifetime: "Đến khi bạn đóng thẻ" },
    },
  },
  "tl": {
    nav: "Cookies",
    intro: "Walang cookies para sa ads o analytics ang website na ito. Nakalista sa table ang lahat ng itinatago nito sa browser mo. Puwede mo itong burahin anumang oras sa settings ng browser mo.",
    head: { name: "Pangalan", purpose: "Para saan", lifetime: "Gaano katagal", consent: "Kailangan ng pahintulot" },
    kinds: { cookie: "Cookie", local: "Local storage", session: "Session storage" },
    no: "Hindi",
    link: "Tingnan ang lahat ng itinatago ng website na ito sa browser mo",
    rows: {
      cloudflare: { purpose: "Tinutukoy kung tao o bot ang bumibisita. Galing ito sa Cloudflare, hindi sa amin; ginagamit ng hosting provider naming DigitalOcean ang network nila. May kani-kaniyang cookie ang blazium.app at cdn.blazium.app. Hindi ito mababasa ng mga script sa page.", lifetime: "30 minuto pagkatapos ng huli mong pagbisita" },
      locale: { purpose: "Tinatandaan ang wikang pinili mo para doon magbukas ang home page. Nase-save lang ito kapag pumili ka ng wika.", lifetime: "1 taon" },
      health: { purpose: "Tinatandaan na pinayagan mong ipadala ang mga error at bilis ng page. Nase-save lang ito kapag nilagyan mo ng check ang box sa page na ito.", lifetime: "Hanggang alisin mo ang check" },
      scroll: { purpose: "Tinatandaan kung hanggang saan ka nag-scroll para bumalik ka sa parehong puwesto.", lifetime: "Hanggang isara mo ang tab" },
      reload: { purpose: "Pinipigilang mag-reload nang paulit-ulit ang page pagkatapos naming i-update ang website.", lifetime: "Hanggang isara mo ang tab" },
    },
  },
};
