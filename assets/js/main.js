/* ==========================================================================
   VERDANT TERRACE — 2026 INTERACTIVE ENGINE
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initThemeEngine();
  initRTLEngine();
  initHeaderScroll();
  initMobileDrawer();
  initBeforeAfterSlider();
  initPlantLibraryFilter();
  initIrrigationLab();
  initGardenExplorer();
  initProjectMap();
  initProjectsFilter();
  initFormValidation();
  initBackToTopProgress();
  initCustomCursor();
  initScrollObserver();
});

/* --------------------------------------------------------------------------
   01. THEME ENGINE (DARK / LIGHT MODE)
   -------------------------------------------------------------------------- */
function initThemeEngine() {
  const themeToggles = document.querySelectorAll('.theme-toggle-btn');
  const storedTheme = localStorage.getItem('vt-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  let currentTheme = storedTheme ? storedTheme : (prefersDark ? 'dark' : 'light');
  applyTheme(currentTheme);

  themeToggles.forEach(btn => {
    btn.addEventListener('click', () => {
      currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
      localStorage.setItem('vt-theme', currentTheme);
      applyTheme(currentTheme);
    });
  });

  function applyTheme(theme) {
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
      themeToggles.forEach(btn => {
        btn.setAttribute('title', 'Switch to Light Mode');
        btn.setAttribute('aria-label', 'Switch to Light Mode');
        btn.innerHTML = '<i data-lucide="sun"></i>';
      });
    } else {
      document.documentElement.removeAttribute('data-theme');
      themeToggles.forEach(btn => {
        btn.setAttribute('title', 'Switch to Dark Mode');
        btn.setAttribute('aria-label', 'Switch to Dark Mode');
        btn.innerHTML = '<i data-lucide="moon"></i>';
      });
    }
    if (typeof lucide !== 'undefined' && lucide.createIcons) {
      lucide.createIcons();
    }
  }
}

/* --------------------------------------------------------------------------
   02. RTL ENGINE
   -------------------------------------------------------------------------- */
function initRTLEngine() {
  const rtlToggles = document.querySelectorAll('.rtl-toggle-btn');
  const storedRTL = localStorage.getItem('vt-rtl');

  if (storedRTL === 'true') {
    document.documentElement.setAttribute('dir', 'rtl');
  }

  rtlToggles.forEach(btn => {
    btn.addEventListener('click', () => {
      const isRTL = document.documentElement.getAttribute('dir') === 'rtl';
      if (isRTL) {
        document.documentElement.removeAttribute('dir');
        localStorage.setItem('vt-rtl', 'false');
      } else {
        document.documentElement.setAttribute('dir', 'rtl');
        localStorage.setItem('vt-rtl', 'true');
      }
    });
  });
}

/* --------------------------------------------------------------------------
   03. HEADER SCROLL STATE
   -------------------------------------------------------------------------- */
function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

/* --------------------------------------------------------------------------
   04. MOBILE DRAWER (STRICTLY <= 1024PX)
   -------------------------------------------------------------------------- */
function initMobileDrawer() {
  const hamburgerBtn = document.querySelector('.hamburger-btn');
  const drawerOverlay = document.querySelector('.mobile-drawer-overlay');
  const drawerCloseBtn = document.querySelector('.drawer-close-btn');

  if (!hamburgerBtn || !drawerOverlay) return;

  function openDrawer() {
    drawerOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    drawerOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  hamburgerBtn.addEventListener('click', openDrawer);
  if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', closeDrawer);

  drawerOverlay.addEventListener('click', (e) => {
    if (e.target === drawerOverlay) closeDrawer();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawerOverlay.classList.contains('active')) {
      closeDrawer();
    }
  });
}

/* --------------------------------------------------------------------------
   05. BEFORE / AFTER SLIDER
   -------------------------------------------------------------------------- */
function initBeforeAfterSlider() {
  const wrapper = document.querySelector('.before-after-wrapper');
  if (!wrapper) return;

  const afterLayer = wrapper.querySelector('.ba-after-layer');
  const handle = wrapper.querySelector('.ba-slider-handle');
  let isDragging = false;

  function setSliderPosition(xPos) {
    const rect = wrapper.getBoundingClientRect();
    let x = xPos - rect.left;
    if (x < 0) x = 0;
    if (x > rect.width) x = rect.width;

    const percentage = (x / rect.width) * 100;
    handle.style.left = `${percentage}%`;
    afterLayer.style.clipPath = `inset(0 ${100 - percentage}% 0 0)`;
  }

  wrapper.addEventListener('mousedown', (e) => {
    isDragging = true;
    setSliderPosition(e.clientX);
  });

  window.addEventListener('mouseup', () => { isDragging = false; });

  wrapper.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    setSliderPosition(e.clientX);
  });

  // Touch Support
  wrapper.addEventListener('touchstart', (e) => {
    isDragging = true;
    setSliderPosition(e.touches[0].clientX);
  });

  window.addEventListener('touchend', () => { isDragging = false; });

  wrapper.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    setSliderPosition(e.touches[0].clientX);
  });
}

/* --------------------------------------------------------------------------
   06. PLANT LIBRARY FILTER
   -------------------------------------------------------------------------- */
function initPlantLibraryFilter() {
  const filterBtns = document.querySelectorAll('.plant-filter-btn');
  const plantCards = document.querySelectorAll('.plant-card');

  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      plantCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'block';
          card.style.opacity = '1';
        } else {
          card.style.display = 'none';
          card.style.opacity = '0';
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   07. IRRIGATION LAB INTERACTIVE DIAGRAM
   -------------------------------------------------------------------------- */
function initIrrigationLab() {
  const nodes = document.querySelectorAll('.diagram-node');
  const detailTitle = document.getElementById('diagram-detail-title');
  const detailDesc = document.getElementById('diagram-detail-desc');

  if (!nodes.length || !detailTitle) return;

  const nodeData = {
    source: {
      title: "01. Main Water Source",
      desc: "Connects to municipal line or harvested rainwater storage tanks with automated pressure control."
    },
    pipe: {
      title: "02. Filtration & Main Line",
      desc: "Includes dual-stage micro-disc filters and pressure regulator to ensure sediment-free water delivery."
    },
    dist: {
      title: "03. Smart Solenoid Valves",
      desc: "Wi-Fi enabled zone control valves synced with local weather forecast data to optimize timing."
    },
    drip: {
      title: "04. Pressure-Compensating Drip Lines",
      desc: "Delivers exact water volume directly to plant root zones with zero surface runoff or evaporation loss."
    },
    zones: {
      title: "05. Targeted Plant Micro-Zones",
      desc: "Categorized into Shade, Full Sun, Succulent, and Edible zones for precise hydration matching."
    }
  };

  nodes.forEach(node => {
    node.addEventListener('click', () => {
      nodes.forEach(n => n.classList.remove('active'));
      node.classList.add('active');

      const key = node.getAttribute('data-node');
      if (nodeData[key]) {
        detailTitle.textContent = nodeData[key].title;
        detailDesc.textContent = nodeData[key].desc;
      }
    });
  });
}

/* --------------------------------------------------------------------------
   08. GARDEN EXPLORER (HOME 2)
   -------------------------------------------------------------------------- */
function initGardenExplorer() {
  const tabBtns = document.querySelectorAll('.explorer-tab-btn');
  const displayTitle = document.getElementById('explorer-title');
  const displayDesc = document.getElementById('explorer-desc');
  const displayImg = document.getElementById('explorer-img');

  if (!tabBtns.length) return;

  const explorerData = {
    space: {
      title: "01. SPACE — Structural Analysis",
      desc: "Assessing load capacity, wind exposure, solar angles, and drainage paths before design.",
      img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
    },
    style: {
      title: "02. STYLE — Architectural Harmony",
      desc: "Blending tropical lushness with sleek geometric hardscaping and natural stone accents.",
      img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80"
    },
    plants: {
      title: "03. PLANTS — Microclimate Selection",
      desc: "Selecting drought-hardy perennials, fragrant flowering creepers, and wind-resistant foliage.",
      img: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1200&q=80"
    },
    water: {
      title: "04. WATER — Automated Irrigation",
      desc: "Sub-surface drip networks connected to moisture sensors for automatic eco-hydrating.",
      img: "https://images.unsplash.com/photo-1563514227147-6d2ff665a6a0?auto=format&fit=crop&w=1200&q=80"
    },
    light: {
      title: "05. LIGHT — Ambient Nightscape",
      desc: "Low-voltage warm LED uplighting, step strip lighting, and gentle botanical silhouetting.",
      img: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80"
    },
    life: {
      title: "06. LIFE — Living Haven",
      desc: "Outdoor lounges, pergolas, fire pits, and bio-diverse micro-ecosystems in the sky.",
      img: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1200&q=80"
    }
  };

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const stage = btn.getAttribute('data-stage');
      if (explorerData[stage]) {
        if (displayTitle) displayTitle.textContent = explorerData[stage].title;
        if (displayDesc) displayDesc.textContent = explorerData[stage].desc;
        if (displayImg) displayImg.src = explorerData[stage].img;
      }
    });
  });
}

/* --------------------------------------------------------------------------
   09. PROJECT MAP (HOME 2)
   -------------------------------------------------------------------------- */
function initProjectMap() {
  const pins = document.querySelectorAll('.map-pin');
  const popup = document.querySelector('.map-card-popup');

  if (!pins.length || !popup) return;

  pins.forEach(pin => {
    pin.addEventListener('click', (e) => {
      const name = pin.getAttribute('data-name');
      const area = pin.getAttribute('data-area');
      const city = pin.getAttribute('data-city');

      popup.style.display = 'block';
      popup.style.left = `${pin.offsetLeft + 20}px`;
      popup.style.top = `${pin.offsetTop - 40}px`;

      popup.innerHTML = `
        <h4 class="heading-sm">${name}</h4>
        <p class="body-sm" style="color: var(--color-accent);">${city} · ${area}</p>
      `;

      e.stopPropagation();
    });
  });

  document.addEventListener('click', () => {
    popup.style.display = 'none';
  });
}

/* --------------------------------------------------------------------------
   10. PROJECTS PAGE CATEGORY FILTER
   -------------------------------------------------------------------------- */
function initProjectsFilter() {
  const filterBtns = document.querySelectorAll('.proj-filter-btn');
  const projCards = document.querySelectorAll('.portfolio-project-card');

  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      projCards.forEach(card => {
        const cat = card.getAttribute('data-category');
        if (filter === 'all' || cat === filter) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   11. FORM VALIDATION & SUCCESS FEEDBACK
   -------------------------------------------------------------------------- */
function initFormValidation() {
  const forms = document.querySelectorAll('.js-validate-form');

  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');

      inputs.forEach(input => {
        const errorMsg = input.nextElementSibling;
        if (!input.value.trim()) {
          isValid = false;
          input.style.borderColor = '#E53935';
          if (errorMsg && errorMsg.classList.contains('form-error-msg')) {
            errorMsg.style.display = 'block';
          }
        } else {
          input.style.borderColor = '';
          if (errorMsg && errorMsg.classList.contains('form-error-msg')) {
            errorMsg.style.display = 'none';
          }
        }
      });

      if (isValid) {
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;

        submitBtn.disabled = true;
        submitBtn.textContent = "SENDING REQUEST...";

        setTimeout(() => {
          form.reset();
          submitBtn.disabled = false;
          submitBtn.textContent = originalText;

          // Inline Toast Message
          const toast = document.createElement('div');
          toast.style.cssText = `
            position: fixed;
            bottom: 40px;
            left: 50%;
            transform: translateX(-50%);
            background: var(--color-primary);
            color: #F1F4EA;
            padding: 16px 32px;
            border-radius: 30px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.3);
            border: 1px solid var(--color-accent);
            z-index: 9999;
            font-size: 0.95rem;
            font-weight: 600;
          `;
          toast.textContent = "Your Free Site Visit Request Has Been Received!";
          document.body.appendChild(toast);

          setTimeout(() => toast.remove(), 4000);
        }, 1200);
      }
    });
  });
}

/* --------------------------------------------------------------------------
   12. BACK TO TOP CIRCULAR PROGRESS
   -------------------------------------------------------------------------- */
function initBackToTopProgress() {
  const backToTopBtn = document.querySelector('.back-to-top-btn');
  const progressCircle = document.querySelector('.progress-circle circle');

  if (!backToTopBtn || !progressCircle) return;

  const circleLength = 145; // 2 * PI * r (r=23)

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = scrollTop / docHeight;

    if (scrollTop > 300) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }

    const drawLength = circleLength * (1 - scrollPercent);
    progressCircle.style.strokeDashoffset = drawLength;
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* --------------------------------------------------------------------------
   13. CUSTOM DESKTOP CURSOR
   -------------------------------------------------------------------------- */
function initCustomCursor() {
  if (window.innerWidth <= 1024) return;

  const cursor = document.createElement('div');
  cursor.classList.add('custom-cursor');
  document.body.appendChild(cursor);

  window.addEventListener('mousemove', (e) => {
    cursor.style.left = `${e.clientX}px`;
    cursor.style.top = `${e.clientY}px`;
  });

  const interactiveEls = document.querySelectorAll('a, button, input, .style-panel, .bento-card, .diagram-node');

  interactiveEls.forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('active'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('active'));
  });
}

/* --------------------------------------------------------------------------
   14. INTERSECTION OBSERVER SCROLL REVEALS
   -------------------------------------------------------------------------- */
function initScrollObserver() {
  const revealElements = document.querySelectorAll('.reveal-on-scroll');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealElements.forEach(el => observer.observe(el));
}
