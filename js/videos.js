document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".btn-micro");
  const videoModal = document.getElementById("videoModal");
  const closeVideo = document.getElementById("closeVideo");
  const videoPlayer = document.getElementById("videoPlayer");

  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      const videoSrc = btn.getAttribute("data-video");
      videoPlayer.src = videoSrc;
      videoModal.style.display = "flex";
    });
  });

  closeVideo.addEventListener("click", () => {
    videoModal.style.display = "none";
    videoPlayer.pause();
    videoPlayer.src = "";
  });

  window.addEventListener("click", (e) => {
    if (e.target === videoModal) {
      videoModal.style.display = "none";
      videoPlayer.pause();
      videoPlayer.src = "";
    }
  });
});
