window.showProduct = product => {
  localStorage.setItem("currentProduct", JSON.stringify(product));
  window.location.href = "product.html";
};