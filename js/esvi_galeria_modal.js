/* esvi-modal.js */
document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('esviModal');
  const modalImg = document.getElementById('esviModalImg');
  const caption = document.getElementById('captionEsvi');
  const closeBtn = document.querySelector('.close-esvi');
  const images = document.querySelectorAll('.esvi-img');

  if (!modal || !modalImg || !closeBtn) {
    console.warn('Elementos del modal de ESVI no encontrados.');
    return;
  }

  function openModal(src, alt) {
    modalImg.src = src;
    modalImg.alt = alt || '';
    caption.textContent = alt || '';
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('open');
    modalImg.src = '';
    caption.textContent = '';
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  images.forEach(img => {
    img.addEventListener('click', () => {
      const large = img.dataset.large || img.src;
      openModal(large, img.alt);
    });
  });

  closeBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeModal();
    }
  });
});
