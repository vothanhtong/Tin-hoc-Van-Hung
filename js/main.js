/**
 * main.js — Hành vi dùng chung cho mọi trang:
 * 1. Song ngữ Việt / Anh (nút EN / VI trên menu).
 * 2. Giao diện sáng / tối (nút mặt trăng / mặt trời trên menu), mặc định sáng.
 * 3. Menu điện thoại: bấm một link thì menu tự đóng; mở bằng bàn phím thì con trỏ vào mục đầu tiên, Esc để đóng.
 * 4. Link liên hệ (thẻ có data-contact="zalo" ...) lấy từ `contact` trong data.js.
 * 5. Nút Zalo / Facebook nổi tự ẩn khi nhóm nút chính của trang đang hiện (thẻ có data-hide-fabs).
 * 6. Trang chủ: vẽ phần người dạy từ data.js, và lịch học 7 ngày nếu phần Lịch học đang hiện
 *    (hiện đang tạm ẩn trong <template> nên không có #weekGrid, bước này được bỏ qua).
 *
 * Lựa chọn ngôn ngữ và giao diện được nhớ trong trình duyệt (localStorage).
 * Đoạn script nhỏ trong <head> của mỗi trang đọc lại lựa chọn này trước khi vẽ trang,
 * để không bị nháy màu khi tải. (Bootstrap được nạp trước file này bằng <script defer>.)
 */
import { contact, schedule, scheduleSlots, teacher } from './data.js';
import { initLanguage, setLanguage, getLanguage, pick, t } from './i18n.js';

const THEME_KEY = 'theme';
const root = document.documentElement;
const themeButton = document.getElementById('themeToggle');
const languageButton = document.getElementById('langToggle');
const navMenu = document.getElementById('mainNav');
const menuToggler = document.querySelector('.navbar-toggler');

/* ---------- Giao diện sáng / tối ---------- */

/** Giao diện đang dùng. Mặc định là sáng (đặt ở thẻ <html> của mỗi trang). */
function currentTheme() {
  return root.getAttribute('data-bs-theme') === 'dark' ? 'dark' : 'light';
}

/** Cập nhật icon và nhãn của nút: nhãn nói việc SẼ xảy ra khi bấm. */
function updateThemeButton() {
  if (!themeButton) return;
  const isDark = currentTheme() === 'dark';
  const label = t(isDark ? 'theme.toLight' : 'theme.toDark');
  themeButton.setAttribute('aria-label', label);
  themeButton.title = label;
  themeButton.querySelector('.bi').className = `bi ${isDark ? 'bi-sun' : 'bi-moon-stars'}`;
}

function setTheme(theme) {
  root.setAttribute('data-bs-theme', theme);
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Không lưu được thì vẫn đổi giao diện cho lần xem này
  }
  updateThemeButton();
}

themeButton?.addEventListener('click', () => {
  setTheme(currentTheme() === 'dark' ? 'light' : 'dark');
});

/* ---------- Ngôn ngữ ---------- */

function updateLanguageButton() {
  if (!languageButton) return;
  const label = t('lang.switch');
  languageButton.querySelector('.tool-label').textContent = t('lang.button');
  languageButton.setAttribute('aria-label', label);
  languageButton.title = label;
}

languageButton?.addEventListener('click', () => {
  setLanguage(getLanguage() === 'vi' ? 'en' : 'vi');
});

document.addEventListener('app:languagechange', () => {
  updateLanguageButton();
  updateThemeButton();
});

/* ---------- Menu điện thoại ---------- */

/** Đóng menu xổ xuống nếu đang mở. */
function closeMobileMenu() {
  if (!navMenu || !navMenu.classList.contains('show') || !window.bootstrap) return;
  window.bootstrap.Collapse.getOrCreateInstance(navMenu, { toggle: false }).hide();
}

navMenu?.addEventListener('click', (event) => {
  if (event.target.closest('a')) closeMobileMenu();
});

// Trong HTML, các mục menu nằm TRƯỚC nút ☰ (để máy tính hiện menu bên trái, nút bên phải),
// nên mở menu bằng bàn phím rồi bấm Tab sẽ đi xuống nội dung trang. Vì vậy: mở xong thì đưa
// con trỏ vào mục đầu tiên của menu. Bấm chuột / chạm thì không hiện viền focus.
navMenu?.addEventListener('shown.bs.collapse', () => {
  if (document.activeElement === menuToggler) navMenu.querySelector('a')?.focus();
});

// Esc: đóng menu và trả con trỏ về nút ☰
document.querySelector('.site-nav')?.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !navMenu?.classList.contains('show')) return;
  closeMobileMenu();
  menuToggler?.focus();
});

/* ---------- Nút Zalo / Facebook nổi ---------- */
// Khi nhóm nút chính của trang (nút ở đầu trang, form đăng ký...) đang hiện trên màn hình thì ẩn
// nút nổi, để nút nổi không che các nút đó (trên điện thoại chúng rộng hết màn hình). Cuộn qua thì hiện lại.
// Muốn thêm chỗ cần ẩn: đặt thuộc tính data-hide-fabs vào thẻ đó trong HTML.
const contactFabs = document.querySelector('.contact-fabs');
const fabBlockers = document.querySelectorAll('[data-hide-fabs]');
if (contactFabs && fabBlockers.length && 'IntersectionObserver' in window) {
  const blockersOnScreen = new Set();
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) blockersOnScreen.add(entry.target);
      else blockersOnScreen.delete(entry.target);
    });
    contactFabs.classList.toggle('is-hidden', blockersOnScreen.size > 0);
  });
  fabBlockers.forEach((element) => observer.observe(element));
}

/* ---------- Link liên hệ từ data.js ---------- */
/* Link trong HTML vẫn có sẵn địa chỉ (dùng được khi JavaScript lỗi); ở đây ghi đè bằng địa chỉ trong data.js. */

document.querySelectorAll('[data-contact]').forEach((link) => {
  const url = contact[link.dataset.contact];
  if (url) link.href = url;
});

/* ---------- Lịch học và người dạy (trang chủ) ---------- */

/** Tạo phần tử có class và chữ (chữ gán bằng textContent). */
function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function createIcon(iconName) {
  const icon = createElement('i', `bi ${iconName}`);
  icon.setAttribute('aria-hidden', 'true');
  return icon;
}

const weekGrid = document.getElementById('weekGrid');

/** Lịch 7 ngày: mỗi ngày một ô, trong ô là các buổi học. */
function renderSchedule() {
  weekGrid.replaceChildren(...schedule.map((entry) => {
    const dayCard = createElement('li', 'day-card');
    const slotList = createElement('ul', 'slot-list');
    entry.slots.forEach((slotId) => {
      const slot = scheduleSlots[slotId];
      if (!slot) return;
      const item = createElement('li', `slot slot-${slotId}`);
      item.append(
        createIcon(slot.icon),
        createElement('span', 'slot-label', pick(slot.label)),
        createElement('span', 'slot-time', pick(slot.time)),
      );
      slotList.append(item);
    });
    dayCard.append(createElement('h3', 'day-name', pick(entry.day)), slotList);
    return dayCard;
  }));
}

const teacherSection = document.getElementById('gioi-thieu');

/** Ảnh người dạy: có đường dẫn trong data.js thì hiện ảnh (kèm chú thích), không thì giữ khung chờ. */
function renderTeacherPhoto() {
  const photoBox = document.getElementById('teacherPhoto');
  const placeholder = photoBox.querySelector('.photo-placeholder');
  if (!teacher.photo) return;

  let image = photoBox.querySelector('img');
  let caption = photoBox.querySelector('.teacher-photo-caption');
  if (!image) {
    image = createElement('img', 'teacher-img');
    image.decoding = 'async';
    image.loading = 'lazy';
    caption = createElement('p', 'teacher-photo-caption');
    // Ảnh lỗi (sai tên file) thì quay lại khung chờ
    image.addEventListener('error', () => {
      image.remove();
      caption.remove();
      placeholder.hidden = false;
    });
    // Ghi kích thước ảnh để trình duyệt chừa sẵn chỗ (ảnh tải muộn cũng không làm trang xô lệch)
    if (teacher.photoWidth && teacher.photoHeight) {
      image.width = teacher.photoWidth;
      image.height = teacher.photoHeight;
    }
    image.src = teacher.photo;
    photoBox.append(image, caption);
    placeholder.hidden = true;
  }
  image.alt = teacher.photoAlt ? pick(teacher.photoAlt) : t('teacher.photoAlt');
  caption.textContent = teacher.photoCaption ? pick(teacher.photoCaption) : '';
  caption.hidden = !caption.textContent;
}

function renderTeacher() {
  renderTeacherPhoto();
  document.getElementById('teacherName').textContent = pick(teacher.name);
  document.getElementById('teacherRole').textContent = pick(teacher.role);
  document.getElementById('teacherStory').replaceChildren(
    ...pick(teacher.story).map((paragraph) => createElement('p', '', paragraph)),
  );
  document.getElementById('teacherTimeline').replaceChildren(...teacher.timeline.map((step) => {
    const item = createElement('li', 'timeline-item');
    item.append(
      createElement('p', 'timeline-time', pick(step.time)),
      createElement('h4', 'timeline-heading', pick(step.title)),
      createElement('p', 'timeline-desc', pick(step.desc)),
    );
    return item;
  }));
}

/** Vẽ lại theo ngôn ngữ (gọi mỗi lần đổi ngôn ngữ, kể cả lần đầu khi tải trang). */
document.addEventListener('app:languagechange', () => {
  if (weekGrid) renderSchedule();
  if (teacherSection) renderTeacher();
});

/* ---------- Khởi động ---------- */
initLanguage(); // phát sự kiện app:languagechange → cập nhật hai nút, lịch học và người dạy
