const KEY = "shadowbanned-cart";

function readCart() {
  try { return JSON.parse(localStorage.getItem(KEY) || "[]"); }
  catch { return []; }
}
function writeCart(items) {
  localStorage.setItem(KEY, JSON.stringify(items));
  updateCartCount();
}
function updateCartCount() {
  const n = readCart().reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll("[data-cart-count]").forEach((el) => {
    el.textContent = `Bag ${n}`;
  });
}
function addItem(product) {
  const items = readCart();
  const found = items.find((i) => i.id === product.id && i.size === product.size);
  if (found) found.qty += 1;
  else items.push({ ...product, qty: 1 });
  writeCart(items);
  const toast = document.querySelector(".toast");
  if (toast) {
    toast.textContent = `${product.name} / ${product.size} added`;
    toast.style.display = "block";
    setTimeout(() => { toast.style.display = "none"; }, 1800);
  }
}
function money(cents) {
  return `$${(cents / 100).toFixed(0)}`;
}

document.addEventListener("click", (event) => {
  const btn = event.target.closest("[data-add]");
  if (!btn) return;
  const card = btn.closest("[data-product]");
  const size = card.querySelector("select")?.value || "M";
  addItem({
    id: card.dataset.id,
    name: card.dataset.name,
    price: Number(card.dataset.price),
    image: card.dataset.image || card.querySelector("img")?.getAttribute("src") || "",
    size
  });
});

function renderCart() {
  const root = document.querySelector("[data-cart]");
  if (!root) return;
  const items = readCart();
  if (!items.length) {
    root.innerHTML = `<p class="muted">Your bag is empty.</p>`;
    return;
  }
  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  root.innerHTML = `
    ${items.map((item) => `
      <div class="bag-row">
        <img class="bag-thumb" src="${item.image || ""}" alt="${item.name}" />
        <div class="bag-copy">
          <strong>${item.name}</strong>
          <div class="tag">Size ${item.size} · Qty ${item.qty}</div>
        </div>
        <div class="bag-price">${money(item.price * item.qty)}</div>
      </div>
    `).join("")}
    <div class="card-body"><strong>Total</strong><strong>${money(total)}</strong></div>
    <p class="notice">Checkout is not connected. This bag stays in this browser.</p>
    <button class="btn" id="clear-cart" type="button">Clear bag</button>
  `;
  document.getElementById("clear-cart")?.addEventListener("click", () => {
    writeCart([]);
    renderCart();
  });
}

document.addEventListener("click", (event) => {
  const toggle = event.target.closest(".menu-toggle");
  if (toggle) {
    event.preventDefault();
    toggle.closest(".nav")?.classList.toggle("open");
    return;
  }
  if (event.target.closest(".nav-links a")) {
    document.querySelector(".nav.open")?.classList.remove("open");
  }
  if (!event.target.closest(".nav")) {
    document.querySelector(".nav.open")?.classList.remove("open");
  }
});

function watchSections() {
  const links = [...document.querySelectorAll(".nav-links a[href^='#']")];
  if (!links.length) return;
  const setActive = (id) => {
    links.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
    });
  };
  const sections = links
    .map((link) => document.getElementById(link.getAttribute("href").slice(1)))
    .filter(Boolean);
  if (!sections.length) return;
  const mark = () => {
    const line = 140;
    let current = "";
    sections.forEach((section) => {
      if (section.getBoundingClientRect().top <= line) current = section.id;
    });
    setActive(current);
  };
  mark();
  window.addEventListener("scroll", mark, { passive: true });
}

const PRODUCTS = [
  {
    id: "void-tee",
    name: "Shadowbanned Crewneck",
    color: "Vintage Black",
    price: 22500,
    image: "images/tee.jpg?v=2",
    position: "center 18%",
    tag: "Crew · heavyweight · 480gsm",
    summary: "480gsm cotton french terry, diagonal loopback. Oversized. Made in Portugal.",
    care: "Machine wash at 30°C with similar colors. Iron no hotter than 110°C. Do not tumble dry. Do not dry clean.",
    details: [
      "Body: 100% cotton",
      "480gsm french terry, diagonal loopback",
      "Oversized",
      "Hem and cuffs in heavyweight 2x2 rib",
      "Shoulders, waist, and cuffs double-needle stitched",
      "Garment dyed and pre-shrunk, about 0–3% shrinkage",
      "Vintage black can vary slightly from piece to piece",
      "Made in Portugal"
    ]
  },
  {
    id: "restricted-hood",
    name: "Shadowbanned Tee",
    color: "Natural White",
    price: 12000,
    image: "images/hoodie.jpg?v=2",
    position: "center 12%",
    tag: "Tee · heavyweight · 240gsm",
    summary: "240gsm cotton jersey. Oversized, boxy fit. Made in Portugal.",
    details: ["100% cotton, 240gsm", "Heavyweight", "Oversized, boxy fit", "Branded hardware", "Made in Portugal"]
  },
  {
    id: "shadowbanned-tee",
    name: "Shadowbanned Tee",
    color: "Black",
    price: 12000,
    image: "images/shadowbanned-tee.jpg?v=3",
    position: "center 16%",
    tag: "Tee · heavyweight · 240gsm",
    summary: "240gsm cotton jersey. Oversized, boxy fit. Made in Portugal.",
    details: ["100% cotton, 240gsm", "Heavyweight", "Oversized, boxy fit", "Branded hardware", "Made in Portugal"]
  },
  {
    id: "low-signal-crew",
    name: "Shadowbanned Tee",
    color: "Light Gray",
    price: 12000,
    image: "images/low-signal.jpg?v=1",
    position: "center 14%",
    tag: "Tee · heavyweight · 240gsm",
    summary: "240gsm cotton jersey. Oversized, boxy fit. Made in Portugal.",
    details: ["100% cotton, 240gsm", "Heavyweight", "Oversized, boxy fit", "Branded hardware", "Made in Portugal"]
  },
  {
    id: "bone-tee",
    name: "Psyop Tee",
    color: "Natural White",
    price: 12000,
    image: "images/bone-tee.jpg?v=1",
    position: "center 12%",
    tag: "Tee · heavyweight · 240gsm",
    summary: "240gsm cotton jersey. Oversized, boxy fit. Made in Portugal.",
    details: ["100% cotton, 240gsm", "Heavyweight", "Oversized, boxy fit", "Branded hardware", "Made in Portugal"]
  },
  {
    id: "night-stamp",
    name: "Shadowbanned Tee",
    color: "White on White",
    price: 12000,
    image: "images/night-stamp.jpg?v=2",
    position: "center 20%",
    tag: "Tee · heavyweight · 240gsm",
    summary: "240gsm cotton jersey. Oversized, boxy fit. Made in Portugal.",
    details: ["100% cotton, 240gsm", "Heavyweight", "Oversized, boxy fit", "Branded hardware", "Made in Portugal"]
  }
];

function renderProduct(root) {
  const id = new URLSearchParams(location.search).get("id");
  const item = PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];
  const related = PRODUCTS.filter((p) => p.id !== item.id).slice(0, 3);
  document.title = `${item.name} — ${item.color} — Shadowbanned`;
  root.innerHTML = `
    <div class="product">
      <div class="product-photo">
        <img src="${item.image}" alt="${item.name} ${item.color}" style="object-position:${item.position}" />
        <button class="btn" type="button" data-enlarge style="margin-top:12px">Enlarge</button>
      </div>
      <div>
        <p class="doc-label">Drop 01</p>
        <h1><span class="redact">${item.name}</span></h1>
        <p class="muted">${item.color}</p>
        <p class="price">${money(item.price)}</p>
        <p><span class="redact">${item.summary}</span></p>
        <ul class="detail-list">
          ${item.details.map((line) => `<li>${line}</li>`).join("")}
        </ul>
        ${item.care ? `<p>${item.care}</p>` : `<p class="placeholder-note">Wash instructions for this tee have not been published.</p>`}
        <p class="placeholder-note">Garment measurements have not been published.</p>
        <div data-product data-id="${item.id}" data-name="${item.name} ${item.color}" data-price="${item.price}" data-image="${item.image}" style="margin-top:16px">
          <label class="tag">Size
            <select>
              <option>S</option><option selected>M</option><option>L</option><option>XL</option><option>XXL</option>
            </select>
          </label>
          <div style="margin-top:14px"><button class="btn" type="button" data-add>Add</button></div>
        </div>
      </div>
    </div>
    <section class="section">
      <div class="section-head"><h2>More in Drop 01</h2></div>
      <div class="grid">
        ${related.map((p) => `
          <article class="card">
            <a href="product.html?id=${p.id}"><div class="swatch"><img src="${p.image}" alt="${p.name} ${p.color}" style="object-position:${p.position}" /></div></a>
            <div class="card-body">
              <div><div class="tag">${p.tag}</div><h3>${p.color}</h3></div>
              <div class="price">${money(p.price)}</div>
            </div>
          </article>
        `).join("")}
      </div>
    </section>
  `;
  document.querySelectorAll(".redact").forEach((el) => { el.tabIndex = 0; });
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".redact").forEach((el) => {
    if (!el.hasAttribute("tabindex")) el.tabIndex = 0;
  });
  watchSections();
  updateCartCount();
  renderCart();
  const search = document.querySelector("[data-shop-search]");
  if (search) {
    const cards = [...document.querySelectorAll("[data-product]")];
    const empty = document.querySelector("[data-shop-empty]");
    const apply = () => {
      const q = search.value.trim().toLowerCase();
      let shown = 0;
      cards.forEach((card) => {
        const hay = `${card.dataset.name} ${card.innerText}`.toLowerCase();
        const on = !q || hay.includes(q);
        card.hidden = !on;
        if (on) shown += 1;
      });
      if (empty) empty.hidden = shown !== 0;
    };
    search.addEventListener("input", apply);
  }
  const page = document.querySelector("[data-product-page]");
  if (page) renderProduct(page);
  document.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-enlarge]");
    if (!btn) return;
    btn.closest(".product-photo")?.classList.toggle("is-open");
    btn.textContent = btn.closest(".product-photo")?.classList.contains("is-open") ? "Close" : "Enlarge";
  });
  const form = document.querySelector("[data-contact]");
  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const subject = encodeURIComponent("Shadowbanned");
    const body = encodeURIComponent(`Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`);
    window.location.href = `mailto:info@shadowbanned.com?subject=${subject}&body=${body}`;
  });
});
