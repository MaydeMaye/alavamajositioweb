
  const fadersUp = document.querySelectorAll(".fade-up");

  const appearOptions = { threshold: 0.2 };

  const appearOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("show");
      observer.unobserve(entry.target);
    });
  }, appearOptions);

  fadersUp.forEach(fader => appearOnScroll.observe(fader));
