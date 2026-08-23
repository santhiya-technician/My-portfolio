/**
 * Main Application Orchestrator
 * - Desktop Cursor Glow & Smooth Interactions
 * - Back to Top Button
 * - Resume Viewer Modal Controller
 * - Mobile Navigation Toggle & ScrollSpy
 * - Intersection Observers for Staggered Animations
 * - Contact Form & Copy Email Helper (sandhiya8333@gmail.com)
 */

(function () {
  'use strict';

  // 1. Desktop Cursor Glow
  const cursorGlow = document.getElementById('cursor-glow');
  if (cursorGlow && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.addEventListener('mousemove', (e) => {
      cursorGlow.style.left = e.clientX + 'px';
      cursorGlow.style.top = e.clientY + 'px';
      cursorGlow.style.opacity = '1';
    });

    document.addEventListener('mouseleave', () => {
      cursorGlow.style.opacity = '0';
    });
  }

  // 2. Navbar Scroll Effect & Mobile Menu
  const navbar = document.querySelector('.navbar');
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');
  const navItems = document.querySelectorAll('.nav-link');
  const backToTopBtn = document.getElementById('back-to-top-btn');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    if (scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    if (backToTopBtn) {
      if (scrollY > 450) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    }
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      const isOpen = navLinks.classList.contains('open');
      mobileMenuBtn.setAttribute('aria-expanded', isOpen);
    });

    navItems.forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
      });
    });
  }

  // 3. ScrollSpy Navigation Highlighting
  const sections = document.querySelectorAll('section[id]');
  function highlightNavOnScroll() {
    const scrollY = window.pageYOffset;

    sections.forEach((current) => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 130;
      const sectionId = current.getAttribute('id');
      const navTarget = document.querySelector(`.nav-links a[href*='${sectionId}']`);

      if (navTarget) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          navTarget.classList.add('active');
        } else {
          navTarget.classList.remove('active');
        }
      }
    });
  }

  window.addEventListener('scroll', highlightNavOnScroll);

  // 4. "What Drives Me?" Staggered Animation Observer
  const whatDrivesMeCard = document.querySelector('.what-drives-me-card');
  if (whatDrivesMeCard) {
    const driverObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          whatDrivesMeCard.classList.add('in-view');
          driverObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.25 });

    driverObserver.observe(whatDrivesMeCard);
  }

  // 5. Resume Viewer Modal Handlers
  const resumeModalOverlay = document.getElementById('resume-modal-overlay');
  const resumeModalClose = document.getElementById('resume-modal-close');
  const resumeTriggerBtns = document.querySelectorAll('.open-resume-modal-btn');

  if (resumeModalOverlay) {
    resumeTriggerBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        resumeModalOverlay.classList.add('open');
        document.body.style.overflow = 'hidden';
      });
    });

    function closeResumeModal() {
      resumeModalOverlay.classList.remove('open');
      document.body.style.overflow = '';
    }

    if (resumeModalClose) resumeModalClose.addEventListener('click', closeResumeModal);
    resumeModalOverlay.addEventListener('click', (e) => {
      if (e.target === resumeModalOverlay) closeResumeModal();
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && resumeModalOverlay.classList.contains('open')) {
        closeResumeModal();
      }
    });
  }

  // 6. Contact Form Simulation
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;

      submitBtn.disabled = true;
      submitBtn.innerHTML = `<span>Transmitting Message...</span>`;

      setTimeout(() => {
        submitBtn.innerHTML = `<span>Message Sent Successfully!</span>`;
        submitBtn.style.background = '#10b981';
        submitBtn.style.borderColor = '#10b981';
        contactForm.reset();

        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalText;
          submitBtn.style.background = '';
          submitBtn.style.borderColor = '';
        }, 3200);
      }, 1100);
    });
  }

  // 7. Copy Email Helper (sandhiya8333@gmail.com)
  const copyEmailBtn = document.getElementById('copy-email-btn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => {
      const email = copyEmailBtn.dataset.email || 'sandhiya8333@gmail.com';
      navigator.clipboard.writeText(email).then(() => {
        const originalText = copyEmailBtn.innerHTML;
        copyEmailBtn.innerHTML = `<span>Copied!</span>`;
        copyEmailBtn.style.borderColor = '#00f2fe';
        copyEmailBtn.style.color = '#00f2fe';

        setTimeout(() => {
          copyEmailBtn.innerHTML = originalText;
          copyEmailBtn.style.borderColor = '';
          copyEmailBtn.style.color = '';
        }, 2000);
      });
    });
  }
})();
