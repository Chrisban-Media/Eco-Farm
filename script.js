const hamburgerIcon = document.querySelector(".hamburger-icon");
const headerMenu = document.querySelector(".header-menu");

hamburgerIcon.addEventListener("click", () => {
  headerMenu.classList.toggle("active");
});
