// Menu links (paths use ../ because this page is inside shopPage/)
// "href" is the page address for each button
const menuItems = [
  { text: "فروشگاه", id: "shopPage", href: "./index.html" },
  { text: "درباره ما", id: "aboutUs", href: "../aboutUs/index.html" },
  { text: "ارتباط با ما", id: "contactUs", href: "../contactUs/index.html" },
  { text: "سرویس ها", id: "services", href: "../services/index.html" },
];

// Sign up and log in buttons
// Each menu uses its own CSS class, so we keep the class names here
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

// ---------- Functions ----------

// Build menu link buttons inside a container
function renderButtons(containerId, className, useIds = false) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = ""; // clear old buttons

  menuItems.forEach((item) => {
    const btn = document.createElement("button");
    btn.className = className;
    btn.textContent = item.text;
    if (useIds) btn.id = item.id; // ids only in the slider navbar (ids must be unique)
    container.appendChild(btn);

    // every button opens its own page
    btn.addEventListener("click", () => {
      window.location.href = item.href;
    });
  });
}

// Build sign up / log in buttons inside a container
// variant: "default" or "slider"
function renderAuthButtons(containerId, variant = "default") {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = "";

  authButtons.forEach((item) => {
    const btn = document.createElement("button");
    btn.className = item.classes[variant];
    btn.textContent = item.text;
    container.appendChild(btn);

    btn.addEventListener("click", () => {
      window.location.href = item.href;
    });
  });
}

// ---------- Run ----------

// Menu links
renderButtons("navbarItems", "navItems"); // navbar-box
renderButtons("sliderNavItems", "navItems", true); // slider-navbar-box (with ids)
renderButtons("sideLinks", "side-link"); // mobile side menu

// Sign up / log in
renderAuthButtons("navbarActions", "default"); // navbar-box
renderAuthButtons("sliderActions", "slider"); // slider-navbar-box
renderAuthButtons("sideActions", "default"); // mobile side menu

// Top categories

const categories = [
  { title: "مادربرد", image: "", id: "matherboard" },
  { title: "رم", image: "", id: "ram" },
  { title: "پردازنده", image: "", id: "cpu" },
  { title: "حافظه داخلی", image: "", id: "ssd" },
  { title: "کیس", image: "", id: "case" },
  { title: "مانیتور", image: "", id: "manitor" },
  { title: "تجهیزات", image: "", id: "materiels" },
];

const categoryBox = document.querySelector(".categories");

categories.forEach((item) => {
  const catBox = document.createElement("div");
  const catTitle = document.createElement("p");
  const catImg = document.createElement("img");

  catBox.classList.add("catBox");
  catTitle.classList.add("catTitle");
  catImg.classList.add("catImg");

  catImg.setAttribute("src", item.image);
  catTitle.innerHTML = item.title;

  catBox.appendChild(catImg);
  catBox.appendChild(catTitle);
  categoryBox.appendChild(catBox);
});
