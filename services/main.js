// =====================================================
// DATA (change only here)
// =====================================================

// Menu links (paths use ../ because this page is inside services/)
const menuItems = [
  { text: "فروشگاه", id: "shopPage", href: "../shopPage/index.html" },
  { text: "درباره ما", id: "aboutUs", href: "../aboutUs/index.html" },
  { text: "ارتباط با ما", id: "contactUs", href: "../contactUs/index.html" },
  { text: "سرویس ها", id: "services", href: "./index.html" },
];

// Each navbar uses its own CSS class
const authButtons = [
  { text: "ثبت نام", href: "../signup/index.html", classes: { default: "Sign-btn", slider: "Sign-btn2" } },
  { text: "ورود", href: "../login/index.html", classes: { default: "Log-btn", slider: "Log-btn2" } },
];

const LOGIN_PAGE = "../login/index.html";
const CONTACT_PAGE = "../contactUs/index.html";

// Services. "cost" is the number of credits. cost: 0 = free for everyone.
// (These are sample services, change them as you want.)
const services = [
  { id: "delivery", icon: "🚚", title: "ارسال سریع", text: "سفارش شما در کمتر از ۲۴ ساعت ارسال می‌شود.", cost: 40 },
  { id: "warranty", icon: "🛡️", title: "گارانتی طلایی", text: "یک سال گارانتی اضافه و تعویض فوری کالای معیوب.", cost: 120 },
  { id: "assembly", icon: "🔧", title: "نصب و راه اندازی", text: "کارشناس ما قطعات کامپیوتر شما را نصب و تست می‌کند.", cost: 90 },
  { id: "advice", icon: "💡", title: "مشاوره خرید", text: "کارشناس ما بهترین قطعات را برای بودجه شما پیشنهاد می‌دهد.", cost: 30 },
  { id: "gift", icon: "🎁", title: "بسته بندی هدیه", text: "کالا با بسته بندی زیبا و کارت تبریک ارسال می‌شود.", cost: 20 },
  { id: "support", icon: "💬", title: "پشتیبانی هر روز", text: "تیم پشتیبانی هر روز به سؤالات شما پاسخ می‌دهد.", cost: 0 },
];

// Credit plans. Price is in dollars (like the shop page).
const plans = [
  {
    id: "basic",
    name: "پایه",
    credits: 100,
    bonus: 0,
    price: 5,
    popular: false,
    features: ["۱۰۰ اعتبار", "فعال سازی همه سرویس ها", "بدون تاریخ انقضا"],
  },
  {
    id: "plus",
    name: "پلاس",
    credits: 300,
    bonus: 30,
    price: 12,
    popular: true,
    features: ["۳۰۰ اعتبار + ۳۰ اعتبار هدیه", "فعال سازی همه سرویس ها", "بدون تاریخ انقضا"],
  },
  {
    id: "pro",
    name: "حرفه ای",
    credits: 700,
    bonus: 100,
    price: 25,
    popular: false,
    features: ["۷۰۰ اعتبار + ۱۰۰ اعتبار هدیه", "فعال سازی همه سرویس ها", "بدون تاریخ انقضا"],
  },
];

const steps = [
  { icon: "🔑", title: "وارد شوید", text: "با حساب خود وارد سایت شوید." },
  { icon: "💳", title: "اعتبار بخرید", text: "یکی از بسته های اعتبار را انتخاب کنید." },
  { icon: "✨", title: "سرویس را فعال کنید", text: "هر سرویس را وقتی خواستید با اعتبار فعال کنید." },
];

// =====================================================
// HELPERS
// =====================================================
const $ = (id) => document.getElementById(id);
const toFa = (n) => n.toLocaleString("fa-IR");
const formatPrice = (n) => "$" + n.toFixed(2);

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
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
    if (item.id === "services") btn.classList.add("active"); // current page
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

$("contactBtn").addEventListener("click", () => (window.location.href = CONTACT_PAGE));

// =====================================================
// USER DATA (credit balance and active services)
// Saved in the browser, a different one for each user.
// =====================================================
function dataKey() {
  const user = Auth.getUser();
  return user ? "servicesData:" + (user.id || user.name) : null;
}

function loadData() {
  const empty = { balance: 0, active: [] };
  if (!Auth.isLoggedIn()) return empty;
  try {
    const saved = JSON.parse(localStorage.getItem(dataKey()));
    if (!saved) return empty;
    return {
      balance: Number.isFinite(saved.balance) && saved.balance > 0 ? saved.balance : 0,
      active: Array.isArray(saved.active) ? saved.active : [],
    };
  } catch (error) {
    return empty;
  }
}

function saveData() {
  if (!Auth.isLoggedIn()) return;
  try {
    localStorage.setItem(dataKey(), JSON.stringify(data));
  } catch (error) {
    console.warn("Can not save the data:", error);
  }
}

let data = loadData();

// =====================================================
// MESSAGE (toast)
// =====================================================
const toast = $("toast");
let toastTimer;
let toastAction = null;

// options: { type: "error" | "success", actionText, onAction }
function showToast(text, { type = "error", actionText = "", onAction = null } = {}) {
  toast.className = "toast " + type;
  toast.setAttribute("role", type === "error" ? "alert" : "status");
  $("toastIcon").textContent = type === "error" ? "⚠️" : "✅";
  $("toastText").textContent = text;

  const actionBtn = $("toastAction");
  actionBtn.hidden = !actionText;
  actionBtn.textContent = actionText;
  toastAction = onAction;

  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (toast.hidden = true), 6000);
}

$("toastAction").addEventListener("click", () => {
  toast.hidden = true;
  if (toastAction) toastAction();
});
$("toastClose").addEventListener("click", () => (toast.hidden = true));

function showLoginError() {
  showToast("برای استفاده از اعتبار و سرویس ها، ابتدا وارد حساب خود شوید.", {
    actionText: "ورود",
    onAction: () => (window.location.href = LOGIN_PAGE),
  });
}

function goToPlans() {
  $("plans").scrollIntoView({ behavior: "smooth" });
}

// =====================================================
// BALANCE CARD
// =====================================================
function renderBalance() {
  const card = $("balanceCard");
  card.innerHTML = "";

  const info = el("div", "balance-info");

  if (Auth.isLoggedIn()) {
    const user = Auth.getUser();
    info.appendChild(el("p", "balance-label", "اعتبار ویژه شما" + (user.name ? " (" + user.name + ")" : "")));
    info.appendChild(el("p", "balance-amount", toFa(data.balance) + " اعتبار"));

    const btn = el("button", "balance-btn", "خرید اعتبار");
    btn.type = "button";
    btn.addEventListener("click", goToPlans);
    card.append(info, btn);
  } else {
    info.appendChild(el("p", "balance-label", "اعتبار ویژه شما"));
    info.appendChild(el("p", "balance-amount small", "برای دیدن اعتبار خود وارد شوید"));

    const btn = el("button", "balance-btn", "ورود به حساب");
    btn.type = "button";
    btn.addEventListener("click", () => (window.location.href = LOGIN_PAGE));
    card.append(info, btn);
  }
}

// =====================================================
// SERVICES
// =====================================================
function activateService(service) {
  if (!Auth.isLoggedIn()) {
    showLoginError();
    return;
  }
  if (data.active.includes(service.id)) return;

  if (data.balance < service.cost) {
    showToast(
      `برای فعال کردن «${service.title}» به ${toFa(service.cost)} اعتبار نیاز دارید و اعتبار شما کافی نیست.`,
      { actionText: "خرید اعتبار", onAction: goToPlans }
    );
    return;
  }

  data.balance -= service.cost;
  data.active.push(service.id);
  saveData();
  renderAll();
  showToast(`سرویس «${service.title}» فعال شد.`, { type: "success" });
}

function renderServices() {
  const grid = $("servicesGrid");
  grid.innerHTML = "";

  services.forEach((service) => {
    const card = el("article", "service-card");

    const icon = el("div", "service-icon", service.icon);
    icon.setAttribute("aria-hidden", "true");

    const footer = el("div", "service-footer");
    const isActive = Auth.isLoggedIn() && data.active.includes(service.id);

    if (service.cost === 0) {
      footer.appendChild(el("span", "badge free", "رایگان"));
    } else if (isActive) {
      footer.appendChild(el("span", "badge active", "✓ فعال"));
    } else {
      footer.appendChild(el("span", "service-cost", toFa(service.cost) + " اعتبار"));
      const btn = el("button", "service-btn", "فعال سازی");
      btn.type = "button";
      btn.setAttribute("aria-label", `فعال سازی ${service.title}`);
      btn.addEventListener("click", () => activateService(service));
      footer.appendChild(btn);
    }

    card.append(icon, el("h3", "service-title", service.title), el("p", "service-text", service.text), footer);
    grid.appendChild(card);
  });
}

// =====================================================
// CREDIT PLANS
// =====================================================
function renderPlans() {
  const grid = $("plansGrid");
  grid.innerHTML = "";

  plans.forEach((plan) => {
    const card = el("article", "plan-card" + (plan.popular ? " popular" : ""));
    if (plan.popular) card.appendChild(el("span", "plan-badge", "محبوب ترین"));

    card.appendChild(el("h3", "plan-name", plan.name));
    card.appendChild(el("p", "plan-price", formatPrice(plan.price)));
    card.appendChild(
      el("p", "plan-credits", toFa(plan.credits + plan.bonus) + " اعتبار")
    );

    const list = el("ul", "plan-features");
    plan.features.forEach((f) => list.appendChild(el("li", "", f)));
    card.appendChild(list);

    const btn = el("button", "plan-btn", "خرید این بسته");
    btn.type = "button";
    btn.addEventListener("click", () => openBuy(plan));
    card.appendChild(btn);

    grid.appendChild(card);
  });
}

// =====================================================
// BUY MODAL
// =====================================================
const buyModal = $("buyModal");
let selectedPlan = null;

function row(label, value) {
  const wrap = el("div", "buy-row");
  wrap.append(el("dt", "", label), el("dd", "", value));
  return wrap;
}

function openBuy(plan) {
  if (!Auth.isLoggedIn()) {
    showLoginError();
    return;
  }

  selectedPlan = plan;
  const rows = $("buyRows");
  rows.innerHTML = "";
  rows.appendChild(row("بسته", plan.name));
  rows.appendChild(row("اعتبار", toFa(plan.credits)));
  if (plan.bonus > 0) rows.appendChild(row("اعتبار هدیه", toFa(plan.bonus)));
  rows.appendChild(row("مبلغ قابل پرداخت", formatPrice(plan.price)));

  buyModal.showModal();
  document.body.classList.add("modal-open");
}

// IMPORTANT: this page has no payment system yet, so nothing is really paid.
// When you have a payment gateway, call it inside this function and
// add the credits only after the server says the payment is OK.
function pay(plan) {
  return new Promise((resolve) => setTimeout(resolve, 1000));
}

$("buyConfirm").addEventListener("click", async () => {
  if (!selectedPlan) return;
  if (!Auth.isLoggedIn()) {
    buyModal.close();
    showLoginError();
    return;
  }

  const confirmBtn = $("buyConfirm");
  confirmBtn.disabled = true;
  confirmBtn.textContent = "در حال پرداخت...";

  try {
    await pay(selectedPlan);
    const added = selectedPlan.credits + selectedPlan.bonus;
    data.balance += added;
    saveData();
    buyModal.close();
    renderAll();
    showToast(`خرید انجام شد و ${toFa(added)} اعتبار به حساب شما اضافه شد.`, { type: "success" });
  } catch (error) {
    console.error("Payment error:", error);
    showToast("پرداخت انجام نشد. دوباره تلاش کنید.");
  } finally {
    confirmBtn.disabled = false;
    confirmBtn.textContent = "تایید و پرداخت";
  }
});

$("buyCancel").addEventListener("click", () => buyModal.close());
buyModal.addEventListener("click", (e) => {
  if (e.target === buyModal) buyModal.close(); // click on the dark background
});
buyModal.addEventListener("close", () => {
  document.body.classList.remove("modal-open");
});

// =====================================================
// STEPS
// =====================================================
function renderSteps() {
  const grid = $("stepsGrid");
  steps.forEach((step, index) => {
    const card = el("article", "step-card");
    card.appendChild(el("span", "step-number", toFa(index + 1)));
    const icon = el("div", "step-icon", step.icon);
    icon.setAttribute("aria-hidden", "true");
    card.append(icon, el("h3", "step-title", step.title), el("p", "step-text", step.text));
    grid.appendChild(card);
  });
}

// =====================================================
// RUN
// =====================================================
function renderAll() {
  renderBalance();
  renderServices();
}

renderAll();
renderPlans();
renderSteps();