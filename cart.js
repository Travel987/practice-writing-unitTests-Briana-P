function addItem(cart, item, quantity) {
  if (quantity <= 0) return cart;

  cart[item] = (cart[item] || 0) + quantity;
  return cart;
}

function removeItem(cart, item) {
  if (!cart[item]) return cart;

  delete cart[item];
  return cart;
}

function getTotalItems(cart) {
  return Object.values(cart).reduce((total, qty) => total + qty, 0);
}

module.exports = { addItem, removeItem, getTotalItems };
