export const cart = {
  items: JSON.parse(localStorage.getItem("cart")) || [],

  add(item) {
    if (!item) return;

    const exists = this.items.find(p => p.id === item.id);

    if (exists) {
      exists.qty = (exists.qty || 1) + 1;
    } else {
      this.items.push({ ...item, qty: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(this.items));
     document.getElementById("cartCount") &&
    (document.getElementById("cartCount").innerText = this.items.length);
  },

  getTotal() {
    return this.items.reduce(
      (sum, p) => sum + p.price * (p.qty || 1),
      0
    );
  },

  [Symbol.iterator]() {
    let i = 0;
    return {
      next: () =>
        i < this.items.length
          ? { value: this.items[i++], done: false }
          : { done: true }
    };
  }
};

window.addToCart = product => cart.add(product);