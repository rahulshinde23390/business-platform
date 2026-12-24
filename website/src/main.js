import './components/site-header.js';
import './components/site-footer.js';
import './components/cta-banner.js';
import './components/enquiry-form.js';
import './components/pulse-preview.js';
import './components/faq-accordion.js';
import './components/motion-scenes.js';

// Smooth scroll-reveal for cards and section headers
document.addEventListener('DOMContentLoaded', () => {
  const targets = document.querySelectorAll('.card, .solution-block, .section-header');
  if (!targets.length || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
  );

  targets.forEach((el, index) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${Math.min((index % 3) * 60, 120)}ms`;
    observer.observe(el);
  });
});
