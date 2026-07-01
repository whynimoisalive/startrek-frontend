/* ============================================
   StarTrek — Landing Page Interactions
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ---- Navbar scroll effect ----
  const nav = document.querySelector('.nav');
  if (nav) {
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 50);
    });
  }

  // ---- Scroll reveal ----
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

  revealElements.forEach(el => revealObserver.observe(el));

  // ---- Animated counters ----
  const counterElements = document.querySelectorAll('[data-count]');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counterElements.forEach(el => counterObserver.observe(el));

  function animateCounter(el) {
    const target = parseInt(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const prefix = el.dataset.prefix || '';
    const duration = 2000;
    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      el.textContent = prefix + current.toLocaleString() + suffix;
      if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
  }

  // ---- Pipeline horizontal scroll hint ----
  const pipelineTrack = document.querySelector('.pipeline-track');
  if (pipelineTrack) {
    // Auto-scroll hint
    let scrolled = false;
    const scrollHint = () => {
      if (!scrolled && pipelineTrack.scrollWidth > pipelineTrack.clientWidth) {
        pipelineTrack.scrollTo({ left: 80, behavior: 'smooth' });
        setTimeout(() => {
          pipelineTrack.scrollTo({ left: 0, behavior: 'smooth' });
        }, 400);
        scrolled = true;
      }
    };

    const pipelineObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        setTimeout(scrollHint, 600);
        pipelineObserver.unobserve(pipelineTrack);
      }
    }, { threshold: 0.3 });

    pipelineObserver.observe(pipelineTrack);
  }

  // ---- Smooth scroll for nav links ----
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ---- Mobile menu toggle ----
  const mobileToggle = document.querySelector('.nav-mobile-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
    });
  }

  // ---- Tilt effect on hero stats ----
  document.querySelectorAll('.hero-stat').forEach(stat => {
    stat.addEventListener('mousemove', (e) => {
      const rect = stat.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      stat.style.transform = `perspective(500px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
    });
    stat.addEventListener('mouseleave', () => {
      stat.style.transform = '';
    });
  });

  // ---- Typewriter effect for hero subtitle ----
  // (disabled by default — enable if needed)

  console.log('🛰️ StarTrek Landing — initialized');
});
