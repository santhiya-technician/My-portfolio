/**
 * "About Santhiya" Personal Quote Carousel
 * Personal portfolio statements (not attributed to famous figures)
 */

(function () {
  'use strict';

  const quotesData = [
    "I don't just want to learn technology — I want to turn what I learn into something useful.",
    "Every project I build is another step toward the engineer I want to become.",
    "Curiosity starts the journey. Consistency builds the skill.",
    "Learn. Build. Break. Solve. Improve. Repeat.",
    "I see every problem as an opportunity to discover a better solution.",
    "The journey is still being written."
  ];

  let currentIndex = 0;
  let autoPlayTimer = null;
  const AUTO_INTERVAL = 5500;

  const quotesContainer = document.getElementById('quotes-container');
  const quoteDotsContainer = document.getElementById('quote-dots');
  const prevBtn = document.getElementById('quote-prev-btn');
  const nextBtn = document.getElementById('quote-next-btn');
  const wrapper = document.querySelector('.quote-carousel-wrapper');

  function initCarousel() {
    if (!quotesContainer || !quoteDotsContainer) return;

    // Render quotes
    quotesContainer.innerHTML = quotesData.map((quote, idx) => `
      <div class="quote-slide ${idx === 0 ? 'active' : ''}" data-index="${idx}">
        <p class="quote-text">"${quote}"</p>
        <div class="quote-author">
          <span>— Santhiya A</span>
        </div>
      </div>
    `).join('');

    // Render dots
    quoteDotsContainer.innerHTML = quotesData.map((_, idx) => `
      <button class="quote-dot ${idx === 0 ? 'active' : ''}" data-index="${idx}" aria-label="Go to statement ${idx + 1}"></button>
    `).join('');

    // Bind dot clicks
    const dots = quoteDotsContainer.querySelectorAll('.quote-dot');
    dots.forEach((dot) => {
      dot.addEventListener('click', (e) => {
        const targetIndex = parseInt(e.target.dataset.index, 10);
        goToSlide(targetIndex);
        resetAutoPlay();
      });
    });

    // Navigation buttons
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        goToSlide(currentIndex - 1 < 0 ? quotesData.length - 1 : currentIndex - 1);
        resetAutoPlay();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        goToSlide((currentIndex + 1) % quotesData.length);
        resetAutoPlay();
      });
    }

    // Pause on hover
    if (wrapper) {
      wrapper.addEventListener('mouseenter', () => clearInterval(autoPlayTimer));
      wrapper.addEventListener('mouseleave', () => startAutoPlay());
    }

    startAutoPlay();
  }

  function goToSlide(index) {
    const slides = document.querySelectorAll('.quote-slide');
    const dots = document.querySelectorAll('.quote-dot');

    if (!slides.length || !dots.length) return;

    slides[currentIndex].classList.remove('active');
    dots[currentIndex].classList.remove('active');

    currentIndex = index;

    slides[currentIndex].classList.add('active');
    dots[currentIndex].classList.add('active');
  }

  function startAutoPlay() {
    clearInterval(autoPlayTimer);
    autoPlayTimer = setInterval(() => {
      goToSlide((currentIndex + 1) % quotesData.length);
    }, AUTO_INTERVAL);
  }

  function resetAutoPlay() {
    clearInterval(autoPlayTimer);
    startAutoPlay();
  }

  document.addEventListener('DOMContentLoaded', initCarousel);
})();
