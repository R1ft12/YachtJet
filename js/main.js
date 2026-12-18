const menu = document.querySelector(".mobile-menu");
const openMenuBtn = document.querySelector("[data-menu-open]");
const closeMenuBtn = document.querySelector("[data-menu-close]");

openMenuBtn.addEventListener("click", () => menu.showModal());
closeMenuBtn.addEventListener("click", () => menu.close());

menu.addEventListener("click", (event) => {
  if (event.target.closest("a[href^='#']")) {
    menu.close();
  }
});

// The menu button is hidden from 768px up, so the menu must not stay open there
window.matchMedia("(min-width: 768px)").addEventListener("change", (event) => {
  if (event.matches) {
    menu.close();
  }
});

const form = document.querySelector(".booking-form");
const formStatus = document.querySelector(".form-status");

// Portfolio demo: there is no backend, so the data is not sent anywhere
form.addEventListener("submit", (event) => {
  event.preventDefault();
  form.reset();
  formStatus.textContent = "Thank you! Your request has been received.";
});

form.addEventListener("input", () => {
  formStatus.textContent = "";
});
