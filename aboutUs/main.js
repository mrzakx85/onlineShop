
// navbar links
const menuItems = [
  { text: "فروشگاه", id: "shopPage", href: "../shopPage/index.html" },
  { text: "درباره ما", id: "aboutUs", href: "./index.html" },
  { text: "ارتباط با ما", id: "contactUs", href: "../contactUs/index.html" },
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

const SHOP_PAGE = "../shopPage/index.html";

const values = [
  {
    icon: "✅",
    title: "کیفیت کالا",
    text: "همه محصولات قبل از ارسال بررسی می‌شوند.",
  },
  {
    icon: "🚚",
    title: "ارسال سریع",
    text: "سفارش شما با سرعت بالا به دست شما می‌رسد.",
  },
  {
    icon: "🔒",
    title: "پرداخت امن",
    text: "پرداخت در سایت امن است و اطلاعات شما محفوظ می‌ماند.",
  },
  {
    icon: "💬",
    title: "پشتیبانی هر روز",
    text: "تیم ما هر روز آماده پاسخ به سؤالات شماست.",
  },
];

// Sample team (change names, roles and emoji)
const team = [
  { emoji: "👩‍💼", name: "سارا احمدی", role: "مدیر فروشگاه" },
  { emoji: "👨‍💻", name: "علی رضایی", role: "توسعه دهنده وب" },
  { emoji: "👩‍🎨", name: "مریم کریمی", role: "طراح رابط کاربری" },
  { emoji: "🧑‍🔧", name: "رضا محمدی", role: "مسئول پشتیبانی" },
];

const faqs = [
  {
    q: "چطور می‌توانم سفارش بدهم؟",
    a: "اول وارد حساب خود شوید. بعد محصول را انتخاب کنید و روی «افزودن به سبد» بزنید.",
  },
  {
    q: "اگر از کالا راضی نبودم چه کنم؟",
    a: "می‌توانید کالا را در مدت مشخص مرجوع کنید. برای کمک با تیم پشتیبانی تماس بگیرید.",
  },
  {
    q: "پرداخت در سایت امن است؟",
    a: "بله. پرداخت در سایت امن است و اطلاعات شما نزد ما محفوظ می‌ماند.",
  },
  {
    q: "سفارش من کی می‌رسد؟",
    a: "سفارش‌ها با سرعت بالا ارسال می‌شوند. زمان دقیق به شهر شما بستگی دارد.",
  },
];

// HELPERS
const $ = (id) => document.getElementById(id);
const toFa = (n) => n.toLocaleString("fa-IR");

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

// NAVBARS (mobile side menu, top navbar, fixed navbar)
function renderMenu(containerId, className, useIds = false) {
  const container = $(containerId);
  container.innerHTML = "";
  menuItems.forEach((item) => {
    const btn = el("button", className, item.text);
    btn.type = "button";
    if (item.id === "aboutUs") btn.classList.add("active"); // current page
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


// PAGE BUTTONS
$("heroShopBtn").addEventListener(
  "click",
  () => (window.location.href = SHOP_PAGE),
);
$("ctaBtn").addEventListener("click", () => (window.location.href = SHOP_PAGE));
$("heroFaqBtn").addEventListener("click", () => {
  $("faq").scrollIntoView({ behavior: "smooth" });
});

function renderValues() {
  const box = $("valuesGrid");
  values.forEach((item) => {
    const card = el("article", "value-card");
    const icon = el("div", "value-icon", item.icon);
    icon.setAttribute("aria-hidden", "true");
    card.append(
      icon,
      el("h3", "value-title", item.title),
      el("p", "value-text", item.text),
    );
    box.appendChild(card);
  });
}

function renderTeam() {
  const box = $("teamGrid");
  team.forEach((person) => {
    const card = el("article", "team-card");
    const avatar = el("div", "team-avatar", person.emoji);
    avatar.setAttribute("aria-hidden", "true");
    card.append(
      avatar,
      el("h3", "team-name", person.name),
      el("p", "team-role", person.role),
    );
    box.appendChild(card);
  });
}

function renderFaq() {
  const list = $("faqList");
  faqs.forEach((item) => {
    // <details> opens and closes by itself (no JS needed)
    const details = el("details", "faq-item");
    details.append(
      el("summary", "faq-question", item.q),
      el("p", "faq-answer", item.a),
    );
    list.appendChild(details);
  });
}

// RUN
renderValues();
renderTeam();
renderFaq();
