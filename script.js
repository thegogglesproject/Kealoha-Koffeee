const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
}));
const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".menu-card");
const extras = document.querySelector(".extras-bar");
filters.forEach(button => button.addEventListener("click", () => {
  filters.forEach(item => item.classList.toggle("active", item === button));
  const category = button.dataset.filter;
  cards.forEach(card => card.classList.toggle("hidden", category !== "all" && card.dataset.category !== category));
  extras.classList.toggle("hidden", category !== "all" && category !== "extras");
}));
