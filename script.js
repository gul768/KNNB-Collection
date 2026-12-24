const WHATSAPP = "923348945657";
const rs = n => "Rs. " + n.toLocaleString("en-PK");
const find = id => PRODUCTS.find(p => p.id === id);
const $ = s => document.querySelector(s);

// Cart is saved in the browser: { productId: quantity }
function load() {
  try {
    const saved = JSON.parse(localStorage.getItem("knnb-cart")) || {};
    return Object.fromEntries(Object.entries(saved).filter(([id]) => find(id) && !find(id).soldOut));
  } catch { return {}; }
}
let cart = load();
function save() {
  try { localStorage.setItem("knnb-cart", JSON.stringify(cart)); } catch {}
  $("#cart-count").textContent = Object.values(cart).reduce((a, b) => a + b, 0);
  drawCart();
}

const card = p => `<article class="card">
  <img src="${p.images[0]}" alt="${p.name}" loading="lazy" data-view="${p.id}">
  <h3>${p.name}</h3>
  <p>${p.pieces} piece, unstitched</p>
  <p class="price">${rs(p.price)} ${p.old ? `<del>${rs(p.old)}</del>` : ""}</p>
  ${p.soldOut ? `<p class="sold">Out of stock</p><button data-view="${p.id}">View</button>` : `
  <div class="actions"><button data-view="${p.id}">View</button><button data-add="${p.id}">Add to cart</button></div>
  <button class="btn" data-buy="${p.id}">Buy now</button>`}
</article>`;

document.querySelectorAll(".grid").forEach(g => {
  const { ids, min, max, pieces } = g.dataset;
  let list = PRODUCTS;
  if (ids) list = ids.split(",").map(find).filter(Boolean);
  if (min) list = list.filter(p => p.price >= +min && p.price <= +max);
  if (pieces) list = list.filter(p => p.pieces === +pieces);
  g.innerHTML = list.map(card).join("");
});

function drawCart() {
  const box = $("#cart");
  if (!box) return;
  const items = Object.entries(cart).map(([id, qty]) => ({ ...find(id), qty }));
  $("#order").hidden = !items.length;
  if (!items.length) {
    box.innerHTML = `<p>Your cart is empty. <a href="products.html">Browse the suits</a></p>`;
    return;
  }
  box.innerHTML = items.map(p => `<div class="row">
    <img src="${p.images[0]}" alt="">
    <div><b>${p.name}</b><br>${p.pieces} piece, ${rs(p.price)}</div>
    <div class="qty"><button data-qty="${p.id}" data-step="-1" aria-label="One less">−</button>${p.qty}<button data-qty="${p.id}" data-step="1" aria-label="One more">+</button></div>
  </div>`).join("") + `<p class="price">Total: ${rs(items.reduce((s, p) => s + p.price * p.qty, 0))}</p>`;
}

document.addEventListener("click", e => {
  const { add, buy, view, qty, step } = e.target.dataset;
  if (add || buy) {
    const id = add || buy;
    if (add || !cart[id]) cart[id] = (cart[id] || 0) + 1;
    save();
    if (buy) location.href = "cart.html";
    else {
      $("#toast").textContent = find(id).name + " added to cart";
      $("#toast").className = "show";
      setTimeout(() => $("#toast").className = "", 2000);
    }
  }
  if (qty) {
    cart[qty] += +step;
    if (cart[qty] < 1) delete cart[qty];
    save();
  }
  if (view) {
    $("#viewer-imgs").innerHTML = find(view).images.map(src => `<img src="${src}" alt="${find(view).name}">`).join("");
    $("#viewer").showModal();
  }
});

$("#order")?.addEventListener("submit", e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(e.target));
  let total = 0;
  const lines = Object.entries(cart).map(([id, q]) => {
    const p = find(id);
    total += p.price * q;
    return `${q} x ${p.name} (${p.pieces} piece, code ${id}) = ${rs(p.price * q)}`;
  });
  const msg = ["Assalam o alaikum, I want to order:", ...lines, "Total: " + rs(total), "",
    "Name: " + d.name, "Phone: " + d.phone, "City: " + d.city, "Address: " + d.address].join("\n");
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank");
});

window.addEventListener("pageshow", () => { cart = load(); save(); });
save();
