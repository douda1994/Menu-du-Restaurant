/* ============================================================
   CARTE DU RESTAURANT
   Pour modifier le menu, il suffit d'éditer ce tableau :
   - name  : nom du plat
   - desc  : courte description (facultatif)
   - price : prix en dinars
   - img   : chemin de l'image (facultatif, ex. "images/mon-plat.jpg")
   - tags  : badges (facultatif) ex. ["Végétarien", "Signature"]
   ============================================================ */
const MENU = [
  {
    id: "entrees",
    title: "Entrées",
    subtitle: "Pour bien commencer",
    items: [
      { name: "Salade Méditerranéenne", desc: "Tomates, concombre, olives, feta et huile d'olive vierge extra.", price: 8.99, img: "images/salade-mediterraneenne.jpg", tags: ["Végétarien"] },
      { name: "Assiette de Tapas", desc: "Sélection de bouchées chaudes et froides à partager.", price: 10.5, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4aCTu5OQwwBbgWfp-bv5cQpA0jpn8Y7-tYw&usqp=CAU", tags: ["À partager"] },
      { name: "Carpaccio de Saumon", desc: "Fines tranches de saumon, citron, câpres et aneth.", price: 12.75, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9DpgqvJegt05w5NWea_OHyYs0UDngAZOVOmjgQMozWFIg8X6J9tQLqnS-Ef5ubEOmF0Y&usqp=CAU", tags: ["Signature"] },
      { name: "Bruschetta", desc: "Pain grillé, tomates fraîches, ail et basilic.", price: 9.25, img: "images/bruschetta.jpg", tags: ["Végétarien"] }
    ]
  },
  {
    id: "plats",
    title: "Plats Principaux",
    subtitle: "Le cœur de notre cuisine",
    items: [
      { name: "Couscous à l'Agneau", desc: "Semoule fine, légumes de saison et agneau mijoté.", price: 22.0, tags: ["Signature"] },
      { name: "Filet de Daurade Grillé", desc: "Daurade, légumes grillés et sauce vierge.", price: 26.5 },
      { name: "Escalope Panée", desc: "Escalope de poulet croustillante, frites maison et salade.", price: 18.0 },
      { name: "Pâtes aux Fruits de Mer", desc: "Linguine, crevettes, calamars et moules, sauce tomate.", price: 24.0 }
    ]
  },
  {
    id: "desserts",
    title: "Desserts",
    subtitle: "Une touche de douceur",
    items: [
      { name: "Tiramisu", desc: "Mascarpone, café et cacao, recette italienne.", price: 7.5 },
      { name: "Crème Brûlée", desc: "Crème vanillée et caramel croquant.", price: 6.99 },
      { name: "Mousse au Chocolat", desc: "Chocolat noir intense, légère et aérienne.", price: 5.75 }
    ]
  },
  {
    id: "boissons",
    title: "Boissons",
    subtitle: "Pour accompagner votre repas",
    items: [
      { name: "Citronnade Maison", desc: "Citron pressé et menthe fraîche.", price: 3.99 },
      { name: "Thé à la Menthe", desc: "Thé vert infusé à la menthe, servi chaud.", price: 2.5 },
      { name: "Jus d'Orange Pressé", price: 4.5 },
      { name: "Eau Minérale", desc: "50 cl", price: 1.5 }
    ]
  }
];

/* ============================================================ */

const tabsEl = document.getElementById("tabs");
const menuEl = document.getElementById("menu");

const formatPrice = (p) => p.toFixed(2).replace(".", ",") + " DT";

const escapeHtml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function itemHtml(item) {
  const media = item.img
    ? `<div class="dish__media"><img src="${escapeHtml(item.img)}" alt="${escapeHtml(item.name)}" loading="lazy"></div>`
    : `<div class="dish__media dish__media--empty" aria-hidden="true"><span>${escapeHtml(item.name.charAt(0))}</span></div>`;
  const tags = (item.tags || []).map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("");
  return `
    <article class="dish">
      ${media}
      <div class="dish__body">
        <div class="dish__head">
          <h3 class="dish__name">${escapeHtml(item.name)}</h3>
          <span class="dish__dots" aria-hidden="true"></span>
          <span class="dish__price">${formatPrice(item.price)}</span>
        </div>
        ${item.desc ? `<p class="dish__desc">${escapeHtml(item.desc)}</p>` : ""}
        ${tags ? `<div class="dish__tags">${tags}</div>` : ""}
      </div>
    </article>`;
}

function render() {
  tabsEl.innerHTML = MENU.map(
    (c) => `<button class="tab" role="tab" id="tab-${c.id}" aria-controls="${c.id}" data-target="${c.id}">${escapeHtml(c.title)}</button>`
  ).join("");

  menuEl.innerHTML = MENU.map(
    (c) => `
    <section class="category" id="${c.id}" role="tabpanel" aria-labelledby="tab-${c.id}" hidden>
      <header class="category__header">
        <h2 class="category__title">${escapeHtml(c.title)}</h2>
        <p class="category__subtitle">${escapeHtml(c.subtitle || "")}</p>
      </header>
      <div class="dishes">${c.items.map(itemHtml).join("")}</div>
    </section>`
  ).join("");

  // Image cassée -> remplacement élégant par l'initiale du plat
  menuEl.querySelectorAll(".dish__media img").forEach((img) => {
    img.addEventListener("error", () => {
      const box = img.parentElement;
      box.classList.add("dish__media--empty");
      box.innerHTML = `<span>${escapeHtml(img.alt.charAt(0))}</span>`;
    });
  });
}

function showCategory(id, updateHash = true) {
  if (!MENU.some((c) => c.id === id)) id = MENU[0].id;
  tabsEl.querySelectorAll(".tab").forEach((t) => {
    const active = t.dataset.target === id;
    t.classList.toggle("is-active", active);
    t.setAttribute("aria-selected", active);
    t.tabIndex = active ? 0 : -1;
  });
  menuEl.querySelectorAll(".category").forEach((s) => {
    s.hidden = s.id !== id;
  });
  if (updateHash) history.replaceState(null, "", "#" + id);
}

render();

tabsEl.addEventListener("click", (e) => {
  const btn = e.target.closest(".tab");
  if (!btn) return;
  showCategory(btn.dataset.target);
  document.querySelector(".tabs").scrollIntoView({ behavior: "smooth", block: "start" });
});

// Navigation clavier entre onglets (flèches gauche/droite)
tabsEl.addEventListener("keydown", (e) => {
  if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
  const tabs = [...tabsEl.querySelectorAll(".tab")];
  const i = tabs.indexOf(document.activeElement);
  const next = tabs[(i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length];
  next.focus();
  showCategory(next.dataset.target);
});

window.addEventListener("hashchange", () => showCategory(location.hash.slice(1), false));
showCategory(location.hash.slice(1), false);

document.getElementById("year").textContent = new Date().getFullYear();
