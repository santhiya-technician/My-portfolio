/**
 * Hero Visual & Typewriter Tagline Controller
 * Interactive 3D Developer Command Center & Dynamic Role Rotator
 */

(function () {
  'use strict';

  // 1. Typewriter Tagline Rotator
  const typewriterElement = document.getElementById('typewriter-text');
  const phrases = [
    'BUILD • LEARN • INNOVATE',
    'Problem Solver',
    'AI Enthusiast',
    'Web Developer',
    'Continuous Learner',
    'Future Software Engineer'
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typeSpeed = 90;

  function typeEffect() {
    if (!typewriterElement) return;

    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      typewriterElement.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
      typeSpeed = 45;
    } else {
      typewriterElement.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
      typeSpeed = 85;
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
      // Pause at full word
      typeSpeed = 1800;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typeSpeed = 400;
    }

    setTimeout(typeEffect, typeSpeed);
  }

  // 2. 3D Tilt Parallax on Developer Command Center
  const commandCenter = document.querySelector('.command-center');
  const heroVisualWrapper = document.querySelector('.hero-visual-wrapper');

  if (commandCenter && heroVisualWrapper) {
    heroVisualWrapper.addEventListener('mousemove', (e) => {
      const rect = heroVisualWrapper.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      const rotateX = (-y / rect.height) * 20;
      const rotateY = (x / rect.width) * 20;

      commandCenter.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    heroVisualWrapper.addEventListener('mouseleave', () => {
      commandCenter.style.transform = 'rotateX(0deg) rotateY(0deg)';
    });
  }

  // 3. Dynamic Tech Badge Click Effect
  const badges = document.querySelectorAll('.tech-badge');
  badges.forEach((badge) => {
    badge.addEventListener('click', () => {
      badge.style.transform = 'scale(1.35) translateZ(30px)';
      badge.style.borderColor = '#00f2fe';
      badge.style.boxShadow = '0 0 30px #00f2fe, inset 0 0 15px #00f2fe';

      setTimeout(() => {
        badge.style.transform = '';
        badge.style.boxShadow = '';
      }, 500);
    });
  });

  // Initialize
  document.addEventListener('DOMContentLoaded', () => {
    typeEffect();
  });
})();
