// =====================================================
// DATA (change only here)
// =====================================================

// Menu links (paths use ../ because this page is inside contactUs/)
const menuItems = [
  { text: "فروشگاه", id: "shopPage", href: "../shopPage/index.html" },
  { text: "درباره ما", id: "aboutUs", href: "../aboutUs/index.html" },
  { text: "ارتباط با ما", id: "contactUs", href: "./index.html" },
  { text: "سرویس ها", id: "services", href: "../services/index.html" },
];

// Each navbar uses its own CSS class
const authButtons = [
  {
    text: "ثبت نام",
    href: "../signup/index.html",
    classes: { default: "Sign-btn", slider: "Sign-btn2" },
  },
  {
    text: "ورود",
    href: "../login/index.html",
    classes: { default: "Log-btn", slider: "Log-btn2" },
  },
];

const FAQ_PAGE = "../aboutUs/index.html#faq";

// Contact information (these are sample data, write your real data here)
// "href" is optional: tel: opens the phone, mailto: opens the email app
const contactInfo = [
  {
    icon: "📞",
    title: "تلفن پشتیبانی",
    text: "041-12345678",
    href: "tel:+982112345678",
    ltr: true,
  },
  {
    icon: "✉️",
    title: "ایمیل",
    text: "support@example.com",
    href: "mailto:support@example.com", 
    ltr: true,
  },
  { icon: "📍", title: "آدرس", text: "تبریز" },
  { icon: "🕘", title: "ساعت کاری", text: "همه روزه، ۹ صبح تا ۹ شب" },
];

// Options of the subject select
const subjectOptions = [
  { value: "order", text: "سفارش و پیگیری" },
  { value: "return", text: "مرجوع کردن کالا" },
  { value: "payment", text: "پرداخت" },
  { value: "account", text: "حساب کاربری" },
  { value: "suggestion", text: "پیشنهاد و انتقاد" },
  { value: "other", text: "سایر" },
];

const MESSAGE_MIN = 10;
const MESSAGE_MAX = 500;

// =====================================================
// HELPERS
// =====================================================
const $ = (id) => document.getElementById(id);
const toFa = (n) => n.toLocaleString("fa-IR");

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

// Change Persian and Arabic digits to English digits (for the phone check)
function normalizeDigits(text) {
  return text
    .replace(/[۰-۹]/g, (d) => "۰۱۲۳۴۵۶۷۸۹".indexOf(d))
    .replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d));
}

// =====================================================
// NAVBARS (mobile side menu, top navbar, fixed navbar)
// =====================================================
function renderMenu(containerId, className, useIds = false) {
  const container = $(containerId);
  container.innerHTML = "";
  menuItems.forEach((item) => {
    const btn = el("button", className, item.text);
    btn.type = "button";
    if (item.id === "contactUs") btn.classList.add("active"); // current page
    if (useIds) btn.id = item.id; // ids only in the fixed navbar (ids must be unique)
    btn.addEventListener("click", () => (window.location.href = item.href));
    container.appendChild(btn);
  });
}

function renderAuth(containerId, variant = "default") {
  const container = $(containerId);
  container.innerHTML = "";
  authButtons.forEach((item) => {
    const btn = el("button", item.classes[variant], item.text);
    btn.type = "button";
    btn.addEventListener("click", () => (window.location.href = item.href));
    container.appendChild(btn);
  });
}

renderMenu("navbarItems", "navItems"); // top navbar
renderMenu("sliderNavItems", "navItems", true); // fixed navbar
renderMenu("sideLinks", "side-link"); // mobile side menu
renderAuth("navbarActions", "default");
renderAuth("sliderActions", "slider");
renderAuth("sideActions", "default");

// Fixed navbar: show after scrolling
const sliderNav = document.querySelector(".slider-navbar-box");
window.addEventListener("scroll", () => {
  sliderNav.classList.toggle("show", window.scrollY > 70);
});

// Mobile side menu
const sideNav = $("sideNav");
const overlay = $("overlay");
const openMenu = () => {
  sideNav.classList.add("open");
  overlay.classList.add("open");
};
const closeMenu = () => {
  sideNav.classList.remove("open");
  overlay.classList.remove("open");
};
$("menuBtn").addEventListener("click", openMenu);
$("closeBtn").addEventListener("click", closeMenu);
overlay.addEventListener("click", closeMenu);

$("faqBtn").addEventListener("click", () => (window.location.href = FAQ_PAGE));

// =====================================================
// CONTACT INFORMATION CARDS
// =====================================================
function renderInfo() {
  const list = $("infoList");
  contactInfo.forEach((item) => {
    const card = el("div", "info-card");

    const icon = el("div", "info-icon", item.icon);
    icon.setAttribute("aria-hidden", "true");

    const body = el("div", "info-body");
    body.appendChild(el("p", "info-title", item.title));

    if (item.href) {
      const link = el("a", "info-text", item.text);
      link.href = item.href;
      if (item.ltr) link.dir = "ltr";
      body.appendChild(link);
    } else {
      body.appendChild(el("p", "info-text", item.text));
    }

    card.append(icon, body);
    list.appendChild(card);
  });
}

// =====================================================
// CUSTOM SELECT (subject)
// =====================================================
const dropdown = $("subjectDropdown");
const subjectBtn = $("subjectBtn");
const subjectList = $("subjectList");
let subjectValue = ""; // empty = nothing chosen

function renderSubjectList() {
  subjectList.innerHTML = "";
  subjectOptions.forEach((opt) => {
    const li = el("li", "", opt.text);
    li.setAttribute("role", "option");
    li.tabIndex = -1;
    li.dataset.value = opt.value;
    li.setAttribute("aria-selected", String(opt.value === subjectValue));
    li.addEventListener("click", () => chooseSubject(opt.value));
    subjectList.appendChild(li);
  });
}

function openSubject() {
  dropdown.classList.add("open");
  subjectList.hidden = false;
  subjectBtn.setAttribute("aria-expanded", "true");
  const target =
    subjectList.querySelector('[aria-selected="true"]') ||
    subjectList.firstElementChild;
  if (target) target.focus();
}

function closeSubject(giveFocusBack = false) {
  dropdown.classList.remove("open");
  subjectList.hidden = true;
  subjectBtn.setAttribute("aria-expanded", "false");
  if (giveFocusBack) subjectBtn.focus();
}

function chooseSubject(value) {
  subjectValue = value;
  const label = $("subjectValue");
  label.textContent = subjectOptions.find((o) => o.value === value).text;
  label.classList.remove("is-placeholder");
  renderSubjectList();
  closeSubject(true);
  showError("subject", validators.subject());
}

function resetSubject() {
  subjectValue = "";
  const label = $("subjectValue");
  label.textContent = "انتخاب کنید";
  label.classList.add("is-placeholder");
  renderSubjectList();
}

subjectBtn.addEventListener("click", () => {
  if (subjectList.hidden) openSubject();
  else closeSubject();
});

subjectBtn.addEventListener("keydown", (e) => {
  if (e.key === "ArrowDown" && subjectList.hidden) {
    e.preventDefault();
    openSubject();
  }
});

// Keyboard inside the list: arrows, Enter/Space, Escape
subjectList.addEventListener("keydown", (e) => {
  const items = [...subjectList.children];
  const index = items.indexOf(document.activeElement);

  if (e.key === "ArrowDown") {
    e.preventDefault();
    items[(index + 1) % items.length].focus();
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    items[(index - 1 + items.length) % items.length].focus();
  } else if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    if (index >= 0) chooseSubject(items[index].dataset.value);
  } else if (e.key === "Escape") {
    closeSubject(true);
  } else if (e.key === "Tab") {
    closeSubject();
  }
});

// Click outside = close
document.addEventListener("click", (e) => {
  if (!dropdown.contains(e.target)) closeSubject();
});

// =====================================================
// FORM CHECK (validation)
// =====================================================
const form = $("contactForm");
const inputs = {
  name: $("nameInput"),
  email: $("emailInput"),
  phone: $("phoneInput"),
  message: $("messageInput"),
};

// Every function returns an error text, or "" if the value is good
const validators = {
  name() {
    const value = inputs.name.value.trim();
    if (!value) return "نام خود را وارد کنید.";
    if (value.length < 3) return "نام باید حداقل ۳ حرف باشد.";
    return "";
  },
  email() {
    const value = inputs.email.value.trim();
    if (!value) return "ایمیل خود را وارد کنید.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
      return "ایمیل درست نیست. مثال: name@example.com";
    return "";
  },
  phone() {
    const value = normalizeDigits(inputs.phone.value.trim());
    if (!value) return ""; // optional
    if (!/^09\d{9}$/.test(value))
      return "شماره موبایل باید ۱۱ رقم باشد و با ۰۹ شروع شود.";
    return "";
  },
  subject() {
    return subjectValue ? "" : "یک موضوع انتخاب کنید.";
  },
  message() {
    const value = inputs.message.value.trim();
    if (!value) return "پیام خود را بنویسید.";
    if (value.length < MESSAGE_MIN)
      return `پیام باید حداقل ${toFa(MESSAGE_MIN)} حرف باشد.`;
    return "";
  },
};

// The element that gets focus when a field has an error
const focusTargets = {
  name: inputs.name,
  email: inputs.email,
  phone: inputs.phone,
  subject: subjectBtn,
  message: inputs.message,
};

function showError(field, text) {
  $(field + "Error").textContent = text;
  const target = focusTargets[field];
  if (text) target.setAttribute("aria-invalid", "true");
  else target.removeAttribute("aria-invalid");
  if (field === "subject") dropdown.classList.toggle("invalid", Boolean(text));
}

// Check a field when the user leaves it, and fix the error while typing
["name", "email", "phone", "message"].forEach((field) => {
  inputs[field].addEventListener("blur", () =>
    showError(field, validators[field]()),
  );
  inputs[field].addEventListener("input", () => {
    if (focusTargets[field].hasAttribute("aria-invalid")) {
      showError(field, validators[field]());
    }
  });
});

// Character counter
inputs.message.addEventListener("input", () => {
  $("messageCount").textContent =
    `${toFa(inputs.message.value.length)} / ${toFa(MESSAGE_MAX)}`;
});

// =====================================================
// SEND THE MESSAGE
function sendMessage(data) {
  return new Promise((resolve) => setTimeout(resolve, 1000));
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  // Check all fields
  let firstBad = null;
  Object.keys(validators).forEach((field) => {
    const text = validators[field]();
    showError(field, text);
    if (text && !firstBad) firstBad = field;
  });
  if (firstBad) {
    focusTargets[firstBad].focus();
    return;
  }

  const data = {
    name: inputs.name.value.trim(),
    email: inputs.email.value.trim(),
    phone: normalizeDigits(inputs.phone.value.trim()),
    subject: subjectValue,
    message: inputs.message.value.trim(),
  };

  const submitBtn = $("submitBtn");
  submitBtn.disabled = true;
  submitBtn.textContent = "در حال ارسال...";

  try {
    await sendMessage(data);
    form.hidden = true;
    $("formSuccess").hidden = false;
    $("formSuccess").focus();
  } catch (error) {
    console.error("Can not send the message:", error);
    showError("message", "ارسال پیام ممکن نشد. دوباره تلاش کنید.");
    inputs.message.focus();
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "ارسال پیام";
  }
});

// "Send a new message" button
$("newMessageBtn").addEventListener("click", () => {
  form.reset();
  resetSubject();
  Object.keys(validators).forEach((field) => showError(field, ""));
  $("messageCount").textContent = `${toFa(0)} / ${toFa(MESSAGE_MAX)}`;
  $("formSuccess").hidden = true;
  form.hidden = false;
  inputs.name.focus();
});

// =====================================================
// RUN
// =====================================================
renderInfo();
renderSubjectList();
