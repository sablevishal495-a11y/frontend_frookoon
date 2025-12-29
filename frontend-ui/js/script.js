function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function updateCartCount() {
  const cart = getCart();
  const count = cart.reduce((s, i) => s + i.qty, 0);
  document.querySelectorAll(".cart-count").forEach(el => el.textContent = count);
}

function addToCart(name, price, image) {
  let cart = getCart();

  const item = cart.find(p => p.name === name);
  if (item) {
    item.qty++;
  } else {
    cart.push({ name, price, image, qty: 1 });
  }

  saveCart(cart);
  updateCartCount();
  alert(name + " added to cart");
}

function renderCart() {
  const container = document.getElementById("cart-items");
  const totalEl = document.getElementById("total");
  if (!container || !totalEl) return;

  const cart = getCart();
  container.innerHTML = "";
  let total = 0;

  cart.forEach((item, i) => {
    total += item.price * item.qty;
    container.innerHTML += `
      <div class="product-card">
        <img src="${item.image}">
        <h3>${item.name}</h3>
        <p class="price">₹${item.price}</p>
        <div class="quantity">
          <button onclick="changeQty(${i}, -1)">-</button>
          <span>${item.qty}</span>
          <button onclick="changeQty(${i}, 1)">+</button>
        </div>
      </div>`;
  });

  totalEl.textContent = "₹" + total;
}

function changeQty(i, d) {
  let cart = getCart();
  cart[i].qty += d;
  if (cart[i].qty < 1) cart[i].qty = 1;
  saveCart(cart);
  renderCart();
  updateCartCount();
}

document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
  renderCart();
});
