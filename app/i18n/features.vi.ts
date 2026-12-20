import { featuresList } from "~/data/features";

type FeatureCategory = keyof typeof featuresList;
type FeatureEntry = (typeof featuresList)[FeatureCategory][number];
type FeatureTitle = FeatureEntry["title"];
type LabelsOf<T> = T extends { readonly links: readonly { readonly label: infer L }[] }
  ? L extends string ? L : never
  : never;
type FeatureLinkLabel = LabelsOf<FeatureEntry>;

export const featureCategories = {
  "Developer Tools": "Công cụ cho nhà phát triển",
  "Scripting Languages": "Ngôn ngữ script",
  "Physics Systems": "Hệ thống vật lý",
  "Platform Support": "Hỗ trợ nền tảng",
  "Data Handling": "Xử lý dữ liệu",
  "Networking Modules": "Mô-đun mạng",
  "Streaming Tools": "Công cụ phát trực tiếp",
  "Platform SDKs": "SDK nền tảng",
  "Analytics Systems": "Hệ thống phân tích",
  "AI in Games": "AI trong trò chơi",
  "Security": "Bảo mật",
} as const satisfies Record<FeatureCategory, string>;

export const features = {
  "Visual Editor": {
    title: "Trình soạn thảo trực quan",
    description: "Trình soạn thảo trực quan đầy đủ tính năng cung cấp môi trường phát triển tích hợp, dùng được trên Linux, macOS và Windows. Trình soạn thảo có chỉnh sửa cộng tác thời gian thực cho nhiều người dùng, để nhiều nhà phát triển có thể làm việc đồng thời trên cùng một dự án, cùng các giao thức điều khiển từ xa, tích hợp máy chủ MCP cho tác nhân AI với hàng trăm công cụ, và khả năng chạy toàn bộ trình soạn thảo ở chế độ VR.",
  },
  "MCP Integration": {
    title: "Tích hợp MCP",
    description: "Mô-đun JustAMCP tích hợp sẵn nhúng một máy chủ Model Context Protocol (MCP) đầy đủ trực tiếp vào trình soạn thảo Blazium. Tác nhân AI có quyền truy cập tối đa 308 công cụ chuyên biệt để kiểm tra và chỉnh sửa cảnh, script, tài nguyên, shader, tilemap, chủ đề giao diện, tài liệu và nhiều nội dung khác. Giao vận HTTP có thể truyền trực tuyến, hỗ trợ tác vụ bất đồng bộ, phân trang, điểm cuối lúc chạy và tích hợp sâu với API của trình soạn thảo giúp tự động hóa dự án bằng AI một cách liền mạch, không cần cầu nối bên ngoài.",
  },
  "Blazium CLI": {
    title: "Blazium CLI",
    description: "Blazium CLI chính thức là công cụ dòng lệnh mạnh mẽ để cài đặt và quản lý trình soạn thảo trên các kênh phát hành, tiền phát hành và hàng đêm, đăng ký dự án cục bộ, tự cập nhật, và điều khiển từ xa chuyên sâu các phiên trình soạn thảo đang chạy. Công cụ hỗ trợ liên kết sâu (blazium://), cài đặt mẫu, chạy kiểm thử Autowork, đánh giá mã GDScript/Lua, xem nhật ký, điều khiển trình gỡ lỗi và chọn phiên đang chạy, nên rất hợp cho tự động hóa, tích hợp liên tục và các quy trình không giao diện.",
  },
  "Autowork Framework": {
    title: "Khung kiểm thử Autowork",
    description: "Autowork là khung kiểm thử tích hợp sẵn, được gắn sâu vào engine, để kiểm thử đơn vị, kiểm thử tích hợp, mô phỏng và kiểm thử hồi quy một cách nhanh và đáng tin cậy. Bạn có thể viết kiểm thử tự động cho hệ thống lối chơi, quy trình kiểm định và xác minh dự án ngay trong Blazium, không cần công cụ bên ngoài, nhờ đó duy trì đảm bảo chất lượng liên tục suốt quá trình phát triển.",
  },
  "Remote Control": {
    title: "Điều khiển từ xa",
    description: "Bạn có thể điều khiển từ xa engine hoặc trình soạn thảo đang chạy bằng Blazium CLI và các giao thức điều khiển từ xa riêng. Cách này rất hợp cho tự động hóa, máy chủ không giao diện, các quy trình tích hợp liên tục và các phiên gỡ lỗi trực tiếp, mang đến cho nhà phát triển những cách mạnh mẽ để tương tác với dự án từ script bên ngoài hoặc máy từ xa, bằng các lệnh nhận biết từng phiên đang chạy.",
  },
  "Asset Tags": {
    title: "Thẻ tài nguyên",
    description: "Hệ thống gắn thẻ tài nguyên phân cấp, tích hợp sẵn, với sổ đăng ký đầy đủ, bộ máy truy vấn, lớp lưu trữ bền vững, ngăn xếp hoàn tác và làm lại, cùng hỗ trợ tệp đi kèm. Bạn có thể sắp xếp, lọc và tra cứu ngược tài nguyên theo thẻ tùy chỉnh và phân cấp ngay trong trình soạn thảo lẫn lúc chạy, mở ra các quy trình quản lý tài nguyên mạnh, sắp xếp tự động và tích hợp với tìm kiếm ngữ nghĩa.",
  },
  "Semantic Search": {
    title: "Tìm kiếm ngữ nghĩa",
    description: "Tìm kiếm ngữ nghĩa và từ vựng nâng cao cho tài nguyên dự án, dùng vector nhúng, xếp hạng BM25, hợp nhất thứ hạng, tiến trình nền bất đồng bộ và cầu nối tới hệ thống thẻ tài nguyên. Bạn có thể tìm tài nguyên theo nghĩa thay vì khớp chính xác tên tệp, với hỗ trợ tìm kiếm kết hợp, bộ lọc và chỉ mục lưu bền giúp tăng tốc việc duyệt và khám phá trong các dự án lớn.",
  },
  "Tiled Importer": {
    title: "Trình nhập Tiled",
    description: "Bạn có thể dễ dàng nhập các bản đồ tạo bằng trình soạn thảo bản đồ Tiled phổ biến. Bạn cũng có thể đưa quy trình thiết kế màn chơi bên ngoài vào dự án Blazium, với hỗ trợ tilemap, lớp, đối tượng và thuộc tính, để việc chuyển từ Tiled sang hệ thống 2D của engine được suôn sẻ.",
  },
  "GOAP System": {
    title: "Hệ thống GOAP",
    description: "Mô-đun GOAP tích hợp sẵn, dùng để lập kế hoạch hành động theo mục tiêu, cho phép NPC và tác nhân chọn hành động linh hoạt dựa trên trạng thái thế giới, thay vì dựa vào máy trạng thái cứng nhắc. Bạn có thể xây dựng hành vi AI thông minh hơn và linh hoạt hơn, với kế hoạch có thể kiểm tra, mục tiêu động, và tích hợp liền mạch vào hệ thống cảnh cùng hệ thống script.",
  },
  "GDScript": {
    title: "GDScript",
    description: "Blazium hỗ trợ đầy đủ GDScript, ngôn ngữ script bậc cao lấy cảm hứng từ Python, được tích hợp chặt với engine. Bạn có thể viết logic trò chơi nhanh và tự nhiên với kiểu tĩnh tùy chọn, nhiều tính năng ngôn ngữ mạnh, hàm hạng nhất, và truy cập liền mạch tới nút, tín hiệu và tài nguyên. GDScript hợp cho cả tạo mẫu nhanh lẫn mã sản xuất, với công cụ trình soạn thảo và hiệu năng rất tốt.",
  },
  "C#": {
    title: "C#",
    description: "Bạn có thể tận dụng hỗ trợ C# và .NET hạng nhất, đầy đủ, cho logic trò chơi hiệu năng cao, các thư viện quen thuộc và công cụ nâng cao. Có sẵn toán tử swizzle, hỗ trợ VSCodium và bản dựng đa nền tảng, kể cả Android. Rất hợp với các đội ngũ đến từ Unity hoặc các hệ sinh thái C# khác, đồng thời vẫn giữ tích hợp sâu với engine và tương thích GDExtension.",
  },
  "Luau (Experimental)": {
    title: "Luau (thử nghiệm)",
    description: "Hỗ trợ script Luau ở dạng thử nghiệm cho phép viết mã dựa trên Lua với hiệu năng cao, dành cho kết nối mạng, logic máy chủ và các hệ thống có thể lập trình bằng script. Mô-đun được thiết kế hướng tới các máy chủ trò chơi có thể lập trình bằng script trong tương lai, để nhà phát triển viết mã mạng và mã phía máy chủ ngay trong engine, đồng thời vẫn hoàn toàn mang tính thử nghiệm và đang được cải thiện tích cực.",
  },
  "Godot Physics": {
    title: "Vật lý Godot",
    description: "Các engine vật lý Godot kinh điển cho cả 2D và 3D vẫn có sẵn đầy đủ và đã được tối ưu. Chúng mô phỏng vật thể cứng, vật thể mềm, nhân vật và phương tiện một cách đáng tin cậy, với nhiều tùy chọn cấu hình, khớp nối và xử lý va chạm, tích hợp liền mạch với hệ thống cảnh và các ngôn ngữ script.",
  },
  "Jolt Physics": {
    title: "Vật lý Jolt",
    description: "Jolt Physics hiệu năng cao được tích hợp như một lựa chọn hiện đại cho mô phỏng 3D. Jolt mang lại vật lý vật thể cứng, vật thể mềm và phương tiện rất tốt, với khả năng mở rộng và tính tất định vượt trội, đồng thời hỗ trợ các tính năng nâng cao như nội suy vật lý, bước mô phỏng thủ công và khớp nối không hoạt động, cho những cơ chế chơi sáng tạo.",
  },
  "Multi Platform Export": {
    title: "Xuất đa nền tảng",
    description: "Bạn có thể xuất dự án chỉ với một lần nhấn ra một loạt nền tảng rộng, gồm Windows, macOS, Linux, Android, iOS, web (HTML5) và console thông qua chuỗi công cụ Blazium. Hỗ trợ còn mở rộng tới các hệ thống đời cũ như PS1 và PS2 qua các chuỗi công cụ tùy chỉnh, Discord Embedded Apps, YouTube Playables và nhiều nền tảng khác, tất cả từ một dự án duy nhất.",
  },
  "Blazium Toolchain": {
    title: "Chuỗi công cụ Blazium",
    description: "Chuỗi công cụ Blazium chính thức là công cụ dòng lệnh chuyên dụng, tải các trình biên dịch console vào bộ nhớ đệm cục bộ và dựng sản phẩm cho PS1, PS2, N64 và Interactive DVD. Công cụ này hỗ trợ các hồ sơ thiết lập (compile, dev, iso/rom), stub thời gian chạy của hệ khách, dự án mẫu, hoàn thiện bản ISO/ROM, chạy trên giả lập và các chế độ ngoại tuyến. Trình biên dịch và SDK được tải khi cần, trong khi trình soạn thảo theo giấy phép MIT chỉ khởi chạy tệp nhị phân, nhờ đó có thể xuất thật sự ra console đời cũ và Interactive DVD từ các dự án Blazium hiện đại.",
  },
  "SQLite Support": {
    title: "Hỗ trợ SQLite",
    description: "Mô-đun SQLite3 chính chủ cung cấp đầy đủ khả năng cơ sở dữ liệu, với các nút chuyên dụng, tài nguyên, công cụ sao lưu, xử lý BLOB và hỗ trợ truy vấn nâng cao. Rất hợp cho lưu trữ cục bộ, hệ thống lưu trò chơi, dữ liệu trò chơi có cấu trúc và ứng dụng ưu tiên ngoại tuyến, với hiệu năng cao cùng những cải thiện về độ tin cậy trong các bản phát hành gần đây.",
  },
  "CSV Handling": {
    title: "Xử lý CSV",
    description: "Mô-đun DotCSV đọc và ghi CSV nhẹ, linh hoạt, ngay trong engine. Rất hợp cho bảng dữ liệu trò chơi, xuất cấu hình, nhập từ bảng tính, bản địa hóa vượt ra ngoài bản dịch đơn giản, và mọi quy trình dữ liệu văn bản có cấu trúc, kèm các thiết lập nhập đã được mở rộng.",
  },
  "INI Configuration": {
    title: "Cấu hình INI",
    description: "DotINI đọc và ghi trực quan các tệp cấu hình kiểu INI, kèm kiểm tra kiểu tùy chỉnh. Bạn có thể quản lý thiết lập, dữ liệu có cấu trúc và tùy chọn dự án một cách gọn gàng, đồng thời giữ cấu hình tách khỏi mã để việc triển khai và tinh chỉnh theo từng môi trường trở nên dễ hơn.",
  },
  "DotENV Support": {
    title: "Hỗ trợ DotENV",
    description: "DotENV tải biến môi trường và bí mật từ các tệp .env nằm cạnh tệp thực thi. Bạn có thể giữ cấu hình nhạy cảm bên ngoài kiểm soát mã nguồn, hỗ trợ các môi trường triển khai khác nhau, và đơn giản hóa việc quản lý bí mật cho máy chủ cùng phần phục vụ nhiều người chơi, mà không cần ghi cứng giá trị.",
  },
  "GIF Support": {
    title: "Hỗ trợ GIF",
    description: "Việc tải và xử lý GIF được tích hợp sẵn giúp đưa tài nguyên GIF động vào dự án của bạn một cách liền mạch. Bạn có thể dùng chúng cho thành phần giao diện, hiệu ứng hạt, đoạn cắt cảnh, hoặc bất kỳ nội dung hình ảnh nào hưởng lợi từ chuỗi ảnh động nhẹ, không cần thư viện bên ngoài.",
  },
  "ENet Networking": {
    title: "Kết nối mạng ENet",
    description: "Một hiện thực ENet cấp thấp và linh hoạt chạy song song với API nhiều người chơi cấp cao tiêu chuẩn. Bạn có thể tạo host tùy chỉnh, quản lý máy ngang hàng và xử lý giao tiếp ở mức gói tin với toàn quyền kiểm soát, rất hợp để kết nối tới máy chủ ENet của bên thứ ba hoặc xây dựng các kiến trúc mạng chuyên biệt.",
  },
  "HTTP Server": {
    title: "Máy chủ HTTP",
    description: "Mô-đun máy chủ HTTP đầy đủ hỗ trợ REST API, phục vụ tệp tĩnh và Server-Sent Events. Bạn có thể lưu trữ dịch vụ phía máy chủ, phục vụ tài nguyên trò chơi, hoặc tạo điểm cuối web tương tác trực tiếp từ dự án Blazium, dùng cho công cụ, phần máy chủ của trò chơi nhiều người hoặc máy chủ nhúng.",
  },
  "RCON Protocol": {
    title: "Giao thức RCON",
    description: "Hỗ trợ đầy đủ máy khách và máy chủ RCON, hiện thực giao thức Source RCON tiêu chuẩn. Bạn có thể xác thực, thực thi lệnh từ xa và nhận phản hồi gồm nhiều gói tin, để quản trị từ xa máy chủ chuyên dụng hoặc bảng lệnh trong trò chơi, với hiệu năng gốc và tích hợp sâu vào engine.",
  },
  "Socket.IO Client": {
    title: "Máy khách Socket.IO",
    description: "Máy khách Socket.IO tích hợp sẵn cho phép giao tiếp hai chiều theo thời gian thực với mọi máy chủ tương thích Socket.IO. Hỗ trợ không gian tên, phòng, sự kiện, xác nhận, kết nối lại tự động và dữ liệu JSON khiến máy khách này rất hợp cho trò chuyện, chơi nhiều người trực tiếp hoặc dịch vụ web tương tác.",
  },
  "IRC Client": {
    title: "Máy khách IRC",
    description: "Máy khách IRC đầy đủ tính năng, kèm lớp bọc Node, hỗ trợ RFC 1459/2812, phần mở rộng IRCv3, SSL/TLS, SASL và truyền DCC. Bạn có thể tích hợp trò chuyện thời gian thực, tính năng cộng đồng hoặc chức năng bot trực tiếp vào trò chơi, với thăm dò tự động và xử lý sự kiện dựa trên tín hiệu.",
  },
  "OBS Client": {
    title: "Máy khách OBS",
    description: "Bạn có thể điều khiển OBS Studio trực tiếp từ trong dự án Blazium: chuyển cảnh, bắt đầu và dừng ghi hình hoặc phát trực tiếp, quản lý nguồn, và phản ứng với sự kiện của OBS để gắn chặt logic trò chơi với quy trình sản xuất buổi phát.",
  },
  "Crowd Control": {
    title: "Crowd Control",
    description: "Tích hợp Crowd Control có sẵn giúp người phát trực tiếp cho phép người xem kích hoạt hiệu ứng trong trò chơi theo thời gian thực. Bạn có thể định nghĩa hiệu ứng tùy chỉnh kèm tham số, sắp chúng thành các gói trò chơi, và xử lý giao tiếp HTTP cùng WebSocket cho những trải nghiệm phát trực tiếp tương tác, thu hút khán giả một cách trực tiếp.",
  },
  "Twitch API": {
    title: "Twitch API",
    description: "Quyền truy cập gốc và đầy đủ tới Twitch Helix API cho phép gửi yêu cầu đã xác thực để lấy dữ liệu buổi phát, tích hợp trò chuyện, thông tin người theo dõi và người đăng ký, cùng nhiều dữ liệu khác. Bạn có thể dựng lớp phủ, hệ thống phần thưởng, trình kích hoạt sự kiện trực tiếp và tính năng cộng đồng mà không cần SDK bên ngoài hay lớp bọc HTTP phức tạp.",
  },
  "Kick API": {
    title: "Kick API",
    description: "Hỗ trợ Kick API tích hợp sẵn mang đến khả năng tích hợp nền tảng phát trực tiếp hiện đại cho trò chuyện, dữ liệu kênh và các tính năng tương tác. Bạn có thể mở rộng phạm vi khán giả ra ngoài các nền tảng truyền thống, với hỗ trợ hạng nhất cho hệ sinh thái Kick đang phát triển ngay trong dự án Blazium của bạn.",
  },
  "Steamworks Support": {
    title: "Hỗ trợ Steamworks",
    description: "Mô-đun Steam chính chủ cung cấp thành tựu, thống kê, kho đồ, vé Web API và xác thực phía máy chủ, sau khi GodotSteam trước đây được gỡ bỏ. Bạn có thể tích hợp các tính năng Steam một cách gốc cho bản phát hành trên PC, với những phần mà hầu hết trò chơi cần ngay từ ngày đầu, không phụ thuộc vào thành phần bên ngoài.",
  },
  "Discord Integration": {
    title: "Tích hợp Discord",
    description: "Hỗ trợ tích hợp sẵn cho Discord Social SDK và Embedded App cho phép hiện diện phong phú, các tính năng xã hội, và việc phát hành trò chơi dưới dạng Discord Activities. Nút DiscordEmbeddedAppClient đảm nhiệm phát hiện môi trường và tích hợp dịch vụ liền mạch, để triển khai lên Discord trở nên dễ dàng.",
  },
  "Microsoft GDK": {
    title: "Microsoft GDK",
    description: "Tích hợp đầy đủ Microsoft Game Development Kit, gồm Xbox Services (XSAPI) cho thành tựu, hiện diện, bảng xếp hạng và chơi nhiều người, cùng công cụ xuất Xbox chuyên dụng, đóng gói MicrosoftGame.config và phần bổ trợ cho trình soạn thảo, để phát hành tựa trò chơi PC và Xbox từ Blazium.",
  },
  "Crash Reporting": {
    title: "Báo cáo sự cố",
    description: "Đối tượng đơn CrashReporter tích hợp sẵn dùng Breakpad để tạo minidump khi xảy ra sự cố, với hỗ trợ tải lên bằng HTTP trong engine, khởi chạy trình báo cáo đi kèm, quản lý báo cáo đang chờ và các quy trình có xét đến sự đồng ý. Danh tính được chia sẻ với phần Phân tích, và các chế độ tải lên gồm Disabled, In-Engine, Sidecar hoặc Both, để xử lý sự cố trên bản sản xuất một cách linh hoạt.",
  },
  "General Analytics": {
    title: "Phân tích tổng quát",
    description: "Đối tượng đơn Analytics chỉ chạy khi bạn chọn tham gia. Nó xếp hàng các sự kiện JSON, tự gắn ngữ cảnh trình soạn thảo hoặc trò chơi, và có thể POST chúng tới điểm cuối tiếp nhận mà bạn cấu hình được. Hệ thống hỗ trợ quản lý sự đồng ý, chế độ ẩn danh hoặc đã định danh, nhận dạng người dùng, thuộc tính tùy chỉnh, theo dõi phiên, và hàng đợi trên đĩa với tín hiệu xả hàng đợi, để thu thập dữ liệu đo lường một cách đáng tin cậy.",
  },
  "POGR Integration": {
    title: "Tích hợp POGR",
    description: "Nút POGRClient tích hợp sẵn giúp việc tích hợp với nền tảng phân tích POGR trở nên đơn giản. Bạn có thể gửi sự kiện và nhận các nhận định một cách hiệu quả về mức độ gắn bó của người chơi, về khả năng giữ chân, và cho các quyết định thiết kế dựa trên dữ liệu, chỉ với rất ít bước chuẩn bị.",
  },
  "Agent Client Protocol": {
    title: "Agent Client Protocol",
    description: "Mô-đun JustAACP chạy các tác tử lập trình AI như Claude Code ngay trong trình chỉnh sửa qua Agent Client Protocol. Tác tử thấy dự án của bạn, đề xuất thay đổi để bạn xem lại và hỏi trước khi đụng vào tệp.",
  },
  "ColdStorage Version Control": {
    title: "Quản lý phiên bản ColdStorage",
    description: "Một nhà cung cấp quản lý phiên bản cho bảng VCS của trình chỉnh sửa, dựa trên ColdStorage. Staging, commit, diff, lịch sử, nhánh và remote đều dùng được trong Blazium, và nhà cung cấp vẫn phản hồi khi máy chủ ngoại tuyến.",
  },
  "TrenchBroom Levels": {
    title: "Màn chơi từ TrenchBroom",
    description: "Dựng màn chơi trong TrenchBroom, J.A.C.K. hoặc NetRadiant Custom rồi đưa vào Blazium. Mô-đun tạo định nghĩa thực thể FGD và cấu hình trò chơi từ dự án của bạn, đồng thời đọc tệp .map, bảng màu và texture WAD.",
  },
  "AI Context": {
    title: "Ngữ cảnh AI",
    description: "Mỗi lượt, dựng prompt cho AI trong game từ system prompt, trạng thái game hiện tại, ký ức của nhân vật và cuộc trò chuyện gần đây, cắt gọn theo ngân sách token bạn đặt. Có thể ghi mọi lượt trao đổi ra JSONL để xem lại hoặc huấn luyện.",
  },
  "AI Controller": {
    title: "Bộ điều khiển AI",
    description: "Cho phép người chơi AI hành động trong game qua các hành động bạn khai báo bằng JSON schema. Mô-đun kiểm tra từng lựa chọn trước khi code của bạn thực thi, hỗ trợ Neuro Game API qua WebSocket và có backend ngẫu nhiên để kiểm thử.",
  },
  "Local Language Models": {
    title: "Mô hình ngôn ngữ cục bộ",
    description: "Chạy mô hình ngôn ngữ GGUF trên máy của người chơi bằng llama.cpp, không cần máy chủ hay khóa API. Sinh văn bản, giữ một phiên trò chuyện hoặc chuyển văn bản thành embedding để tìm kiếm. Một plugin xuất bản sẽ đóng gói runtime cùng game.",
  },
  "Speech Recognition and Voice": {
    title: "Nhận dạng và tổng hợp giọng nói",
    description: "Chuyển giọng nói thành văn bản, văn bản thành giọng nói và phát hiện hoạt động giọng nói trên thiết bị của người chơi, qua sherpa-onnx. Hỗ trợ mô hình Whisper, transducer và SenseVoice để nhận dạng, và Silero để biết khi nào có người nói.",
  },
  "JSON, JSONC and JSONL": {
    title: "JSON, JSONC và JSONL",
    description: "JSONFile tải và lưu JSON thường, JSON có chú thích và JSON Lines, chọn chế độ theo phần mở rộng của tệp, đồng thời kiểm tra, định dạng và truy vấn dữ liệu. Trình soạn script tô màu cả ba định dạng.",
  },
  "Big Numbers": {
    title: "Số lớn",
    description: "BlaziumBigNum lưu các số vượt xa phạm vi của float, với phép tính, so sánh và định dạng khoa học như 1.5e300. Dành cho game idle và incremental, nơi các con số không ngừng tăng.",
  },
  "OpenSSL TLS": {
    title: "OpenSSL TLS",
    description: "Dùng OpenSSL thay cho mbedTLS cho HTTPS, WebSocket bảo mật, DTLS và lớp Crypto. Script của bạn giữ nguyên API, còn OpenSSL làm việc bên dưới.",
  },
  "JWT Tokens": {
    title: "Token JWT",
    description: "Tạo, ký, giải mã và xác minh JSON Web Token từ GDScript, với chữ ký HS256 và RS256. Hữu ích cho máy chủ game, hệ thống tài khoản và mọi thứ cần kiểm tra ai đã gửi yêu cầu.",
  },
  "Navmesh Export for Servers": {
    title: "Xuất navmesh cho máy chủ",
    description: "Xuất lưới điều hướng 2D và 3D từ trình chỉnh sửa thành dữ liệu đơn giản, để máy chủ game viết bằng ngôn ngữ khác tìm đường trên cùng lưới với client.",
  },
  "Screensaver, Wallpaper and Autorun": {
    title: "Trình bảo vệ màn hình, hình nền và autorun",
    description: "Ba đích xuất cho Windows: trình bảo vệ màn hình .scr kèm cảnh cài đặt và mở khóa, hình nền động chạy phía sau biểu tượng desktop, và tệp autorun.inf cho đĩa và USB.",
  },
  "Interactive DVD": {
    title: "DVD tương tác",
    description: "Thiết kế menu, nút và chương DVD dưới dạng cảnh và xuất ảnh DVD-Video mà đầu đĩa có thể phát. Thử điều hướng trong trình chỉnh sửa trước khi ghi đĩa.",
  },
  "Web Game Portals": {
    title: "Cổng game web",
    description: "Một API GDScript cho SDK của Poki, CrazyGames, GameDistribution, Newgrounds, YouTube, TikTok, Telegram, WeChat và các cổng khác: quảng cáo, sự kiện gameplay và trạng thái cổng. Các lệnh gọi an toàn khi không ở trên cổng, nên kiểm thử trên máy tính không cần code riêng.",
  },
  "Discord Activities and YouTube Playables": {
    title: "Discord Activities và YouTube Playables",
    description: "Đích xuất và liên kết SDK cho game chạy trong Discord dưới dạng Activity hoặc trên YouTube dưới dạng Playable, gồm cả các lệnh tạm dừng và tiếp tục, dữ liệu lưu, điểm số và ngôn ngữ mà mỗi nền tảng yêu cầu.",
  },
  "Blazium Games SDK": {
    title: "SDK Blazium Games",
    description: "Kết nối game với nền tảng Blazium Games: đăng nhập người chơi, sảnh chờ, trò chuyện, chỉ số, thành tựu và chuyển vật phẩm. Cùng một singleton chạy trong trình chỉnh sửa, trong bản build đã xuất và trong launcher Blazium Games.",
  },
  "Anticheat": {
    title: "Chống gian lận",
    description: "Nạp các runtime chống gian lận đã ký đi kèm game, chuyển gói tin của chúng qua mã mạng của chính bạn và cho máy chủ một kênh vận hành để cảnh cáo, tắt tiếng, theo dõi và đuổi người chơi.",
  },
  "Build Watermarking": {
    title: "Đánh dấu bản build",
    description: "Đánh dấu bản build đã xuất bằng danh tính và tuyên bố bản quyền, rồi sau này quét tệp để tìm lại bằng chứng đó. Hữu ích khi game bị rò rỉ hoặc bị đăng lại dưới tên người khác.",
  },
  "Blazium Hub": {
    title: "Blazium Hub",
    description: "Blazium Hub là ứng dụng desktop miễn phí cho Windows và Linux. Cài và chuyển giữa các phiên bản editor, giữ mọi dự án trong một danh sách cùng phiên bản dùng để mở, bắt đầu từ template, đọc tin tức về engine và phát hành lên Blazium Games, với báo cáo sự cố và ticket lỗi trong cùng một cửa sổ.",
  },
  "Multi-User Editing": {
    title: "Chỉnh sửa nhiều người",
    description: "Nhiều người có thể chỉnh sửa cùng một dự án cùng lúc, và con trỏ bóng mờ cho thấy người khác đang làm ở đâu. Mỗi người tham gia với vai trò người xem, biên tập viên hoặc quản trị viên, phiên có thể đặt mật khẩu và đăng nhập có thể dùng token JWT đã ký. Bài kiểm thử bao gồm vai trò, kiểm tra token, mở và dừng phiên, và dock của editor.",
  },
  "Skills for AI Coding Assistants": {
    title: "Skill cho trợ lý lập trình AI",
    description: "Blazium Skills dạy Claude Code, Cursor, Codex và Grok cách làm game với Blazium: 113 skill đã kiểm thử trong 7 gói, chỉ dùng các API thật sự có trên nhánh blazium_4.8, cùng một router chỉ nạp vài skill mà tác vụ cần. Blazium Subagents thêm một studio game gồm 51 agent. Miễn phí, giấy phép MIT.",
  },
  "DDDBrowser Levels": {
    title: "Màn chơi DDDBrowser",
    description: "Dựng màn chơi cho DDDBrowser bằng các node cho điểm xuất hiện, cổng, vùng, mô hình, chữ, hình ảnh, âm thanh và script Luau. Trình xuất kiểm tra scene rồi ghi scene.json kèm mesh OBJ và tài nguyên, và một máy chủ xem trước cục bộ phục vụ kết quả để bạn thử ngay trong trình duyệt.",
  },
  "ENet over WebRTC": {
    title: "ENet qua WebRTC",
    description: "Truyền lưu lượng multiplayer của ENet qua kênh dữ liệu WebRTC trong một phiên lobby Blazium. Một client tín hiệu kết nối người chơi qua máy chủ blazium-signal, và blazium-turn là máy chủ chuyển tiếp đi kèm.",
  },
  "Town SDK": {
    title: "Town SDK",
    description: "Một client kết nối game của bạn với TownServer qua ENet. Bộ kiểm thử bao gồm đăng nhập, di chuyển giữa các vùng, chiến đấu, lệnh quản trị và kết nối lại sau khi rớt mạng.",
  },
  "Warcry Voice Chat": {
    title: "Chat thoại Warcry",
    description: "Một client chat thoại Opus giao tiếp với máy chủ Warcry qua ENet. Nó xử lý đăng nhập, vào và rời kênh, tắt mic, tắt tiếng, nhấn để nói, âm lượng và cập nhật trực tiếp khi có người vào hoặc rời đi. Nó tự thiết lập các bus âm thanh để thu và phát.",
  },
} as const satisfies Record<FeatureTitle, { readonly title: string; readonly description: string }>;

export const featureLinkLabels = {
  "Read the article": "Đọc bài viết",
  "MCP module tests": "Kiểm thử mô-đun MCP",
  "GitHub Repo": "Kho GitHub",
  "Autowork module tests": "Kiểm thử mô-đun Autowork",
  "Remote Control module tests": "Kiểm thử mô-đun điều khiển từ xa",
  "Asset Tags module tests": "Kiểm thử mô-đun thẻ tài nguyên",
  "Semantic Search module tests": "Kiểm thử mô-đun tìm kiếm ngữ nghĩa",
  "Tiled Importer module tests": "Kiểm thử mô-đun trình nhập Tiled",
  "GOAP module tests": "Kiểm thử mô-đun GOAP",
  "Luau module tests": "Kiểm thử mô-đun Luau",
  "SQLite tests": "Kiểm thử SQLite",
  "CSV module tests": "Kiểm thử mô-đun CSV",
  "INI module tests": "Kiểm thử mô-đun INI",
  "DotENV module tests": "Kiểm thử mô-đun DotENV",
  "GIF module tests": "Kiểm thử mô-đun GIF",
  "ENet module tests": "Kiểm thử mô-đun ENet",
  "HTTP server module tests": "Kiểm thử mô-đun máy chủ HTTP",
  "RCON module tests": "Kiểm thử mô-đun RCON",
  "Socket.IO module tests": "Kiểm thử mô-đun Socket.IO",
  "IRC module tests": "Kiểm thử mô-đun IRC",
  "OBS client module tests": "Kiểm thử mô-đun máy khách OBS",
  "Crowd Control module tests": "Kiểm thử mô-đun Crowd Control",
  "Twitch API module tests": "Kiểm thử mô-đun Twitch API",
  "Kick API module tests": "Kiểm thử mô-đun Kick API",
  "Steam module tests": "Kiểm thử mô-đun Steam",
  "Discord module tests": "Kiểm thử mô-đun Discord",
  "GDK module tests": "Kiểm thử mô-đun GDK",
  "Crash Reporter module tests": "Kiểm thử mô-đun báo cáo sự cố",
  "Analytics module tests": "Kiểm thử mô-đun phân tích",
  "Test project": "Dự án kiểm thử",
  "Learn more": "Tìm hiểu thêm",
  "Multi-user editor module tests": "Kiểm thử module nhiều người",
  "DDDBrowser module tests": "Kiểm thử module DDDBrowser",
  "ENet over WebRTC module tests": "Kiểm thử module ENet qua WebRTC",
  "Town SDK module tests": "Kiểm thử module Town SDK",
  "Warcry module tests": "Kiểm thử module Warcry",
} as const satisfies Record<FeatureLinkLabel, string>;
