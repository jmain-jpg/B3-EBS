const grid = document.querySelector("#catalogGrid");
const status = document.querySelector("#catalogStatus");
const count = document.querySelector("#availabilityCount");
const template = document.querySelector("#bouquetCardTemplate");
const categoryChooser = document.querySelector("#categoryChooser");
const catalogContent = document.querySelector("#catalogContent");
const selectedCategoryTitle = document.querySelector("#selectedCategoryTitle");
const categoryDock = document.querySelector("#categoryDock");
const denominationFilters = document.querySelector("#denominationFilters");
const priceFilter = document.querySelector("#priceFilter");
const imageViewer = document.querySelector("#imageViewer");
const imageViewerPhoto = document.querySelector("#imageViewerPhoto");
const imageViewerCaption = document.querySelector("#imageViewerCaption");
const imageViewerClose = document.querySelector("#imageViewerClose");
const money = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });

let catalogItems = [];
let selectedCategory = "";
let selectedDenomination = "all";
let dockScrollTimer;

function price(value) {
  const amount = Number(value || 0);
  return amount > 0 ? `${money.format(amount)} MMK` : "ဆိုင်ကိုမေးပါ";
}

function addTag(container, value) {
  if (!value) return;
  const tag = document.createElement("span");
  tag.className = "tag";
  tag.textContent = value;
  container.append(tag);
}

function itemDenomination(item) {
  const text = `${item.subCategory || ""} ${item.description || ""}`.replaceAll(",", "");
  if (/(^|\D)10000(\D|$)/.test(text)) return "10000";
  if (/(^|\D)5000(\D|$)/.test(text)) return "5000";
  if (/(^|\D)1000(\D|$)/.test(text)) return "1000";
  return "other";
}

function compareByPrice(left, right) {
  const leftPrice = Number(left.salePrice || 0);
  const rightPrice = Number(right.salePrice || 0);
  if (!leftPrice && !rightPrice) return 0;
  if (!leftPrice) return 1;
  if (!rightPrice) return -1;
  return priceFilter.value === "high-to-low"
    ? rightPrice - leftPrice
    : leftPrice - rightPrice;
}

function compareByNewest(left, right) {
  const leftDate = Date.parse(left.productionDate || left.createdAt || "") || 0;
  const rightDate = Date.parse(right.productionDate || right.createdAt || "") || 0;
  if (leftDate !== rightDate) return rightDate - leftDate;

  const leftCreatedAt = Date.parse(left.createdAt || "") || 0;
  const rightCreatedAt = Date.parse(right.createdAt || "") || 0;
  if (leftCreatedAt !== rightCreatedAt) return rightCreatedAt - leftCreatedAt;
  return String(right.productCode || "").localeCompare(String(left.productCode || ""), undefined, { numeric: true });
}

function compareCatalogItems(left, right) {
  return priceFilter.value === "newest"
    ? compareByNewest(left, right)
    : compareByPrice(left, right);
}

function openImageViewer(item) {
  if (!item.photoUrl) return;
  const description = item.description || "ပန်းစည်း";
  imageViewerPhoto.src = item.photoUrl;
  imageViewerPhoto.alt = `${item.productCode || ""} ${description}`.trim();
  imageViewerCaption.textContent = `${item.productCode || "No Code"} · ${description}`;
  imageViewer.showModal();
}

function closeImageViewer() {
  imageViewer.close();
}

function renderCatalog() {
  const visible = catalogItems
    .filter((item) => item.category === selectedCategory)
    .filter((item) => selectedCategory !== "ငွေသားပန်းစည်း" || selectedDenomination === "all" || itemDenomination(item) === selectedDenomination)
    .sort(compareCatalogItems);

  grid.replaceChildren();
  count.textContent = `${visible.length} စည်း`;
  if (!visible.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "ရွေးထားတဲ့ Filter နဲ့ကိုက်ညီတဲ့ ပန်းစည်း မရှိသေးပါ။";
    grid.append(empty);
    return;
  }

  visible.forEach((item) => {
    const card = template.content.cloneNode(true);
    const image = card.querySelector(".bouquet-photo");
    const zoomButton = card.querySelector(".photo-zoom-button");
    const placeholder = card.querySelector(".photo-placeholder");
    if (item.photoUrl) {
      image.src = item.photoUrl;
      image.alt = `${item.productCode} ${item.description || "ပန်းစည်း"}`;
      zoomButton.setAttribute("aria-label", `${item.productCode || ""} ပန်းစည်းပုံကို အကြီးချဲ့ကြည့်ရန်`.trim());
      zoomButton.addEventListener("click", () => openImageViewer(item));
      image.addEventListener("error", () => {
        image.hidden = true;
        placeholder.hidden = false;
        zoomButton.disabled = true;
      }, { once: true });
    } else {
      image.hidden = true;
      placeholder.hidden = false;
      zoomButton.disabled = true;
    }
    card.querySelector(".product-code").textContent = item.productCode || "No Code";
    card.querySelector(".sale-price").textContent = price(item.salePrice);
    card.querySelector(".description").textContent = item.description || "B3 Floral Bouquet";
    const tags = card.querySelector(".tags");
    addTag(tags, item.category);
    addTag(tags, item.subCategory);
    addTag(tags, item.paperColor);
    const cashRow = card.querySelector(".cash-row");
    if (Number(item.cashValue || 0) > 0) {
      cashRow.hidden = false;
      card.querySelector(".cash-value").textContent = price(item.cashValue);
    }
    grid.append(card);
  });
}

function chooseCategory(category) {
  selectedCategory = category;
  selectedDenomination = "all";
  selectedCategoryTitle.textContent = category;
  denominationFilters.hidden = category !== "ငွေသားပန်းစည်း";
  denominationFilters.querySelectorAll("[data-denomination]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.denomination === "all");
  });
  priceFilter.value = "newest";
  categoryChooser.hidden = true;
  catalogContent.hidden = false;
  categoryDock.hidden = false;
  categoryDock.classList.remove("is-scrolling");
  categoryDock.querySelectorAll("[data-catalog-category]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.catalogCategory === category));
  });
  renderCatalog();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

async function loadCatalog({ quiet = false } = {}) {
  if (!quiet) {
    status.textContent = "ပန်းစည်းစာရင်းကို စစ်ဆေးနေသည်…";
  }
  try {
    const response = await fetch("/api/catalog", { cache: "no-store" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const payload = await response.json();
    catalogItems = Array.isArray(payload.items) ? payload.items : [];
    renderCatalog();
    status.textContent = "";
  } catch (error) {
    status.textContent = "စာရင်းရယူ၍မရသေးပါ။ Internet / Server ကိုစစ်ပြီး Refresh နှိပ်ပါ။";
    if (!catalogItems.length) renderCatalog();
  }
}

document.querySelectorAll("[data-catalog-category]").forEach((button) => {
  button.addEventListener("click", () => chooseCategory(button.dataset.catalogCategory));
});
window.addEventListener("scroll", () => {
  if (categoryDock.hidden) return;
  clearTimeout(dockScrollTimer);
  if (!categoryDock.querySelector(":focus-visible")) {
    categoryDock.classList.add("is-scrolling");
  }
  dockScrollTimer = setTimeout(() => categoryDock.classList.remove("is-scrolling"), 200);
}, { passive: true });
categoryDock.addEventListener("focusin", () => categoryDock.classList.remove("is-scrolling"));
denominationFilters.addEventListener("click", (event) => {
  const button = event.target.closest("[data-denomination]");
  if (!button) return;
  selectedDenomination = button.dataset.denomination;
  denominationFilters.querySelectorAll("[data-denomination]").forEach((entry) => {
    entry.classList.toggle("is-active", entry === button);
  });
  renderCatalog();
});
priceFilter.addEventListener("change", renderCatalog);
imageViewerClose.addEventListener("click", closeImageViewer);
imageViewer.addEventListener("click", (event) => {
  if (event.target === imageViewer) closeImageViewer();
});
imageViewer.addEventListener("close", () => {
  imageViewerPhoto.removeAttribute("src");
});
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) loadCatalog({ quiet: true });
});

loadCatalog();
setInterval(() => loadCatalog({ quiet: true }), 20000);
