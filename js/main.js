/**
 * Aaqib Khalique — Portfolio UI Interactions & WhatsApp Project Composer
 * Frontend-only vanilla ES module. Zero external dependencies.
 */

const WHATSAPP_NUMBER = '923228253110';

const PROJECTS = {
  umrah: {
    meta: 'Flagship · Live on Google Play · 380+ Downloads',
    title: 'Umrah Travel Companion App & Admin Portal',
    image: 'assets/project-umrah.jpg',
    imageAlt: 'Umrah Travel Companion mobile app and branch admin portal visualization',
    summary:
      'Designed, engineered, and launched a complete two-sided travel platform for Noor Ul Harmain Travel & Tours. Customers log in to access hotels, ziyarat schedules, meal vouchers, and tickets, while branch staff manage accounts, itineraries, and live conversations from a dedicated web portal.',
    highlights: [
      'Two-sided architecture linking a cross-platform mobile app, branch web portal, ASP.NET Core API, and SQL Server database.',
      'Real-time customer–branch chat built with SignalR supporting text, voice, photos, video, and document sharing.',
      'Firebase Cloud Messaging (FCM) push notifications for instant trip updates and chat alerts.',
      'In-app Umrah & Hajj package browsing with custom quote request workflows.',
      'Owned full lifecycle from requirements to deployment, Google Play release, and ongoing updates.',
    ],
    stack: ['.NET MAUI', 'ASP.NET Core', 'SignalR', 'Firebase FCM', 'SQL Server', 'Google Play'],
    liveUrl: 'https://play.google.com/store/apps/details?id=com.companyname.noorulharmain',
    liveLabel: 'View on Google Play',
    waTopic: 'Hi Aaqib, I saw your Umrah Travel Companion app and would like to discuss a similar mobile & web platform.',
  },
  bookingmonster: {
    meta: 'Repeat US Client · SaaS Platform',
    title: 'BookingMonster: Booking & Management Platform',
    image: 'assets/project-booking.jpg',
    imageAlt: 'BookingMonster reservation, POS checkout, and management platform 3D interface visualization',
    summary:
      'Built an all-in-one reservation and operations platform for a repeat client in the United States. Combines customer bookings, staff scheduling, digital waivers, POS checkout, invoicing, and CRM workflows inside a reusable component architecture.',
    highlights: [
      'Unified reservations, staff operations, digital waivers, POS checkout, and invoicing in one maintainable codebase.',
      'Designed modular MudBlazor UI components engineered for future SaaS expansion, payments, and real-time updates.',
      'Earned repeat engagements and a 5-star testimonial: "The final result exceeded my expectations."',
    ],
    stack: ['Blazor', '.NET MAUI', 'MudBlazor', 'C#', 'ASP.NET Core', 'SQL Server'],
    waTopic: 'Hi Aaqib, I saw your BookingMonster platform and would like to discuss a booking or SaaS web application.',
  },
  marketplace: {
    meta: 'Mobile Product · Blazor Hybrid',
    title: 'Home Service Marketplace App',
    image: 'assets/project-marketplace.jpg',
    imageAlt: 'Home Service Marketplace cross-platform mobile booking app showcase',
    summary:
      'Cross-platform mobile application for booking everyday home services including plumbing, electrical repairs, and cleaning. Features structured service discovery, streamlined booking workflows, and task status tracking.',
    highlights: [
      'Built with .NET MAUI Blazor Hybrid and MudBlazor for consistent, responsive mobile experiences.',
      'Structured booking flow from service selection and scheduling through task tracking and completion.',
      'Maintainable layered frontend architecture ready to connect with payment gateways and real-time dispatch.',
    ],
    stack: ['.NET MAUI', 'Blazor Hybrid', 'MudBlazor', 'C#', 'REST API'],
    waTopic: 'Hi Aaqib, I saw your Home Service Marketplace app and want to discuss building a mobile marketplace.',
  },
  taskflow: {
    meta: 'Productivity System · Responsive Web & Mobile',
    title: 'Project & Task Management System',
    image: 'assets/project-tasks.jpg',
    imageAlt: 'Project and task management kanban dashboard 3D visualization',
    summary:
      'Modern project coordination platform enabling teams to create projects, assign tasks, track progress milestones, and review real-time status across responsive dashboards built with Blazor Hybrid and MudBlazor.',
    highlights: [
      'Clean project creation, task assignment, status transitions, and milestone progress visibility.',
      'Responsive dashboard interfaces designed for both desktop operations and on-the-go mobile checks.',
      'Built on reusable Blazor Hybrid components for fast iteration and easy future scaling.',
    ],
    stack: ['Blazor Hybrid', 'MudBlazor', 'C#', 'ASP.NET Core', 'SQL Server'],
    waTopic: 'Hi Aaqib, I saw your Project & Task Management System and want to discuss a custom workflow tool.',
  },
  sftp: {
    meta: 'Upwork Client · Windows & macOS Desktop',
    title: 'Cross-Platform Desktop MVP (Windows & macOS)',
    image: 'assets/project-sftp.jpg',
    imageAlt: 'Cross-platform Windows and macOS SFTP desktop architecture visualization',
    summary:
      'Delivered an end-to-end desktop MVP running natively on both Windows and macOS using .NET MAUI. Focused on reliable, secure SFTP file upload and download workflows with thorough validation and resilient error handling.',
    highlights: [
      'Single-codebase desktop application targeting Windows and macOS via .NET MAUI.',
      'Secure SFTP upload/download pipelines with edge-case validation and clear user-facing error recovery.',
      'Delivered independently for an Upwork client with direct requirement discovery and milestone demos.',
    ],
    stack: ['.NET MAUI', 'C#', 'SFTP', 'Windows', 'macOS'],
    waTopic: 'Hi Aaqib, I saw your cross-platform .NET MAUI desktop MVP and would like to discuss a desktop app project.',
  },
};

function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

// Toast Notification Helper
let toastTimer;
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2800);
}

// Header scroll state, scroll progress bar & active section tracking
function initScrollChrome() {
  const header = document.getElementById('site-header');
  const progressBar = document.getElementById('scroll-progress');
  const navLinks = Array.from(document.querySelectorAll('.nav-link[href^="#"]'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  function onScroll() {
    const y = window.scrollY;
    header?.classList.toggle('is-scrolled', y > 24);

    if (progressBar) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(Math.max(y / max, 0), 1) : 0;
      progressBar.style.transform = `scaleX(${pct})`;
    }

    // Active nav section highlight
    let currentId = '';
    const offset = window.innerHeight * 0.32;
    sections.forEach((sec) => {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= offset && rect.bottom > 100) {
        currentId = sec.id;
      }
    });

    navLinks.forEach((link) => {
      const matches = link.getAttribute('href') === `#${currentId}`;
      link.classList.toggle('is-active', matches);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// Mobile navigation drawer
function initMobileDrawer() {
  const toggle = document.getElementById('menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  if (!toggle || !drawer) return;

  function setOpen(open) {
    toggle.setAttribute('aria-expanded', String(open));
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  toggle.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    setOpen(!isOpen);
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 780) setOpen(false);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setOpen(false);
  });
}

// Reveal animations on scroll
function initReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  items.forEach((el) => observer.observe(el));
}

// Subtle 3D tilt micro-interaction on portrait and featured cards (pointer devices only)
function initTilt() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  const targets = document.querySelectorAll('[data-tilt]');
  targets.forEach((el) => {
    const strength = parseFloat(el.dataset.tilt || '7');
    el.addEventListener('pointermove', (e) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      const rx = (-py * strength).toFixed(2);
      const ry = (px * strength).toFixed(2);
      el.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0)`;
    });
    el.addEventListener('pointerleave', () => {
      el.style.transform = '';
    });
  });
}

// Project category filtering
function initProjectFilters() {
  const buttons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');
  if (!buttons.length || !cards.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });

      cards.forEach((card) => {
        const tags = (card.dataset.category || '').split(' ');
        const show = filter === 'all' || tags.includes(filter);
        card.classList.toggle('is-hidden', !show);
      });
    });
  });
}

// Project Case-Study Modal
function initProjectModal() {
  const backdrop = document.getElementById('project-modal');
  if (!backdrop) return;

  const closeBtn = document.getElementById('modal-close');
  const img = document.getElementById('modal-img');
  const meta = document.getElementById('modal-meta');
  const title = document.getElementById('modal-title');
  const summary = document.getElementById('modal-summary');
  const bullets = document.getElementById('modal-bullets');
  const stack = document.getElementById('modal-stack');
  const liveBtn = document.getElementById('modal-live-btn');
  const waBtn = document.getElementById('modal-wa-btn');

  let lastTrigger = null;

  function openModal(key, triggerEl) {
    const data = PROJECTS[key];
    if (!data) return;
    lastTrigger = triggerEl || null;

    img.src = data.image;
    img.alt = data.imageAlt;
    meta.textContent = data.meta;
    title.textContent = data.title;
    summary.textContent = data.summary;

    bullets.innerHTML = data.highlights.map((item) => `<li>${item}</li>`).join('');
    stack.innerHTML = data.stack.map((tech) => `<span class="stack-item">${tech}</span>`).join('');

    if (data.liveUrl) {
      liveBtn.href = data.liveUrl;
      liveBtn.textContent = data.liveLabel || 'View Live';
      liveBtn.style.display = 'inline-flex';
    } else {
      liveBtn.style.display = 'none';
    }

    waBtn.href = buildWhatsAppUrl(data.waTopic);

    backdrop.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeBtn?.focus();
  }

  function closeModal() {
    backdrop.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    lastTrigger?.focus();
  }

  document.querySelectorAll('[data-project-open]').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.dataset.projectOpen, btn));
  });

  closeBtn?.addEventListener('click', closeModal);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && backdrop.classList.contains('is-open')) {
      closeModal();
    }
  });
}

// 1-Click Copy Email / Phone buttons
function initCopyButtons() {
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied: ${value}`);
      } catch {
        // Fallback for restricted clipboard contexts
        const input = document.createElement('textarea');
        input.value = value;
        input.style.position = 'fixed';
        input.style.opacity = '0';
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
        showToast(`Copied: ${value}`);
      }
    });
  });
}

// Interactive WhatsApp Inquiry Composer
function initWhatsAppComposer() {
  const form = document.getElementById('whatsapp-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('wa-name')?.value.trim() || 'Visitor';
    const service = document.getElementById('wa-service')?.value || 'Full Stack Development';
    const budget = document.getElementById('wa-timeline')?.value || 'Flexible';
    const message = document.getElementById('wa-message')?.value.trim();

    if (!message) {
      showToast('Please write a short message about your project.');
      document.getElementById('wa-message')?.focus();
      return;
    }

    const composed = [
      `Assalam o Alaikum / Hi Aaqib,`,
      ``,
      `My name is ${name}.`,
      `Project Type: ${service}`,
      `Timeline: ${budget}`,
      ``,
      `Details:`,
      message,
      ``,
      `(Sent from aaqibkhalique.github.io)`,
    ].join('\n');

    const url = buildWhatsAppUrl(composed);
    window.open(url, '_blank', 'noopener,noreferrer');
    showToast('Opening WhatsApp with your project message...');
  });
}

// Set current copyright year cleanly
function initYear() {
  const el = document.getElementById('current-year');
  if (el) el.textContent = String(new Date().getFullYear());
}

document.addEventListener('DOMContentLoaded', () => {
  initScrollChrome();
  initMobileDrawer();
  initReveal();
  initTilt();
  initProjectFilters();
  initProjectModal();
  initCopyButtons();
  initWhatsAppComposer();
  initYear();
});
