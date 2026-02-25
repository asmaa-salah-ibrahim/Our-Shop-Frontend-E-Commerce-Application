
export function renderNavbar() {
  const cartCount = JSON.parse(localStorage.getItem("cart"))?.length || 0;
document.addEventListener("click", e => {
  if (e.target.id === "logoutBtn") {
     localStorage.removeItem("currentUser");
    localStorage.removeItem("cart");
    location.href = "login.html";
  }
});
  return `
  <nav class="navbar navbar-expand-lg navbar-dark custom-navbar fixed-top">
    <div class="container">
      <a class="navbar-brand fw-bold" href="index.html">Our Shop</a>

      <button class="navbar-toggler" type="button"
              data-bs-toggle="collapse" data-bs-target="#mainNav">
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse" id="mainNav">
        <ul class="navbar-nav ms-auto align-items-center gap-3">
              <li class="nav-item">
           <a class="nav-link" href="index.html">Home</a>
        </li>
          <li class="nav-item">
            <a class="nav-link" href="products.html">Products</a>
          </li>
<li class="nav-item">
  <a class="nav-link" href="contact.html">Contact</a>
</li>
          <li class="nav-item position-relative">
            <a class="nav-link" href="cart.html">
              Cart 🛒
            
            </a>
          </li>

          <li class="nav-item">
            <button id="logoutBtn"  class="btn btn-outline-light btn-sm">
              Logout
            </button>
          </li>
        </ul>
      </div>
    </div>
  </nav>
  `;
}