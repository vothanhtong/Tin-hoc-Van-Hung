/**
 * data.js — Dữ liệu của trang, song ngữ: mỗi chữ có { vi: '...', en: '...' }.
 * Chữ giống nhau ở cả hai thứ tiếng thì ghi một chuỗi thường, ví dụ time: '2023 – 2027'.
 * Sửa nội dung trang ở file này; không cần sửa HTML.
 *
 *   - contact:      link liên hệ (Zalo, Facebook, email, CV, GitHub). Dùng ở footer, nút nổi, form, phần người dạy.
 *   - courseLevels: các trình độ, cũng là hàng nút lọc ở phần Khóa học.
 *   - courses:      các khóa học. Mỗi khóa hiện thành một thẻ ở phần Khóa học, có trang chi tiết
 *                   khoa-hoc.html?id=<id>, và có trong ô "Khóa học" của form đăng ký.
 *                   Khóa có `showcase` còn hiện trong bộ thẻ ở phần "Giải pháp".
 *   - scheduleSlots, schedule: lịch học 7 ngày. Phần "Lịch học" trên trang ĐANG TẠM ẨN (chờ sắp xếp lịch),
 *                   dữ liệu vẫn giữ ở đây để hiện lại sau (xem README, mục "Lịch học").
 *   - sessions:     các buổi học để chọn trong form đăng ký.
 *   - computerOptions: hai lựa chọn của câu "Con đã có máy tính chưa?" trong form đăng ký.
 *   - teacher:      phần giới thiệu người dạy.
 *
 * Icon: tên icon của Bootstrap Icons (https://icons.getbootstrap.com), ví dụ 'bi-puzzle'.
 */

/** Link liên hệ. Số điện thoại chỉ nằm trong link Zalo, không hiện thành chữ trên trang (tránh spam). */
export const contact = {
  zalo: 'https://zalo.me/0917772494',
  facebook: 'https://www.facebook.com/thanh.tong.378542',
  email: 'mailto:vothanhtong9295@gmail.com',
  cv: 'https://vothanhtong.github.io/VoThanhTong_Portfolio/',
  github: 'https://github.com/vothanhtong',
};

/** Trình độ (thứ tự ở đây là thứ tự nút lọc; nút "Tất cả" tự thêm ở đầu). */
export const courseLevels = [
  { id: 'moi-bat-dau', label: { vi: 'Mới bắt đầu', en: 'Beginners' } },
  { id: 'da-biet-scratch', label: { vi: 'Đã biết Scratch', en: 'Know some Scratch' } },
  { id: 'ai', label: { vi: 'AI', en: 'AI' } },
];

/**
 * Danh sách khóa học. `id` dùng trong đường dẫn khoa-hoc.html?id=...
 * `level`: một id trong courseLevels.
 * `points`: tối đa 5 ý, hiện có dấu tick trên thẻ và trang chi tiết.
 */
export const courses = [
  {
    id: 'scratch-co-ban',
    level: 'moi-bat-dau',
    icon: 'bi-puzzle',
    name: { vi: 'Scratch cơ bản', en: 'Scratch basics' },
    points: {
      vi: [
        'Làm quen với máy tính',
        'Biết máy tính hoạt động thế nào',
        'Học các khối lệnh Scratch bằng cách kéo thả',
        'Cho nhân vật chuyển động, nói chuyện',
        'Làm hoạt hình đơn giản',
      ],
      en: [
        'Get comfortable with computers',
        'Learn how a computer works',
        'Learn Scratch blocks by drag and drop',
        'Make characters move and talk',
        'Create simple animations',
      ],
    },
    showcase: {
      title: { vi: 'Làm quen máy tính và khối lệnh', en: 'Computers and coding blocks' },
      meta: { vi: '7–10 tuổi · Kéo thả khối lệnh', en: 'Ages 7–10 · Drag-and-drop blocks' },
      summary: {
        vi: 'Con làm quen với máy tính và biết máy tính hoạt động thế nào, rồi học các khối lệnh Scratch '
          + 'qua những dự án nho nhỏ: cho nhân vật chuyển động, nói chuyện, làm hoạt hình đơn giản.',
        en: 'Your child gets comfortable with computers and learns how they work, then picks up Scratch blocks '
          + 'through small projects: making characters move, talk and star in simple animations.',
      },
    },
  },
  {
    id: 'scratch-nang-cao',
    level: 'da-biet-scratch',
    icon: 'bi-joystick',
    name: { vi: 'Scratch nâng cao', en: 'Advanced Scratch' },
    points: {
      vi: [
        'Dùng biến để tính điểm và lượt chơi',
        'Dùng điều kiện và vòng lặp',
        'Làm trò chơi có nhiều màn chơi',
        'Tập tự đọc chương trình',
        'Tự tìm lỗi và sửa lỗi',
      ],
      en: [
        'Use variables for scores and lives',
        'Use conditions and loops',
        'Build games with several levels',
        'Practise reading their own code',
        'Find and fix bugs on their own',
      ],
    },
    showcase: {
      title: { vi: 'Game nhiều màn chơi', en: 'Multi-level games' },
      meta: { vi: 'Biến, điều kiện, vòng lặp', en: 'Variables, conditions, loops' },
      summary: {
        vi: 'Con dùng biến, điều kiện và vòng lặp để làm trò chơi có nhiều màn, có điểm và lượt chơi. '
          + 'Con tập tự đọc chương trình, tìm lỗi và sửa lỗi.',
        en: 'Your child uses variables, conditions and loops to build games with several levels, scores and lives. '
          + 'They practise reading their own code, finding bugs and fixing them.',
      },
    },
  },
  {
    id: 'scratch-du-an',
    level: 'da-biet-scratch',
    icon: 'bi-lightbulb',
    name: { vi: 'Scratch dự án', en: 'Scratch projects' },
    points: {
      vi: [
        'Tự lên ý tưởng cho dự án',
        'Chia nhỏ công việc thành từng bước',
        'Làm trọn một dự án: trò chơi, truyện tương tác hoặc hoạt hình',
        'Trình bày sản phẩm của mình',
      ],
      en: [
        'Come up with their own project idea',
        'Break the work into steps',
        'Finish a whole project: a game, an interactive story or an animation',
        'Present their finished work',
      ],
    },
    showcase: {
      title: { vi: 'Từ ý tưởng đến sản phẩm', en: 'From idea to finished project' },
      meta: { vi: 'Dự án trọn vẹn do con tự làm', en: 'A complete project made by your child' },
      summary: {
        vi: 'Con tự lên ý tưởng, chia nhỏ công việc và làm một dự án Scratch hoàn chỉnh như trò chơi, '
          + 'truyện tương tác hay hoạt hình, rồi trình bày sản phẩm của mình.',
        en: 'Your child comes up with an idea, breaks the work into steps and builds a complete Scratch project, '
          + 'such as a game, an interactive story or an animation, then presents it.',
      },
    },
  },
  {
    id: 'scratch-ai',
    level: 'ai',
    icon: 'bi-robot',
    name: { vi: 'Scratch AI', en: 'Scratch AI' },
    points: {
      vi: [
        'Làm quen trí tuệ nhân tạo (AI)',
        'Hiểu máy tính “học” từ dữ liệu như thế nào',
        'Làm dự án AI nhỏ trên Scratch',
        'Dùng AI an toàn, đúng cách',
      ],
      en: [
        'Get to know artificial intelligence (AI)',
        'Understand how computers “learn” from data',
        'Build small AI projects in Scratch',
        'Use AI safely and wisely',
      ],
    },
    showcase: {
      title: { vi: 'Làm quen trí tuệ nhân tạo', en: 'Meet artificial intelligence' },
      meta: { vi: 'Dự án AI nhỏ trên Scratch', en: 'Small AI projects in Scratch' },
      summary: {
        vi: 'Con làm quen AI qua những dự án nhỏ trên nền Scratch, hiểu máy tính “học” từ dữ liệu như thế nào '
          + 'và biết dùng AI an toàn, đúng cách.',
        en: 'Your child meets AI through small Scratch-based projects, learns how computers “learn” from data, '
          + 'and how to use AI safely and wisely.',
      },
    },
  },
];

/** Các buổi trong ngày và giờ học của từng buổi. */
export const scheduleSlots = {
  sang: { icon: 'bi-brightness-high', label: { vi: 'Sáng', en: 'Morning' }, time: { vi: '7h – 9h', en: '7–9 am' } },
  chieu: { icon: 'bi-cloud-sun', label: { vi: 'Chiều', en: 'Afternoon' }, time: { vi: '14h – 16h', en: '2–4 pm' } },
  toi: { icon: 'bi-moon-stars', label: { vi: 'Tối', en: 'Evening' }, time: { vi: '18h – 20h', en: '6–8 pm' } },
};

/**
 * Lịch học 7 ngày: tối thứ 2 đến Chủ nhật; thứ 7 và Chủ nhật thêm buổi sáng và buổi chiều.
 * `slots` là khóa trong scheduleSlots, ghi theo thứ tự trong ngày.
 */
export const schedule = [
  { day: { vi: 'Thứ 2', en: 'Monday' }, slots: ['toi'] },
  { day: { vi: 'Thứ 3', en: 'Tuesday' }, slots: ['toi'] },
  { day: { vi: 'Thứ 4', en: 'Wednesday' }, slots: ['toi'] },
  { day: { vi: 'Thứ 5', en: 'Thursday' }, slots: ['toi'] },
  { day: { vi: 'Thứ 6', en: 'Friday' }, slots: ['toi'] },
  { day: { vi: 'Thứ 7', en: 'Saturday' }, slots: ['sang', 'chieu', 'toi'] },
  { day: { vi: 'Chủ nhật', en: 'Sunday' }, slots: ['sang', 'chieu', 'toi'] },
];

/**
 * Buổi học để chọn trong form đăng ký (theo lịch ở trên). Đổi lịch thì sửa cả ở đây.
 * `time` (không bắt buộc): giờ học, hiện trong ngoặc sau tên buổi, luôn nằm trên một dòng.
 *   Hiện CHƯA ghi giờ vì lịch đang chờ sắp xếp. Khi có lịch, thêm lại cho từng buổi, ví dụ:
 *   { id: 'toi-trong-tuan', label: { ... }, time: scheduleSlots.toi.time },
 */
export const sessions = [
  { id: 'toi-trong-tuan', label: { vi: 'Tối thứ 2 – thứ 6', en: 'Weekday evenings, Mon–Fri' } },
  { id: 'sang-cuoi-tuan', label: { vi: 'Sáng thứ 7, Chủ nhật', en: 'Weekend mornings, Sat–Sun' } },
  { id: 'chieu-cuoi-tuan', label: { vi: 'Chiều thứ 7, Chủ nhật', en: 'Weekend afternoons, Sat–Sun' } },
  { id: 'toi-cuoi-tuan', label: { vi: 'Tối thứ 7, Chủ nhật', en: 'Weekend evenings, Sat–Sun' } },
  { id: 'linh-hoat', label: { vi: 'Buổi nào cũng được', en: 'Any time works' } },
];

/**
 * Câu "Con đã có máy tính chưa?" trong form đăng ký. Chữ của lựa chọn cũng là chữ trong tin nhắn gửi thầy,
 * ví dụ "- Máy tính: Chưa có".
 */
export const computerOptions = [
  { id: 'da-co', label: { vi: 'Đã có', en: 'Yes' } },
  { id: 'chua-co', label: { vi: 'Chưa có', en: 'Not yet' } },
];

/**
 * Người dạy (thông tin lấy từ CV của thầy).
 * photo:        đường dẫn ảnh trong thư mục images/. Để trống photo: '' thì hiện khung "Ảnh thầy Tòng sẽ được cập nhật".
 *               Ảnh hiện tại: images/nguoi-day.webp = ảnh gốc images/image.png thu nhỏ còn rộng 900px,
 *               đủ khung, không cắt (khoảng 90 KB thay vì 2 MB).
 * photoWidth, photoHeight: kích thước thật của ảnh (px). Trang giữ sẵn chỗ đúng cỡ cho ảnh, nên trang không bị
 *               xô lệch khi ảnh tải xong (bấm "Đăng ký học thử" sẽ cuộn đúng tới form). Đổi ảnh thì sửa luôn 2 số này.
 * photoAlt:     mô tả ảnh cho người dùng trình đọc màn hình.
 * photoCaption: dòng chú thích dưới ảnh (để trống thì không hiện).
 */
export const teacher = {
  name: { vi: 'Thầy Võ Thanh Tòng', en: 'Teacher Võ Thanh Tòng' },
  role: { vi: 'Người mở lớp và trực tiếp dạy', en: 'Founder and teacher' },
  photo: 'images/nguoi-day.webp',
  photoWidth: 900,
  photoHeight: 979,
  photoAlt: {
    vi: 'Thầy Võ Thanh Tòng đứng cùng ba em học viên đang cầm giấy chứng nhận',
    en: 'Teacher Võ Thanh Tòng standing with three students holding their certificates',
  },
  photoCaption: {
    vi: 'Thầy Tòng cùng các em học viên ở Let’s Code, nơi thầy làm trợ giảng (2023 – 2025).',
    en: 'Teacher Tòng with students at Let’s Code, where he worked as a teaching assistant (2023 – 2025).',
  },
  story: {
    vi: [
      'Thầy Tòng là sinh viên ngành Hệ thống thông tin quản lý, Trường Đại học Nha Trang. '
        + 'Thầy mở lớp để các em ở quê được học công nghệ.',
      'Thầy dạy theo hướng thực hành: các em tự làm sản phẩm, tự tìm và sửa lỗi. '
        + 'Lớp nhỏ nên thầy kèm sát được từng em.',
    ],
    en: [
      'Teacher Tòng studies Management Information Systems at Nha Trang University. '
        + 'He started these classes so that children back home can learn technology too.',
      'His lessons are hands-on: students build their own projects and learn to find and fix their own mistakes. '
        + 'Classes are small, so he can follow each child closely.',
    ],
  },
  timeline: [
    {
      time: '2023 – 2027',
      title: { vi: 'Sinh viên Hệ thống thông tin quản lý', en: 'Management Information Systems student' },
      desc: { vi: 'Trường Đại học Nha Trang', en: 'Nha Trang University' },
    },
    {
      time: '2023 – 2025',
      title: { vi: 'Trợ giảng lập trình tại Let’s Code', en: 'Coding teaching assistant at Let’s Code' },
      desc: {
        vi: 'Hướng dẫn học viên làm dự án cuối khóa, đọc và sửa lỗi chương trình; giải thích kiến thức đơn giản cho người mới bắt đầu.',
        en: 'Guided students through final projects, reading and debugging code; explained ideas simply for beginners.',
      },
    },
    {
      time: '2025 – 2026',
      title: { vi: 'Chứng chỉ và khóa đào tạo', en: 'Certificates and training' },
      desc: {
        vi: 'Microsoft Office Specialist: Excel 2019 Associate (08/2025). Hoàn thành khóa đào tạo LPIC-1 (10/2025) và LPIC-2 (03/2026) tại TEL4VN.',
        en: 'Microsoft Office Specialist: Excel 2019 Associate (08/2025). Completed LPIC-1 (10/2025) and LPIC-2 (03/2026) training at TEL4VN.',
      },
    },
    {
      time: { vi: '2026 – nay', en: '2026 – now' },
      title: { vi: 'Mở lớp Tin học Vạn Hưng', en: 'Started Tin học Vạn Hưng' },
      desc: {
        vi: 'Tự xây dựng chương trình học Scratch và trực tiếp dạy các em ở Vạn Hưng.',
        en: 'Designed the Scratch programme and teaches the children of Vạn Hưng himself.',
      },
    },
  ],
};
