# Khuôn video The Economic English Brief (từ 15/12/2026)

Mục tiêu: giữ người xem qua 3 giây đầu và xem hết video. Hai tín hiệu TikTok coi trọng nhất là thời gian xem và tỉ lệ xem hết; lượt lưu, chia sẻ và bình luận cũng được tính.

## Định hướng kênh (chủ kênh nhắc lại ngày 25/12)

Kênh là **một bản tin tiếng Anh**: qua mỗi tập người xem học được tiếng Anh và cập nhật tin tức, xu hướng. Nội dung phải chất lượng, không rập khuôn.

- **Không xây tập quanh một con số.** Các tập 23–24/12 và những đề tài đề xuất ngày 25/12 đều chọn tin vì có một con số gây chú ý (8%, 2,9 triệu tỷ, 561 đồng, 400 triệu, 299 mã) rồi lấy số đó làm mở đầu. Chủ kênh không đồng tình: video thành "con số của ngày", còn tiếng Anh và câu chuyện bị đẩy xuống thứ yếu. Con số chỉ là chi tiết trong thân bài khi cần.
- **Chọn tin vì câu chuyện và giá trị tiếng Anh**: tin người ta đang bàn, chạm vào đời sống hoặc là xu hướng, và có cách nói tiếng Anh đáng học.
- **Không rập khuôn**: mỗi tập khác nhau ở cách kể, không chỉ ở hiệu ứng mở đầu.
- **Mở đầu theo nội dung, đích đến là kiến thức**: tùy tin mà chọn cách mở đầu (một tình huống quen thuộc, một câu hỏi, một tiêu đề báo tiếng Anh…), miễn là người xem học được điều gì đó ngay từ đầu, ví dụ một cụm từ tiếng Anh dùng được trong đời sống. Thân bài trả lời: chuyện gì, vì sao, mình nên làm gì. Phần ôn ưu tiên cụm từ (collocation, phrasal verb) có câu ví dụ, không chỉ từ đơn.
- **Chữ phải dễ hiểu ngay** (chủ kênh nhắc ngày 25/12): thuật ngữ báo chí như "kiều hối" thì giải nghĩa ngay trên màn hình bằng lời thường ("KIỀU HỐI = TIỀN GỬI VỀ NHÀ"); câu tiếng Việt nói rõ ai làm gì ("Mỹ thu thuế 1% nếu người gửi trả bằng tiền mặt"); tiêu đề tiếng Anh nói thẳng nội dung ("3 tips before you send money"), không chơi chữ khó hiểu.

## Mở đầu cố định "Today News" (chủ kênh chốt ngày 26/12, theo mẫu Canva)

Từ 26/12, mọi tập mở đầu bằng một khung cố định (kiểu `today` trong code), chỉ đổi chữ và nền:

- Trên cùng: tên kênh **• THE ECONOMIC ENGLISH BRIEF** đúng kiểu cũ (chữ đậm, chấm đỏ), chủ kênh chốt ngày 26/12.
- Nhãn vàng **Today News**, ngay dưới là nhãn đen ghi ngày bằng tiếng Anh ("December 26th 2026").
- Tiêu đề hôm nay bằng tiếng Anh, chữ vàng nghiêng thật to, 1–2 dòng ("Sending money home", "Low-emission zone"). Tiêu đề chỉ có chữ, nằm thẳng trên ảnh, KHÔNG có khối nền phía sau (chủ kênh nhắc ngày 26/12); chỉ có thanh vàng dọc bên trái chạy xuống tới khung vàng đậm.
- Dưới tiêu đề là khung vàng đậm có 2–3 dòng chữ trắng tiếng Việt: giải nghĩa thuật ngữ rồi nói hôm nay cập nhật gì ("Sàn chứng khoán: nơi mua bán cổ phiếu. Từ thứ Hai 28/12, 299 mã ở HNX chuyển sang HOSE. Nhà đầu tư cần biết gì?"). Giải nghĩa bằng dấu hai chấm, không dùng dấu "=" (chủ kênh nhắc ngày 26/12).
- Chữ đứng yên từ khung đầu, không nháy, không nảy. Chỉ có nền chuyển động nhẹ.
- Nền là **ảnh thật** khớp nội dung (ảnh của chủ kênh, CC0 hoặc public domain; không hiện dòng ghi nguồn). Riêng tin tiền chảy về Việt Nam thì giữ quả địa cầu có tiền bay về làm nền (chủ kênh thích).
- **Chủ kênh thích cảnh động** cho mở đầu (như cảnh chuyển tiền bị khoá, tiền bay về): có một hành động diễn ra ngay trên nền. Nhưng **người trong cảnh phải là người thật trong ảnh/video thật**, không vẽ người kiểu hoạt hình (chủ kênh nhắc ngày 27/12). Không có ảnh/video thật đúng cảnh thì dựng chuyển động bằng đồ vật thật (giấy tờ, chữ viết tay, con dấu...), không ghép người thật vào cảnh họ không có mặt; hoặc xin chủ kênh gửi ảnh/video (ví dụ từ Canva).
- Ví dụ 27/12 (vay vốn sinh viên): `doc` trong hook `today` vẽ tờ "GIẤY ĐỀ NGHỊ VAY VỐN" nằm trên bàn học ngay từ khung đầu (`enterAt: 0`, chủ kênh muốn tờ đơn có mặt từ đầu bài, nền khác ảnh người), bút mực xanh điền từng dòng, ký tên, rồi con dấu đỏ "ĐÃ DUYỆT" đóng xuống.
- Font: Poppins nghiêng cho chữ tiếng Anh; Be Vietnam Pro cho dòng tiếng Việt (Poppins không có dấu tiếng Việt).
- Vị trí: tiêu đề và khung chữ nằm thấp như mẫu Canva (khung chữ kết thúc khoảng y 1680, chủ kênh muốn để thấp hơn); chữ không vượt x 930 để nút bên phải TikTok không che.

Vào bản tin thì giữ bố cục cũ (ảnh trên, tiếng Anh, tiếng Việt, cột từ vựng). Khung ảnh phía trên dùng ảnh thật khớp đúng đoạn tin, làm tối nhẹ (dim khoảng 0.4) cho ảnh vẫn nhìn rõ; tránh hình vẽ, icon minh hoạ kiểu hoạt hình. Thiếu ảnh nào thì báo chủ kênh để chủ kênh gửi.

## Cấu trúc một tập (khoảng 55–60 giây)

1. **Mở đầu (3 giây)**: phủ toàn màn hình, có hình ngay từ khung đầu tiên. Mỗi tập đổi một kiểu (xem bảng dưới).
2. **Bản tin**: giữ khuôn cũ, gồm màn hình tin, chữ Anh và Việt, cột từ vựng. Mỗi cảnh nên có ít nhất một lần cắt sang ảnh hoặc clip (`photos`, kiểu `cut`) trước khi hiện biểu đồ, và ảnh làm nền mờ (`backdrop`) sau đó. Ảnh cắt không kèm `kicker` hay `caption`: ảnh chỉ hiện chừng 1–2 giây, chữ trên ảnh vừa hiện đã tắt nên trông như nháy, lại trùng với thanh tiêu đề ngay dưới.
3. **Ôn nhanh** (`type: "review"`): 3–4 thẻ lật. Tiêu đề phần này viết bằng tiếng Anh, ví dụ "4 words from today's news". Mặt trước có từ tiếng Anh, ảnh và phiên âm, kèm thanh đếm "Nghĩa là gì?". Mặt sau có nghĩa tiếng Việt và câu ví dụ. Cuối phần này là nút "Lưu video để ôn lại".
4. **Câu hỏi cho bình luận** (`type: "card"`): một câu ngắn.
5. **Lời chào** (`type: "brand"`): khoảng 4 giây.

## Bài học 23/12: chữ mở đầu phải to

Bốn tập 20–22/12 (`receipt`, `split`, `notification`, `fineprint`) mở đầu bằng tiêu đề nhỏ chữ thường dồn lên góc trên, nền tối, hình vẽ nhỏ, ý chính tới giây 4–9 mới hiện. Lượt xem tụt rõ. Từ nay mọi kiểu mở đầu phải theo các quy tắc sau:

- **Khung đầu tiên đã đủ ý**: người xem lướt qua 1 giây vẫn đọc được tin là gì, không phải chờ chữ hiện dần.
- **Chữ to, in hoa, nằm giữa khung**: tiêu đề tiếng Việt cỡ 100–130 px, đậm 900, viền đen, từ khóa đặt trên ô vàng (`Caption`). Không quá 2 dòng; xuống dòng bằng `\n` để cụm tô vàng không bị tách.
- **Ảnh thật phủ kín màn hình**: không dùng nền xanh đen trơn làm nền chính.
- **Một nhịp chuyển động rõ trong giây đầu** (tem đập, cú cắt, chữ bật), không phải hiệu ứng mờ dần. Chữ to là để kể câu chuyện, không phải để phóng to một con số (xem Định hướng kênh).
- **Mở đầu khoảng 5 giây**, cả video khoảng 55–60 giây.

## Kiểu mở đầu: xoay vòng, không lặp lại hai tập liền nhau

| Kiểu (`hook.style`) | Tên | Hợp với |
|---|---|---|
| `counter` | Số chạy | Một con số gây sốc (1,8 tỷ, 9,2%) |
| `flashcuts` | Cắt nhanh | Tin có nhiều hình. Hỏi một câu, rồi tung con số |
| `question` | Câu hỏi bỏ ngỏ | Giấu đáp án `[[...]]`, cho người xem đoán |
| `versus` | Trước / Sau | So sánh hai mốc: lương, giá, lãi suất |
| `truefalse` | Đúng hay sai | Một nhận định dễ đoán sai. Đáp án nằm trong bản tin |
| `collage` | Ghép ảnh | Kiểu cũ: ảnh bật quanh con số |
| `moment` | Khoảnh khắc | Một sự kiện: đèn flash, tiếng ồn họp báo, đến khoảnh khắc (cái bắt tay) thì tiêu đề đóng dấu. Dùng ảnh hoặc clip hợp pháp, hoặc một hình vẽ tượng trưng (`fit: "contain"`) |
| `calendar` | Lịch đếm ngược | Tin gắn với một ngày (Tết, hạn chót): lịch xé từng tờ, đếm số ngày còn lại, câu hỏi đổi dưới lịch, rồi tấm vé trượt lên, giá hiện ra và con dấu đập xuống |
| `scale` | Cán cân | Tin so sánh hai mức giá của cùng một thứ (vàng SJC và thế giới…): hai đĩa cân cùng đặt một món, thẻ giá dưới mỗi đĩa lần lượt hiện số, rồi cán cân đổ hẳn về bên đắt và con số chênh lệch đập xuống |
| `receipt` | Hóa đơn | Tin chạm tới số tiền người xem trả (thuế, phí, giá…): phong cách điềm tĩnh kiểu tạp chí. Ảnh sắc nét nửa trên đẩy vào rất chậm, tiêu đề chữ thường xây dần từng dòng với một chữ nhấn màu vàng, một hóa đơn mẫu hiện sẵn từ khung đầu; khi lời đọc nhắc con số thì dòng đó được tô dấu, rồi bút đỏ gạch và sửa. Không rung, không "đập"; thoát bằng mờ dần |
| `split` | Tách đôi | Tin đối chiếu hai dòng tiền ngược chiều (xuất khẩu và nhập khẩu, thu và chi…): khung chia hai nửa, nửa trên ảnh, nửa dưới hình vẽ; mỗi nửa có nhãn song ngữ và con số hiện theo lời đọc. Khi lời đọc nêu khoảng chênh, đường chia trượt về phía nửa nhỏ hơn và một nhãn con số đặt lên đường chia. Điềm tĩnh, thoát bằng mờ dần |
| `notification` | Thông báo | Tin cảnh báo lừa đảo hoặc tình huống xảy ra trên điện thoại: một màn hình khóa vẽ tay (không logo ngân hàng hay ứng dụng thật), thông báo biến động số dư trượt xuống, số lạ gọi tới, lời người gọi hiện thành bong bóng theo lời đọc. Đến câu "Stop" màn hình tối lại, nút từ chối lớn dần và dòng vàng hiện lên. Điềm tĩnh, thoát bằng mờ dần |
| `fineprint` | Chữ nhỏ | Tin về khuyến mãi, quảng cáo, hợp đồng có điều kiện kèm theo: một poster khuyến mãi vẽ tay (không tên hay logo ngân hàng thật) với giải thưởng thật lớn ở trên và chữ nhỏ li ti ở dưới. Khi lời đọc nói "read the fine print", phần trên poster tối lại và kính lúp lướt dọc dòng chữ nhỏ, dừng ở từng cụm điều kiện và tô vàng cụm đó theo lời đọc. Điềm tĩnh, thoát bằng mờ dần. Đã làm tụt view (xem bài học 23/12): chỉ dùng lại khi đổi sang chữ to |
| `sticker` | Tem giá | Tin làm giá một món hằng ngày tăng hoặc giảm (thuế, phí, giá điện, xăng…): ảnh thật phủ màn hình, tiêu đề in hoa rất to giữa khung có cụm tô vàng, một món đồ vẽ tay không nhãn hiệu (ly nước, hộp hàng…) và một tem giá tròn màu vàng đập vào món đó ở giây 0,5, nhấp lại khi lời đọc nói con số; một câu hỏi thay dòng tiếng Anh. Mở đầu khoảng 5 giây, thoát bằng cú zoom |
| `zeros` | Đếm số 0 | Tin có một con số quá lớn để hình dung (nghìn tỷ, triệu tỷ đồng): ảnh thật phủ màn hình, tiêu đề in hoa rất to có con số trên ô vàng; bên dưới con số viết đủ bằng chữ số khổng lồ, các số 0 chờ sẵn dạng viền mờ rồi sáng vàng lần lượt kèm tiếng tách, một nhãn đỏ "15 SỐ 0!" đập vào góc đúng lúc lời đọc nói, rồi câu hỏi thay dòng tiếng Anh. Mở đầu khoảng 6–7 giây, thoát bằng cú zoom |
| `hold` | Tạm giữ | Tin về một quy định đổi việc người ta làm hằng ngày (chuyển tiền, thanh toán, thủ tục). Theo trình tự chủ kênh chọn ngày 25/12: cả màn hình là một app ngân hàng vẽ tay không thương hiệu đang chuyển một khoản tiền lớn; bấm nút đúng lúc lời đọc nói "send", nút quay vòng, rồi màn hình tối và mờ đi, ổ khoá sập xuống kèm rung; sau đó câu tiếng Anh chứa cụm từ cần học bật lên từng chữ ("YOUR TRANSFER IS **ON HOLD**"), rồi vào bản tin ngay. Không ảnh nền, không câu hỏi chen giữa. Khoảng 3,5 giây |
| `globe` | Quả địa cầu | Tin về tiền hoặc người đi qua biên giới: kiều hối, xuất khẩu, du khách, lao động ở nước ngoài. Quả địa cầu chấm sáng (bản đồ Natural Earth, phạm vi công cộng; Việt Nam tô vàng, có Hoàng Sa và Trường Sa) xoay dần về Việt Nam; phong bao lì xì bay theo vệt vàng từ từng nơi (nhãn tên nước bằng tiếng Anh), đáp xuống có vòng sáng và tiếng ting. Nhãn đỏ giải nghĩa thuật ngữ, câu tiếng Anh cần học hiện từ khung đầu ("SENDING MONEY **HOME**"). Khoảng 4,8 giây |
| `zone` | Vùng trên bản đồ | Quy định về nơi được đi, được vào: vùng phát thải thấp, phố cấm xe, khu hạn chế. Bản đồ đêm vẽ tay quanh một mốc dễ nhận (Hồ Gươm có cầu Thê Húc), viền xanh phát sáng vẽ quanh vùng. Xe máy xăng nhả khói chạy tới, bị chặn ở vạch (biển cấm, tiếng bíp) đúng lúc giọng đọc nói "only cleaner"; xe điện lướt vào có dấu tick và tiếng ting. Ngày áp dụng bật lên, rồi vùng nở rộng ra và hiện tên phường. Nhãn đỏ giải nghĩa thuật ngữ ("KHU HẠN CHẾ XE XẢ KHÓI"), thuật ngữ tiếng Anh hiện từ khung đầu ("LOW-EMISSION **ZONE**"). Khoảng 7 giây |
| `today` | Bản tin hôm nay | **Mở đầu cố định từ 26/12** (xem mục "Mở đầu cố định Today News"). Các kiểu khác chỉ còn để tham khảo trong cuộn mẫu |

- Chữ ở phần mở đầu viết bằng tiếng Việt, kèm một dòng tiếng Anh nhỏ (`english`). Chữ bọc trong `**...**` được tô nền vàng.
- Chọn kiểu mở đầu: thêm phương án vào `HOOK_OPTIONS` trong `src/Root.tsx`. Tổ hợp `HOOKS-<ngày>` sẽ chiếu lần lượt mọi phương án để so sánh.
- Ghi lại kiểu đã dùng ở đầu file tập để lần sau đổi kiểu khác.
- Không dựng giả cảnh thật của người thật. Phim, ảnh của hãng tin (AP, Reuters, TTXVN, VTV…) có bản quyền: ghi nguồn cũng không được dùng. Ảnh, phim do Nhà Trắng hay chính phủ Mỹ tự quay là tài liệu công cộng, dùng được cho tin tức.

## Giọng đọc

- Kokoro `af_heart` (`kokoro:3`), tốc độ **1.2x**. Các tập trước dùng 1.1x.
- Dựng giọng bằng lệnh sau:

  ```
  TTS_MODELS=… python3 scripts/tts/build_narration.py kokoro:3 scripts/tts/narration-<tập>.json 1.2 public/audio/<tập>-voice.wav src/episodes/<tập>.timing.ts
  ```

- Câu `"<pause 1.0>"` trong file kịch bản là một khoảng lặng, dùng để người xem kịp nhớ nghĩa trước khi thẻ lật.
- Từ nào bị đọc thiếu (log báo `OOV word skipped`) thì thêm vào `scripts/tts/kokoro-extra-lexicon.txt`. Khi sửa, xoá file cache của câu đó.

## Ảnh và video

- **Không hiện dòng ghi nguồn trên hình** (chủ kênh chốt ngày 27/12). Vì vậy chỉ dùng ảnh của chủ kênh, hoặc ảnh, clip **CC0 hay public domain** (Wikimedia Commons, Flickr qua Openverse), và liệt kê trong `public/photos/<tập>/CREDITS.md`.
- Ảnh của kênh: lưu vào thư mục của tập, liệt kê trong `CREDITS.md`, không hiện dòng nguồn trên video (`credit: ""`, bỏ `credit` ở phần mở đầu và phần ôn từ).
- Ảnh CC BY và CC BY-SA bắt buộc ghi tác giả, nên mặc định không dùng. Nếu thật sự không có ảnh CC0 thay thế thì hỏi chủ kênh trước: hoặc chủ kênh gửi ảnh, hoặc ghi nguồn ở phần mô tả bài đăng TikTok (không ghi trên hình).
- Không dùng ảnh có watermark của người khác, và không cắt hay che watermark để dùng.
- Ảnh nhỏ (cạnh ngắn dưới 1100px) được phóng bằng Lanczos và làm nét nhẹ trước khi đưa vào `public/`.
- Ghi nguồn **không** làm cho việc dùng ảnh hay clip có bản quyền trở nên hợp pháp. Clip lấy từ TikTok, YouTube hay báo chí chỉ dùng khi đã có giấy phép.
- Clip `.mp4` hoặc `.webm` dùng được ở mọi chỗ nhận ảnh: `photos`, `gallery`, `shots` của phần mở đầu, ảnh trên thẻ ôn. Clip tự tắt tiếng. `clipFrom` chọn giây bắt đầu, `rate` chỉnh tốc độ phát.
- Wikimedia hay giới hạn tốc độ tải từ địa chỉ IP dùng chung. Khi bị chặn, dùng ảnh tạm, rồi thay ảnh thật trước khi xuất video.

## Duyệt trước khi xuất

Mỗi tập gửi ảnh xem trước để duyệt trước khi xuất video, gồm các phương án mở đầu, các cảnh bản tin và phần ôn từ.

## Làm từ góc nhìn người xem (đúc kết 20/12/2026)

Mỗi tập phải trả lời được: người xem dừng lại vì điều gì, học được gì, và vì sao ở lại đến hết.

### Trước khi làm

- Viết một câu: "Xem xong, người xem biết ___ và dùng được các từ ___". Không viết được câu này thì đề tài chưa rõ.
- Chọn góc gần với người xem: tiền của họ, Tết của họ, công việc của họ. Không chỉ đọc lại số liệu.
- Không làm cùng một mảng (vàng, đô la, lãi suất…) quá hai tập trong một tuần.

### Phần mở đầu: chỉn chu nhất trong cả video

- **Một ý duy nhất.** Ưu tiên một câu hỏi hay một hình ảnh khiến người xem thấy chính mình trong đó. Không dồn nhiều con số vào phần mở đầu.
- **Khung hình đầu tiên phải đẹp như ảnh bìa.**
- **Chữ:**
  - Viết hoa đầu câu, không VIẾT HOA cả câu.
  - Tối đa 3 dòng, mỗi dòng ngắn. Tự ngắt dòng theo ý, không để một chữ lẻ rớt xuống dòng.
  - Mỗi khung chỉ một điểm nhấn: đổi màu vàng hoặc gạch chân. Không đặt khung vàng sau nhiều chữ.
  - Dòng tiếng Anh nhỏ, chữ thường, màu trắng nhạt.
- **Ảnh:**
  - Nét, chọn theo câu chuyện chứ không theo "có sẵn".
  - Không làm mờ và tối cả khung. Chỉ phủ dải chuyển màu ở vùng có chữ.
  - Ảnh ngang thì đặt ở nửa trên hoặc chia đôi màn hình, để không phải phóng to làm vỡ ảnh. Ưu tiên clip dọc tự quay ở Việt Nam.
- **Chuyển động và âm thanh:**
  - Chuyển động chậm và có lý do: đẩy ảnh vào nhẹ, chữ hiện theo dòng.
  - Cả phần mở đầu tối đa một cú nhấn (rung, tiếng "boom").
  - Giọng đọc là chính, tiếng động chỉ điểm xuyết.

### Giữa video

- Không dùng cùng một kiểu hình (ví dụ bảng số) cho ba cảnh liền nhau.
- Cứ 10–15 giây cần một "móc" giữ chân: câu hỏi chuyển cảnh, hình đổi hẳn, thứ tự 1/3, 2/3…
- Mỗi đoạn tiếng Anh tối đa khoảng 40 từ, để chữ không bị thu nhỏ.

### Vùng TikTok che

Giữ chữ quan trọng trong khoảng y 220–1540 và x 60–930 (khung 1080×1920). Các vùng TikTok che (ước lượng, tùy máy):

- trên cùng: thanh tab;
- cột phải: các nút thích, bình luận, chia sẻ;
- phía dưới: tên kênh, mô tả, tên bài nhạc.

### Sau khi xuất: xem lại như người xem

Xem trọn video trên điện thoại rồi trả lời thật lòng năm câu:

1. Ba giây đầu có khiến mình dừng lướt không?
2. Đề tài có chạm đến túi tiền hay cuộc sống của người xem không?
3. Xem xong có kể lại được một ý của tin và dùng được ba từ không?
4. Có đoạn nào chán, chữ quá dày, hình lặp lại không?
5. Có lý do để lưu, chia sẻ hay bình luận không?

Câu nào chưa đạt thì ghi lại và sửa ngay ở tập sau.
