const { addItem, removeItem, getTotalItems } = require('../cart');

describe('Shopping cart', () => {
  test('adds a new item with valid quantity', () => {
    const cart = {};
    addItem(cart, 'apple', 2);
    expect(cart.apple).toBe(2);
  });

  test('does not add item with negative quantity', () => {
    const cart = {};
    addItem(cart, 'apple', -1);
    expect(cart.apple).toBeUndefined();
  });

  test('does not add item with quantity of 0 (edge case)', () => {
    const cart = {};
    addItem(cart, 'apple', 0);
    expect(cart.apple).toBeUndefined();
  });

  test('removes an existing item', () => {
    const cart = { apple: 2 };
    removeItem(cart, 'apple');
    expect(cart.apple).toBeUndefined();
  });

  test('does nothing when removing item not in cart', () => {
    const cart = {};
    removeItem(cart, 'banana');
    expect(cart).toEqual({});
  });

  test('returns total number of items', () => {
    const cart = { apple: 2, banana: 3 };
    expect(getTotalItems(cart)).toBe(5);
  });

  test('returns 0 for empty cart', () => {
    expect(getTotalItems({})).toBe(0);
  });

  test('handles large quantities (edge case)', () => {
    const cart = { apple: 1000, banana: 2000 };
    expect(getTotalItems(cart)).toBe(3000);
  });
});
