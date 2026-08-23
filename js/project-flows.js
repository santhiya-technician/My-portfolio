/**
 * Project Flows & Interactive Architecture Simulator
 * - Real-time telemetry simulation for AI, IoT, and Queue Data Structures
 * - Interactive Project Overview Modal (Strictly only verified/known details)
 */

(function () {
  'use strict';

  // 1. AI Flood Risk Telemetry Simulator
  function initFloodTelemetry() {
    const telemetryWater = document.getElementById('flood-telemetry-water');
    const telemetryRisk = document.getElementById('flood-telemetry-risk');

    if (!telemetryWater || !telemetryRisk) return;

    setInterval(() => {
      const waterLevel = (2.4 + Math.random() * 0.35).toFixed(2);
      const riskIndex = Math.floor(68 + Math.random() * 8);

      telemetryWater.textContent = `Water Level: ${waterLevel}m`;
      telemetryRisk.textContent = `Risk Index: ${riskIndex}%`;
    }, 2800);
  }

  // 2. Dynamic Pipeline Signal Cycle
  function initPipelinePulses() {
    const nodes = document.querySelectorAll('.pipeline-node');
    if (!nodes.length) return;

    let activeIndex = 0;
    setInterval(() => {
      nodes.forEach((node, idx) => {
        if (idx === activeIndex) {
          node.style.transform = 'scale(1.08)';
          const icon = node.querySelector('.node-icon');
          if (icon) icon.style.boxShadow = '0 0 15px #00f2fe';
        } else {
          node.style.transform = '';
          const icon = node.querySelector('.node-icon');
          if (icon) icon.style.boxShadow = '';
        }
      });
      activeIndex = (activeIndex + 1) % nodes.length;
    }, 1200);
  }

  // 3. IoT Distance & Garage Gate Status Cycling
  function initGarageIoT() {
    const distanceTag = document.getElementById('garage-telemetry-dist');
    const statusTag = document.getElementById('garage-telemetry-status');

    if (!distanceTag || !statusTag) return;

    const statusCycle = [
      { dist: '12 cm', status: 'Car Approaching (Opening)' },
      { dist: '8 cm', status: 'Vehicle In Zone (Hold Open)' },
      { dist: '45 cm', status: 'Path Clear (Closing)' },
      { dist: '120 cm', status: 'System Idle (Secured)' }
    ];

    let cycleIndex = 0;
    setInterval(() => {
      cycleIndex = (cycleIndex + 1) % statusCycle.length;
      distanceTag.textContent = `Echo: ${statusCycle[cycleIndex].dist}`;
      statusTag.textContent = statusCycle[cycleIndex].status;
    }, 3200);
  }

  // 4. Queues Minute FIFO Telemetry & Queue Node Cycling
  function initQueueSimulation() {
    const queueSlots = document.querySelectorAll('.queue-element-slot');
    const queueStatusTag = document.getElementById('queue-telemetry-status');
    if (!queueSlots.length || !queueStatusTag) return;

    const hexPool = ['0x1A', '0x2B', '0x3C', '0x4D', '0x5E', '0x6F', '0x70', '0x88'];
    let step = 0;

    setInterval(() => {
      step = (step + 1) % 4;
      if (step === 0) {
        queueStatusTag.textContent = 'Action: Enqueue(new Node)';
        const randomHex = hexPool[Math.floor(Math.random() * hexPool.length)];
        const lastSlot = queueSlots[queueSlots.length - 1];
        if (lastSlot) {
          lastSlot.querySelector('.slot-val').textContent = randomHex;
          lastSlot.style.borderColor = '#00f2fe';
          lastSlot.style.boxShadow = '0 0 12px #00f2fe';
          setTimeout(() => {
            lastSlot.style.borderColor = '';
            lastSlot.style.boxShadow = '';
          }, 600);
        }
      } else if (step === 2) {
        queueStatusTag.textContent = 'Action: Dequeue() from Front';
        const firstSlot = queueSlots[0];
        if (firstSlot) {
          firstSlot.style.borderColor = '#f43f5e';
          firstSlot.style.boxShadow = '0 0 12px #f43f5e';
          setTimeout(() => {
            firstSlot.style.borderColor = '';
            firstSlot.style.boxShadow = '';
          }, 600);
        }
      } else {
        queueStatusTag.textContent = 'Queue State: Active FIFO Stream';
      }
    }, 2400);
  }

  // ==========================================================================
  // 5. PROJECT DETAILS MODAL DATA (Strictly Only Known Information)
  // ==========================================================================
  const projectsData = {
    'ai-flood': {
      title: 'AI Flood Risk Prediction',
      category: 'Artificial Intelligence & Geospatial Modeling',
      problem: 'Unpredictable extreme precipitation leads to severe inundation in urban and riverine zones without adequate proactive warning time.',
      solution: 'An intelligent predictive system designed to analyze meteorological data streams and terrain parameters to estimate probabilistic flood risk.',
      technologies: ['Python', 'Machine Learning', 'Data Preprocessing', 'Predictive Modeling'],
      keyFeatures: [
        'Multi-factor topographical risk assessment',
        'Early alert thresholding mechanism',
        'Data-driven probability classification'
      ],
      contribution: 'Designed the algorithmic data ingestion pipeline and exploratory prediction modeling.',
      futureScope: 'Integration with real-time IoT water-level sensor networks and public alert APIs.',
      githubUrl: 'https://github.com/santhiya-technician',
      demoUrl: null
    },
    'mental-health': {
      title: 'Mental Health Awareness Website',
      category: 'Web Engineering & Accessible UI',
      problem: 'Students and individuals often face acute stress and lack intuitive, accessible digital spaces offering immediate mindful decompression.',
      solution: 'Designed and deployed an interactive, accessible web platform featuring engaging stress-relief mini-games and curated wellness toolkits.',
      technologies: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'Responsive UI Design'],
      keyFeatures: [
        '5+ engaging stress-relief mini-games targeting student mental wellness',
        'Mobile-first interface achieving 95+ Lighthouse accessibility score',
        'Performance optimized with lazy-loading assets (40% initial load time reduction)'
      ],
      contribution: 'Full frontend UI/UX engineering, interactive mini-game mechanics, accessibility optimization, and deployment.',
      futureScope: 'Expanding anonymous community discussions and guided breathing audio modules.',
      githubUrl: 'https://github.com/santhiya-technician/mental-health-awareness',
      demoUrl: null
    },
    'iot-garage': {
      title: 'Automatic Garage Door System',
      category: 'Embedded Systems & IoT Hardware',
      problem: 'Manual entrance gates cause vehicular delay and safety hazards when operating without obstacle detection.',
      solution: 'An automated microcontroller entry controller that measures ultrasonic distance in real-time to trigger high-torque servo actuation safely.',
      technologies: ['Arduino', 'C / C++', 'Ultrasonic Sensors', 'Servo Actuation'],
      keyFeatures: [
        'Ultrasonic sonar distance triangulation',
        'Automated open/hold/close cycle logic',
        'Obstacle safety halt routines'
      ],
      contribution: 'Embedded firmware programming, circuit layout, sensor calibration, and physical servo testing.',
      futureScope: 'Bluetooth / Wi-Fi remote companion smartphone dashboard.',
      githubUrl: 'https://github.com/santhiya-technician',
      demoUrl: null
    },
    'queues-minute': {
      title: 'Queues Minute',
      category: 'Data Structures & Algorithms',
      problem: null, // Only known info used
      solution: 'A focused project related to understanding and working with queue data structures.',
      technologies: ['Data Structures (Queue)', 'Algorithms'],
      keyFeatures: [
        'FIFO (First-In, First-Out) operations exploration',
        'Queue data structure implementation and analysis'
      ],
      contribution: 'Implementation and analysis of queue mechanisms.',
      futureScope: 'Further algorithmic benchmarking and queue variations (Priority Queues, Circular Queues).',
      githubUrl: 'https://github.com/santhiya-technician',
      demoUrl: null
    }
  };

  function initProjectModal() {
    const modalOverlay = document.getElementById('project-modal-overlay');
    const modalClose = document.getElementById('project-modal-close');
    const modalTitle = document.getElementById('modal-project-title');
    const modalCategory = document.getElementById('modal-project-category');
    const modalBody = document.getElementById('modal-project-body');
    const modalGithub = document.getElementById('modal-project-github');
    const modalDemo = document.getElementById('modal-project-demo');

    if (!modalOverlay) return;

    document.querySelectorAll('.view-project-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const projectId = btn.dataset.projectId;
        const p = projectsData[projectId];
        if (!p) return;

        if (modalTitle) modalTitle.textContent = p.title;
        if (modalCategory) modalCategory.textContent = p.category;

        let bodyHtml = '';

        if (p.problem) {
          bodyHtml += `
            <div class="modal-section">
              <h4 class="modal-section-title">Problem Statement</h4>
              <p class="modal-section-text">${p.problem}</p>
            </div>
          `;
        }

        if (p.solution) {
          bodyHtml += `
            <div class="modal-section">
              <h4 class="modal-section-title">Project Overview &amp; Solution</h4>
              <p class="modal-section-text">${p.solution}</p>
            </div>
          `;
        }

        if (p.technologies && p.technologies.length) {
          bodyHtml += `
            <div class="modal-section">
              <h4 class="modal-section-title">Technologies &amp; Concepts</h4>
              <div class="project-tech-stack">
                ${p.technologies.map(t => `<span class="tech-tag">${t}</span>`).join('')}
              </div>
            </div>
          `;
        }

        if (p.keyFeatures && p.keyFeatures.length) {
          bodyHtml += `
            <div class="modal-section">
              <h4 class="modal-section-title">Key Highlights</h4>
              <ul class="modal-feature-list">
                ${p.keyFeatures.map(f => `<li>${f}</li>`).join('')}
              </ul>
            </div>
          `;
        }

        if (p.contribution) {
          bodyHtml += `
            <div class="modal-section">
              <h4 class="modal-section-title">Engineering Contribution</h4>
              <p class="modal-section-text">${p.contribution}</p>
            </div>
          `;
        }

        if (p.futureScope) {
          bodyHtml += `
            <div class="modal-section">
              <h4 class="modal-section-title">Future Scope</h4>
              <p class="modal-section-text">${p.futureScope}</p>
            </div>
          `;
        }

        if (modalBody) modalBody.innerHTML = bodyHtml;

        if (modalGithub) {
          if (p.githubUrl) {
            modalGithub.href = p.githubUrl;
            modalGithub.classList.remove('disabled');
            modalGithub.innerHTML = `<span>View on GitHub</span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>`;
          } else {
            modalGithub.classList.add('disabled');
            modalGithub.innerHTML = `<span>GitHub Repository (Pending)</span>`;
          }
        }

        if (modalDemo) {
          if (p.demoUrl) {
            modalDemo.href = p.demoUrl;
            modalDemo.style.display = 'inline-flex';
          } else {
            modalDemo.style.display = 'none';
          }
        }

        modalOverlay.classList.add('open');
        document.body.style.overflow = 'hidden';
      });
    });

    function closeProjModal() {
      modalOverlay.classList.remove('open');
      document.body.style.overflow = '';
    }

    if (modalClose) modalClose.addEventListener('click', closeProjModal);
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeProjModal();
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modalOverlay.classList.contains('open')) {
        closeProjModal();
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initFloodTelemetry();
    initPipelinePulses();
    initGarageIoT();
    initQueueSimulation();
    initProjectModal();
  });
})();
