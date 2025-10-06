document.addEventListener("DOMContentLoaded", () => {
  const poemas = document.querySelectorAll(".poema");
  const prevBtn = document.getElementById("prevPoema");
  const nextBtn = document.getElementById("nextPoema");
  let index = 0;

  function showPoema(i) {
    poemas.forEach((poema, idx) => {
      poema.classList.toggle("active", idx === i);
    });
  }

  prevBtn.addEventListener("click", () => {
    index = (index - 1 + poemas.length) % poemas.length;
    showPoema(index);
  });

  nextBtn.addEventListener("click", () => {
    index = (index + 1) % poemas.length;
    showPoema(index);
  });

  // Mostrar el primero al cargar
  showPoema(index);
});
