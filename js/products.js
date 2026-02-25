
const allProducts = window.allProducts;
export function renderProducts(list) {
  const container = document.getElementById("products");
  if (!container) return;

  container.innerHTML = "";

  list.forEach(p => {
    container.innerHTML += `
      <div class="col-md-4 mb-4">
        <div class="card h-100">
          <img src="${p.image}" class="card-img-top"
               style="height:200px;object-fit:contain">

          <div class="card-body d-flex flex-column">
            <h6>${p.title}</h6>
            <p class="text-muted">$${p.price}</p>

            <div class="mt-auto d-flex gap-2">
              <button class="btn btn-sm btn-primary view-btn"
                      data-id="${p.id}">View</button>
              <button class="btn btn-sm btn-success add-btn"
                      data-id="${p.id}">Add</button>
            </div>
          </div>
        </div>
      </div>
    `;
  });

  document.querySelectorAll(".add-btn").forEach(btn => {
    btn.onclick = () => {
      const product = allProducts.find(p => p.id == btn.dataset.id);
      window.addToCart(product);
      alert("Added ✔");
    };
  });

  document.querySelectorAll(".view-btn").forEach(btn => {
    btn.onclick = () => {
      const product = allProducts.find(p => p.id == btn.dataset.id);
      localStorage.setItem("viewProduct", JSON.stringify(product));
      location.href = "product.html";
    };
  });
}import { fetchProducts } from "./api.js";
import { renderProducts } from "./products.js";
import "./cart.js";

window.allProducts = [];

(async () => {
  allProducts = await fetchProducts();
  renderProducts(allProducts);
})();