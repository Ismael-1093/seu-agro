/* Seu Agro — Lógica da loja e carrinho (JS puro) */

const PRODUCTS = [
  { id: 1, name: 'Sementes de Milho Híbrido 5kg', price: 189.90, category: 'Sementes', image: 'assets/product-seeds.jpg' },
  { id: 2, name: 'Kit Ferramentas de Jardinagem', price: 249.90, category: 'Ferramentas', image: 'assets/product-tools.jpg' },
  { id: 3, name: 'Ração para Bovinos 25kg', price: 139.90, category: 'Ração', image: 'assets/product-feed.jpg' },
  { id: 4, name: 'Fertilizante NPK 10-10-10 20kg', price: 159.90, category: 'Fertilizantes', image: 'assets/product-fertilizer.jpg' },
];

const money = (v) => 'R$ ' + v.toFixed(2).replace('.', ',');

/* ===== Carrinho (localStorage) ===== */
const getCart = () => JSON.parse(localStorage.getItem('seuagro-cart') || '[]');
const saveCart = (cart) => { localStorage.setItem('seuagro-cart', JSON.stringify(cart)); updateCartBadge(); };

function addToCart(id) {
  const product = PRODUCTS.find(p => p.id === id);
  const cart = getCart();
  const item = cart.find(i => i.id === id);
  if (item) item.qty++;
  else cart.push({ ...product, qty: 1 });
  saveCart(cart);
  renderCart();
  showToast(`${product.name} adicionado ao carrinho!`);
}

function changeQty(id, delta) {
  let cart = getCart();
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
  saveCart(cart);
  renderCart();
}

function updateCartBadge() {
  const badge = document.getElementById('cart-badge');
  if (!badge) return;
  const total = getCart().reduce((s, i) => s + i.qty, 0);
  badge.textContent = total;
  badge.style.display = total > 0 ? 'flex' : 'none';
}

function renderCart() {
  const box = document.getElementById('cart-items');
  const totalEl = document.getElementById('cart-total');
  if (!box) return;
  const cart = getCart();
  if (cart.length === 0) {
    box.innerHTML = '<p class="empty-cart">Seu carrinho está vazio 🌱</p>';
    totalEl.textContent = money(0);
    return;
  }
  box.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}">
      <div style="flex:1">
        <strong style="font-size:.9rem">${item.name}</strong><br>
        <span>${money(item.price)}</span>
        <div class="qty" style="margin-top:.35rem">
          <button onclick="changeQty(${item.id}, -1)">−</button>
          <span>${item.qty}</span>
          <button onclick="changeQty(${item.id}, 1)">+</button>
        </div>
      </div>
    </div>
  `).join('');
  totalEl.textContent = money(cart.reduce((s, i) => s + i.price * i.qty, 0));
}

/* ===== Drawer ===== */
function toggleCart(open) {
  document.getElementById('cart-drawer').classList.toggle('open', open);
  document.getElementById('cart-overlay').classList.toggle('open', open);
  if (open) renderCart();
}

/* ===== Catálogo ===== */
function renderProducts(category = 'Todos') {
  const grid = document.getElementById('products-grid');
  if (!grid) return;
  const list = category === 'Todos' ? PRODUCTS : PRODUCTS.filter(p => p.category === category);
  grid.innerHTML = list.map(p => `
    <div class="card product-card">
      <div class="product-img">
        <img src="${p.image}" alt="${p.name}">
        <span class="product-tag">${p.category}</span>
      </div>
      <div class="product-body">
        <h3>${p.name}</h3>
        <p class="product-price">${money(p.price)}</p>
      </div>
      <button class="btn btn-secondary btn-block" onclick="addToCart(${p.id})">
        🛒 Adicionar ao Carrinho
      </button>
    </div>
  `).join('');
}

function filterProducts(category, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderProducts(category);
}

/* ===== Toast ===== */
let toastTimer;
function showToast(msg) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2500);
}

/* ===== Menu mobile ===== */
function toggleMenu() {
  document.getElementById('nav-links').classList.toggle('mobile-open');
}

/* Init */
document.addEventListener('DOMContentLoaded', () => {
  updateCartBadge();
  renderProducts();
});
