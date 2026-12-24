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
Tin_hoc_web/          (tải từ GitHub về thì thư mục tên là web_scratch)
├── index.html        Trang chủ
├── khoa-hoc.html     Chi tiết một khóa học (khoa-hoc.html?id=...)
├── 404.html          Trang báo không tìm thấy
├── favicon.svg       Biểu tượng trên tab trình duyệt (tên lửa); favicon.ico là bản dự phòng
├── apple-touch-icon.png  Biểu tượng khi lưu trang ra màn hình điện thoại
├── css/
│   ├── theme.css     Màu, font, nền, bo góc (sửa biến trong :root để đổi màu)
│   └── layout.css    Bố cục, khoảng cách, responsive, chuyển động
├── js/
│   ├── main.js       Dùng chung: đổi ngôn ngữ, sáng/tối, menu điện thoại, link liên hệ; vẽ phần người dạy (và lịch học khi hiện lại)
│   ├── i18n.js       Chữ tiếng Anh và cách đổi ngôn ngữ
│   ├── data.js       NỘI DUNG CỦA TRANG (song ngữ): liên hệ, khóa học, lịch học, lựa chọn trong form, người dạy
│   ├── courses.js    Bộ thẻ ở phần Giải pháp, lưới khóa học + bộ lọc, trang chi tiết khóa học
│   └── signup.js     Form đăng ký: soạn tin nhắn, Sao chép, Mở Zalo
├── images/           Hình dùng trên web: nguoi-day.webp (ảnh trên trang), image.png (ảnh gốc)
└── design/           Ảnh tham khảo phong cách (không đưa lên GitHub)
```

## Chạy thử trên máy

Trang dùng ES modules nên **phải mở qua máy chủ**, không mở trực tiếp file `index.html`.

```bash
cd Tin_hoc_web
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
| `scheduleSlots`, `schedule` | Lịch học 7 ngày (**đang tạm ẩn**, xem mục "Lịch học" bên dưới) |
| `sessions` | Các buổi để chọn trong form đăng ký (hiện chưa ghi giờ) |
| `computerOptions` | Hai lựa chọn "Đã có" / "Chưa có" của câu "Con đã có máy tính chưa?" trong form đăng ký |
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

### Lịch học (đang tạm ẩn)

Phần "Lịch học trong tuần" **đang tạm ẩn** để chờ sắp xếp lịch. Trong `index.html` nó nằm trong thẻ
`<template id="lich-hoc-tam-an">` nên không hiện. Menu không còn link "Lịch học", trang không ghi giờ học ở đâu cả.
Form đăng ký vẫn hỏi buổi học mong muốn (tối trong tuần, sáng / chiều / tối cuối tuần), nhưng chưa ghi giờ.
Dữ liệu lịch vẫn giữ trong `js/data.js`:

- Mỗi ngày trong `schedule` có `slots`: danh sách buổi, ví dụ `['sang', 'toi']`.
- Tên, icon và **giờ học** của từng buổi nằm trong `scheduleSlots`.

**Khi đã có lịch, muốn hiện lại:**

1. Sửa giờ trong `scheduleSlots` và các ngày trong `schedule` (`js/data.js`).
2. Trong `index.html`, xóa 2 dòng `<template id="lich-hoc-tam-an">` và `</template>` bao quanh phần Lịch học.
   Sửa luôn câu mô tả dưới tiêu đề (khóa `schedule.lead`, bản tiếng Anh trong `js/i18n.js`) cho khớp lịch mới.
3. Thêm lại link "Lịch học" vào menu của cả 3 trang, ngay sau dòng "Khóa học":
   - `index.html`: `<li class="nav-item"><a class="nav-link" href="#lich-hoc" data-i18n="nav.schedule">Lịch học</a></li>`
   - `khoa-hoc.html` và `404.html`: giống dòng trên, nhưng `href="index.html#lich-hoc"`.
4. Muốn form ghi giờ sau tên buổi: thêm `time` cho từng buổi trong `sessions`, ví dụ `time: scheduleSlots.toi.time`.

### Người dạy

- `story`: các đoạn giới thiệu. `timeline`: các mốc "Hành trang của thầy" (thời gian, tiêu đề, mô tả).
- **Ảnh**: trang dùng `images/nguoi-day.webp` (khoảng 90 KB): ảnh gốc `images/image.png` (2 MB, vẫn giữ)
  thu nhỏ còn rộng 900px, đủ khung, không cắt. Trên trang ảnh hiện trọn khung hình, co theo bề rộng cột.
  Đổi ảnh: chép ảnh mới vào `images/` (nên thu nhỏ còn rộng khoảng 900px và lưu dạng WebP, xem mục
  "Nén ảnh sang WebP" bên dưới), rồi sửa `photo`, `photoWidth` / `photoHeight` (kích thước thật của ảnh, px),
  `photoAlt` (mô tả ảnh) và `photoCaption` (chú thích dưới ảnh).
  Để trống `photo: ''` thì hiện khung "Ảnh thầy Tòng sẽ được cập nhật".
  Ảnh có trẻ em thì cần phụ huynh các em đồng ý trước khi đăng.
- Lưu ý: mọi file trong `images/` đều được đưa lên web khi đăng trang, kể cả file không dùng tới.

## Bộ thẻ khóa học (phần Giải pháp)

- Khóa nào có mục `showcase` trong `js/data.js` thì hiện trong bộ thẻ, theo thứ tự trong danh sách.
- Mặc định thẻ đứng yên; chỉ tự chuyển khi người xem bấm nút ▶ (bấm lại để dừng).

## Form đăng ký (phần "Để lại thông tin đăng ký")

- Ba mẹ điền 5 mục: tên học sinh, lớp, khóa học, buổi học, con đã có máy tính chưa.
  Trang soạn sẵn tin nhắn ngay bên dưới.
- **Mở Zalo**: kiểm tra đủ 5 mục, sao chép tin nhắn rồi mở Zalo của thầy; ba mẹ dán vào và tự bấm gửi.
- **Sao chép tin nhắn**: chỉ sao chép, để gửi qua cách khác.
- Trang **không lưu và không gửi** thông tin của con đi đâu, và không báo "đã gửi".
- Danh sách khóa học trong form lấy từ `courses` trong `js/data.js`; buổi học lấy từ `sessions`;
  hai lựa chọn "Đã có" / "Chưa có" lấy từ `computerOptions`.
- Sửa câu chữ của tin nhắn: tìm `'signup.message'` trong `js/i18n.js` (có bản tiếng Việt và tiếng Anh).
  Giữ nguyên các chỗ `{name}`, `{grade}`, `{course}`, `{session}`, `{computer}`.
- Lúc form đang hiện trên màn hình, nút Zalo / Facebook nổi tự ẩn để không che form
  (cũng ẩn khi các nút ở đầu trang chủ, nút trên trang chi tiết và trang 404 đang hiện; xem `data-hide-fabs`).
- Khi chạy bằng `http://` (không có `https`), một số trình duyệt có thể không cho tự sao chép;
  lúc đó trang báo để ba mẹ tự chọn tin nhắn và sao chép. GitHub Pages dùng `https` nên không bị.

## Giao diện tối / sáng

- Mặc định là **giao diện sáng** (`data-bs-theme="light"` ở thẻ `<html>` của mỗi trang). Nút mặt trăng / mặt trời trên menu để đổi;
  trang nhớ lựa chọn của người xem cho lần sau.
- Màu giao diện tối nằm trong `:root`, màu giao diện sáng nằm trong `[data-bs-theme="light"]`,
  cả hai ở đầu `css/theme.css`.
- Đổi màu chữ thì kiểm tra độ tương phản với màu nền, cần **từ 4.5:1 trở lên**
  (ví dụ dán 2 mã màu vào <https://webaim.org/resources/contrastchecker/>). Các màu hiện tại đều đạt,
  kể cả chỗ có quầng sáng xanh và đường lưới (đã đo ở Bước 4).

## Thông tin liên hệ

Số điện thoại **không hiện thành chữ** trên trang để tránh bị spam; trang chỉ có nút / link "Nhắn Zalo".
Đổi link liên hệ: sửa `contact` trong `js/data.js`. Các link trong HTML (thẻ có `data-contact="..."`)
chỉ là bản dự phòng khi JavaScript lỗi; muốn đồng bộ hẳn thì sửa luôn trong footer của
`index.html`, `khoa-hoc.html`, `404.html`.

## Hình nền đầu trang

Hiện đầu trang **không dùng ảnh**: nền là màu trang, quầng sáng xanh, lưới ô và tên lửa mờ
(biến `--hero-image: none;` trong `css/theme.css`). Muốn thêm ảnh nền:

1. Chọn ảnh ngang, rộng khoảng 1920px. Nén sang WebP (xem mục dưới), nên dưới 300 KB.
2. Chép cả hai file vào `images/`: bản WebP `nen-hero.webp` (trang dùng) và ảnh gốc `nen-hero.jpg` (giữ lại để sau này nén lại).
3. Trong `css/theme.css`, đổi dòng `--hero-image: none;` thành:
   `--hero-image: url("../images/nen-hero.webp");`
4. Mở trang ở **cả giao diện sáng và tối**, xem chữ trên ảnh có rõ không. Trang tự phủ một lớp màu lên ảnh
   (biến `--hero-overlay`) để chữ đọc được. Nếu chữ vẫn khó đọc, tăng 2 số độ đậm của lớp phủ,
   ví dụ `.72` / `.80` (giao diện tối) và `.82` / `.86` (giao diện sáng), lên gần `1`.
   Chữ phải đạt tương phản từ 4.5:1 so với chỗ ảnh nằm sau chữ.

## Nén ảnh sang WebP

Ảnh chụp từ điện thoại thường nặng vài MB, làm trang tải chậm trên 4G. Trước khi đưa ảnh lên trang:

- **Cách dễ**: mở <https://squoosh.app> trên máy tính, kéo ảnh vào, chọn *Resize* (ảnh người dạy rộng 900px,
  ảnh nền rộng 1920px), chọn định dạng **WebP**, chất lượng khoảng **80**, rồi tải về.
  Squoosh xử lý ảnh ngay trên máy, không gửi ảnh đi đâu.
- **Dòng lệnh** (nếu đã cài `cwebp`): `cwebp -q 80 -resize 900 0 anh-goc.jpg -o images/nguoi-day.webp`
- **Luôn giữ ảnh gốc** (để sau này nén lại). Ảnh gốc để trong `images/` thì cũng được đưa lên web;
  muốn giấu ảnh gốc thì để nó ở ngoài thư mục dự án.
- Ảnh người dạy: nhớ sửa `photoWidth` / `photoHeight` trong `js/data.js` theo kích thước của ảnh mới.

## Đưa lên GitHub Pages

Code nằm ở repo <https://github.com/vothanhtong/web_scratch> (nhánh `main`).

**Lần đầu bật trang web:**

1. Vào repo trên GitHub → **Settings** → **Pages**.
2. Ở *Build and deployment*: *Source* chọn **Deploy from a branch**; *Branch* chọn **main** và thư mục **/ (root)** → **Save**.
3. Đợi 1–2 phút. Trang sẽ có ở <https://vothanhtong.github.io/web_scratch/> (đường dẫn cũng hiện ở đầu trang Settings → Pages).

**Mỗi lần sửa nội dung:**

```bash
cd Tin_hoc_web
git add .
git commit -m "Sửa lịch học"      # ghi ngắn gọn đã sửa gì
git push
```

Đợi 1–2 phút rồi tải lại trang (Ctrl + Shift + R, trên Mac: Cmd + Shift + R) để thấy bản mới.

**Lưu ý:**

- GitHub Pages miễn phí chỉ dùng được với repo **công khai** (Public): ai cũng xem được mọi file trong repo,
  kể cả ảnh trong `images/` và email trong code.
- GitHub Pages tự dùng `404.html` khi người xem gõ sai đường dẫn. Với đường dẫn nhiều cấp
  (ví dụ `.../web_scratch/a/b`), trang 404 vẫn hiện chữ nhưng có thể mất màu sắc, vì trang dùng đường dẫn tương đối.
- Muốn đặt trên VPS: chép mọi file (trừ thư mục `.git` và `design/`) vào thư mục web của máy chủ
  (ví dụ nginx), và đặt trang lỗi là `404.html` (nginx: `error_page 404 /404.html;`).

## Tiến độ

- [x] Bước 1 — Nền móng: cấu trúc, màu sắc, menu, đầu trang, footer, song ngữ, sáng/tối
- [x] Bước 2 — Khóa học và bộ lọc, lịch học (nay tạm ẩn, chờ sắp xếp lịch), giới thiệu người dạy, trang chi tiết, dữ liệu từ data.js
- [x] Form đăng ký qua Zalo (làm sớm theo yêu cầu). Khung Scratch và trắc nghiệm: đã bỏ
- [x] Bước 4 — Kiểm tra (360 / 768 / 1054 / 1280px, tương phản, bàn phím, giảm chuyển động, Console),
  ảnh WebP, favicon, mô tả trang, hướng dẫn sửa dữ liệu và đưa lên GitHub Pages
