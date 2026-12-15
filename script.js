/* ===================================================================
   FAIZA HANIF — PORTFOLIO INTERACTIVITY & SCRIPTS
   =================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // --- 0. THEME TOGGLE (DARK / LIGHT) ---
  const themeToggleBtn = document.getElementById('theme-toggle');
  const rootEl = document.documentElement;
  const savedTheme = localStorage.getItem('faiza_portfolio_theme');

  function applyTheme(theme) {
    if (theme === 'light') {
      rootEl.setAttribute('data-theme', 'light');
      if (themeToggleBtn) themeToggleBtn.innerHTML = '🌙 Dark';
    } else {
      rootEl.removeAttribute('data-theme');
      if (themeToggleBtn) themeToggleBtn.innerHTML = '☀️ Light';
    }
  }

  if (savedTheme) {
    applyTheme(savedTheme);
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const isLight = rootEl.getAttribute('data-theme') === 'light';
      const nextTheme = isLight ? 'dark' : 'light';
      applyTheme(nextTheme);
      localStorage.setItem('faiza_portfolio_theme', nextTheme);
    });
  }

  // --- 1. TYPEWRITER EFFECT ---
  const typewriterElement = document.getElementById('typewriter');
  const roles = [
    "AI Decision Intelligence Engineer",
    "Creator of BizChat AI (Gemini Enterprise)",
    "Full-Stack Python & PostgreSQL Specialist",
    "Joint Secretary @ ZGDC (Google Developer Club)",
    "Industrial Risk & Telemetry Architect",
    "24-Hour Rapid Bug Fix Specialist"
  ];
  
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typeSpeed = 80;

  function typeEffect() {
    if (!typewriterElement) return;
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      typewriterElement.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typeSpeed = 40;
    } else {
      typewriterElement.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typeSpeed = 80;
    }

    if (!isDeleting && charIndex === currentRole.length) {
      typeSpeed = 2200; // Pause at end of text
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typeSpeed = 500; // Pause before typing next word
    }

    setTimeout(typeEffect, typeSpeed);
  }
  typeEffect();

  // --- 2. PARTICLE CONSTELLATION CANVAS ---
  const canvas = document.getElementById('particle-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    const particles = [];
    const particleCount = Math.min(Math.floor(window.innerWidth / 22), 65);
    let mouse = { x: null, y: null, radius: 120 };

    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    window.addEventListener('mouseout', () => {
      mouse.x = null;
      mouse.y = null;
    });

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 2 + 1;
        this.speedX = (Math.random() - 0.5) * 0.7;
        this.speedY = (Math.random() - 0.5) * 0.7;
        this.baseX = this.x;
        this.baseY = this.y;
      }
      draw() {
        ctx.fillStyle = 'rgba(99, 102, 241, 0.45)';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.closePath();
        ctx.fill();
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x < 0 || this.x > width) this.speedX = -this.speedX;
        if (this.y < 0 || this.y > height) this.speedY = -this.speedY;

        // Mouse connection
        if (mouse.x != null) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < mouse.radius) {
            const forceDirectionX = dx / distance;
            const forceDirectionY = dy / distance;
            const force = (mouse.radius - distance) / mouse.radius;
            this.x -= forceDirectionX * force * 1.5;
            this.y -= forceDirectionY * force * 1.5;
          }
        }
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    function animateParticles() {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i++) {
        particles[i].draw();
        particles[i].update();

        // Connect particles within proximity
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 110) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(6, 182, 212, ${0.18 * (1 - dist / 110)})`;
            ctx.lineWidth = 0.8;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
            ctx.closePath();
          }
        }
      }
      requestAnimationFrame(animateParticles);
    }
    animateParticles();
  }

  // --- 3. FLAGSHIP SHOWCASE TABS & SCREENSHOT SWITCHER ---
  const showcaseTabs = document.querySelectorAll('.showcase-tab');
  const showcaseThumbs = document.querySelectorAll('.thumb-card');
  const showcaseImage = document.getElementById('showcase-image');
  const showcaseTitle = document.getElementById('showcase-title');
  const showcaseDesc = document.getElementById('showcase-desc');

  const showcaseData = {
    copilot: {
      src: "images/project-copilot.jpg",
      title: "Industrial AI Copilot & PostgreSQL Telemetry",
      caption: "Real-time decision intelligence engine grounded in live PostgreSQL telemetry with Plant Health Index (59/100) and Gemini LLM diagnostics."
    },
    overview: {
      src: "images/project-overview.jpg",
      title: "Executive Overview & Risk Diagnostics",
      caption: "High-level industrial telemetry dashboard displaying supplier counts, critical stock materials, and active risk alerts."
    },
    inventory: {
      src: "images/project-inventory.jpg",
      title: "Multi-Module Operations Desk (Inventory)",
      caption: "Granular inventory management with automatic shortage detection, reorder level alerts, and supplier deficit tracking."
    },
    login: {
      src: "images/project-login.jpg",
      title: "Secure Enterprise System Access",
      caption: "Role-based operator authentication protecting telemetry systems, executive plant controls, and production records."
    }
  };

  function switchShowcase(targetKey) {
    if (!showcaseData[targetKey]) return;

    showcaseTabs.forEach(t => {
      if (t.getAttribute('data-target') === targetKey) t.classList.add('active');
      else t.classList.remove('active');
    });

    showcaseThumbs.forEach(t => {
      if (t.getAttribute('data-target') === targetKey) t.classList.add('active');
      else t.classList.remove('active');
    });

    if (showcaseImage) {
      showcaseImage.style.opacity = '0';
      setTimeout(() => {
        showcaseImage.src = showcaseData[targetKey].src;
        showcaseImage.alt = showcaseData[targetKey].title;
        if (showcaseTitle) showcaseTitle.textContent = showcaseData[targetKey].title;
        if (showcaseDesc) showcaseDesc.textContent = showcaseData[targetKey].caption;
        showcaseImage.style.opacity = '1';
      }, 160);
    }
  }

  showcaseTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetKey = tab.getAttribute('data-target');
      switchShowcase(targetKey);
    });
  });

  showcaseThumbs.forEach(thumb => {
    thumb.addEventListener('click', () => {
      const targetKey = thumb.getAttribute('data-target');
      switchShowcase(targetKey);
    });
  });

  // --- 4. LIGHTBOX MODAL ---
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');
  const showcaseTrigger = document.querySelector('.showcase-img-container');

  function openLightbox(src, caption) {
    if (!lightboxModal) return;
    lightboxImg.src = src;
    lightboxCaption.textContent = caption || "";
    lightboxModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
  window.openLightbox = openLightbox;

  function closeLightbox() {
    if (!lightboxModal) return;
    lightboxModal.classList.remove('active');
    document.body.style.overflow = '';
  }
  window.closeLightbox = closeLightbox;

  if (showcaseTrigger) {
    showcaseTrigger.addEventListener('click', () => {
      openLightbox(showcaseImage.src, showcaseDesc ? showcaseDesc.textContent : '');
    });
  }

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) closeLightbox();
    });
  }

  // --- BIZCHAT AI & REAL ANALYSIS LIVE MODAL ---
  const bizchatModal = document.getElementById('bizchat-modal');
  const bizchatIframe = document.getElementById('bizchat-iframe');
  const bizchatClose = document.getElementById('bizchat-close');
  const modalTitleEl = document.getElementById('modal-app-title');
  const modalBadgeEl = document.getElementById('modal-app-badge');
  const modalExternalEl = document.getElementById('modal-app-external');

  window.openBizChatModal = function() {
    if (!bizchatModal) return;
    if (modalTitleEl) modalTitleEl.textContent = "🤖 BizChat AI — Executive Intelligence Consultant";
    if (modalBadgeEl) modalBadgeEl.textContent = "🟢 Gemini Enterprise Active";
    if (modalExternalEl) modalExternalEl.href = "https://bizchat-ai-three.vercel.app/";
    if (bizchatIframe) bizchatIframe.src = "https://bizchat-ai-three.vercel.app/";
    bizchatModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  window.openCgpaModal = function() {
    if (!bizchatModal) return;
    if (modalTitleEl) modalTitleEl.textContent = "∑ CGPA Studio — MATH 303 Real Analysis";
    if (modalBadgeEl) modalBadgeEl.textContent = "📐 Interactive Calculus & Limits";
    if (modalExternalEl) modalExternalEl.href = "cgpa-studio.html";
    if (bizchatIframe) bizchatIframe.src = "cgpa-studio.html";
    bizchatModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  window.closeBizChatModal = function() {
    if (!bizchatModal) return;
    bizchatModal.classList.remove('active');
    document.body.style.overflow = '';
  };

  if (bizchatClose) {
    bizchatClose.addEventListener('click', window.closeBizChatModal);
  }

  if (bizchatModal) {
    bizchatModal.addEventListener('click', (e) => {
      if (e.target === bizchatModal) window.closeBizChatModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
      window.closeBizChatModal();
    }
  });

  // --- 5. NAVBAR SCROLL & ACTIVE SPY ---
  const navbar = document.querySelector('.navbar');
  const sections = document.querySelectorAll('section[id], header[id], div[id="home"]');
  const navLinks = document.querySelectorAll('.nav-link');
  const backToTopBtn = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;

    // Navbar Scrolled State
    if (scrollY > 50) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }

    // Back to top button visibility
    if (scrollY > 400) {
      backToTopBtn?.classList.add('visible');
    } else {
      backToTopBtn?.classList.remove('visible');
    }

    // Active link highlighting
    let currentSection = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('active');
      }
    });
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // --- 6. MOBILE NAVIGATION TOGGLE ---
  const mobileToggle = document.getElementById('mobile-toggle');
  const navLinksContainer = document.getElementById('nav-links');

  if (mobileToggle && navLinksContainer) {
    mobileToggle.addEventListener('click', () => {
      navLinksContainer.classList.toggle('open');
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navLinksContainer.classList.remove('open');
      });
    });
  }

  // --- 7. TOAST NOTIFICATION & COPY EMAIL ---
  const toast = document.getElementById('toast-msg');
  const toastText = document.getElementById('toast-text');

  function showToast(message) {
    if (!toast || !toastText) return;
    toastText.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3200);
  }

  window.copyEmailAddress = function(e) {
    if (e) e.preventDefault();
    const email = "faizahanif192@gmail.com";
    navigator.clipboard.writeText(email).then(() => {
      showToast("Email faizahanif192@gmail.com copied to clipboard! 📋");
    }).catch(() => {
      showToast("Email: faizahanif192@gmail.com");
    });
  };

  // --- 8. CONTACT FORM SUBMIT HANDLER ---
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name-input')?.value || "";
      const email = document.getElementById('email-input')?.value || "";
      const subject = document.getElementById('subject-input')?.value || "Portfolio Contact";
      const message = document.getElementById('message-input')?.value || "";

      const mailtoUrl = `mailto:faizahanif192@gmail.com?subject=${encodeURIComponent(subject + " - from " + name)}&body=${encodeURIComponent("Name: " + name + "\nEmail: " + email + "\n\nMessage:\n" + message)}`;
      window.location.href = mailtoUrl;

      showToast("Opening your email client to send message... ✉️");
    });
  }
});
