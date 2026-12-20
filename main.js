// ---------- Sliding navbar (desktop) ----------
const sliderNav = document.querySelector(".slider-navbar-box");

window.addEventListener("scroll", () => {
  if (window.scrollY > 70) {
    sliderNav.classList.add("show");
  } else {
    sliderNav.classList.remove("show");
  }
});

// ---------- Side navbar (mobile) ----------
const menuBtn = document.getElementById("menuBtn");
const closeBtn = document.getElementById("closeBtn");
const sideNav = document.getElementById("sideNav");
const overlay = document.getElementById("overlay");

function openMenu() {
  sideNav.classList.add("open");
  overlay.classList.add("open");
}

function closeMenu() {
  sideNav.classList.remove("open");
  overlay.classList.remove("open");
}

menuBtn.addEventListener("click", openMenu);
closeBtn.addEventListener("click", closeMenu);
overlay.addEventListener("click", closeMenu); // click outside = close

// ---------- Products ----------
const product = [
  {
    name: "کفش جردن",
    price: "5,000,000",
    description:
      "کفش جردن بدون ساق ",
  },
  {
    name: "کفش جردن",
    price: "5,000,000",
    description:
      "کفش جردن بدون ساق ",
  },
  {
    name: "کفش جردن",
    price: "5,000,000",
    description:
      "کفش جردن بدون ساق ",
  },
  {
    name: "کفش جردن",
    price: "5,000,000",
    description:
      "کفش جردن بدون ساق ",
  },
];

let cartCount = 0;

function init() {
  product.forEach((prod) => {
    const productDiv = document.createElement("div");
    const image = document.createElement("div");
    const productInfo = document.createElement("div");
    const name = document.createElement("h1");
    const desc = document.createElement("p");
    const addBtn = document.createElement("button");
    const message = document.createElement("div");

    productDiv.classList.add("product");
    image.classList.add("image");
    productInfo.classList.add("productInfo");
    name.classList.add("name");
    desc.classList.add("desc");
    addBtn.classList.add("addBtn");
    message.classList.add("message");

    productInfo.appendChild(name);
    productInfo.appendChild(desc);
    productInfo.appendChild(addBtn);
    productInfo.appendChild(message);

    productDiv.appendChild(image);
    productDiv.appendChild(productInfo);

    document.getElementById("productsBox").appendChild(productDiv);

    name.textContent = prod.name;
    desc.textContent = prod.description;
    addBtn.textContent = prod.price + "T";
  });
}

init();

// ---------- Data (change only here) ----------

// Menu links
// "href" is the page address for each button
const menuItems = [
  { text: "فروشگاه", id: "shopPage", href: "./shopPage/index.html" },
  { text: "درباره ما", id: "aboutUs", href: "./aboutUs/index.html" },
  { text: "ارتباط با ما", id: "contactUs", href: "./contactUs/index.html" },
  { text: "سرویس ها", id: "services", href: "./services/index.html" },
];

// Sign up and log in buttons
// Each menu uses its own CSS class, so we keep the class names here
const authButtons = [
  {
    text: "ثبت نام",
    href: "./signup/index.html",
    classes: { default: "Sign-btn", slider: "Sign-btn2" },
  },
  {
    text: "ورود",
    href: "./login/index.html",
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
