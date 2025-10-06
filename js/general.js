
  const toggle = document.querySelector(".menu-toggle");
  const navMenu = document.querySelector(".nav ul");

  toggle.addEventListener("click", () => {
    toggle.classList.toggle("active");
    navMenu.classList.toggle("show");
  });
