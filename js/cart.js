/* Простая корзина на localStorage */
(function () {
  var CART_KEY = 'qstream_cart';

  function getCart() {
    try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
    catch (e) { return []; }
  }

  function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCartCount();
  }

  function updateCartCount() {
    var total = getCart().reduce(function (s, x) { return s + x.qty; }, 0);
    document.querySelectorAll('.cart-count').forEach(function (el) {
      el.textContent = total;
      el.style.display = total > 0 ? 'inline-block' : 'none';
    });
  }

  // Добавить товар (вызывается кнопкой на странице товара)
  window.addToCart = function (item) {
    var cart = getCart();
    var found = cart.find(function (x) { return x.id === item.id; });
    if (found) { found.qty += 1; }
    else { cart.push({ id: item.id, name: item.name, price: item.price, qty: 1 }); }
    saveCart(cart);
    // Визуальный отклик
    var btn = document.querySelector('[data-add-to-cart="' + item.id + '"]');
    if (btn) {
      var old = btn.textContent;
      btn.textContent = 'Добавлено ✓';
      btn.disabled = true;
      setTimeout(function () { btn.textContent = old; btn.disabled = false; }, 1200);
    }
  };

  window.getCart = getCart;
  window.saveCart = saveCart;
  window.updateCartCount = updateCartCount;

  document.addEventListener('DOMContentLoaded', updateCartCount);
})();