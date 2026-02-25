let nameRegex = /^[a-zA-Z ]{3,20}$/;
let emailRegex = /^\S+@\S+\.\S+$/;
let passRegex = /^[0-9]{4,10}$/;

let user = { name: "", email: "", password: "" };

let userProxy = new Proxy(user, {
  set(target, prop, value) {
    if (prop === "name" && !nameRegex.test(value)) return false;
    if (prop === "email" && !emailRegex.test(value)) return false;
    if (prop === "password" && !passRegex.test(value)) return false;
    target[prop] = value;
    return true;
  }
});
window.register = function () {
  const nameVal = document.getElementById("name").value.trim();
  const emailVal = document.getElementById("email").value.trim();
  const passwordVal = document.getElementById("password").value;
  const confirmPass = document.getElementById("confirmPassword").value;

  if (passwordVal !== confirmPass) {
    alert("Password mismatch");
    return;
  }

  if (
    !nameRegex.test(nameVal) ||
    !emailRegex.test(emailVal) ||
    !passRegex.test(passwordVal)
  ) {
    alert("Invalid data");
    return;
  }

  const newUser = {
    name: nameVal,
    email: emailVal,
    password: passwordVal
  };

  localStorage.setItem("user", JSON.stringify(newUser));
  location.href = "index.html";
};

window.login = function () {
  const saved = JSON.parse(localStorage.getItem("user"));

  if (
    !saved ||
    saved.email !== loginEmail.value.trim() ||
    saved.password !== loginPass.value
  ) {
    alert("User not found");
    return;
  }


  localStorage.setItem("currentUser", JSON.stringify(saved));

  location.href = "index.html";
};