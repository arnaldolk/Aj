/* ===============================
   NAVBAR - efeito ao rolar
================================ */
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 80) {
    navbar.style.background = 'rgba(0,0,0,0.95)';
  } else {
    navbar.style.background =
      'linear-gradient(to bottom, rgba(0,0,0,.9), rgba(0,0,0,.6))';
  }
});

/* ===============================
   ANIMAÇÃO AO SCROLL
================================ */
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll('.row, .hero-content').forEach(el => {
  el.classList.add('hidden');
  observer.observe(el);
});

/* ===============================
   SCROLL SUAVE NAV
==*/
document.querySelectorAll('.navbar a').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

/* 
   EFEITO HOVER CARD (micro UX) */
document.querySelectorAll('.poster').forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.transform = 'scale(1.22)';
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'scale(1)';
  });
});
