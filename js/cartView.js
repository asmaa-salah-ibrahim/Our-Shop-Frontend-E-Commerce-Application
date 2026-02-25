import { cart } from "./cart.js";

const box = document.getElementById("cartContainer");
const totalBox = document.getElementById("total");

box.innerHTML = "";
let total = 0;

cart.items.forEach((item, index) => {
  total += item.price * item.qty;

  box.innerHTML += `
    <div class="card mb-4 shadow-sm">
      <div class="card-body d-flex align-items-center gap-4">

        <img src="${item.image}"
             style="width:120px;height:120px;object-fit:contain">

        <div class="flex-grow-1">
          <h5>${item.title}</h5>
          <p class="text-muted mb-1">${item.category}</p>
          <strong>$${item.price}</strong>
          <div class="text-muted">Qty: ${item.qty}</div>
        </div>

        <button class="btn btn-danger btn-sm remove-btn" data-index="${index}">
          Remove
        </button>

      </div>
    </div>
  `;
});

document.querySelectorAll(".remove-btn").forEach(btn => {
  btn.onclick = () => {
    const index = btn.dataset.index;
    cart.items.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart.items));
    location.reload();
  };
});

totalBox.innerText = "$" + total.toFixed(2);