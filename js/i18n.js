/**
 * i18n.js — Song ngữ Việt / Anh.
 *
 * Cách hoạt động:
 * - Chữ TIẾNG VIỆT nằm sẵn trong HTML (trang vẫn đọc được nếu JavaScript lỗi).
 * - Chữ TIẾNG ANH nằm trong EN_TEXT bên dưới, tra theo khóa data-i18n của từng phần tử:
 *     <span data-i18n="hero.badge">Lớp học tại Vạn Hưng</span>
 *   Phần tử có data-i18n chỉ được chứa chữ (icon đặt ở ngoài).
 * - Nhãn đọc màn hình: dùng data-i18n-aria="khóa" cho thuộc tính aria-label.
 * - Chữ do JavaScript tự tạo (nhãn nút đổi giao diện...) nằm trong UI_TEXT, đủ cả hai thứ tiếng.
 * - Nội dung lấy từ data.js (khóa học, lịch, người dạy) có sẵn { vi, en }; đọc bằng pick().
 * - Sửa chữ tiếng Việt: sửa trong file HTML. Sửa chữ tiếng Anh: sửa trong file này.
 */

const STORAGE_KEY = 'lang';
const LANGUAGES = ['vi', 'en'];

/** Chữ tiếng Anh cho phần tử có data-i18n / data-i18n-aria. */
const EN_TEXT = {
  // Tiêu đề tab trình duyệt
  'meta.home.title': 'Tin học Vạn Hưng – Computing, Scratch and AI classes',
  'meta.detail.title': 'Course details – Tin học Vạn Hưng',
  'meta.notfound.title': 'Page not found – Tin học Vạn Hưng',

  // Dùng chung
  'common.newTab': '(opens in a new tab)',

  // Menu
  'nav.skip': 'Skip to content',
  'nav.main': 'Main menu',
  'nav.menu': 'Menu',
  'nav.home': 'Home',
  'nav.courses': 'Courses',
  'nav.schedule': 'Schedule', // link "Lịch học": đang bỏ khỏi menu (lịch tạm ẩn), giữ lại để hiện lại sau
  'nav.contact': 'Contact',
  'nav.teacher': 'Teacher',
  'nav.signup': 'Sign up',

  // Đầu trang
  'hero.eyebrow': 'Computing classes for kids in Vạn Hưng',
  'hero.titleLine1': 'Today they explore technology,',
  'hero.titleLine2': 'tomorrow they shape the future.',
  'hero.desc': 'Classes are held right here in Dốc Đá Trắng, Vạn Hưng. '
    + 'Students learn to use computers, code with Scratch and get to know AI along a path suited to their age. '
    + 'Teacher Tòng teaches every class and keeps a close eye on each student.',
  'hero.trial': 'Book a trial class',
  'hero.viewPath': 'See the learning path',
  'hero.viewCourses': 'View courses',

  // Phần Giải pháp
  'approach.eyebrow': 'Our approach',
  'approach.titleBefore': 'Every course ends with a real project your child makes themselves.',
  'approach.titleHighlight': 'They learn to create, not just to play.',
  'approach.desc1': 'Your child starts with',
  'approach.descScratch': 'Scratch',
  'approach.desc2': ': dragging blocks to make animations, tell stories and build their own games. A little older, they get to know',
  'approach.descAi': 'AI',
  'approach.desc3': 'through small projects, and build a solid base in',
  'approach.descSchool': 'school computing',
  'approach.desc4': 'to keep up with lessons in class.',
  'approach.tagsLabel': 'Subjects',
  'approach.tagComputing': 'Computing',
  'approach.link': 'See the full learning path',

  // Tiêu đề các phần (mỗi tiêu đề: trước | cụm nổi bật | sau)
  'courses.eyebrow': 'Learning path',
  'courses.lead': 'Scratch courses that build on each other, from first steps on a computer to independent projects and AI. '
    + 'Choose by your child’s level.',
  'courses.filterLabel': 'Filter courses by level',
  'courses.titleBefore': 'Find the right',
  'courses.titleHighlight': 'course',
  'courses.titleAfter': '',
  // Phần Lịch học: đang tạm ẩn (nằm trong <template> ở index.html), giữ lại để hiện lại sau
  'schedule.titleHighlight': 'Class schedule',
  'schedule.titleAfter': 'for the week',
  'schedule.eyebrow': 'When we meet',
  'schedule.lead': 'Evening classes run from Monday to Sunday. Saturday and Sunday also have morning and afternoon classes. '
    + 'Pick the time that suits your child.',
  'schedule.listLabel': 'Classes on each day of the week',
  'teacher.titleBefore': 'Meet your',
  'teacher.titleHighlight': 'teacher',
  'teacher.eyebrow': 'About the teacher',
  'teacher.photoPending': 'Teacher Tòng’s photo is coming soon',
  'teacher.timelineTitle': 'Teacher’s journey',
  'teacher.cv': 'View the teacher’s CV',
  'signup.titleBefore': 'Leave your',
  'signup.titleHighlight': 'sign-up details',

  // Phần đăng ký
  'signup.eyebrow': 'Sign up',
  'signup.lead': 'Fill in a few details about your child and the page writes the message for you. '
    + 'Send it on Zalo and Teacher Tòng will reply to recommend a course and arrange a trial class.',
  'signup.step1': 'Fill in your child’s details in the form',
  'signup.step2': 'Tap “Open Zalo” – the message is copied for you',
  'signup.step3': 'Paste it into the chat with the teacher and send',
  'signup.placeLabel': 'Location',
  'signup.privacy': 'This page does not store your child’s details. The message only reaches the teacher when you send it yourself in Zalo.',
  'signup.formNote': 'Please fill in all 5 fields below.',
  'signup.nameLabel': 'Student’s name',
  'signup.nameError': 'Please enter your child’s name.',
  'signup.gradeLabel': 'School grade',
  'signup.gradeError': 'Please choose a grade.',
  'signup.courseLabel': 'Course',
  'signup.courseError': 'Please choose a course.',
  'signup.sessionLabel': 'Preferred time',
  'signup.sessionError': 'Please choose a time.',
  'signup.computerLabel': 'Does your child have a computer?',
  'signup.computerError': 'Please choose Yes or Not yet.',
  'signup.previewLabel': 'Message to the teacher',
  'signup.openZalo': 'Open Zalo',
  'signup.copy': 'Copy message',

  // Trang chi tiết khóa học
  'detail.back': 'All courses',
  'detail.learnTitle': 'What your child will learn',
  'detail.infoTitle': 'Class information',
  'detail.choose': 'Choose this course',
  'detail.others': 'See other courses',
  'detail.notFoundBefore': 'We can’t find',
  'detail.notFoundHighlight': 'this course',
  'detail.notFoundDesc': 'The link may have a typo, or this course is no longer offered. '
    + 'You can see the courses on offer on the home page.',

  // Trang 404
  'notfound.titleBefore': 'We can’t find',
  'notfound.titleHighlight': 'this page',
  'notfound.desc': 'The link may have a typo, or the page has moved.',
  'notfound.home': 'Back to home',

  // Footer
  'footer.about': 'Computing, Scratch and AI classes for students in Vạn Hưng, Khánh Hòa.',
  'footer.contact': 'Contact',
  'footer.teacher': 'Teacher',
  'footer.zalo': 'Message on Zalo',
  'footer.email': 'Send an email',
  'footer.cv': 'Online CV',
  'footer.copy': '© Tin học Vạn Hưng · Classes at Dốc Đá Trắng, Vạn Hưng, Khánh Hòa',
  'fab.zalo': 'Message on Zalo (opens in a new tab)',
  'fab.facebook': 'Teacher Tòng on Facebook (opens in a new tab)',
};

/** Chữ do JavaScript tạo ra, đủ hai thứ tiếng. */
const UI_TEXT = {
  vi: {
    'theme.toLight': 'Chuyển sang giao diện sáng',
    'theme.toDark': 'Chuyển sang giao diện tối',
    'lang.button': 'EN',
    'lang.switch': 'English – chuyển sang tiếng Anh',
    'deck.label': 'Khóa học tiêu biểu',
    'deck.goTo': 'Xem thẻ {n}: {name}',
    'deck.play': 'Tự chuyển thẻ',
    'deck.pause': 'Dừng tự chuyển thẻ',
    'courses.all': 'Tất cả',
    'courses.count': 'Đang hiện {n} khóa học',
    'courses.countOne': 'Đang hiện 1 khóa học',
    'courses.details': 'Xem chi tiết',
    'courses.choose': 'Chọn khóa này',
    'detail.pageTitle': '{name} – Tin học Vạn Hưng',
    'detail.notFoundPageTitle': 'Không tìm thấy khóa học – Tin học Vạn Hưng',
    'teacher.photoAlt': 'Ảnh thầy Võ Thanh Tòng',
    'signup.gradePlaceholder': 'Chọn lớp',
    'signup.gradeOption': 'Lớp {n}',
    'signup.coursePlaceholder': 'Chọn khóa học',
    'signup.courseAdvice': 'Chưa chắc – nhờ thầy tư vấn',
    'signup.empty': '(chưa điền)',
    'signup.message': 'Chào thầy Tòng, gia đình muốn đăng ký cho con học ở lớp Tin học Vạn Hưng.\n'
      + '- Tên học sinh: {name}\n'
      + '- Lớp: {grade}\n'
      + '- Khóa học: {course}\n'
      + '- Buổi học mong muốn: {session}\n'
      + '- Máy tính: {computer}\n'
      + 'Nhờ thầy tư vấn và hẹn buổi học thử giúp. Cảm ơn thầy!',
    'signup.invalid': 'Còn thiếu thông tin. Ba mẹ xem lại các mục được đánh dấu.',
    'signup.copied': 'Đã sao chép tin nhắn. Mở Zalo, dán vào khung chat với thầy Tòng và bấm gửi.',
    'signup.copiedOpen': 'Đã sao chép tin nhắn. Trong Zalo, dán vào khung chat với thầy Tòng và bấm gửi.',
    'signup.copyFailed': 'Trình duyệt chưa cho sao chép tự động. Ba mẹ chọn tin nhắn ở trên rồi sao chép.',
  },
  en: {
    'theme.toLight': 'Switch to light mode',
    'theme.toDark': 'Switch to dark mode',
    'lang.button': 'VI',
    'lang.switch': 'Tiếng Việt – switch to Vietnamese',
    'deck.label': 'Featured courses',
    'deck.goTo': 'Show card {n}: {name}',
    'deck.play': 'Auto-advance cards',
    'deck.pause': 'Stop auto-advance',
    'courses.all': 'All',
    'courses.count': 'Showing {n} courses',
    'courses.countOne': 'Showing 1 course',
    'courses.details': 'View details',
    'courses.choose': 'Choose this course',
    'detail.pageTitle': '{name} – Tin học Vạn Hưng',
    'detail.notFoundPageTitle': 'Course not found – Tin học Vạn Hưng',
    'teacher.photoAlt': 'Photo of Teacher Võ Thanh Tòng',
    'signup.gradePlaceholder': 'Choose a grade',
    'signup.gradeOption': 'Grade {n}',
    'signup.coursePlaceholder': 'Choose a course',
    'signup.courseAdvice': 'Not sure – please advise',
    'signup.empty': '(not filled in)',
    'signup.message': 'Hello Teacher Tòng, we would like to sign our child up for a class at Tin học Vạn Hưng.\n'
      + '- Student’s name: {name}\n'
      + '- Grade: {grade}\n'
      + '- Course: {course}\n'
      + '- Preferred time: {session}\n'
      + '- Has a computer: {computer}\n'
      + 'Could you advise us and arrange a trial class? Thank you!',
    'signup.invalid': 'Some details are missing. Please check the highlighted fields.',
    'signup.copied': 'Message copied. Open Zalo, paste it into the chat with Teacher Tòng and send.',
    'signup.copiedOpen': 'Message copied. In Zalo, paste it into the chat with Teacher Tòng and send.',
    'signup.copyFailed': 'Your browser did not allow automatic copying. Please select the message above and copy it.',
  },
};

// Lưu chữ tiếng Việt gốc của từng phần tử để đổi lại khi chọn tiếng Việt
const originalText = new WeakMap();
const originalAria = new WeakMap();

let currentLanguage = 'vi';

export function getLanguage() {
  return currentLanguage;
}

/** Lấy chữ giao diện do JavaScript tạo theo ngôn ngữ hiện tại. */
export function t(key) {
  return UI_TEXT[currentLanguage][key] ?? UI_TEXT.vi[key] ?? key;
}

/**
 * Lấy chữ từ dữ liệu song ngữ { vi, en } theo ngôn ngữ hiện tại.
 * Chuỗi thường (giống nhau ở hai thứ tiếng) thì trả về luôn; thiếu tiếng Anh thì dùng tiếng Việt.
 */
export function pick(text) {
  if (typeof text === 'string') return text;
  return text?.[currentLanguage] ?? text?.vi ?? '';
}

/**
 * Thay {khóa} trong mẫu câu, ví dụ fillTemplate('Lớp {n}', { n: 3 }) → 'Lớp 3'.
 * Dùng hàm thay thế để ký tự đặc biệt như "$&" trong chữ người dùng nhập không bị hiểu sai.
 */
export function fillTemplate(template, values) {
  return template.replace(/\{(\w+)\}/g, (match, key) => (key in values ? String(values[key]) : match));
}

function readSavedLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return LANGUAGES.includes(saved) ? saved : null;
  } catch {
    return null; // trình duyệt chặn localStorage
  }
}

function pickText(key, original) {
  return currentLanguage === 'en' && Object.hasOwn(EN_TEXT, key) ? EN_TEXT[key] : original;
}

/** Đổi toàn bộ chữ trên trang sang ngôn ngữ được chọn. */
function applyLanguage(language) {
  currentLanguage = LANGUAGES.includes(language) ? language : 'vi';
  document.documentElement.lang = currentLanguage;

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    if (!originalText.has(element)) originalText.set(element, element.textContent);
    element.textContent = pickText(element.dataset.i18n, originalText.get(element));
  });

  document.querySelectorAll('[data-i18n-aria]').forEach((element) => {
    if (!originalAria.has(element)) originalAria.set(element, element.getAttribute('aria-label') ?? '');
    element.setAttribute('aria-label', pickText(element.dataset.i18nAria, originalAria.get(element)));
  });

  // Báo cho các phần khác (bộ thẻ khóa học, form đăng ký...) vẽ lại theo ngôn ngữ mới
  document.dispatchEvent(new CustomEvent('app:languagechange', { detail: { language: currentLanguage } }));
}

/** Đổi ngôn ngữ và ghi nhớ lựa chọn cho lần sau. */
export function setLanguage(language) {
  applyLanguage(language);
  try {
    localStorage.setItem(STORAGE_KEY, currentLanguage);
  } catch {
    // Không lưu được thì vẫn dùng ngôn ngữ đã chọn cho lần xem này
  }
}

/** Gọi một lần khi trang tải: dùng ngôn ngữ đã chọn trước đó, mặc định tiếng Việt. */
export function initLanguage() {
  applyLanguage(readSavedLanguage() ?? 'vi');
}
