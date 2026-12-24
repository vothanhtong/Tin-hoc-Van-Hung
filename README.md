# Tin học Vạn Hưng

Website giới thiệu lớp **Tin học, Scratch và AI** cho học sinh tại Dốc Đá Trắng, Vạn Hưng, Khánh Hòa.
Người xem chính là phụ huynh và học sinh, phần lớn dùng điện thoại.
Có hai thứ tiếng (Việt / Anh) và hai giao diện (tối / sáng).

- Người dạy: Võ Thanh Tòng — [CV trực tuyến](https://vothanhtong.github.io/VoThanhTong_Portfolio/) · [GitHub](https://github.com/vothanhtong)
- Liên hệ: [Nhắn Zalo](https://zalo.me/0917772494) · [Facebook](https://www.facebook.com/thanh.tong.378542)

## Công nghệ

- HTML5, CSS, JavaScript thuần (ES modules), không cần công cụ build
- Bootstrap 5.3.3, Bootstrap Icons 1.11.3, font Inter (nạp từ CDN)
- Mọi đường dẫn đều tương đối, chạy được trên GitHub Pages và VPS

## Cấu trúc thư mục

```
scratch-web/
├── index.html        Trang chủ
├── khoa-hoc.html     Chi tiết một khóa học (khoa-hoc.html?id=...)
├── 404.html          Trang báo không tìm thấy
├── css/
│   ├── theme.css     Màu, font, nền, bo góc (sửa biến trong :root để đổi màu)
│   └── layout.css    Bố cục, khoảng cách, responsive, chuyển động
├── js/
│   ├── main.js       Dùng chung: đổi ngôn ngữ, sáng/tối, menu điện thoại, link liên hệ; vẽ lịch học và phần người dạy
│   ├── i18n.js       Chữ tiếng Anh và cách đổi ngôn ngữ
│   ├── data.js       NỘI DUNG CỦA TRANG (song ngữ): liên hệ, khóa học, lịch học, buổi học, người dạy
│   ├── courses.js    Bộ thẻ ở phần Giải pháp, lưới khóa học + bộ lọc, trang chi tiết khóa học
│   └── signup.js     Form đăng ký: soạn tin nhắn, Sao chép, Mở Zalo
├── images/           Hình dùng trên web (hình nền: images/nen-hero.jpg)
└── design/           Ảnh tham khảo phong cách (không đưa lên GitHub)
```

## Chạy thử trên máy

Trang dùng ES modules nên **phải mở qua máy chủ**, không mở trực tiếp file `index.html`.

```bash
cd scratch-web
python3 -m http.server 5500      # Windows: python -m http.server 5500
```

Rồi mở <http://localhost:5500>.

## Sửa chữ, hai thứ tiếng

- **Chữ tiếng Việt** nằm trong các file HTML.
- **Chữ tiếng Anh** nằm trong `js/i18n.js`, mục `EN_TEXT`. Mỗi chữ trên trang có một khóa
  `data-i18n="..."`, ví dụ `<span data-i18n="hero.badge">Lớp học tại Vạn Hưng</span>`
  tương ứng với dòng `'hero.badge': 'Classes in Vạn Hưng'`.
- Thêm chữ mới: đặt `data-i18n="khoa.moi"` vào thẻ HTML, rồi thêm `'khoa.moi': '...'` vào `EN_TEXT`.
- Trang mặc định là tiếng Việt. Lựa chọn của người xem được nhớ trong trình duyệt.

## Sửa nội dung trong `js/data.js`

Gần như mọi nội dung của trang nằm trong `js/data.js`. Mỗi chữ có hai thứ tiếng: `{ vi: '...', en: '...' }`
(chữ giống nhau ở hai thứ tiếng thì ghi một chuỗi thường, ví dụ `time: '2023 – 2027'`).
Sửa xong thì lưu file và tải lại trang.

| Mục trong data.js | Hiện ở đâu |
|---|---|
| `contact` | Link Zalo, Facebook, email, CV, GitHub ở footer, nút nổi, form đăng ký, phần người dạy |
| `courseLevels` | Nhãn trình độ trên thẻ và hàng nút lọc ở phần Khóa học |
| `courses` | Thẻ khóa học, trang chi tiết `khoa-hoc.html?id=...`, ô "Khóa học" trong form đăng ký |
| `scheduleSlots`, `schedule` | Lịch học 7 ngày |
| `sessions` | Các buổi để chọn trong form đăng ký |
| `teacher` | Phần "Gặp gỡ người dạy" |

### Khóa học

- `id`: chữ không dấu, nối bằng gạch ngang, dùng trong đường dẫn: `khoa-hoc.html?id=scratch-co-ban`.
  Đổi `id` thì link cũ sẽ báo "Không tìm thấy khóa học này".
- `level`: một `id` trong `courseLevels` (ví dụ `'moi-bat-dau'`). Nút lọc chỉ hiện khi trình độ đó có khóa học.
- `points`: các ý có dấu tick, **tối đa 5 ý** (ý thứ 6 trở đi không hiện).
- `showcase`: tiêu đề phụ, độ tuổi / ghi chú (`meta`) và đoạn mô tả. Dùng cho bộ thẻ ở phần Giải pháp
  và trang chi tiết. Bỏ `showcase` thì khóa không hiện trong bộ thẻ.
- Thêm khóa mới: chép một khóa có sẵn, đổi `id` và nội dung.
- Nút "Chọn khóa này" (trên thẻ và trang chi tiết) chọn sẵn khóa đó trong form đăng ký.

### Lịch học

- Mỗi ngày trong `schedule` có `slots`: danh sách buổi, ví dụ `['sang', 'toi']`.
- Tên, icon và **giờ học** của từng buổi nằm trong `scheduleSlots`
  (sáng 7h – 9h, chiều 14h – 16h, tối 18h – 20h).
- Khi đổi lịch, nhớ sửa luôn: `sessions` (lựa chọn trong form, có ghi giờ), câu mô tả dưới tiêu đề
  "Lịch học trong tuần" trong `index.html`, và dòng "Lịch học" ở phần đăng ký và trang chi tiết
  (khóa `signup.timeValue`, có trong `index.html`, `khoa-hoc.html` và bản tiếng Anh trong `js/i18n.js`).

### Người dạy

- `story`: các đoạn giới thiệu. `timeline`: các mốc "Hành trang của thầy" (thời gian, tiêu đề, mô tả).
- **Ảnh**: hiện dùng `images/image.png` (ảnh gốc, không cắt). Trên trang ảnh hiện trọn khung hình,
  co theo bề rộng cột. Đổi ảnh: chép ảnh mới vào `images/` rồi sửa `photo`, `photoAlt` (mô tả ảnh)
  và `photoCaption` (chú thích dưới ảnh).
  Để trống `photo: ''` thì hiện khung "Ảnh thầy Tòng sẽ được cập nhật".
  Ảnh có trẻ em thì cần phụ huynh các em đồng ý trước khi đăng.
- Lưu ý: mọi file trong `images/` đều được đưa lên web khi đăng trang, kể cả file không dùng tới.

## Bộ thẻ khóa học (phần Giải pháp)

- Khóa nào có mục `showcase` trong `js/data.js` thì hiện trong bộ thẻ, theo thứ tự trong danh sách.
- Mặc định thẻ đứng yên; chỉ tự chuyển khi người xem bấm nút ▶ (bấm lại để dừng).

## Form đăng ký (phần "Để lại thông tin đăng ký")

- Ba mẹ điền 4 mục: tên học sinh, lớp, khóa học, buổi học. Trang soạn sẵn tin nhắn ngay bên dưới.
- **Mở Zalo**: kiểm tra đủ 4 mục, sao chép tin nhắn rồi mở Zalo của thầy; ba mẹ dán vào và tự bấm gửi.
- **Sao chép tin nhắn**: chỉ sao chép, để gửi qua cách khác.
- Trang **không lưu và không gửi** thông tin của con đi đâu, và không báo "đã gửi".
- Danh sách khóa học trong form lấy từ `courses` trong `js/data.js`; buổi học lấy từ `sessions`.
- Sửa câu chữ của tin nhắn: tìm `'signup.message'` trong `js/i18n.js` (có bản tiếng Việt và tiếng Anh).
  Giữ nguyên các chỗ `{name}`, `{grade}`, `{course}`, `{session}`.
- Lúc form đang hiện trên màn hình, nút Zalo / Facebook nổi tự ẩn để không che form.
- Khi chạy bằng `http://` (không có `https`), một số trình duyệt có thể không cho tự sao chép;
  lúc đó trang báo để ba mẹ tự chọn tin nhắn và sao chép. GitHub Pages dùng `https` nên không bị.

## Giao diện tối / sáng

- Mặc định là **giao diện sáng** (`data-bs-theme="light"` ở thẻ `<html>` của mỗi trang). Nút mặt trăng / mặt trời trên menu để đổi;
  trang nhớ lựa chọn của người xem cho lần sau.
- Màu giao diện tối nằm trong `:root`, màu giao diện sáng nằm trong `[data-bs-theme="light"]`,
  cả hai ở đầu `css/theme.css`.

## Thông tin liên hệ

Số điện thoại **không hiện thành chữ** trên trang để tránh bị spam; trang chỉ có nút / link "Nhắn Zalo".
Đổi link liên hệ: sửa `contact` trong `js/data.js`. Các link trong HTML (thẻ có `data-contact="..."`)
chỉ là bản dự phòng khi JavaScript lỗi; muốn đồng bộ hẳn thì sửa luôn trong footer của
`index.html`, `khoa-hoc.html`, `404.html`.

## Hình nền đầu trang

Đặt ảnh vào `images/nen-hero.jpg`. Nếu chưa có ảnh, đầu trang tự dùng nền gradient xanh.

## Tiến độ

- [x] Bước 1 — Nền móng: cấu trúc, màu sắc, menu, đầu trang, footer, song ngữ, sáng/tối
- [x] Bước 2 — Khóa học và bộ lọc, lịch học, giới thiệu người dạy, trang chi tiết, dữ liệu từ data.js
- [x] Form đăng ký qua Zalo (làm sớm theo yêu cầu). Khung Scratch và trắc nghiệm: đã bỏ
- [ ] Bước 4 — Kiểm tra, tối ưu ảnh, hướng dẫn sửa dữ liệu và đưa lên GitHub Pages
