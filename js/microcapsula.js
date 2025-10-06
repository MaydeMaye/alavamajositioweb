// microcapsula.js
document.addEventListener('DOMContentLoaded', () => {

  // ---------- VIDEO MODAL ----------
  const videoButtons = document.querySelectorAll('.btn-micro');
  const videoModal = document.getElementById('videoModal');
  const closeVideoBtn = document.getElementById('closeVideo');
  const videoPlayer = document.getElementById('videoPlayer');

  function openVideo(src){
    if(!videoModal || !videoPlayer) return;
    videoPlayer.src = src;
    videoPlayer.currentTime = 0;
    videoModal.classList.add('open');
    videoModal.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden'; // evita scroll en background
    videoPlayer.play().catch(()=>{ /* autoplay puede bloquearse, pero está listo */ });
  }

  function closeVideo(){
    if(!videoModal || !videoPlayer) return;
    videoModal.classList.remove('open');
    videoModal.setAttribute('aria-hidden','true');
    videoPlayer.pause();
    videoPlayer.src = '';
    document.body.style.overflow = ''; // restaura scroll
  }

  videoButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const src = btn.dataset.video;
      if(src) openVideo(src);
    });
  });

  if(closeVideoBtn){
    closeVideoBtn.addEventListener('click', closeVideo);
  }

  // Cerrar si se clickea fuera de la caja
  window.addEventListener('click', (e) => {
    if(e.target === videoModal) closeVideo();
  });

  // ESC -> cerrar video o quiz
  document.addEventListener('keydown', (e) => {
    if(e.key === 'Escape') {
      if(videoModal && videoModal.classList.contains('open')) closeVideo();
      if(quizModal && quizModal.classList.contains('open')) closeQuizFully();
    }
  });

  // ---------- QUIZ MODAL ----------
  const openQuiz = document.getElementById('openQuiz');
  const quizModal = document.getElementById('quizModal');
  const closeQuiz = document.getElementById('closeQuiz');
  const submitQuiz = document.getElementById('submitQuiz');
  const resultado = document.getElementById('resultado');
  const quizActions = document.getElementById('quizActions');
  const retryQuiz = document.getElementById('retryQuiz');
  const exitQuiz = document.getElementById('exitQuiz');

  function openQuizModal(){
    if(!quizModal) return;
    quizModal.classList.add('open');
    quizModal.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';
    // llevar foco al primer input
    const firstInput = quizModal.querySelector('input[type="radio"]');
    if(firstInput) firstInput.focus();
  }

  function closeQuizFully(){
    if(!quizModal) return;
    quizModal.classList.remove('open');
    quizModal.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
    resetQuiz();
  }

  function resetQuiz(){
    const form = document.getElementById('quizForm');
    if(form) form.reset();
    if(resultado) { resultado.innerHTML = ''; resultado.style.display = 'none'; }
    if(quizActions) quizActions.style.display = 'none';
    if(submitQuiz) submitQuiz.style.display = 'inline-block';
  }

  if(openQuiz) openQuiz.addEventListener('click', openQuizModal);
  if(closeQuiz) closeQuiz.addEventListener('click', closeQuizFully);
  // cerrar si clic en overlay
  if(quizModal) quizModal.addEventListener('click', (e) => {
    if(e.target === quizModal) closeQuizFully();
  });

  if(exitQuiz) exitQuiz.addEventListener('click', closeQuizFully);
  if(retryQuiz) retryQuiz.addEventListener('click', resetQuiz);

  // Envío del quiz
  if(submitQuiz) {
    submitQuiz.addEventListener('click', () => {
      const correctas = { q1:'b', q2:'d', q3:'d', q4:'b', q5:'c', q6:'b' };
      let total = Object.keys(correctas).length;
      let score = 0;
      for(let p in correctas){
        const resp = document.querySelector(`input[name="${p}"]:checked`);
        if(resp && resp.value === correctas[p]) score++;
      }

      let mensaje = '';
      if(score >= 5) mensaje = '🌟 ¡Eres un experto en residuos sólidos!';
      else if(score >= 3) mensaje = '👍 ¡Estás en el camino correcto!';
      else mensaje = '📚 ¡No te preocupes, puedes aprender más!';

      if(resultado) {
        resultado.innerHTML = `<h3>Tu puntaje: ${score} / ${total}</h3><p>${mensaje}</p>`;
        resultado.style.display = 'block';
      }
      if(quizActions) quizActions.style.display = 'flex';
      if(submitQuiz) submitQuiz.style.display = 'none';
    });
  }

});
