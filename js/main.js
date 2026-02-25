import { fetchProducts } from "./api.js";
import { renderProducts } from "./products.js";
import "./slider.js";

let allProducts = [];

(async function () {
  allProducts = await fetchProducts();

 
  renderProducts(allProducts);

  const range = document.getElementById("priceRange");
  const priceValue = document.getElementById("priceValue");

 
  priceValue.innerText = "$" + range.value;

  range.oninput = () => {
    priceValue.innerText = "$" + range.value;

    const filtered = allProducts.filter(
      p => p.price <= Number(range.value)
    );

    renderProducts(filtered);
  };
})();