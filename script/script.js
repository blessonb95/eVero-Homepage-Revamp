const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

const revealEls = document.querySelectorAll(".reveal");
if (prefersReducedMotion) {
  revealEls.forEach((el) => el.classList.add("visible"));
} else {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );

  revealEls.forEach((el) => revealObserver.observe(el));
}

const metricsCard = document.getElementById("metrics-card");
if (metricsCard) {
  let statsAnimated = false;
  const statsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !statsAnimated) {
          statsAnimated = true;
          document.querySelectorAll(".counter").forEach((el) => {
            const target = parseInt(el.dataset.target, 10);
            if (prefersReducedMotion) {
              el.textContent = target.toLocaleString();
              return;
            }
            const duration = 1400;
            const start = performance.now();

            function tick(now) {
              const progress = Math.min((now - start) / duration, 1);
              const eased = 1 - Math.pow(1 - progress, 3);
              el.textContent = Math.floor(eased * target).toLocaleString();
              if (progress < 1) {
                requestAnimationFrame(tick);
              } else {
                el.textContent = target.toLocaleString();
              }
            }
            requestAnimationFrame(tick);
          });
          statsObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 },
  );

  statsObserver.observe(metricsCard);
}



