let allProducts = [];
let filteredProducts = [];

const productsContainer = document.getElementById("products");

fetch("https://fakestoreapi.com/products")
  .then(res => res.json())
  .then(data => {
    allProducts = data.map(p => ({
      ...p,
      gender: p.category.includes("men") ? "men"
             : p.category.includes("women") ? "women"
             : null
    }));

    filteredProducts = allProducts;
    renderProducts(filteredProducts);
  });

function renderProducts(products) {
  productsContainer.innerHTML = "";

  if (products.length === 0) {
    productsContainer.innerHTML = `
      <p class="text-center mt-5">No products found</p>
    `;
    return;
  }

  products.forEach(p => {
    productsContainer.innerHTML += `
      <div class="col-md-4 mb-4">
        <div class="card h-100 shadow-sm">
          <img src="${p.image}" class="card-img-top p-3"
               style="height:200px;object-fit:contain">

          <div class="card-body d-flex flex-column">
            <h6>${p.title}</h6>
            <p class="fw-bold">$${p.price}</p>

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

  bindEvents();
}

function bindEvents() {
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
}

/* ===== Filters (زي ما هي) ===== */

function applyFilters() {
  const min = +minPrice.value;
  const max = +maxPrice.value;

  const categories = [...document.querySelectorAll(".category-filter:checked")]
    .map(c => c.value);

  const genders = [...document.querySelectorAll(".gender-filter:checked")]
    .map(g => g.value);

  filteredProducts = allProducts.filter(p => {
    const priceOk = p.price >= min && p.price <= max;
    const categoryOk = categories.length === 0 || categories.includes(p.category);
    const genderOk = genders.length === 0 || genders.includes(p.gender);

    return priceOk && categoryOk && genderOk;
  });

  renderProducts(filteredProducts);
}

[minPrice, maxPrice, priceRange].forEach(el =>
  el.addEventListener("input", applyFilters)
);

document.querySelectorAll(".category-filter, .gender-filter")
  .forEach(el => el.addEventListener("change", applyFilters));

priceRange.addEventListener("input", e => {
  maxPrice.value = e.target.value;
  maxValue.textContent = `$${e.target.value}`;
});