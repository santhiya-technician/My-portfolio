/**
 * Certifications & Courses Module
 * - STRICTLY VERIFIED CERTIFICATES ONLY (No placeholders / No invented certificates)
 * - Exact Credly Verification URLs & Verified Completion Modals
 * - Filter Tabs & Dynamic Counter
 */

(function () {
  'use strict';

  // 100% VERIFIED CERTIFICATIONS ONLY
  const verifiedCertificates = [
    {
      id: "cert-ai-mastery",
      title: "AI Tools Mastery Workshop",
      issuer: "AI Tools Mastery",
      recipient: "Santhiya A",
      date: "06 May 2026",
      category: "ai-tools",
      categoryLabel: "AI & Tools",
      icon: "cpu",
      type: "workshop",
      skills: [
        "AI tools",
        "Workflow automation",
        "Prompt engineering",
        "Use-case demonstrations",
        "ChatGPT",
        "Gamma AI",
        "AI productivity tools"
      ],
      description: "Comprehensive workshop covering modern LLM workflows, automated generative pipelines, prompt engineering patterns, and practical AI productivity tooling.",
      credentialUrl: null // Opens verified certificate modal
    },
    {
      id: "cert-ibm-lifelong",
      title: "Lifelong Professional Skills",
      issuer: "IBM SkillsBuild",
      recipient: "Santhiya A",
      date: "09 July 2026",
      category: "professional",
      categoryLabel: "Professional Skills",
      icon: "award",
      type: "credly",
      skills: [
        "Professional Development",
        "Critical Thinking",
        "Workplace Collaboration",
        "Continuous Learning",
        "Communication"
      ],
      description: "Official credential issued by IBM SkillsBuild validating foundational professional competencies, agile collaboration, and continuous workplace skill adaptation.",
      credentialUrl: "https://www.credly.com/go/OGK9fbBc" // Exact Credly URL
    },
    {
      id: "cert-ibm-ai-foundations",
      title: "AI Fundamentals: Foundations for Understanding AI",
      issuer: "IBM SkillsBuild",
      recipient: "Santhiya A",
      date: "08 July 2026",
      category: "ai-tools",
      categoryLabel: "AI & ML",
      icon: "cpu",
      type: "credly",
      skills: [
        "Artificial Intelligence",
        "Machine Learning Concepts",
        "Neural Networks",
        "Ethics in AI",
        "Computer Vision & NLP"
      ],
      description: "Official credential issued by IBM SkillsBuild validating core principles of Artificial Intelligence, cognitive systems architecture, and ethical AI deployment.",
      credentialUrl: "https://www.credly.com/go/8eNHEQRe" // Exact Credly URL
    },
    {
      id: "cert-novitech-fullstack",
      title: "30 Days MasterClass in Full Stack Development",
      issuer: "NoviTech R&D Private Limited",
      recipient: "Santhiya A",
      date: "28 July 2026",
      category: "web-dev",
      categoryLabel: "Web Development",
      icon: "globe",
      type: "workshop",
      certId: "NT_B23FSDEE187",
      duration: "June 24th to July 28th 2026",
      skills: [
        "Full Stack Web Development",
        "HTML5 & CSS3",
        "JavaScript ES6+",
        "Backend Architecture",
        "API Integration",
        "Responsive UI"
      ],
      description: "Intensive 30-day masterclass covering full stack web architecture, DOM manipulation, responsive layouts, asynchronous data fetching, and end-to-end web deployment (Cert ID: NT_B23FSDEE187).",
      credentialUrl: null // Opens verified certificate modal
    }
  ];

  // DOM Elements
  const certGrid = document.getElementById('cert-grid');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const counterDisplay = document.getElementById('courses-counter-val');
  const modalOverlay = document.getElementById('cert-modal-overlay');
  const modalClose = document.getElementById('cert-modal-close');
  const modalTitle = document.getElementById('modal-cert-title');
  const modalIssuer = document.getElementById('modal-cert-issuer');
  const modalDate = document.getElementById('modal-cert-date');
  const modalSkills = document.getElementById('modal-cert-skills');
  const modalDesc = document.getElementById('modal-cert-desc');
  const modalActionBtn = document.getElementById('modal-cert-action-btn');

  // SVG Icons
  function getIconSvg(type) {
    switch (type) {
      case 'cpu':
        return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect><rect x="9" y="9" width="6" height="6"></rect><line x1="9" y1="1" x2="9" y2="4"></line><line x1="15" y1="1" x2="15" y2="4"></line><line x1="9" y1="20" x2="9" y2="23"></line><line x1="15" y1="20" x2="15" y2="23"></line><line x1="20" y1="9" x2="23" y2="9"></line><line x1="20" y1="14" x2="23" y2="14"></line><line x1="1" y1="9" x2="4" y2="9"></line><line x1="1" y1="14" x2="4" y2="14"></line></svg>`;
      case 'globe':
        return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>`;
      default:
        return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline></svg>`;
    }
  }

  // Update Dynamic Counter
  function renderCounter() {
    if (counterDisplay) {
      counterDisplay.textContent = `${verifiedCertificates.length} VERIFIED CERTIFICATIONS`;
    }
  }

  // Render Cards
  function renderCertificates(filter = 'all') {
    if (!certGrid) return;

    const filtered = filter === 'all'
      ? verifiedCertificates
      : verifiedCertificates.filter(item => item.category === filter);

    certGrid.innerHTML = filtered.map(cert => {
      const isCredly = cert.type === 'credly' && cert.credentialUrl;
      const buttonLabel = isCredly ? 'VIEW CREDENTIAL' : 'VIEW CERTIFICATE';

      return `
        <div class="cert-card" data-category="${cert.category}">
          <div class="cert-card-header">
            <div class="cert-icon-box">
              ${getIconSvg(cert.icon)}
            </div>
            <span class="cert-category-badge">${cert.categoryLabel}</span>
          </div>

          <div class="cert-info">
            <h4 class="cert-name">${cert.title}</h4>
            <span class="cert-issuer">${cert.issuer}</span>
            <span class="cert-date">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
              Issued: ${cert.date}
            </span>
          </div>

          <div class="cert-skills">
            <span class="cert-skills-label">Skills &amp; Topics:</span>
            <div class="cert-skill-tags">
              ${cert.skills.slice(0, 4).map(s => `<span class="cert-skill-tag">${s}</span>`).join('')}
              ${cert.skills.length > 4 ? `<span class="cert-skill-tag">+${cert.skills.length - 4} more</span>` : ''}
            </div>
          </div>

          ${
            isCredly
              ? `<a href="${cert.credentialUrl}" target="_blank" rel="noopener noreferrer" class="cert-btn" aria-label="Verify ${cert.title} on Credly">
                   <span>${buttonLabel}</span>
                   <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                 </a>`
              : `<button type="button" class="cert-btn view-cert-modal-btn" data-cert-id="${cert.id}">
                   <span>${buttonLabel}</span>
                   <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 14 14"></polyline></svg>
                 </button>`
          }
        </div>
      `;
    }).join('');

    // Attach click handlers to modal trigger buttons
    certGrid.querySelectorAll('.view-cert-modal-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        openModal(btn.dataset.certId);
      });
    });
  }

  // Open Modal
  function openModal(id) {
    const cert = verifiedCertificates.find(c => c.id === id);
    if (!cert || !modalOverlay) return;

    if (modalTitle) modalTitle.textContent = cert.title;
    if (modalIssuer) modalIssuer.textContent = `Issuing Organization: ${cert.issuer}`;
    if (modalDate) modalDate.textContent = `Recipient: ${cert.recipient} • Date: ${cert.date}${cert.certId ? ` • ID: ${cert.certId}` : ''}`;
    if (modalDesc) modalDesc.textContent = cert.description;

    if (modalSkills) {
      modalSkills.innerHTML = cert.skills.map(s => `<span class="cert-skill-tag">${s}</span>`).join('');
    }

    if (modalActionBtn) {
      if (cert.credentialUrl) {
        modalActionBtn.href = cert.credentialUrl;
        modalActionBtn.style.display = 'inline-flex';
        modalActionBtn.innerHTML = `<span>Verify on Credly</span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>`;
      } else {
        modalActionBtn.href = '#';
        modalActionBtn.style.display = 'none';
      }
    }

    modalOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!modalOverlay) return;
    modalOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  // Filtering Event
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderCertificates(btn.dataset.filter);
    });
  });

  // Modal events
  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeModal();
    });
  }
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay && modalOverlay.classList.contains('open')) {
      closeModal();
    }
  });

  // Learning Journey Viewport Stepper
  function initLearningJourneyObserver() {
    const journeySection = document.querySelector('.learning-journey-wrapper');
    const steps = document.querySelectorAll('.journey-step');
    if (!journeySection || !steps.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          steps.forEach((step, index) => {
            setTimeout(() => {
              step.classList.add('active');
            }, index * 200);
          });
          observer.unobserve(journeySection);
        }
      });
    }, { threshold: 0.25 });

    observer.observe(journeySection);
  }

  // Init
  document.addEventListener('DOMContentLoaded', () => {
    renderCounter();
    renderCertificates('all');
    initLearningJourneyObserver();
  });
})();
