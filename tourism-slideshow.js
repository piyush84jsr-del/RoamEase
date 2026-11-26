(() => {
  'use strict';
  const init = () => {
    const root = document.querySelector('.roamease-slideshow');
    if (!root || root.dataset.initialized === 'true') return;
    root.dataset.initialized = 'true';

    const slides = Array.from(root.querySelectorAll('.destination-slide'));
    const dots = Array.from(root.querySelectorAll('[data-slide-to]'));
    const prev = root.querySelector('[data-slide-prev]');
    const next = root.querySelector('[data-slide-next]');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!slides.length || slides.length !== dots.length) return;

    let current = 0;
    let timer = null;
    let paused = false;
    const interval = 5000;

    const showSlide = (index, restart = true) => {
      current = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => {
        const active = i === current;
        slide.classList.toggle('is-active', active);
        slide.setAttribute('aria-hidden', String(!active));
        const image = slide.querySelector('img');
        if (image && active && image.loading === 'lazy') image.loading = 'eager';
      });
      dots.forEach((dot, i) => {
        const active = i === current;
        dot.classList.toggle('is-active', active);
        if (active) dot.setAttribute('aria-current', 'true');
        else dot.removeAttribute('aria-current');
      });
      if (restart) resetTimer();
    };

    const stopTimer = () => {
      if (timer) window.clearInterval(timer);
      timer = null;
    };
    const startTimer = () => {
      stopTimer();
      if (paused || reduceMotion.matches || document.hidden) return;
      timer = window.setInterval(() => showSlide(current + 1, false), interval);
    };
    const resetTimer = () => startTimer();

    dots.forEach((dot) => dot.addEventListener('click', () => {
      const index = Number(dot.dataset.slideTo);
      if (Number.isInteger(index)) showSlide(index);
    }));
    prev?.addEventListener('click', () => showSlide(current - 1));
    next?.addEventListener('click', () => showSlide(current + 1));

    root.addEventListener('mouseenter', () => { paused = true; stopTimer(); });
    root.addEventListener('mouseleave', () => { paused = false; startTimer(); });
    root.addEventListener('focusin', () => { paused = true; stopTimer(); });
    root.addEventListener('focusout', (event) => {
      if (!root.contains(event.relatedTarget)) { paused = false; startTimer(); }
    });
    document.addEventListener('visibilitychange', startTimer);
    reduceMotion.addEventListener?.('change', startTimer);

    root.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight') { event.preventDefault(); showSlide(current + 1); }
      if (event.key === 'ArrowLeft') { event.preventDefault(); showSlide(current - 1); }
    });

    showSlide(0, false);
    startTimer();
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
