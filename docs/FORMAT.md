# Khuôn video The Economic English Brief (từ 15/12/2026)

Mục tiêu: giữ người xem qua 3 giây đầu và xem hết video. Hai tín hiệu TikTok coi trọng nhất là thời gian xem và tỉ lệ xem hết; lượt lưu, chia sẻ và bình luận cũng được tính.

## Cấu trúc một tập (khoảng 60–70 giây)

1. **Mở đầu (3 giây)**: phủ toàn màn hình, có hình ngay từ khung đầu tiên. Mỗi tập đổi một kiểu (xem bảng dưới).
2. **Bản tin**: giữ khuôn cũ, gồm màn hình tin, chữ Anh và Việt, cột từ vựng. Mỗi cảnh nên có ít nhất một lần cắt sang ảnh hoặc clip (`photos`, kiểu `cut`) trước khi hiện biểu đồ, và ảnh làm nền mờ (`backdrop`) sau đó. Ảnh cắt không kèm `kicker` hay `caption`: ảnh chỉ hiện chừng 1–2 giây, chữ trên ảnh vừa hiện đã tắt nên trông như nháy, lại trùng với thanh tiêu đề ngay dưới.
3. **Ôn nhanh** (`type: "review"`): 3–4 thẻ lật. Tiêu đề phần này viết bằng tiếng Anh, ví dụ "4 words from today's news". Mặt trước có từ tiếng Anh, ảnh và phiên âm, kèm thanh đếm "Nghĩa là gì?". Mặt sau có nghĩa tiếng Việt và câu ví dụ. Cuối phần này là nút "Lưu video để ôn lại".
4. **Câu hỏi cho bình luận** (`type: "card"`): một câu ngắn.
5. **Lời chào** (`type: "brand"`): khoảng 4 giây.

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

- Chỉ dùng ảnh hoặc clip có giấy phép tự do: Wikimedia Commons hoặc Flickr qua Openverse (CC0, CC BY, CC BY-SA, public domain). Ghi nguồn nhỏ trên màn hình và liệt kê trong `public/photos/<tập>/CREDITS.md`.
- Ảnh của kênh: lưu vào thư mục của tập, liệt kê trong `CREDITS.md`, không hiện dòng nguồn trên video (`credit: ""`, bỏ `credit` ở phần mở đầu và phần ôn từ).
- Ảnh CC BY và CC BY-SA bắt buộc ghi tác giả trên video. Tập nào không muốn có dòng nguồn thì chỉ dùng ảnh của kênh, hoặc ảnh CC0 hay public domain.
- Không dùng ảnh có watermark của người khác, và không cắt hay che watermark để dùng.
- Ảnh nhỏ (cạnh ngắn dưới 1100px) được phóng bằng Lanczos và làm nét nhẹ trước khi đưa vào `public/`.
- Ghi nguồn **không** làm cho việc dùng ảnh hay clip có bản quyền trở nên hợp pháp. Clip lấy từ TikTok, YouTube hay báo chí chỉ dùng khi đã có giấy phép.
- Clip `.mp4` hoặc `.webm` dùng được ở mọi chỗ nhận ảnh: `photos`, `gallery`, `shots` của phần mở đầu, ảnh trên thẻ ôn. Clip tự tắt tiếng. `clipFrom` chọn giây bắt đầu, `rate` chỉnh tốc độ phát.
- Wikimedia hay giới hạn tốc độ tải từ địa chỉ IP dùng chung. Khi bị chặn, dùng ảnh tạm, rồi thay ảnh thật trước khi xuất video.

## Duyệt trước khi xuất

Mỗi tập gửi ảnh xem trước để duyệt trước khi xuất video, gồm các phương án mở đầu, các cảnh bản tin và phần ôn từ.
