/**
 * signup.js — Form đăng ký học: soạn sẵn tin nhắn để ba mẹ tự gửi cho thầy qua Zalo.
 *
 * Nguyên tắc:
 * - KHÔNG lưu dữ liệu của con: không localStorage, không gửi lên máy chủ, form không có action,
 *   các ô nhập không có thuộc tính name (nên dù JavaScript lỗi, tên con cũng không lọt lên địa chỉ trang).
 * - Chữ người dùng nhập chỉ hiển thị bằng textContent.
 * - KHÔNG báo "đã gửi": trang chỉ sao chép tin nhắn, ba mẹ tự bấm gửi trong Zalo.
 *
 * Cách dùng:
 * - Tin nhắn ở khung "Tin nhắn sẽ gửi cho thầy" cập nhật ngay khi ba mẹ điền.
 * - "Mở Zalo": kiểm tra đủ thông tin, sao chép tin nhắn, rồi mở Zalo của thầy.
 * - "Sao chép tin nhắn": kiểm tra đủ thông tin rồi sao chép.
 * - Nút "Chọn khóa này" (thẻ khóa học, trang chi tiết) chọn sẵn khóa đó trong ô "Khóa học":
 *   trên trang chủ qua sự kiện app:choosecourse, từ trang khác qua đường dẫn index.html?khoa=<id>.
 */
import { computerOptions, courses, sessions } from './data.js';
import { fillTemplate, pick, t } from './i18n.js';

const NAME_MAX_LENGTH = 50;
const GRADE_COUNT = 12;
const ADVICE_VALUE = 'tu-van'; // lựa chọn "Chưa chắc – nhờ thầy tư vấn"

const form = document.getElementById('signupForm');
const nameInput = document.getElementById('studentName');
const gradeSelect = document.getElementById('studentGrade');
const courseSelect = document.getElementById('courseChoice');
const sessionBox = document.getElementById('sessionChoices');
const computerBox = document.getElementById('computerChoices');
const preview = document.getElementById('messagePreview');
const openZaloLink = document.getElementById('openZalo');
const copyButton = document.getElementById('copyMessage');
const statusLine = document.getElementById('signupStatus');

// Chỉ hiện lỗi sau lần bấm đầu tiên, để ba mẹ không bị báo đỏ khi chưa kịp điền
let showErrors = false;

/** Làm sạch tên: bỏ ký tự điều khiển, gộp khoảng trắng, giới hạn độ dài. */
function cleanName(raw) {
  return raw
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, NAME_MAX_LENGTH);
}

/* ---------- Vẽ các lựa chọn (gọi lại khi đổi ngôn ngữ, giữ nguyên lựa chọn đang có) ---------- */

function fillSelect(select, placeholder, options) {
  const currentValue = select.value;
  select.replaceChildren(
    new Option(placeholder, ''),
    ...options.map(({ value, label }) => new Option(label, value)),
  );
  select.value = options.some((option) => option.value === currentValue) ? currentValue : '';
}

function renderGradeOptions() {
  const grades = Array.from({ length: GRADE_COUNT }, (_, index) => {
    const grade = String(index + 1);
    return { value: grade, label: fillTemplate(t('signup.gradeOption'), { n: grade }) };
  });
  fillSelect(gradeSelect, t('signup.gradePlaceholder'), grades);
}

function renderCourseOptions() {
  const options = courses.map((course) => ({ value: course.id, label: pick(course.name) }));
  options.push({ value: ADVICE_VALUE, label: t('signup.courseAdvice') });
  fillSelect(courseSelect, t('signup.coursePlaceholder'), options);
}

/** Mã của nút đang được chọn trong một nhóm (chưa chọn thì là ''). */
function checkedValue(box) {
  return box.querySelector('input:checked')?.value ?? '';
}

/**
 * Vẽ một nhóm nút chọn (buổi học, máy tính) từ danh sách trong data.js: { id, label, time? }.
 * `time` có thì hiện trong ngoặc sau chữ, luôn trên một dòng.
 */
function renderChoiceTiles(box, groupName, options) {
  const currentValue = checkedValue(box);
  box.replaceChildren(...options.map((option) => {
    const tile = document.createElement('label');
    tile.className = 'option-tile';

    const radio = document.createElement('input');
    radio.type = 'radio';
    // Cần name để các nút cùng nhóm. Nút chỉ có khi JavaScript chạy, mà JavaScript chặn gửi form,
    // nên lựa chọn không lọt lên địa chỉ trang.
    radio.name = groupName;
    radio.value = option.id;
    radio.className = 'form-check-input';
    radio.checked = option.id === currentValue;

    const text = document.createElement('span');
    text.textContent = pick(option.label);
    if (option.time) {
      const time = document.createElement('span');
      time.className = 'text-nowrap';
      time.textContent = `(${pick(option.time)})`;
      text.append(' ', time);
    }

    tile.append(radio, text);
    return tile;
  }));
}

/* ---------- Đọc form và soạn tin nhắn ---------- */

function readForm() {
  return {
    name: cleanName(nameInput.value),
    grade: gradeSelect.value,
    courseId: courseSelect.value,
    sessionId: checkedValue(sessionBox),
    computerId: checkedValue(computerBox),
  };
}

/** Tên buổi, kèm giờ nếu data.js có ghi giờ, ví dụ "Tối thứ 2 – thứ 6 (18h – 20h)". */
function sessionText(session) {
  return session.time ? `${pick(session.label)} (${pick(session.time)})` : pick(session.label);
}

function composeMessage(values) {
  const empty = t('signup.empty');
  const course = courses.find((item) => item.id === values.courseId);
  const session = sessions.find((item) => item.id === values.sessionId);
  const computer = computerOptions.find((item) => item.id === values.computerId);

  let courseText = empty;
  if (values.courseId === ADVICE_VALUE) courseText = t('signup.courseAdvice');
  else if (course) courseText = pick(course.name);

  return fillTemplate(t('signup.message'), {
    name: values.name || empty,
    grade: values.grade ? fillTemplate(t('signup.gradeOption'), { n: values.grade }) : empty,
    course: courseText,
    session: session ? sessionText(session) : empty,
    computer: computer ? pick(computer.label) : empty,
  });
}

function updatePreview() {
  preview.textContent = composeMessage(readForm());
}

/* ---------- Kiểm tra thông tin ---------- */

/** Bật/tắt báo lỗi của một ô. */
function setFieldError(control, errorId, hasError) {
  document.getElementById(errorId).hidden = !hasError;
  if (control instanceof HTMLFieldSetElement) {
    control.querySelectorAll('input').forEach((radio) => radio.setAttribute('aria-invalid', String(hasError)));
  } else {
    control.setAttribute('aria-invalid', String(hasError));
    control.classList.toggle('is-invalid', hasError);
  }
}

/** Kiểm tra cả form. Trả về ô đầu tiên còn thiếu (hoặc null nếu đủ). */
function validate() {
  const values = readForm();
  const checks = [
    [nameInput, 'studentNameError', !values.name],
    [gradeSelect, 'studentGradeError', !values.grade],
    [courseSelect, 'courseChoiceError', !values.courseId],
    [sessionBox.closest('fieldset'), 'sessionChoiceError', !values.sessionId],
    [computerBox.closest('fieldset'), 'computerChoiceError', !values.computerId],
  ];
  let firstInvalid = null;
  for (const [control, errorId, hasError] of checks) {
    setFieldError(control, errorId, hasError);
    if (hasError && !firstInvalid) firstInvalid = control;
  }
  return firstInvalid;
}

/** Kiểm tra trước khi sao chép. Thiếu thì báo và đưa con trỏ tới ô đầu tiên còn thiếu. */
function ensureComplete() {
  showErrors = true;
  const firstInvalid = validate();
  if (!firstInvalid) return true;
  setStatus('signup.invalid');
  const focusTarget = firstInvalid instanceof HTMLFieldSetElement ? firstInvalid.querySelector('input') : firstInvalid;
  focusTarget.focus();
  return false;
}

/* ---------- Sao chép ---------- */

/** Hiện thông báo dưới nút. Thông báo lỗi có màu đỏ (data-tone="error"). */
function setStatus(key) {
  statusLine.textContent = key ? t(key) : '';
  statusLine.dataset.tone = key === 'signup.invalid' || key === 'signup.copyFailed' ? 'error' : 'ok';
}

/** Cách dự phòng khi trình duyệt không có Clipboard API (ví dụ trang chạy bằng http trên VPS). */
function copyBySelection() {
  const selection = window.getSelection();
  const range = document.createRange();
  range.selectNodeContents(preview);
  selection.removeAllRanges();
  selection.addRange(range);
  let copied = false;
  try {
    copied = document.execCommand('copy');
  } catch {
    copied = false;
  }
  selection.removeAllRanges();
  return copied;
}

/**
 * Sao chép tin nhắn.
 * - instantFirst = true (nút "Mở Zalo"): sao chép ngay trong lúc bấm, trước khi trình duyệt
 *   chuyển sang Zalo. Nếu đợi Clipboard API thì trang đã mất focus và bị từ chối.
 * - Ngược lại: dùng Clipboard API trước, không được thì dùng cách dự phòng.
 */
async function copyMessage(successKey, instantFirst = false) {
  updatePreview();
  const text = preview.textContent;
  let copied = instantFirst && copyBySelection();
  if (!copied && navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      copied = true;
    } catch {
      copied = false;
    }
  }
  if (!copied && !instantFirst) copied = copyBySelection();
  setStatus(copied ? successKey : 'signup.copyFailed');
}

/* ---------- Gắn sự kiện ---------- */

function renderAll() {
  renderGradeOptions();
  renderCourseOptions();
  renderChoiceTiles(sessionBox, 'session', sessions);
  renderChoiceTiles(computerBox, 'computer', computerOptions);
  updatePreview();
  if (showErrors) validate();
  setStatus('');
}

/** Ba mẹ sửa form: cập nhật tin nhắn, kiểm tra lại (nếu đã bấm), xóa thông báo cũ vì tin nhắn đã đổi. */
function handleEdit() {
  updatePreview();
  if (showErrors) validate();
  setStatus('');
}

if (form && preview) {
  form.addEventListener('input', handleEdit);
  form.addEventListener('change', handleEdit);

  // Bấm Enter trong ô tên: không tải lại trang, chỉ kiểm tra thông tin
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    ensureComplete();
  });

  copyButton.addEventListener('click', () => {
    if (ensureComplete()) copyMessage('signup.copied');
  });

  // "Mở Zalo" là link thật: đủ thông tin thì sao chép rồi để link mở Zalo; thiếu thì chặn lại
  openZaloLink.addEventListener('click', (event) => {
    if (!ensureComplete()) {
      event.preventDefault();
      return;
    }
    copyMessage('signup.copiedOpen', true);
  });

  document.addEventListener('app:languagechange', renderAll);
  renderAll();

  // Chọn sẵn khóa học. Trả về false nếu mã khóa không có trong data.js.
  const preselectCourse = (courseId) => {
    if (!courses.some((course) => course.id === courseId)) return false;
    courseSelect.value = courseId;
    handleEdit();
    return true;
  };

  // Bấm "Chọn khóa này" trên trang chủ: link tự cuộn tới form, sau đó đưa con trỏ vào ô tên
  document.addEventListener('app:choosecourse', (event) => {
    if (preselectCourse(event.detail?.courseId)) {
      window.setTimeout(() => nameInput.focus({ preventScroll: true }), 0);
    }
  });

  // Đến từ trang chi tiết: index.html?khoa=<id> → chọn sẵn khóa, cuộn tới form, đưa con trỏ vào ô tên.
  const linkedCourseId = new URLSearchParams(window.location.search).get('khoa');
  if (linkedCourseId !== null) {
    preselectCourse(linkedCourseId);
    // Đổi địa chỉ thành index.html#dang-ky để tải lại trang không chọn lại khóa
    window.history.replaceState(null, '', `${window.location.pathname}#dang-ky`);
    // Đợi trình duyệt vẽ khung hình đầu tiên: đặt con trỏ sớm hơn thì bị trình duyệt bỏ đi khi trang đang tải
    window.requestAnimationFrame(() => {
      const root = document.documentElement;
      root.style.scrollBehavior = 'auto'; // nhảy thẳng tới form, không cuộn mượt từ đầu trang
      document.getElementById('dang-ky').scrollIntoView();
      root.style.scrollBehavior = '';
      nameInput.focus({ preventScroll: true });
    });
  }
}
