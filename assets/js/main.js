/**
 * Thangaselvi T.A - Ultra Modern "ALIVE" Dark Portfolio Script
 * Full Animation Suite: Constellation Particles, 3D Tilts, Number Counters,
 * Scroll Reveals, Click Ripples, Cursor Aura, Web Audio & Modals
 */

// ==========================================
// 1. Projects Data (Exclusively the 6 Featured Live Projects)
// ==========================================
const projectsData = [
  {
    id: "flavora",
    title: "Flavora – Culinary & Dining Platform",
    category: "FoodTech & Hospitality",
    badge: "Live Website",
    badgeColor: "amber",
    tagline: "Fine-dining interactive restaurant web app with dynamic reservations",
    summary: "Flavora is an experiential culinary platform built for fine-dining restaurants. Features interactive seasonal menus with dietary filtering, seamless table reservations, chef special showcases, customer review integration, and fluid mobile ordering.",
    features: [
      "Dynamic menu categorizer with interactive pricing and dish imagery",
      "Real-time table reservation and guest request booking flow",
      "Interactive chef signature dish showcase with micro-animations",
      "Fully responsive and mobile-optimized for instant smartphone orders",
      "SEO-optimized semantic HTML with fast first-contentful paint"
    ],
    tech: ["React.js", "Tailwind CSS", "Vite", "Framer Motion", "Mobile-First UX"],
    liveUrl: "https://flavora-restaurant-site.lovable.app/",
    accentColor: "#f97316",
    gradient: "from-amber-500/20 via-orange-500/10 to-transparent",
    icon: "utensils"
  },
  {
    id: "campus-connect",
    title: "CampusConnect – Academic College Portal",
    category: "EdTech & Institutional",
    badge: "Live Website",
    badgeColor: "cyan",
    tagline: "Comprehensive college portal for academic departments & student admissions",
    summary: "A modern, expansive web portal engineered for colleges and higher education institutions. Delivers structured academic curriculum overviews, admission application funnels, faculty directories, campus facility tours, and upcoming institutional event boards.",
    features: [
      "Multi-department academic catalog with syllabus and faculty breakdown",
      "Online student inquiry and prospective admissions routing funnel",
      "Virtual campus gallery and facilities tour showcase",
      "Interactive academic event calendar with countdown alerts",
      "Strict keyboard accessibility and high-contrast dark/light mode balance"
    ],
    tech: ["React.js", "TypeScript", "Tailwind CSS", "Lucide Icons", "Web Accessibility"],
    liveUrl: "https://collgesite.lovable.app/",
    accentColor: "#38bdf8",
    gradient: "from-sky-500/20 via-cyan-500/10 to-transparent",
    icon: "graduation-cap"
  },
  {
    id: "zentra",
    title: "Zentra – Next-Gen SaaS Workspace",
    category: "SaaS & Productivity",
    badge: "Live Production App",
    badgeColor: "purple",
    tagline: "Cyber-dark productivity dashboard and team sprint workspace",
    summary: "Zentra is an ultra-sleek SaaS workflow application engineered to boost team velocity and sprint management. Featuring an obsidian-dark interface, real-time Kanban project boards, metric visualization charts, and customizable team productivity widgets.",
    features: [
      "Kanban workflow boards with drag-and-drop task status progression",
      "Interactive productivity analytics and sprint completion graphs",
      "High-contrast obsidian theme with cyber-neon glowing status indicators",
      "Modular dashboard cards for rapid team notes and deadline prioritization",
      "Blazing fast client-side routing and minimal payload architecture"
    ],
    tech: ["Next.js", "React.js", "Tailwind CSS", "Vercel", "TypeScript", "Lucide UI"],
    liveUrl: "https://zentra.vercel.app/",
    accentColor: "#a855f7",
    gradient: "from-purple-500/20 via-fuchsia-500/10 to-transparent",
    icon: "kanban"
  },
  {
    id: "kineticcore",
    title: "KineticCore – Motion & Digital Design Studio",
    category: "Creative Agency & UI/UX",
    badge: "Live Showcase",
    badgeColor: "cyan",
    tagline: "High-energy creative agency platform with kinetic typography and motion",
    summary: "KineticCore represents a forward-thinking digital agency website featuring fluid scroll dynamics, expressive kinetic typography, dynamic layout shifts, and deep interactive project reels tailored for modern design studios and creative clients.",
    features: [
      "Fluid kinetic typography with scroll-linked velocity animations",
      "Interactive agency case study reel with full-bleed visual showcases",
      "Bespoke creative design system with custom cursor and physics interactions",
      "Optimized WebGL/CSS micro-animations respecting reduced motion preferences",
      "Hosted on Google Firebase with global CDN caching"
    ],
    tech: ["React.js", "Firebase Hosting", "CSS Animations", "Creative UI", "Modern Typography"],
    liveUrl: "https://kineticcore-design.web.app/",
    accentColor: "#06b6d4",
    gradient: "from-cyan-500/20 via-teal-500/10 to-transparent",
    icon: "sparkles"
  },
  {
    id: "eyeq",
    title: "EyeQ Surveillance – AI Video Security",
    category: "AI & Smart Security",
    badge: "Live AI Platform",
    badgeColor: "emerald",
    tagline: "Intelligent security operations center with automated threat detection",
    summary: "EyeQ Surveillance is an intelligent video security management application designed for enterprise facilities and smart campuses. It models multi-camera live feeds, automated perimeter intrusion alerts, event heatmaps, and AI threat tagging.",
    features: [
      "Multi-stream video camera matrix mockup with real-time status monitors",
      "AI anomaly and intrusion notification timeline with timestamped alerts",
      "Incident filtering by severity (Critical, Warning, Info) with log exports",
      "Custom surveillance dashboard optimized for low-latency operational centers",
      "Responsive layout scaling across wall displays, desktop, and tablets"
    ],
    tech: ["React.js", "AI Computer Vision UI", "Tailwind CSS", "Real-Time Feeds", "Vite"],
    liveUrl: "https://eyeqsurveillance.lovable.app",
    accentColor: "#10b981",
    gradient: "from-emerald-500/20 via-green-500/10 to-transparent",
    icon: "shield-alert"
  },
  {
    id: "srimadhuram",
    title: "Sri Madhuram – Event Catering & Booking",
    category: "E-Commerce & Hospitality",
    badge: "Live Business App",
    badgeColor: "amber",
    tagline: "Traditional catering order builder with custom packages and WhatsApp routing",
    summary: "A customized catering and event hospitality web app crafted for traditional weddings and corporate functions. Includes dynamic buffet/leaf menu item builders, guest count price calculators, and seamless one-click order confirmation via direct WhatsApp API.",
    features: [
      "Interactive dish selector supporting traditional South Indian banquet menus",
      "Instant guest count budgeting tool with dynamic cost estimation",
      "Direct-to-WhatsApp automated itinerary and quotation generation",
      "Customer testimonial sliders and event photo galleries",
      "Optimized for high-volume local mobile users with instant load times"
    ],
    tech: ["React.js", "WhatsApp Business API", "Tailwind CSS", "JavaScript", "Mobile-First UX"],
    liveUrl: "https://srimadhuramcatering.lovable.app",
    accentColor: "#f59e0b",
    gradient: "from-yellow-500/20 via-amber-500/10 to-transparent",
    icon: "utensils-crossed"
  }
];

// ==========================================
// 2. Audio Micro-Feedback Engine (Web Audio API)
// ==========================================
class SoundEngine {
  constructor() {
    this.enabled = false;
    this.ctx = null;
  }

  init() {
    if (!this.ctx && (window.AudioContext || window.webkitAudioContext)) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
    }
  }

  toggle() {
    this.enabled = !this.enabled;
    localStorage.setItem('thanga_sound_enabled', this.enabled);
    if (this.enabled) {
      this.init();
      this.playBeep(650, 0.04, 0.08);
    }
    return this.enabled;
  }

  playClick() {
    if (!this.enabled) return;
    this.init();
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    this.playBeep(800, 0.03, 0.05);
  }

  playPop() {
    if (!this.enabled) return;
    this.init();
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    this.playBeep(480, 0.04, 0.09);
  }

  playBeep(freq, duration, gainValue = 0.05) {
    if (!this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      gain.gain.setValueAtTime(gainValue, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch (e) {
      // Audio fallback
    }
  }
}

const sound = new SoundEngine();

// ==========================================
// 3. Alive Constellation Particle Galaxy Canvas
// ==========================================
function initAmbientCanvas() {
  const canvas = document.getElementById('ambient-canvas');
  if (!canvas) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    canvas.style.display = 'none';
    return;
  }

  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const mouse = { x: null, y: null, radius: 170 };

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  const particleCount = Math.min(Math.floor(window.innerWidth / 15), 90);
  const particles = [];

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.size = Math.random() * 2.4 + 0.8;
      this.vx = (Math.random() - 0.5) * 0.5;
      this.vy = (Math.random() - 0.5) * 0.5;
      this.alpha = Math.random() * 0.55 + 0.3;
      this.color = Math.random() > 0.4 ? '#38bdf8' : '#c084fc';
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0) this.x = width;
      else if (this.x > width) this.x = 0;
      if (this.y < 0) this.y = height;
      else if (this.y > height) this.y = 0;

      // Mouse interactive push/pull physics
      if (mouse.x !== null && mouse.y !== null) {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          const angle = Math.atan2(dy, dx);
          this.x -= Math.cos(angle) * force * 2.2;
          this.y -= Math.sin(angle) * force * 2.2;
        }
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.globalAlpha = this.alpha;
      ctx.fill();
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  let isRunning = true;
  document.addEventListener('visibilitychange', () => {
    isRunning = !document.hidden;
  });

  function animate() {
    if (isRunning) {
      ctx.clearRect(0, 0, width, height);

      // Connect particle to particle lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 125) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = '#38bdf8';
            ctx.globalAlpha = (1 - dist / 125) * 0.22;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        // Direct Constellation Lines to Mouse Cursor
        if (mouse.x !== null && mouse.y !== null) {
          const dxM = mouse.x - particles[i].x;
          const dyM = mouse.y - particles[i].y;
          const distM = Math.sqrt(dxM * dxM + dyM * dyM);
          if (distM < mouse.radius) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = '#818cf8';
            ctx.globalAlpha = (1 - distM / mouse.radius) * 0.35;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      particles.forEach((p) => {
        p.update();
        p.draw();
      });
    }
    requestAnimationFrame(animate);
  }

  animate();
}

// ==========================================
// 4. Cursor Glow Aura Follower
// ==========================================
function initCursorGlow() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.innerWidth < 768) return;

  const glow = document.createElement('div');
  glow.className = 'cursor-glow-follower';
  document.body.appendChild(glow);

  let mouseX = -100, mouseY = -100;
  let currentX = -100, currentY = -100;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function update() {
    currentX += (mouseX - currentX) * 0.14;
    currentY += (mouseY - currentY) * 0.14;
    glow.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
    requestAnimationFrame(update);
  }
  update();
}

// ==========================================
// 5. Card Spotlight Tracking
// ==========================================
function initCardSpotlight() {
  document.querySelectorAll('.alive-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });
}

// ==========================================
// 6. Interactive 3D Tilt on ALL Cards & Hero Portrait
// ==========================================
function init3DTiltEffects() {
  if (window.innerWidth < 1024 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // Hero portrait tilt
  const portrait = document.getElementById('hero-portrait-card');
  if (portrait) {
    portrait.addEventListener('mousemove', (e) => {
      const rect = portrait.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -9;
      const rotateY = ((x - centerX) / centerX) * 9;
      portrait.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03)`;
    });

    portrait.addEventListener('mouseleave', () => {
      portrait.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    });
  }

  // Project cards 3D tilt
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -7;
      const rotateY = ((x - centerX) / centerX) * 7;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px) scale3d(1.02, 1.02, 1.02)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px) scale3d(1, 1, 1)';
    });
  });
}

// ==========================================
// 7. Scroll-Triggered Reveal Animations
// ==========================================
function initScrollReveal() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('revealed'));
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ==========================================
// 8. Animated Number Counters on Scroll
// ==========================================
function initNumberCounters() {
  const statElements = document.querySelectorAll('.counter-val');
  if (!statElements.length) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const targetValue = parseFloat(el.getAttribute('data-target'));
        const suffix = el.getAttribute('data-suffix') || '';
        const isDecimal = el.getAttribute('data-decimal') === 'true';
        const duration = 1600;
        const startTime = performance.now();

        function count(now) {
          const elapsed = now - startTime;
          const progress = Math.min(elapsed / duration, 1);
          // Ease-out cubic
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = eased * targetValue;

          el.textContent = (isDecimal ? current.toFixed(1) : Math.floor(current)) + suffix;

          if (progress < 1) {
            requestAnimationFrame(count);
          } else {
            el.textContent = (isDecimal ? targetValue.toFixed(1) : targetValue) + suffix;
          }
        }

        requestAnimationFrame(count);
        obs.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  statElements.forEach(el => observer.observe(el));
}

// ==========================================
// 9. Click Ripple Animation
// ==========================================
function initRippleEffect() {
  document.querySelectorAll('.btn-alive-primary, .btn-alive-secondary, .sound-toggle-btn').forEach(button => {
    button.addEventListener('click', function (e) {
      const circle = document.createElement('span');
      const diameter = Math.max(button.clientWidth, button.clientHeight);
      const radius = diameter / 2;
      const rect = button.getBoundingClientRect();

      circle.style.width = circle.style.height = `${diameter}px`;
      circle.style.left = `${e.clientX - rect.left - radius}px`;
      circle.style.top = `${e.clientY - rect.top - radius}px`;
      circle.classList.add('ripple');

      const existing = button.querySelector('.ripple');
      if (existing) existing.remove();

      button.appendChild(circle);
      setTimeout(() => circle.remove(), 600);
    });
  });
}

// ==========================================
// 10. Typewriter Effect
// ==========================================
function initTypewriter() {
  const target = document.getElementById('typewriter-text');
  if (!target) return;

  const phrases = [
    "Full Stack Developer",
    "React.js & Next.js Engineer",
    "Node.js & REST API Specialist",
    "TypeScript & Scalable UI Architect",
    "Database & PostgreSQL Designer"
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typeSpeed = 75;

  function type() {
    const current = phrases[phraseIndex];

    if (isDeleting) {
      target.textContent = current.substring(0, charIndex - 1);
      charIndex--;
      typeSpeed = 35;
    } else {
      target.textContent = current.substring(0, charIndex + 1);
      charIndex++;
      typeSpeed = 85;
    }

    if (!isDeleting && charIndex === current.length) {
      isDeleting = true;
      typeSpeed = 1900;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typeSpeed = 350;
    }

    setTimeout(type, typeSpeed);
  }

  type();
}

// ==========================================
// 11. Live Indian Standard Time
// ==========================================
function updateLiveTime() {
  const el = document.getElementById('live-time');
  if (!el) return;

  const now = new Date();
  const options = {
    timeZone: 'Asia/Kolkata',
    hour12: true,
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit'
  };
  const timeString = new Intl.DateTimeFormat('en-US', options).format(now);
  el.textContent = `${timeString} IST`;
}

// ==========================================
// 12. SVG Icons Helper
// ==========================================
function getIconSvg(iconName) {
  const icons = {
    "utensils": `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 2v20M6 2v20M6 7a4 4 0 014 4v9M14 11v9a4 4 0 004-4V2"/></svg>`,
    "graduation-cap": `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"/></svg>`,
    "kanban": `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2"/></svg>`,
    "sparkles": `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/></svg>`,
    "shield-alert": `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>`,
    "utensils-crossed": `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"/></svg>`
  };
  return icons[iconName] || icons["sparkles"];
}

// ==========================================
// 13. Render Featured 6 Projects
// ==========================================
function renderProjects() {
  const container = document.getElementById('projects-grid');
  if (!container) return;

  container.innerHTML = projectsData.map((project, idx) => {
    return `
      <article class="alive-card rounded-2xl project-card group relative overflow-hidden reveal delay-${(idx % 3 + 1) * 100}" data-id="${project.id}">
        
        <!-- Interactive browser mockup header bar -->
        <div class="p-3 bg-[#090d16] border-b border-white/[0.08] flex items-center justify-between">
          <div class="flex items-center gap-1.5">
            <span class="w-2.5 h-2.5 rounded-full bg-red-500/70 inline-block"></span>
            <span class="w-2.5 h-2.5 rounded-full bg-yellow-500/70 inline-block"></span>
            <span class="w-2.5 h-2.5 rounded-full bg-emerald-500/70 inline-block"></span>
          </div>
          <div class="flex-1 max-w-[200px] sm:max-w-[260px] mx-3 px-2.5 py-1 rounded-md bg-black/40 border border-white/5 text-[11px] font-mono text-slate-400 truncate text-center">
            ${project.liveUrl.replace('https://', '')}
          </div>
          <div class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
        </div>

        <!-- Project Visual Banner with Radar Glow -->
        <div class="project-media p-6 flex flex-col justify-between relative bg-gradient-to-br ${project.gradient}">
          <div class="radar-sweep"></div>
          
          <div class="flex items-center justify-between z-10">
            <span class="badge-tag">
              <span class="status-indicator"></span>
              ${project.badge}
            </span>
            <div class="text-cyan-400 p-2 rounded-xl bg-white/5 border border-white/10 group-hover:scale-110 group-hover:border-cyan-400/50 transition-all duration-300">
              ${getIconSvg(project.icon)}
            </div>
          </div>
          
          <div class="mockup-overlay"></div>
          
          <div class="z-10 mt-auto">
            <span class="text-[11px] font-mono uppercase tracking-wider text-cyan-300 font-semibold">${project.category}</span>
            <h3 class="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors mt-0.5">
              ${project.title}
            </h3>
            <p class="text-xs text-slate-400 font-mono mt-1 line-clamp-1">${project.tagline}</p>
          </div>
        </div>

        <!-- Project Details Body -->
        <div class="p-6 flex-1 flex flex-col justify-between bg-[#0c101d]">
          <p class="text-sm text-slate-300 leading-relaxed mb-4 line-clamp-3">
            ${project.summary}
          </p>

          <!-- Tech stack pills -->
          <div class="flex flex-wrap gap-1.5 mb-6">
            ${project.tech.map(t => `
              <span class="text-[11px] font-mono px-2.5 py-1 rounded-md bg-white/[0.04] text-slate-300 border border-white/[0.08] hover:border-cyan-400/40 hover:text-white transition-colors">
                ${t}
              </span>
            `).join('')}
          </div>

          <!-- Action buttons -->
          <div class="pt-4 border-t border-white/[0.08] flex items-center justify-between gap-3">
            <button 
              type="button" 
              class="quick-view-btn text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-1.5 transition-colors py-2 px-1 focus-visible:ring-2 focus-visible:ring-cyan-400 rounded"
              data-project-id="${project.id}"
              aria-label="View details for ${project.title}">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
              <span>Quick Details</span>
            </button>

            <a 
              href="${project.liveUrl}" 
              target="_blank" 
              rel="noopener noreferrer" 
              class="btn-alive-primary text-xs py-2 px-4 rounded-xl flex items-center gap-1.5 shadow-sm hover:scale-[1.04] transition-all"
              aria-label="Open live site for ${project.title}">
              <span>Launch Live</span>
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
            </a>
          </div>
        </div>

      </article>
    `;
  }).join('');

  // Re-attach modal listeners
  document.querySelectorAll('.quick-view-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      sound.playClick();
      const pId = e.currentTarget.getAttribute('data-project-id');
      openProjectModal(pId);
    });
  });

  // Re-bind effects
  initCardSpotlight();
  init3DTiltEffects();
  initScrollReveal();
}

// ==========================================
// 14. Modal Dialog Controller
// ==========================================
function openProjectModal(projectId) {
  const project = projectsData.find(p => p.id === projectId);
  if (!project) return;

  const modal = document.getElementById('project-modal');
  const modalContent = document.getElementById('modal-body');
  if (!modal || !modalContent) return;

  modalContent.innerHTML = `
    <div class="flex items-start justify-between gap-4 mb-4">
      <div>
        <div class="flex items-center gap-2 mb-2">
          <span class="badge-tag">
            <span class="status-indicator"></span>
            ${project.badge}
          </span>
          <span class="text-xs text-slate-400 font-mono">• ${project.category}</span>
        </div>
        <h2 class="text-2xl font-bold text-white">${project.title}</h2>
        <p class="text-sm text-cyan-400 font-medium mt-0.5">${project.tagline}</p>
      </div>
      <button 
        id="close-modal-btn" 
        class="text-slate-400 hover:text-white p-2 rounded-xl bg-white/5 border border-white/10 transition-colors focus-visible:ring-2 focus-visible:ring-cyan-400"
        aria-label="Close modal dialog">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
      </button>
    </div>

    <div class="space-y-6">
      <div class="p-4 rounded-xl bg-white/[0.03] border border-white/[0.08]">
        <h3 class="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-2">Overview</h3>
        <p class="text-slate-200 text-sm leading-relaxed">${project.summary}</p>
      </div>

      <div>
        <h3 class="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-3">Key Features & Architecture</h3>
        <ul class="space-y-2.5">
          ${project.features.map(f => `
            <li class="flex items-start gap-2.5 text-sm text-slate-300">
              <svg class="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
              <span>${f}</span>
            </li>
          `).join('')}
        </ul>
      </div>

      <div>
        <h3 class="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-2">Technology Stack</h3>
        <div class="flex flex-wrap gap-2">
          ${project.tech.map(t => `
            <span class="text-xs font-mono px-3 py-1.5 rounded-lg bg-cyan-950/40 text-cyan-300 border border-cyan-800/40">
              ${t}
            </span>
          `).join('')}
        </div>
      </div>

      <div class="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
        <div class="text-xs text-slate-400">
          Live URL: <a href="${project.liveUrl}" target="_blank" class="text-cyan-400 underline font-mono break-all">${project.liveUrl}</a>
        </div>
        <a 
          href="${project.liveUrl}" 
          target="_blank" 
          rel="noopener noreferrer" 
          class="btn-alive-primary py-2.5 px-6 rounded-xl text-sm inline-flex items-center gap-2 font-semibold shadow-lg">
          <span>Open Live Website</span>
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
        </a>
      </div>
    </div>
  `;

  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';

  const closeBtn = document.getElementById('close-modal-btn');
  if (closeBtn) {
    closeBtn.focus();
    closeBtn.onclick = closeModal;
  }
}

function closeModal() {
  const modal = document.getElementById('project-modal');
  if (!modal) return;
  modal.classList.add('hidden');
  document.body.style.overflow = '';
  sound.playPop();
}

// ==========================================
// 15. Toast Notifications
// ==========================================
function showToast(message, duration = 3000) {
  const toast = document.getElementById('toast-notification');
  const textEl = document.getElementById('toast-message');
  if (!toast || !textEl) return;

  textEl.textContent = message;
  toast.classList.add('show');
  sound.playPop();

  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.classList.remove('show');
  }, duration);
}

// ==========================================
// 16. Copy to Clipboard
// ==========================================
function setupClipboardButtons() {
  document.querySelectorAll('[data-copy]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      sound.playClick();
      const textToCopy = el.getAttribute('data-copy');
      navigator.clipboard.writeText(textToCopy).then(() => {
        showToast(`Copied to clipboard: ${textToCopy}`);
      }).catch(() => {
        showToast(`Selected: ${textToCopy}`);
      });
    });
  });
}

// ==========================================
// 17. Multi-Channel Contact Form (WhatsApp + Email)
// ==========================================
function getContactFormValues() {
  const name = document.getElementById('form-name')?.value.trim();
  const email = document.getElementById('form-email')?.value.trim();
  const subject = document.getElementById('form-subject')?.value.trim() || 'Portfolio Inquiry';
  const message = document.getElementById('form-message')?.value.trim();

  if (!name || !email || !message) {
    showToast('⚠️ Please fill out your Name, Email, and Message.');
    return null;
  }
  return { name, email, subject, message };
}

function sendViaWhatsApp(data) {
  const phone = '916382269958';
  const text = `*New Portfolio Inquiry for Thangaselvi T.A*\n\n*Name:* ${data.name}\n*Email:* ${data.email}\n*Subject:* ${data.subject}\n\n*Message:*\n${data.message}`;
  const waUrl = `https://api.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(text)}`;
  window.open(waUrl, '_blank');
}

function sendViaEmail(data) {
  const recipient = 'balaselvi0927@gmail.com';
  const emailBody = `Hi Thangaselvi,\n\nName: ${data.name}\nEmail: ${data.email}\nSubject: ${data.subject}\n\nMessage:\n${data.message}\n\n---\nSent from Portfolio Website`;
  const mailtoUrl = `mailto:${recipient}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(emailBody)}`;
  window.location.href = mailtoUrl;
}

function setupContactForm() {
  const form = document.getElementById('contact-form');
  const deliveryNote = document.getElementById('delivery-note');
  if (!form) return;

  // Update delivery note text when channel radio option changes
  document.querySelectorAll('input[name="delivery-channel"]').forEach(radio => {
    radio.addEventListener('change', (e) => {
      sound.playPop();
      if (!deliveryNote) return;
      if (e.target.value === 'whatsapp') {
        deliveryNote.textContent = 'Directly opens WhatsApp chat (+91 6382269958)';
      } else if (e.target.value === 'email') {
        deliveryNote.textContent = 'Directly opens Email to balaselvi0927@gmail.com';
      } else {
        deliveryNote.textContent = 'Routes to WhatsApp (+91 6382269958) & Email';
      }
    });
  });

  // Main Form Submit: dispatches based on selected channel (Both / WhatsApp / Email)
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    sound.playClick();

    const data = getContactFormValues();
    if (!data) return;

    const channelEl = document.querySelector('input[name="delivery-channel"]:checked');
    const channel = channelEl ? channelEl.value : 'both';

    if (channel === 'whatsapp') {
      showToast('💬 Opening WhatsApp to send message...');
      sendViaWhatsApp(data);
    } else if (channel === 'email') {
      showToast('✉️ Opening email client to send message...');
      sendViaEmail(data);
    } else {
      // Default: Send to Both!
      showToast('🚀 Sending to BOTH WhatsApp & Email...');
      sendViaWhatsApp(data);
      setTimeout(() => {
        sendViaEmail(data);
      }, 700);
    }

    form.reset();
  });
}

// ==========================================
// 18. Navigation Scroll & Sound Toggles
// ==========================================
function setupNavigation() {
  const nav = document.getElementById('navbar');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    if (nav) {
      if (scrollY > 40) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
    }

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('text-cyan-400', 'bg-white/[0.04]');
            link.classList.remove('text-slate-300');
          } else {
            link.classList.remove('text-cyan-400', 'bg-white/[0.04]');
            link.classList.add('text-slate-300');
          }
        });
      }
    });
  });

  // Mobile menu toggle
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener('click', () => {
      sound.playClick();
      const isExpanded = mobileToggle.getAttribute('aria-expanded') === 'true';
      mobileToggle.setAttribute('aria-expanded', !isExpanded);
      mobileMenu.classList.toggle('hidden');
    });

    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Sound toggle button in header
  const soundBtn = document.getElementById('sound-toggle');
  if (soundBtn) {
    if (sound.enabled) {
      soundBtn.classList.add('active');
      soundBtn.innerHTML = `<span>🔊</span> Sound On`;
    } else {
      soundBtn.classList.remove('active');
      soundBtn.innerHTML = `<span>🔇</span> Sound Off`;
    }
    soundBtn.addEventListener('click', () => {
      const state = sound.toggle();
      if (state) {
        soundBtn.classList.add('active');
        soundBtn.innerHTML = `<span>🔊</span> Sound On`;
        showToast('Sound effects enabled');
      } else {
        soundBtn.classList.remove('active');
        soundBtn.innerHTML = `<span>🔇</span> Sound Off`;
        showToast('Sound effects muted');
      }
    });
  }
}

// Global keyboard & backdrop listeners
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

document.getElementById('project-modal')?.addEventListener('click', (e) => {
  if (e.target.id === 'project-modal') closeModal();
});

// ==========================================
// Initialization on DOMContentLoaded
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  initAmbientCanvas();
  initCursorGlow();
  initTypewriter();
  renderProjects();
  initCardSpotlight();
  init3DTiltEffects();
  initNumberCounters();
  initScrollReveal();
  initRippleEffect();
  setupClipboardButtons();
  setupContactForm();
  setupNavigation();

  updateLiveTime();
  setInterval(updateLiveTime, 1000);

  document.querySelectorAll('.btn-alive-primary, .btn-alive-secondary').forEach(b => {
    b.addEventListener('click', () => sound.playClick());
  });
});
