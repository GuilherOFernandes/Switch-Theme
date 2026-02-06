const button = document.querySelector("#toggle-theme");

button.addEventListener("change", () => {
  document.body.classList.toggle("dark-mode");
});
