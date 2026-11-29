"use strict";

const products = [
  { id: "coastal-sage", name: "Coastal Sage Jersey", price: 28, collection: "everyday", fabric: "Jersey", badge: "Bestseller", style: "soft", blurb: "A breathable everyday drape in the green of coastal sage.", colors: [["Sage", "#91A185"], ["Eucalyptus", "#657D79"], ["Cream", "#E7E0D2"]] },
  { id: "tide-modal", name: "Tide Modal", price: 30, collection: "everyday", fabric: "Modal", badge: "", style: "flow", blurb: "Light modal that falls softly and stays comfortable from morning errands onward.", colors: [["Tide", "#5E8F8A"], ["Deep Teal", "#385C59"], ["Sand", "#D9CDBD"]] },
  { id: "la-jolla", name: "La Jolla Chiffon", price: 36, collection: "neutrals", fabric: "Chiffon", badge: "New", style: "flow", blurb: "Sheer-soft chiffon with a quiet shimmer, made for layering.", colors: [["Ivory", "#F3EFE6"], ["Sand", "#D7CBBA"], ["Stone", "#B7B1A6"]] },
  { id: "cloud-jersey", name: "Cloud Jersey", price: 29, collection: "neutrals", fabric: "Jersey", badge: "", style: "soft", blurb: "Feather-light jersey in cloud neutrals that pair with every abaya.", colors: [["Cloud", "#F7F5EF"], ["Mist", "#D5DDD8"], ["Taupe", "#C4B6A6"]] },
  { id: "eucalyptus-wrap", name: "Eucalyptus Wrap", price: 32, collection: "earth", fabric: "Jersey", badge: "Bestseller", style: "soft", blurb: "Muted leaf green with enough depth to feel dressed, never loud.", colors: [["Eucalyptus", "#657D79"], ["Olive", "#6E7344"], ["Sage", "#91A185"]] },
  { id: "olive-grove", name: "Olive Grove", price: 36, collection: "earth", fabric: "Chiffon", badge: "", style: "square", blurb: "An earth-toned square that drapes like late light through olive leaves.", colors: [["Olive", "#6B7044"], ["Clay", "#A37862"], ["Cream", "#F3EEE4"]] },
  { id: "moonlight-satin", name: "Moonlight Satin", price: 42, collection: "satin", fabric: "Satin", badge: "New", style: "sheen", blurb: "Evening satin with a gentle gleam, closest to deep water after sunset.", colors: [["Deep Teal", "#385C59"], ["Moon", "#D9E2DC"], ["Sage", "#91A185"]] },
  { id: "pearl-satin", name: "Pearl Satin", price: 44, collection: "satin", fabric: "Satin", badge: "", style: "sheen", blurb: "A luminous satin square for gatherings and unhurried evenings.", colors: [["Pearl", "#F4F0E8"], ["Blush", "#E7C8C4"], ["Teal", "#385C59"]] },
  { id: "garden-crinkle", name: "Garden Crinkle", price: 34, collection: "textured", fabric: "Crinkle", badge: "", style: "crinkle", blurb: "Airy crinkle with a lived-in texture that barely needs steaming.", colors: [["Garden", "#91A185"], ["Seafoam", "#A9C3B4"], ["Teal", "#385C59"]] },
  { id: "dune-texture", name: "Dune Texture", price: 33, collection: "textured", fabric: "Crinkle", badge: "New", style: "crinkle", blurb: "Sandy texture with a soft shadow in every ridge.", colors: [["Dune", "#CDB89A"], ["Clay", "#A37862"], ["Eucalyptus", "#657D79"]] },
  { id: "coral-bloom", name: "Coral Bloom", price: 38, collection: "statement", fabric: "Chiffon", badge: "New", style: "flow", blurb: "Muted coral, floral without shouting. A color for days you want warmth.", colors: [["Coral", "#D95A62"], ["Rose", "#E7B7B4"], ["Cream", "#F7F5EF"]] },
  { id: "teal-current", name: "Teal Current", price: 39, collection: "statement", fabric: "Satin", badge: "Bestseller", style: "sheen", blurb: "The boutique's signature deep teal, cut in satin that catches the light.", colors: [["Current", "#385C59"], ["Lagoon", "#5E8F8A"], ["Coral", "#D95A62"]] }
];

const collectionNames = {
  everyday: "Everyday Hijabs",
  neutrals: "Soft Neutrals",
  earth: "Sage & Earth Tones",
  satin: "Satin Collection",
  textured: "Textured Hijabs",
  statement: "Statement Colors"
};

const looks = [
  { id: "coastal", title: "Coastal Grace", filter: "everyday", photo: true, text: "The portrait that started the palette. Deep teal beside sage, white flowers, and a calm that still feels dressed. Pair it with jersey you can wear until the marine layer lifts.", colors: ["#385C59", "#91A185", "#F7F5EF"] },
  { id: "evening", title: "Evening Current", filter: "satin", photo: false, style: "sheen", cloth: "#385C59", text: "Satin in deep teal for maghrib light and dinner after. Let cream or pearl sit next to it so the color feels jewel-like, not heavy.", colors: ["#385C59", "#F7F5EF", "#D9E2DC"] },
  { id: "bloom", title: "Coral Whisper", filter: "statement", photo: false, style: "flow", cloth: "#D95A62", text: "Muted coral is the warm note in a garden of greens. Wear it when you want softness with a pulse, then ground it in sage or cream.", colors: ["#D95A62", "#91A185", "#F7F5EF"] },
  { id: "grove", title: "Olive Hour", filter: "earth", photo: false, style: "soft", cloth: "#657D79", text: "Eucalyptus and olive, the colors of canyon trails above the coast. Textured or jersey both work. Keep the rest of the outfit quiet.", colors: ["#657D79", "#6E7344", "#F3EEE4"] }
];

const careGuides = {
  wash: {
    title: "Washing",
    intro: "Clean gently so the color stays close to the way it looked in daylight.",
    fabrics: {
      jersey: ["Turn the hijab inside out and wash cold on a gentle cycle.", "Use a small amount of mild detergent. Skip fabric softener, which can coat the fibers.", "Reshape and dry flat, away from direct sun."],
      chiffon: ["Place it in a mesh bag so the weave does not snag.", "Wash cold. Do not wring. Press water out with a towel.", "Hang to dry in the shade and smooth the hem with your hands."],
      satin: ["Hand wash cold, or use a mesh bag on delicate.", "Keep satin away from zippers, velcro, and rough towels.", "Dry flat. High heat dulls the sheen."],
      crinkle: ["Wash cold and gentle. The texture is meant to stay a little lively.", "Reshape while damp instead of stretching it tight.", "Air dry. A hot dryer will flatten the ridges."]
    }
  },
  store: {
    title: "Storing",
    intro: "Give each fabric a little air so folds do not become permanent marks.",
    fabrics: {
      jersey: ["Fold loosely in a drawer. Jersey forgives creases.", "Keep a breathable cotton pouch nearby for travel.", "Avoid sealing damp fabric in plastic."],
      chiffon: ["Fold once over a shelf, or roll it so the edges do not crush.", "Hang delicate pieces on a padded hanger if the fabric is long.", "Store out of direct window light so soft neutrals stay soft."],
      satin: ["Fold with tissue, or hang so the shine is not pressed into sharp lines.", "Give satin its own space. Friction against rough weaves can snag it.", "A cool, dry shelf is kinder than a steamy bathroom."],
      crinkle: ["A loose fold is enough. Do not press it flat under heavy stacks.", "The texture will relax and return as you wear it.", "Keep it with everyday pieces you reach for often."]
    }
  },
  steam: {
    title: "Steaming",
    intro: "Steam wakes a drape up. An iron sitting on the cloth usually does more than you want.",
    fabrics: {
      jersey: ["A light pass of steam, or a few minutes on a hanger in a steamy bathroom, is plenty.", "Do not iron jersey hard or it can shine in patches.", "Smooth with your hands once it is warm."],
      chiffon: ["Hold the steamer several inches away and keep it moving.", "Never press a hot iron directly onto chiffon.", "Let it hang for a minute so the lightness returns."],
      satin: ["Use the lowest steam and a pressing cloth if you must get close.", "Glide. Do not stop in one spot.", "If the sheen looks crushed, steam from the underside."],
      crinkle: ["Steam only the edges if a hem looks tired.", "Leave the body of the crinkle alone if you love the texture.", "Over-steaming turns crinkle into a limp scarf."]
    }
  },
  protect: {
    title: "Protecting",
    intro: "Small habits keep a favorite hijab in rotation for a long time.",
    fabrics: {
      jersey: ["Move pins around so one spot does not thin out.", "Perfume your skin before you dress, not the fabric.", "Wash after a warm day so oils do not settle in."],
      chiffon: ["Watch for jewelry and bag straps that catch a fine weave.", "A soft under-scarf adds comfort and protects the hairline edge.", "Snags spread. Close a small pull before it runs."],
      satin: ["Satin marks if it rubs a rough seat or a velcro cuff. A layer underneath helps.", "Store it where it will not be crushed in a crowded bag.", "Refresh the sheen with steam, not starch."],
      crinkle: ["Crinkle hides small creases, so it travels well.", "Still let it dry fully before it goes back in a drawer.", "Rotate statement colors so coral and teal stay bright."]
    }
  }
};

const state = {
  filter: "all",
  cart: load("hv-cart", []),
  favs: load("hv-favs", []),
  colors: Object.fromEntries(products.map((product) => [product.id, 0])),
  care: "wash",
  fabric: "jersey",
  look: "coastal"
};

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const grid = document.getElementById("product-grid");
const live = document.getElementById("live");

function load(key, fallback) {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    return Array.isArray(saved) ? saved : fallback;
  } catch (error) {
    return fallback;
  }
}

function save() {
  localStorage.setItem("hv-cart", JSON.stringify(state.cart));
  localStorage.setItem("hv-favs", JSON.stringify(state.favs));
}

function mix(hex, target, amount) {
  const value = hex.replace("#", "");
  const base = [parseInt(value.slice(0, 2), 16), parseInt(value.slice(2, 4), 16), parseInt(value.slice(4, 6), 16)];
  const next = base.map((channel, index) => Math.round(channel + (target[index] - channel) * amount));
  return `#${next.map((channel) => channel.toString(16).padStart(2, "0")).join("")}`;
}

function clothVars(hex) {
  return `--cloth:${hex};--cloth-deep:${mix(hex, [28, 51, 48], 0.28)};--cloth-soft:${mix(hex, [255, 255, 255], 0.42)};`;
}

function artwork(style) {
  const tilt = { soft: -8, flow: -14, sheen: -6, crinkle: 7, square: -18 }[style] || -8;
  const sheen = style === "sheen"
    ? `<path fill="#fff" opacity=".42" d="M230 250c40-30 120-20 150 20 20 80-10 140 10 210-40 10-70-40-80-100-8-40-20-70-40-90-18-16-40-28-40-40z"/>`
    : "";
  const crinkle = style === "crinkle"
    ? `<g fill="none" stroke="var(--cloth-deep)" stroke-width="2.4" opacity=".4">
        <path d="M210 300c30 18 60 12 90-6s60-10 90 8"/>
        <path d="M205 360c36 16 70 8 104-8s64-6 96 12"/>
        <path d="M214 420c34 14 66 6 98-8s60-4 88 10"/>
        <path d="M230 480c30 12 58 4 86-8s50-2 74 8"/>
      </g>`
    : "";
  return `
    <svg viewBox="0 0 640 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="640" height="800" fill="#F4F1E8"/>
      <circle cx="490" cy="150" r="150" fill="#91A185" opacity=".33"/>
      <circle cx="140" cy="690" r="120" fill="#D95A62" opacity=".13"/>
      <ellipse cx="330" cy="690" rx="170" ry="22" fill="#1c3330" opacity=".08"/>
      <g transform="rotate(${tilt} 320 430)">
        <rect x="145" y="175" width="330" height="430" rx="54" fill="var(--cloth-deep)"/>
        <rect x="168" y="198" width="292" height="386" rx="46" fill="var(--cloth)"/>
        <path d="M190 268h250" stroke="var(--cloth-soft)" stroke-width="22" stroke-linecap="round" opacity=".9"/>
        <path d="M188 268h250" stroke="var(--cloth-deep)" stroke-width="1.5" opacity=".35"/>
        <path d="M200 360c40-24 90-8 140-20 40-10 80 8 120 4" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round" opacity=".34"/>
        <path d="M196 455h230" stroke="var(--cloth-deep)" stroke-width="14" stroke-linecap="round" opacity=".18"/>
        ${sheen}
        ${crinkle}
      </g>
      <use href="#sprig" x="46" y="48" width="92" height="124" style="color:#385C59" opacity=".8"/>
    </svg>`;
}

function selectedColor(product) {
  return product.colors[state.colors[product.id]] || product.colors[0];
}

function visibleProducts() {
  return products.filter((product) => {
    if (state.filter === "all") return true;
    if (state.filter === "saved") return state.favs.includes(product.id);
    return product.collection === state.filter;
  });
}

function renderProducts() {
  const list = visibleProducts();
  const noun = list.length === 1 ? "piece" : "pieces";
  const scope = state.filter === "all"
    ? `${list.length} display ${noun}`
    : state.filter === "saved"
      ? `${list.length} saved ${noun}`
      : `${list.length} ${noun} in ${collectionNames[state.filter]}`;
  document.getElementById("shop-count").textContent = `${scope}. Prices are placeholders.`;
  document.getElementById("empty-shop").hidden = list.length > 0;
  grid.innerHTML = list.map((product) => {
    const [colorName, hex] = selectedColor(product);
    const saved = state.favs.includes(product.id);
    const badge = product.badge ? `<span class="badge ${product.badge === "New" ? "new" : ""}">${product.badge}</span>` : "";
    const swatches = product.colors.map(([name, color], index) => `
      <button class="swatch ${index === state.colors[product.id] ? "is-selected" : ""}" style="background:${color}" data-swatch="${product.id}:${index}" aria-label="${name}" aria-pressed="${index === state.colors[product.id]}"></button>
    `).join("");
    return `
      <article class="product" style="${clothVars(hex)}" data-id="${product.id}">
        <div class="product-media">
          ${badge}
          <button class="fav" type="button" data-fav="${product.id}" aria-pressed="${saved}" aria-label="${saved ? "Remove from saved" : "Save"} ${product.name}">
            <svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-9a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 4.6-7 9-7 9z"/></svg>
          </button>
          ${artwork(product.style)}
          <button class="quick-view-btn" type="button" data-quick="${product.id}">Quick view</button>
        </div>
        <div class="product-body">
          <p class="product-cat">${collectionNames[product.collection]}</p>
          <h3>${product.name}</h3>
          <div class="price-row">
            <p class="price">${money.format(product.price)}</p>
            <p class="chosen">Color · <span>${colorName}</span></p>
          </div>
          <div class="swatches">${swatches}</div>
          <button class="btn btn-teal add-btn" type="button" data-add="${product.id}">Add to cart</button>
        </div>
      </article>`;
  }).join("");
}

function renderCounts() {
  const pieces = state.cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById("cart-count").textContent = String(pieces);
  document.getElementById("fav-count").textContent = String(state.favs.length);
}

function renderCart() {
  const body = document.getElementById("cart-body");
  if (!state.cart.length) {
    body.innerHTML = `<p class="empty-cart">Your cart is quiet. When a color feels like you, it will wait here.</p>`;
  } else {
    body.innerHTML = state.cart.map((item) => `
      <article class="cart-item">
        <div class="cart-swatch" style="background:${item.hex}"></div>
        <div>
          <h3>${item.name}</h3>
          <p>${item.color} · ${money.format(item.price)}</p>
          <div class="qty">
            <button type="button" data-qty="${item.key}:-1" aria-label="Decrease ${item.name}">−</button>
            <span>${item.qty}</span>
            <button type="button" data-qty="${item.key}:1" aria-label="Increase ${item.name}">+</button>
            <button class="remove" type="button" data-remove="${item.key}">Remove</button>
          </div>
        </div>
      </article>
    `).join("");
  }
  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  document.getElementById("cart-subtotal").textContent = money.format(subtotal);
  document.getElementById("request-pieces").disabled = state.cart.length === 0;
  renderCounts();
}

function addToCart(id) {
  const product = products.find((item) => item.id === id);
  const [color, hex] = selectedColor(product);
  const key = `${id}-${color}`;
  const existing = state.cart.find((item) => item.key === key);
  if (existing) existing.qty = Math.min(8, existing.qty + 1);
  else state.cart.push({ key, id, name: product.name, price: product.price, color, hex, qty: 1 });
  save();
  renderCart();
  live.textContent = `${product.name} in ${color} added to cart.`;
  const quick = document.getElementById("quick-dialog");
  if (quick.open) quick.close();
  const cart = document.getElementById("cart-dialog");
  if (!cart.open) cart.showModal();
}

function setFilter(filter, scroll) {
  state.filter = filter;
  document.querySelectorAll(".filter-btn").forEach((button) => {
    const active = button.dataset.filter === filter;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  renderProducts();
  if (scroll) document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
}

function renderLook() {
  const look = looks.find((item) => item.id === state.look) || looks[0];
  const dots = look.colors.map((color) => `<i style="background:${color}"></i>`).join("");
  const visual = look.photo
    ? `<img src="assets/portrait.png" alt="Coastal Grace look, the sage and teal Hijab Vibe portrait">`
    : `<div class="stage-art" style="${clothVars(look.cloth)}">${artwork(look.style)}</div>`;
  document.getElementById("look-stage").innerHTML = `
    <div class="stage-visual">${visual}</div>
    <div class="stage-copy">
      <p class="kicker">Inspiration</p>
      <h3>${look.title}</h3>
      <div class="mini-dots" aria-hidden="true">${dots}</div>
      <p>${look.text}</p>
      <button class="btn btn-teal" type="button" data-filter="${look.filter}" data-scroll="true">Shop this palette</button>
    </div>`;
  document.getElementById("look-list").innerHTML = looks.map((item) => `
    <button class="look ${item.id === look.id ? "is-selected" : ""}" type="button" role="listitem" data-look="${item.id}" aria-pressed="${item.id === look.id}">
      <span class="mini-dots">${item.colors.map((color) => `<i style="background:${color}"></i>`).join("")}</span>
      <span><strong>${item.title}</strong><span class="swatch-row">${item.colors.map((color) => `<i style="background:${color}"></i>`).join("")}</span></span>
    </button>
  `).join("");
}

function renderCare() {
  const guide = careGuides[state.care];
  const steps = guide.fabrics[state.fabric];
  document.getElementById("care-body").innerHTML = `
    <div class="care-body">
      <h3>${guide.title} ${state.fabric}</h3>
      <p>${guide.intro}</p>
      <ol>${steps.map((step) => `<li>${step}</li>`).join("")}</ol>
    </div>`;
  document.querySelectorAll(".care-tab").forEach((tab) => {
    const active = tab.dataset.care === state.care;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
  });
  document.querySelectorAll(".chip").forEach((chip) => {
    const active = chip.dataset.fabric === state.fabric;
    chip.classList.toggle("is-active", active);
    chip.setAttribute("aria-pressed", String(active));
  });
  document.getElementById("care-panel").setAttribute("aria-labelledby", `tab-${state.care}`);
}

function openQuick(id) {
  const product = products.find((item) => item.id === id);
  const [colorName, hex] = selectedColor(product);
  const dialog = document.getElementById("quick-dialog");
  document.getElementById("quick-layout").innerHTML = `
    <div class="product-media" style="${clothVars(hex)}">${artwork(product.style)}</div>
    <div class="quick-copy">
      <p class="kicker">${collectionNames[product.collection]}</p>
      <h2 id="quick-title">${product.name}</h2>
      <p class="price">${money.format(product.price)} · ${product.fabric}</p>
      <p>${product.blurb}</p>
      <p class="chosen">Selected color · ${colorName}</p>
      <div class="swatches">
        ${product.colors.map(([name, color], index) => `<button class="swatch ${index === state.colors[product.id] ? "is-selected" : ""}" style="background:${color}" data-swatch="${product.id}:${index}" data-quick-refresh="${product.id}" aria-label="${name}"></button>`).join("")}
      </div>
      <button class="btn btn-teal" type="button" data-add="${product.id}">Add to cart</button>
    </div>`;
  dialog.showModal();
}

function announceForm(id, message, ok) {
  const node = document.getElementById(id);
  node.hidden = false;
  node.textContent = message;
  if (!ok) node.className = "field-error";
}

document.getElementById("year").textContent = String(new Date().getFullYear());
renderProducts();
renderCart();
renderLook();
renderCare();

document.getElementById("nav-toggle").addEventListener("click", () => {
  const button = document.getElementById("nav-toggle");
  const open = button.getAttribute("aria-expanded") !== "true";
  button.setAttribute("aria-expanded", String(open));
  document.getElementById("nav-links").classList.toggle("is-open", open);
});

document.getElementById("nav-links").addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    document.getElementById("nav-toggle").setAttribute("aria-expanded", "false");
    document.getElementById("nav-links").classList.remove("is-open");
  }
});

document.getElementById("open-cart").addEventListener("click", () => document.getElementById("cart-dialog").showModal());
document.getElementById("close-cart").addEventListener("click", () => document.getElementById("cart-dialog").close());
document.getElementById("close-quick").addEventListener("click", () => document.getElementById("quick-dialog").close());
document.getElementById("fav-jump").addEventListener("click", () => setFilter("saved", true));

document.querySelectorAll("dialog").forEach((dialog) => {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
});

document.body.addEventListener("click", (event) => {
  const filterLink = event.target.closest("[data-filter]");
  if (filterLink && !filterLink.classList.contains("filter-btn")) {
    if (filterLink.tagName === "A") event.preventDefault();
    setFilter(filterLink.dataset.filter, true);
    return;
  }
  const filterButton = event.target.closest(".filter-btn");
  if (filterButton) {
    setFilter(filterButton.dataset.filter, false);
    return;
  }
  const swatch = event.target.closest("[data-swatch]");
  if (swatch) {
    const [id, index] = swatch.dataset.swatch.split(":");
    state.colors[id] = Number(index);
    if (swatch.dataset.quickRefresh) openQuick(id);
    else renderProducts();
    return;
  }
  const fav = event.target.closest("[data-fav]");
  if (fav) {
    const id = fav.dataset.fav;
    state.favs = state.favs.includes(id) ? state.favs.filter((item) => item !== id) : [...state.favs, id];
    save();
    renderCounts();
    renderProducts();
    const product = products.find((item) => item.id === id);
    live.textContent = state.favs.includes(id) ? `${product.name} saved.` : `${product.name} removed from saved.`;
    return;
  }
  const add = event.target.closest("[data-add]");
  if (add) {
    addToCart(add.dataset.add);
    return;
  }
  const quick = event.target.closest("[data-quick]");
  if (quick) {
    openQuick(quick.dataset.quick);
    return;
  }
  const look = event.target.closest("[data-look]");
  if (look) {
    state.look = look.dataset.look;
    renderLook();
    return;
  }
  const care = event.target.closest("[data-care]");
  if (care) {
    state.care = care.dataset.care;
    renderCare();
    return;
  }
  const fabric = event.target.closest("[data-fabric]");
  if (fabric) {
    state.fabric = fabric.dataset.fabric;
    renderCare();
    return;
  }
  const qty = event.target.closest("[data-qty]");
  if (qty) {
    const [key, delta] = qty.dataset.qty.split(":");
    const item = state.cart.find((entry) => entry.key === key);
    if (item) item.qty += Number(delta);
    state.cart = state.cart.filter((entry) => entry.qty > 0);
    save();
    renderCart();
    return;
  }
  const remove = event.target.closest("[data-remove]");
  if (remove) {
    state.cart = state.cart.filter((entry) => entry.key !== remove.dataset.remove);
    save();
    renderCart();
  }
});

document.getElementById("request-pieces").addEventListener("click", () => {
  const list = state.cart.map((item) => `${item.name} (${item.color}) × ${item.qty}`).join(", ");
  document.getElementById("message").value = `Hello, I would love to ask about these pieces: ${list}.`;
  document.getElementById("cart-dialog").close();
  document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
  document.getElementById("name").focus();
});

function bindField(input, errorId) {
  input.addEventListener("input", () => {
    document.getElementById(errorId).hidden = true;
  });
}

function emailOk(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

bindField(document.getElementById("name"), "name-error");
bindField(document.getElementById("email"), "email-error");
bindField(document.getElementById("message"), "message-error");
bindField(document.getElementById("news-email"), "news-error");

document.getElementById("contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const message = document.getElementById("message");
  const success = document.getElementById("contact-success");
  let ok = true;
  const show = (id, text) => {
    const node = document.getElementById(id);
    node.hidden = !text;
    node.textContent = text || "";
    if (text) ok = false;
  };
  show("name-error", name.value.trim().length < 2 ? "Please add your name." : "");
  show("email-error", emailOk(email.value.trim()) ? "" : "Enter a valid email so we can reply.");
  show("message-error", message.value.trim().length < 12 ? "Tell us a little more, at least a short sentence." : "");
  success.hidden = true;
  if (!ok) return;
  success.hidden = false;
  success.textContent = "Thank you. We received your note and will read it during boutique hours, 7:00 AM – 6:00 PM.";
  event.target.reset();
});

document.getElementById("news-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = document.getElementById("news-email");
  const error = document.getElementById("news-error");
  const success = document.getElementById("news-success");
  if (!emailOk(input.value.trim())) {
    error.hidden = false;
    error.textContent = "Enter a valid email to join the list.";
    success.hidden = true;
    return;
  }
  error.hidden = true;
  success.hidden = false;
  success.textContent = "You are on the list. We will write when there is something lovely to share.";
  input.value = "";
});
