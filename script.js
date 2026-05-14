// --- DOM Elements ---
const navToggle = document.querySelector('.nav-toggle');
const mainNav = document.querySelector('.main-nav');
const header = document.querySelector('.site-header');

// --- Mobile Navigation ---
if (navToggle && mainNav) {
  navToggle.addEventListener('click', () => {
    const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', !isExpanded);
    mainNav.classList.toggle('open');
    document.body.classList.toggle('no-scroll');
  });

  // Close nav on link click
  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.setAttribute('aria-expanded', 'false');
      mainNav.classList.remove('open');
      document.body.classList.remove('no-scroll');
    });
  });
}

// --- Hero Gallery ---
const mainImage = document.getElementById('mainImage');
const thumbs = document.querySelectorAll('.thumb');
const prevBtn = document.querySelector('.gallery-arrow.prev');
const nextBtn = document.querySelector('.gallery-arrow.next');

if (mainImage && thumbs.length > 0) {
  let currentIndex = 0;

  const updateGallery = (index) => {
    currentIndex = (index + thumbs.length) % thumbs.length;
    const selectedThumb = thumbs[currentIndex];
    const newSrc = selectedThumb.querySelector('img').src;
    
    // Smooth transition
    mainImage.style.opacity = '0';
    setTimeout(() => {
      mainImage.src = newSrc;
      mainImage.style.opacity = '1';
    }, 200);

    thumbs.forEach((t, i) => t.classList.toggle('active', i === currentIndex));
  };

  thumbs.forEach((thumb, i) => {
    thumb.addEventListener('click', () => updateGallery(i));
  });

  prevBtn?.addEventListener('click', () => updateGallery(currentIndex - 1));
  nextBtn?.addEventListener('click', () => updateGallery(currentIndex + 1));

  // Zoom on Hover logic
  const heroImageBox = document.querySelector('.hero-image');
  if (heroImageBox && mainImage) {
    heroImageBox.addEventListener('mousemove', (e) => {
      const { left, top, width, height } = heroImageBox.getBoundingClientRect();
      const x = ((e.clientX - left) / width) * 100;
      const y = ((e.clientY - top) / height) * 100;
      mainImage.style.transformOrigin = `${x}% ${y}%`;
    });

    heroImageBox.addEventListener('mouseleave', () => {
      mainImage.style.transformOrigin = 'center';
    });
  }
}

// --- Manufacturing Process Tabs ---
const processSteps = [
  { title: 'High-Grade Raw Material Selection', desc: 'Carefully selected PE100 resin with optimal molecular weight distribution ensures consistent pipe quality.', list: ['PE100 grade material', 'Optimal molecular weight distribution'] },
  { title: 'Precision Extrusion', desc: 'Single-screw extrusion melts and shapes the resin with tight tolerance and uniform wall thickness.', list: ['Twin-screw / single-screw extruders', 'Tight melt-temperature control'] },
  { title: 'Controlled Cooling', desc: 'Vacuum tanks and spray cooling stabilize geometry and prevent stress build-up.', list: ['Vacuum cooling chambers', 'Multi-stage temperature drop'] },
  { title: 'Vacuum Sizing', desc: 'Precise outer diameter while internal pressure maintains perfect roundness and wall thickness uniformity.', list: ['Vacuum sizing tanks', 'Roundness ±0.1%'] },
  { title: 'In-line Quality Control', desc: 'Ultrasonic gauging and visual inspection catch defects before downstream processing.', list: ['Ultrasonic wall thickness gauging', 'Continuous visual inspection'] },
  { title: 'Marking & Coding', desc: 'Permanent ink-jet marking includes batch number, dimensions and certifications.', list: ['Batch traceability', 'Standards & PN rating printed'] },
  { title: 'Cutting to Length', desc: 'Synchronized flying saws cut pipes to spec without halting the line.', list: ['Flying-saw cutters', 'Custom length tolerance'] },
  { title: 'Coiling & Packaging', desc: 'Smaller diameters coiled; larger diameters bundled for safe transport.', list: ['Coil lengths up to 500m', 'Export-ready packaging'] },
];

const processTabs = document.querySelectorAll('.tab');
const processTitle = document.getElementById('processTitle');
const processDesc = document.getElementById('processDesc');
const processList = document.getElementById('processList');

if (processTabs.length > 0) {
  processTabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
      processTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const data = processSteps[index];
      if (data) {
        processTitle.textContent = data.title;
        processDesc.textContent = data.desc;
        processList.innerHTML = data.list.map(item => `<li>${item}</li>`).join('');
      }
    });
  });
}

// --- Horizontal Scroll (Apps Carousel) ---
const appsTrack = document.getElementById('appsTrack');
const appsPrev = document.getElementById('appsPrev');
const appsNext = document.getElementById('appsNext');

if (appsTrack) {
  const scrollAmount = 340;
  appsPrev?.addEventListener('click', () => appsTrack.scrollBy({ left: -scrollAmount, behavior: 'smooth' }));
  appsNext?.addEventListener('click', () => appsTrack.scrollBy({ left: scrollAmount, behavior: 'smooth' }));
}

// --- Reveal on Scroll Animation ---
const revealOptions = {
  threshold: 0.15,
  rootMargin: '0px 0px -50px 0px'
};

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    }
  });
}, revealOptions);

document.querySelectorAll('section, .port-card, .testi-card, .feature-card').forEach(el => {
  el.classList.add('reveal-init');
  revealObserver.observe(el);
});

// --- Smooth Scrolling for Anchor Links ---
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      e.preventDefault();
      const headerOffset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// --- Header Scroll Effect ---
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.classList.add('header-scrolled');
  } else {
    header.classList.remove('header-scrolled');
  }
});

// --- Modal Logic ---
const downloadBtn = document.getElementById('downloadBtn');
const downloadModal = document.getElementById('downloadModal');
const closeModal = document.getElementById('closeModal');

if (downloadBtn && downloadModal && closeModal) {
  downloadBtn.addEventListener('click', () => {
    downloadModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  });

  closeModal.addEventListener('click', () => {
    downloadModal.classList.remove('active');
    document.body.style.overflow = '';
  });

  downloadModal.addEventListener('click', (e) => {
    if (e.target === downloadModal) {
      downloadModal.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
}
