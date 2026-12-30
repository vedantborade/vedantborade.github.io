(() => {
  'use strict';

  const EMAIL = 'vedborade12@gmail.com';

  const PROJECTS = [
    {
      id: 'classrescue',
      title: 'ClassRescue',
      category: 'Full-Stack',
      type: 'College Timetable Repair Engine',
      summary:
        'Repairs disrupted college timetables with proof — combining an exact backtracking solver, an independent full-day validator, and a Gemini parser with an offline fallback.',
      problem:
        'When a teacher is absent or a lab goes offline, timetable coordinators must re-assign classes under time pressure without accidentally causing new clashes or breaking earlier fixes.',
      highlights: [
        'AI (Gemini via @google/genai) only extracts structured disruptions — it never invents names or edits the timetable directly.',
        'Deterministic offline rule parser automatically takes over when GEMINI_API_KEY is missing, times out, or returns invalid JSON.',
        'Exact backtracking solver optimizes affected and earlier-changed sessions across a 9-level objective hierarchy.',
        'Completely independent full-day validator checks every invariant from scratch on render and before applying any plan.',
        'Verified with acceptance tests, a 1,000-sequence fuzz test, and renaming invariance tests in Vitest.',
      ],
      tech: ['Next.js', 'TypeScript', 'React', 'Tailwind CSS', 'Vitest', 'GitHub Actions'],
      repo: 'https://github.com/vedantborade/classrescue',
      live: null,
      ci: 'https://github.com/vedantborade/classrescue/actions/workflows/ci.yml',
    },
    {
      id: 'smart-budget',
      title: 'SmartBudget',
      category: 'Web Apps',
      type: 'Student FinTech Web App',
      summary:
        'Student expense and budget tracker featuring interactive Chart.js analytics, spending threshold alerts, CSV export, and offline-first localStorage persistence.',
      problem:
        'Frequent small purchases like canteen meals and transit rapidly drain monthly student allowances, while traditional accounting apps are too cluttered for daily logging.',
      highlights: [
        '10-second expense logging with quick item chips, increment buttons, and 8 student-focused lifestyle categories.',
        'Interactive Doughnut and Bar charts powered by Chart.js plus automated financial health score metrics.',
        '4-tier threshold alerts (50%, 80%, 100%, and single-item spikes) with toast notifications and sticky warning banners.',
        '100% client-side privacy with CSV export, print/PDF report support, JSON backup/restore, and dark/light mode.',
      ],
      tech: ['HTML5', 'CSS3', 'JavaScript', 'Chart.js'],
      repo: 'https://github.com/vedantborade/smart-budget',
      live: 'https://vedantborade.github.io/smart-budget/',
      ci: null,
    },
    {
      id: 'lifeline-healthcare',
      title: 'LIFELINE Healthcare',
      category: 'Web Apps',
      type: 'Emergency Access SPA',
      summary:
        'Zero-barrier emergency & healthcare portal connecting users to voluntary blood donors, hospital casualty desks, ambulance hotlines, and an offline ICE profile.',
      problem:
        'During medical emergencies, fragmented sites, logins, and unverified posts waste precious minutes during the critical Golden Hour.',
      highlights: [
        'Real-time blood donor filtering by blood group and city, with validated donor registration and delete confirmation modals.',
        'Curated hospital casualty desks with direct Google Maps GPS directions.',
        'One-tap tel: dialing for emergency hotlines (112, 108, 102) and national helplines.',
        'Offline-ready personal ICE (In Case of Emergency) card stored locally in browser localStorage.',
      ],
      tech: ['HTML5', 'CSS3', 'JavaScript'],
      repo: 'https://github.com/vedantborade/lifeline-healthcare',
      live: 'https://vedantborade.github.io/lifeline-healthcare/',
      ci: null,
    },
    {
      id: 'multithreaded-task-manager',
      title: 'Multithreaded Task Manager',
      category: 'Systems',
      type: 'Operating Systems Demo',
      summary:
        'Interactive Operating Systems demo using JavaScript Web Workers to run parallel CPU-bound workloads while keeping the UI fluid at 60 FPS.',
      problem:
        'Single-threaded browser execution freezes the entire interface during heavy computation, making it hard to visualize OS multithreading concepts.',
      highlights: [
        'Runs three genuine concurrent CPU workloads: Prime Sieve (250k), Quicksort (150k floats), and Leibniz Pi (35M iterations).',
        'Detects logical CPU cores via navigator.hardwareConcurrency and streams live per-thread progress.',
        'Includes a live 60 FPS spinner and click-counter proving non-blocking main thread responsiveness.',
        'Calculates wall-clock parallel time vs. sequential time to report real multithreading speedup.',
      ],
      tech: ['JavaScript', 'Web Workers', 'HTML5', 'CSS3'],
      repo: 'https://github.com/vedantborade/multithreaded-task-manager',
      live: 'https://vedantborade.github.io/multithreaded-task-manager/',
      ci: null,
    },
    {
      id: 'stegnovault',
      title: 'StegnoVault',
      category: 'Security',
      type: 'Steganography Web App & Python CLI',
      summary:
        'Least Significant Bit (LSB) image steganography web application and standalone Python Pillow CLI tool with an interactive pixel-level bit inspector.',
      problem:
        'Unlike cryptography, which scrambles text into visibly suspicious ciphertext, steganography conceals the very existence of a secret message inside an ordinary image.',
      highlights: [
        'Embeds 8-bit ASCII binary payloads and a 16-bit EOF sentinel marker into the Red channel LSB, changing intensity by at most ±1.',
        'Lossless PNG output ensures pixel bits survive compression without corruption.',
        'Interactive Bit Inspector reticle visualizes before/after RGB binary values on any clicked pixel.',
        'Ships with a standalone Python Pillow CLI tool and a full 13-slide presentation deck mode.',
      ],
      tech: ['JavaScript', 'Canvas API', 'Python', 'HTML5', 'CSS3'],
      repo: 'https://github.com/vedantborade/stegnovault',
      live: 'https://vedantborade.github.io/stegnovault/',
      ci: null,
    },
  ];

  const SKILL_GROUPS = [
    { name: 'Languages', items: ['TypeScript', 'JavaScript', 'Python'] },
    { name: 'Web & Frameworks', items: ['Next.js', 'React', 'Tailwind CSS', 'HTML5', 'CSS3'] },
    { name: 'APIs, Testing & Tools', items: ['Chart.js', 'Web Workers', 'Canvas API', 'Vitest', 'GitHub Actions'] },
  ];

  const state = {
    category: 'all',
    search: '',
    skill: null,
  };

  // Theme management
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('portfolio_theme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    root.setAttribute('data-theme', savedTheme);
  }
  document.getElementById('themeToggle').addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('portfolio_theme', next);
    showToast(`Switched to ${next} mode`);
  });

  // Scroll progress bar
  const progressBar = document.getElementById('scrollProgress');
  window.addEventListener('scroll', () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    const pct = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
    progressBar.style.width = `${pct}%`;
  }, { passive: true });

  // Toast helper
  let toastTimer;
  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
  }

  // Copy email helper
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      showToast(`Copied ${EMAIL}`);
    } catch {
      const tmp = document.createElement('textarea');
      tmp.value = EMAIL;
      document.body.appendChild(tmp);
      tmp.select();
      document.execCommand('copy');
      tmp.remove();
      showToast(`Copied ${EMAIL}`);
    }
  }
  document.getElementById('heroCopyEmail').addEventListener('click', copyEmail);
  document.getElementById('contactCopyEmail').addEventListener('click', copyEmail);

  // Typed hero subtitle
  const phrases = [
    'web applications',
    'exact algorithmic solvers',
    'OS concurrency demos',
    'security utilities',
  ];
  const typedEl = document.getElementById('typedText');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reducedMotion) {
    let pIdx = 0;
    let cIdx = phrases[0].length;
    let deleting = true;
    const tick = () => {
      const word = phrases[pIdx];
      if (deleting) {
        cIdx--;
        typedEl.textContent = word.slice(0, cIdx);
        if (cIdx === 0) {
          deleting = false;
          pIdx = (pIdx + 1) % phrases.length;
          setTimeout(tick, 280);
          return;
        }
        setTimeout(tick, 38);
      } else {
        cIdx++;
        typedEl.textContent = phrases[pIdx].slice(0, cIdx);
        if (cIdx === phrases[pIdx].length) {
          deleting = true;
          setTimeout(tick, 1800);
          return;
        }
        setTimeout(tick, 68);
      }
    };
    setTimeout(tick, 1600);
  }

  // Update dynamic stats
  document.getElementById('statProjects').textContent = String(PROJECTS.length);
  const allSkillsCount = SKILL_GROUPS.reduce((sum, g) => sum + g.items.length, 0);
  document.getElementById('statSkills').textContent = String(allSkillsCount);

  // Render skills explorer
  function countProjectsUsing(skill) {
    return PROJECTS.filter((p) => p.tech.includes(skill)).length;
  }

  function renderSkills() {
    const grid = document.getElementById('skillsGrid');
    grid.innerHTML = '';
    for (const group of SKILL_GROUPS) {
      const card = document.createElement('div');
      card.className = 'skill-group';
      const heading = document.createElement('h3');
      heading.textContent = group.name;
      card.appendChild(heading);

      const chips = document.createElement('div');
      chips.className = 'skill-chips';
      for (const skill of group.items) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `skill-chip${state.skill === skill ? ' active' : ''}`;
        btn.innerHTML = `<span>${skill}</span><span class="count">${countProjectsUsing(skill)}</span>`;
        btn.addEventListener('click', () => {
          state.skill = state.skill === skill ? null : skill;
          state.category = 'all';
          syncFilterPills();
          renderSkills();
          renderProjects();
          if (state.skill) {
            document.getElementById('projects').scrollIntoView({ behavior: 'smooth' });
          }
        });
        chips.appendChild(btn);
      }
      card.appendChild(chips);
      grid.appendChild(card);
    }
  }

  function syncFilterPills() {
    document.querySelectorAll('#filterPills .pill').forEach((pill) => {
      pill.classList.toggle('active', pill.dataset.filter === state.category);
    });
  }

  // Render projects
  function renderProjects() {
    const grid = document.getElementById('projectsGrid');
    const empty = document.getElementById('emptyState');
    const skillBar = document.getElementById('activeSkillBar');
    const skillLabel = document.getElementById('activeSkillLabel');

    if (state.skill) {
      skillBar.hidden = false;
      skillLabel.textContent = state.skill;
    } else {
      skillBar.hidden = true;
    }

    const q = state.search.trim().toLowerCase();
    const filtered = PROJECTS.filter((p) => {
      if (state.category !== 'all' && p.category !== state.category) return false;
      if (state.skill && !p.tech.includes(state.skill)) return false;
      if (q) {
        const hay = `${p.title} ${p.type} ${p.summary} ${p.category} ${p.tech.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    grid.innerHTML = '';
    if (filtered.length === 0) {
      empty.hidden = false;
      return;
    }
    empty.hidden = true;

    for (const p of filtered) {
      const card = document.createElement('article');
      card.className = 'project-card';
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `Open details for ${p.title}`);

      const statusBadge = p.live
        ? `<span class="badge badge-live">Live Demo</span>`
        : `<span class="badge badge-ci">CI Workflow</span>`;

      card.innerHTML = `
        <div class="card-top">
          <span class="badge badge-category">${p.category}</span>
          ${statusBadge}
        </div>
        <h3>${p.title}</h3>
        <p>${p.summary}</p>
        <div class="tag-row">
          ${p.tech.slice(0, 4).map((t) => `<span class="tag">${t}</span>`).join('')}
        </div>
        <div class="card-footer">
          <div class="card-links">
            ${p.live ? `<a href="${p.live}" target="_blank" rel="noopener noreferrer" data-stop="1">Live ↗</a>` : ''}
            <a href="${p.repo}" target="_blank" rel="noopener noreferrer" data-stop="1">Code ↗</a>
          </div>
          <span class="card-hint">Click for details →</span>
        </div>
      `;

      card.addEventListener('click', (e) => {
        if (e.target.closest('a[data-stop]')) return;
        openModal(p);
      });
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openModal(p);
        }
      });

      grid.appendChild(card);
    }
  }

  // Filters & search events
  document.getElementById('filterPills').addEventListener('click', (e) => {
    const pill = e.target.closest('.pill');
    if (!pill) return;
    state.category = pill.dataset.filter;
    syncFilterPills();
    renderProjects();
  });

  document.getElementById('searchInput').addEventListener('input', (e) => {
    state.search = e.target.value;
    renderProjects();
  });

  document.getElementById('clearSkillBtn').addEventListener('click', () => {
    state.skill = null;
    renderSkills();
    renderProjects();
  });

  document.getElementById('resetFiltersBtn').addEventListener('click', () => {
    state.category = 'all';
    state.search = '';
    state.skill = null;
    document.getElementById('searchInput').value = '';
    syncFilterPills();
    renderSkills();
    renderProjects();
  });

  // Modal
  const backdrop = document.getElementById('modalBackdrop');
  const modalClose = document.getElementById('modalClose');
  let lastFocused = null;

  function openModal(project) {
    lastFocused = document.activeElement;
    document.getElementById('modalCategory').textContent = project.category;
    document.getElementById('modalType').textContent = project.type;
    document.getElementById('modalTitle').textContent = project.title;
    document.getElementById('modalSummary').textContent = project.summary;
    document.getElementById('modalProblem').textContent = project.problem;

    const hl = document.getElementById('modalHighlights');
    hl.innerHTML = '';
    for (const item of project.highlights) {
      const li = document.createElement('li');
      li.textContent = item;
      hl.appendChild(li);
    }

    const tags = document.getElementById('modalTags');
    tags.innerHTML = project.tech.map((t) => `<span class="tag">${t}</span>`).join('');

    const actions = document.getElementById('modalActions');
    actions.innerHTML = '';
    if (project.live) {
      actions.innerHTML += `<a class="btn btn-primary" href="${project.live}" target="_blank" rel="noopener noreferrer">Open Live Demo ↗</a>`;
    }
    actions.innerHTML += `<a class="btn ${project.live ? 'btn-secondary' : 'btn-primary'}" href="${project.repo}" target="_blank" rel="noopener noreferrer">View Source Code ↗</a>`;
    if (project.ci) {
      actions.innerHTML += `<a class="btn btn-ghost" href="${project.ci}" target="_blank" rel="noopener noreferrer">CI Workflow ↗</a>`;
    }

    backdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  }

  function closeModal() {
    backdrop.hidden = true;
    document.body.style.overflow = '';
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  }

  modalClose.addEventListener('click', closeModal);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !backdrop.hidden) closeModal();
  });

  // Subtle interactive particle background
  if (!reducedMotion) {
    const canvas = document.getElementById('bgCanvas');
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    const pointer = { x: -9999, y: -9999 };
    const nodes = [];
    const NODE_COUNT = 42;

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('mousemove', (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    }, { passive: true });
    window.addEventListener('mouseleave', () => {
      pointer.x = -9999;
      pointer.y = -9999;
    });

    for (let i = 0; i < NODE_COUNT; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.32,
        vy: (Math.random() - 0.5) * 0.32,
        r: Math.random() * 1.8 + 1,
      });
    }

    function frame() {
      const isLight = root.getAttribute('data-theme') === 'light';
      const dotColor = isLight ? 'rgba(37, 99, 235, 0.25)' : 'rgba(96, 165, 250, 0.32)';
      const lineRgb = isLight ? '15, 23, 42' : '56, 189, 248';

      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;

        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = dotColor;
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = Math.hypot(dx, dy);
          if (d < 130) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(${lineRgb}, ${(1 - d / 130) * 0.12})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        const pd = Math.hypot(a.x - pointer.x, a.y - pointer.y);
        if (pd < 150) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.strokeStyle = `rgba(${lineRgb}, ${(1 - pd / 150) * 0.22})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  // Initial render
  renderSkills();
  renderProjects();
})();
