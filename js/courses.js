/**
 * courses.js — Mọi phần về khóa học. Nội dung lấy từ data.js, chữ gán bằng textContent,
 * đổi ngôn ngữ thì vẽ lại. Phần nào không có trên trang thì bỏ qua.
 *
 * 1. Bộ thẻ xếp chồng ở phần "Giải pháp" (trang chủ).
 *    Bấm chấm tròn để xem thẻ khác. Mặc định KHÔNG tự chuyển; nút ▶ bật (5 giây một thẻ), ❚❚ dừng.
 * 2. Lưới thẻ khóa học và hàng nút lọc theo trình độ (trang chủ, phần #khoa-hoc).
 *    "Xem chi tiết" mở khoa-hoc.html?id=...; "Chọn khóa này" chọn sẵn khóa đó trong form đăng ký.
 * 3. Trang chi tiết khoa-hoc.html?id=<id>. Thiếu id hoặc id sai thì báo không tìm thấy.
 */
import { courseLevels, courses, teacher } from './data.js';
import { fillTemplate, pick, t } from './i18n.js';

const MAX_POINTS = 5;          // mỗi khóa hiện tối đa 5 ý có dấu tick
const AUTO_ADVANCE_MS = 5000;  // bộ thẻ: thời gian mỗi thẻ khi bật tự chuyển
const ALL_LEVELS = 'all';

/* ---------- Hàm dựng phần tử dùng chung ---------- */

/** Tạo phần tử có class và chữ (chữ gán bằng textContent). */
function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

/** Icon trang trí (trình đọc màn hình bỏ qua). */
function createIcon(iconName) {
  const icon = createElement('i', `bi ${iconName}`);
  icon.setAttribute('aria-hidden', 'true');
  return icon;
}

function createIconBox(iconName) {
  const box = createElement('span', 'icon-box');
  box.append(createIcon(iconName));
  return box;
}

function levelLabel(levelId) {
  const level = courseLevels.find((item) => item.id === levelId);
  return level ? pick(level.label) : '';
}

/** Danh sách tối đa 5 ý, mỗi ý có dấu tick. */
function buildTickList(points) {
  const list = createElement('ul', 'tick-list');
  (pick(points) || []).slice(0, MAX_POINTS).forEach((point) => {
    const item = createElement('li');
    item.append(createIcon('bi-check2-circle'), createElement('span', '', point));
    list.append(item);
  });
  return list;
}

/**
 * Nút dạng link. Chữ hiện ra ngắn ("Xem chi tiết"); trình đọc màn hình đọc thêm tên khóa
 * ("Xem chi tiết: Scratch cơ bản") để phân biệt các thẻ với nhau.
 */
function buildActionLink(className, href, label, courseName) {
  const link = createElement('a', className);
  link.href = href;
  link.append(createElement('span', '', label), createElement('span', 'visually-hidden', `: ${courseName}`));
  return link;
}

function detailUrl(courseId) {
  return `khoa-hoc.html?id=${encodeURIComponent(courseId)}`;
}

/* =========================================================
   1. Bộ thẻ xếp chồng (phần Giải pháp)
   ========================================================= */

const deck = document.getElementById('courseDeck');
const deckCards = document.getElementById('deckCards');
const deckDots = document.getElementById('deckDots');
const deckPlayButton = document.getElementById('deckPlay');

const featuredCourses = courses.filter((course) => course.showcase);
let activeCardIndex = 0;
let autoTimer = null;

function buildDeckCard(course, index) {
  const card = createElement('article', 'deck-card');
  card.setAttribute('role', 'group');
  card.setAttribute('aria-label', `${index + 1} / ${featuredCourses.length}`);
  card.append(
    createIconBox(course.icon),
    createElement('p', 'deck-label', pick(course.name)),
    createElement('h3', 'deck-title', pick(course.showcase.title)),
    createElement('p', 'deck-meta', pick(course.showcase.meta)),
    createElement('hr', 'deck-divider'),
    createElement('p', 'deck-summary', pick(course.showcase.summary)),
  );
  return card;
}

function buildDeckDot(course, index) {
  const dot = createElement('button', 'deck-dot');
  dot.type = 'button';
  dot.setAttribute('aria-label', fillTemplate(t('deck.goTo'), { n: index + 1, name: pick(course.name) }));
  dot.append(createElement('span'));
  dot.addEventListener('click', () => {
    stopAutoAdvance();
    showDeckCard(index);
  });
  return dot;
}

/** Hiện thẻ thứ `index`, ẩn các thẻ khác (thẻ ẩn vẫn giữ chỗ nên khung không bị nhảy). */
function showDeckCard(index) {
  activeCardIndex = (index + featuredCourses.length) % featuredCourses.length;
  [...deckCards.children].forEach((card, cardIndex) => {
    const isActive = cardIndex === activeCardIndex;
    card.classList.toggle('is-active', isActive);
    card.toggleAttribute('inert', !isActive);
    card.setAttribute('aria-hidden', String(!isActive));
  });
  [...deckDots.children].forEach((dot, dotIndex) => {
    if (dotIndex === activeCardIndex) dot.setAttribute('aria-current', 'true');
    else dot.removeAttribute('aria-current');
  });
}

function updatePlayButton() {
  const isPlaying = autoTimer !== null;
  const label = t(isPlaying ? 'deck.pause' : 'deck.play');
  deckPlayButton.setAttribute('aria-label', label);
  deckPlayButton.title = label;
  deckPlayButton.querySelector('.bi').className = `bi ${isPlaying ? 'bi-pause-fill' : 'bi-play-fill'}`;
  // Khi tự chuyển thì không đọc to từng thẻ; khi bấm tay thì đọc thẻ mới
  deckCards.setAttribute('aria-live', isPlaying ? 'off' : 'polite');
}

function startAutoAdvance() {
  if (autoTimer !== null) return;
  autoTimer = window.setInterval(() => showDeckCard(activeCardIndex + 1), AUTO_ADVANCE_MS);
  updatePlayButton();
}

function stopAutoAdvance() {
  if (autoTimer === null) return;
  window.clearInterval(autoTimer);
  autoTimer = null;
  updatePlayButton();
}

/** Vẽ lại bộ thẻ theo ngôn ngữ hiện tại, giữ nguyên thẻ đang xem. */
function renderDeck() {
  deck.setAttribute('aria-label', t('deck.label'));
  deckCards.replaceChildren(...featuredCourses.map(buildDeckCard));
  deckDots.replaceChildren(...featuredCourses.map(buildDeckDot));
  showDeckCard(activeCardIndex);
  updatePlayButton();
}

if (deck && deckCards && deckDots && deckPlayButton && featuredCourses.length) {
  deckPlayButton.addEventListener('click', () => {
    if (autoTimer === null) startAutoAdvance();
    else stopAutoAdvance();
  });
  document.addEventListener('app:languagechange', renderDeck);
  renderDeck();
}

/* =========================================================
   2. Lưới thẻ khóa học và bộ lọc (phần #khoa-hoc)
   ========================================================= */

const courseList = document.getElementById('courseList');
const filterRow = document.getElementById('courseFilters');
const courseCount = document.getElementById('courseCount');

let activeLevel = ALL_LEVELS;

function buildCourseCard(course) {
  const name = pick(course.name);
  const item = createElement('li', 'course-item');
  item.dataset.level = course.level;

  const card = createElement('article', 'course-card card-surface');
  const head = createElement('div', 'course-card-head');
  head.append(createIconBox(course.icon), createElement('p', 'course-level', levelLabel(course.level)));

  const actions = createElement('div', 'course-actions');
  const chooseLink = buildActionLink('btn btn-gradient', '#dang-ky', t('courses.choose'), name);
  chooseLink.dataset.courseId = course.id;
  actions.append(
    buildActionLink('btn btn-ghost', detailUrl(course.id), t('courses.details'), name),
    chooseLink,
  );

  card.append(head, createElement('h3', 'course-name', name), buildTickList(course.points), actions);
  item.append(card);
  return item;
}

function buildFilterButton(levelId, label) {
  const button = createElement('button', 'filter-btn', label);
  button.type = 'button';
  button.dataset.level = levelId;
  return button;
}

/** Ẩn/hiện thẻ theo trình độ đang chọn. announce = true thì báo số khóa cho trình đọc màn hình. */
function applyFilter(announce) {
  let shownCount = 0;
  [...courseList.children].forEach((item) => {
    const isShown = activeLevel === ALL_LEVELS || item.dataset.level === activeLevel;
    item.hidden = !isShown;
    if (isShown) shownCount += 1;
  });
  [...filterRow.children].forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.level === activeLevel));
  });
  if (announce) {
    courseCount.textContent = shownCount === 1
      ? t('courses.countOne')
      : fillTemplate(t('courses.count'), { n: shownCount });
  }
}

/** Vẽ lại nút lọc và thẻ theo ngôn ngữ hiện tại, giữ nguyên bộ lọc đang chọn. */
function renderCourseGrid() {
  // Chỉ hiện nút lọc của trình độ đang có khóa học
  const usedLevels = courseLevels.filter((level) => courses.some((course) => course.level === level.id));
  filterRow.replaceChildren(
    buildFilterButton(ALL_LEVELS, t('courses.all')),
    ...usedLevels.map((level) => buildFilterButton(level.id, pick(level.label))),
  );
  courseList.replaceChildren(...courses.map(buildCourseCard));
  courseCount.textContent = ''; // bỏ thông báo cũ (đang ở ngôn ngữ trước)
  applyFilter(false);
}

if (courseList && filterRow && courseCount) {
  filterRow.addEventListener('click', (event) => {
    const button = event.target.closest('.filter-btn');
    if (!button || button.dataset.level === activeLevel) return;
    activeLevel = button.dataset.level;
    applyFilter(true);
  });

  // "Chọn khóa này": báo cho form đăng ký (js/signup.js); link #dang-ky tự cuộn xuống form
  courseList.addEventListener('click', (event) => {
    const link = event.target.closest('[data-course-id]');
    if (!link) return;
    document.dispatchEvent(new CustomEvent('app:choosecourse', { detail: { courseId: link.dataset.courseId } }));
  });

  document.addEventListener('app:languagechange', renderCourseGrid);
  renderCourseGrid();
}

/* =========================================================
   3. Trang chi tiết khoa-hoc.html?id=...
   ========================================================= */

const detailBox = document.getElementById('courseDetail');
const notFoundBox = document.getElementById('courseNotFound');

/** Gán chữ; không có chữ thì ẩn phần tử. */
function setOptionalText(element, text) {
  element.textContent = text || '';
  element.hidden = !text;
}

function renderDetail() {
  const courseId = new URLSearchParams(window.location.search).get('id');
  const course = courses.find((item) => item.id === courseId);

  detailBox.hidden = !course;
  notFoundBox.hidden = Boolean(course);

  if (!course) {
    document.title = t('detail.notFoundPageTitle');
    return;
  }

  const name = pick(course.name);
  document.title = fillTemplate(t('detail.pageTitle'), { name });

  document.getElementById('detailIcon').className = `bi ${course.icon}`;
  document.getElementById('detailLevel').textContent = levelLabel(course.level);
  document.getElementById('detailName').textContent = name;
  setOptionalText(document.getElementById('detailSubtitle'), course.showcase && pick(course.showcase.title));
  setOptionalText(document.getElementById('detailMeta'), course.showcase && pick(course.showcase.meta));
  setOptionalText(document.getElementById('detailSummary'), course.showcase && pick(course.showcase.summary));
  document.getElementById('detailPoints').replaceChildren(buildTickList(course.points));
  document.getElementById('detailTeacher').textContent = pick(teacher.name);
  // Về trang chủ, chọn sẵn khóa này trong form đăng ký (js/signup.js đọc ?khoa=... rồi tự cuộn tới form)
  document.getElementById('detailChoose').href = `index.html?khoa=${encodeURIComponent(course.id)}`;
}

if (detailBox && notFoundBox) {
  document.addEventListener('app:languagechange', renderDetail);
  renderDetail();
}
