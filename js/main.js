/* ==========================================================================
   Sneha Pal — Main Portfolio Script (UI & Interactions)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initTypingRotator();
  initScrollReveal();
  initActiveNavHighlight();
  initProjectFiltering();
  initEmailCopy();
  initDeveloperTerminal();
});

/* ---------- Mobile Menu Toggle ---------- */
function initMobileMenu() {
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  if (!menuToggle || !navLinks) return;

  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', isOpen);
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

/* ---------- Typing Role Rotator ---------- */
function initTypingRotator() {
  const roles = [
    "Backend Engineer",
    "GeoAI Specialist",
    "Full-Stack Developer",
    "Wildfire Risk Analyst",
    "Problem Solver"
  ];
  const roleTextEl = document.getElementById('roleText');
  if (!roleTextEl) return;

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function type() {
    const currentRole = roles[roleIndex];

    if (!isDeleting) {
      charIndex++;
      roleTextEl.textContent = currentRole.substring(0, charIndex);
      if (charIndex >= currentRole.length) {
        isDeleting = true;
        setTimeout(type, 1800);
        return;
      }
    } else {
      charIndex--;
      roleTextEl.textContent = currentRole.substring(0, charIndex);
      if (charIndex <= 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        charIndex = 0;
      }
    }

    const typingSpeed = isDeleting ? 40 : 80;
    setTimeout(type, typingSpeed);
  }

  setTimeout(type, 800);
}

/* ---------- Scroll Reveal Animations ---------- */
function initScrollReveal() {
  const revealTargets = document.querySelectorAll('.proj-card, .tl-item, .ach-item, .info-card, .edu-card, .cert-card, .skill-group');
  
  revealTargets.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(22px)';
    el.style.transition = 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealTargets.forEach(el => observer.observe(el));
}

/* ---------- Active Nav Link Highlighting ---------- */
function initActiveNavHighlight() {
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPosition = window.scrollY + 140;

    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      if (scrollPosition >= top && scrollPosition < top + height) {
        current = sec.getAttribute('id');
      }
    });

    navAnchors.forEach(a => {
      a.classList.remove('active');
      if (a.getAttribute('href') === '#' + current) {
        a.classList.add('active');
      }
    });
  });
}

/* ---------- Project Filtering Logic ---------- */
function initProjectFiltering() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projCards = document.querySelectorAll('.proj-card');

  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      projCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category.includes(filter)) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 250);
        }
      });
    });
  });
}

/* ---------- Email Copy & Toast ---------- */
function initEmailCopy() {
  const copyBtn = document.getElementById('copyEmailBtn');
  const toast = document.getElementById('toastNotification');

  if (!copyBtn) return;

  copyBtn.addEventListener('click', () => {
    const email = 'snehapal153@gmail.com';
    navigator.clipboard.writeText(email).then(() => {
      showToast('Email address copied to clipboard!');
    }).catch(err => {
      showToast('Copied: snehapal153@gmail.com');
    });
  });
}

function showToast(message) {
  const toast = document.getElementById('toastNotification');
  if (!toast) return;
  toast.querySelector('.toast-msg').textContent = message;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

/* ---------- Developer Terminal Drawer ---------- */
function initDeveloperTerminal() {
  const triggerBtn = document.getElementById('terminalTriggerBtn');
  const modal = document.getElementById('terminalModal');
  const closeBtn = document.getElementById('terminalCloseBtn');
  const input = document.getElementById('terminalInput');
  const output = document.getElementById('terminalOutput');

  if (!triggerBtn || !modal || !input || !output) return;

  triggerBtn.addEventListener('click', () => {
    modal.classList.add('open');
    input.focus();
  });

  closeBtn.addEventListener('click', () => {
    modal.classList.remove('open');
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('open');
  });

  const commands = {
    'help': 'Available commands: bio, skills, experience, projects, contact, clear, exit',
    'bio': 'Sneha Pal — B.Tech CSE (2023-2027) at SRMU, Lucknow. Backend & GeoAI Engineer focused on Spring Boot, Python, GeoPandas, and TorchGeo.',
    'skills': 'Languages: Java, Python\nBackend: Spring Boot, REST APIs, JWT, PostgreSQL\nGeoAI: GeoPandas, Shapely, TorchGeo, FIRMS, NDVI, FWI',
    'experience': 'AI Engineer Intern @ Akiyam Solutions (Jan 2026 - Jul 2026)\n- Built FIRMS wildfire & NDVI satellite pipelines\n- Integrated PhysFire, pycsep, OpenQuake & SUEWS modules.',
    'projects': '1. FreshKart (Spring Boot + React)\n2. AuthFort (Spring Security + JWT)\n3. GeoAI Wildfire Pipeline (TorchGeo + GeoPandas)',
    'contact': 'Email: snehapal153@gmail.com | Phone: +91 84679 65942 | GitHub: github.com/Swedhi',
    'clear': ''
  };

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const cmd = input.value.trim().toLowerCase();
      input.value = '';

      if (cmd === 'clear') {
        output.innerHTML = '';
        return;
      }
      if (cmd === 'exit') {
        modal.classList.remove('open');
        return;
      }

      const line = document.createElement('div');
      line.className = 'terminal-line';
      line.innerHTML = `<span class="prompt">sneha@geoai:~$</span> ${cmd}`;
      output.appendChild(line);

      const respLine = document.createElement('div');
      respLine.className = 'terminal-line';
      respLine.style.color = 'var(--muted)';
      respLine.style.whiteSpace = 'pre-wrap';

      if (commands[cmd]) {
        respLine.textContent = commands[cmd];
      } else if (cmd !== '') {
        respLine.textContent = `Command not found: '${cmd}'. Type 'help' for options.`;
      }

      output.appendChild(respLine);
      output.scrollTop = output.scrollHeight;
    }
  });
}
