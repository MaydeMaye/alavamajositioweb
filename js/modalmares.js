/* mares-modal.js
   Este script abre la imagen en modal cuando el usuario hace click
   Asegúrate de incluir <script src="js/mares-modal.js" defer></script> en el HTML
*/
document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('imgModal');
  const modalImg = document.getElementById('modalImg');
  const closeBtn = document.querySelector('#imgModal .close');
  const images = document.querySelectorAll('.mares-img');

  // Verificamos que existan elementos
  if (!modal || !modalImg || !closeBtn) {
    console.warn('Elementos del modal no encontrados en la página MARES.');
    return;
  }

  function openModal(src, alt) {
    modalImg.src = src;
    modalImg.alt = alt || '';
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; // evita scroll cuando está abierto
  }

  function closeModal() {
    modal.classList.remove('open');
    modalImg.src = '';
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = ''; // restaura scroll
  }

  // Click en cada imagen
  images.forEach(img => {
    img.addEventListener('click', () => {
      // Si quieres usar una imagen de mayor resolución, añade data-large="img/large1.jpg" en la etiqueta <img>
      const large = img.dataset.large || img.src;
      openModal(large, img.alt);
    });
  });

  // Cerrar con el botón X
  closeBtn.addEventListener('click', closeModal);

  // Cerrar dando click fuera de la imagen (en el overlay)
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  // Cerrar con la tecla Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeModal();
    }
  });
});
