/* ==============================
   KAMOGELO MAKGOBA — PORTFOLIO
   Main JavaScript
   ============================== */

// ======== CUSTOM CURSOR ========
const cursor = document.getElementById('cursor');
const cursorDot = document.getElementById('cursor-dot');
let mouseX = 0, mouseY = 0;
let cursorX = 0, cursorY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursorDot.style.left = mouseX + 'px';
  cursorDot.style.top = mouseY + 'px';
  cursor.style.opacity = '1';
  cursorDot.style.opacity = '1';
});

// Hide cursor when mouse leaves window
document.addEventListener('mouseleave', () => {
  cursor.style.opacity = '0';
  cursorDot.style.opacity = '0';
});

// Grow cursor on interactive elements
document.querySelectorAll('a, button, .tab-btn, .project-card, .skill-item').forEach(el => {
  el.addEventListener('mouseenter', () => cursor.classList.add('hovering'));
  el.addEventListener('mouseleave', () => cursor.classList.remove('hovering'));
});

function animateCursor() {
  cursorX += (mouseX - cursorX) * 0.12;
  cursorY += (mouseY - cursorY) * 0.12;
  cursor.style.left = cursorX + 'px';
  cursor.style.top = cursorY + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();

// ======== NAVBAR SCROLL ========
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ======== HAMBURGER MENU ========
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  if (mobileMenu.classList.contains('open')) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
});
document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  });
});

// ======== TYPED CODE EFFECT ========
const codeLines = [
  'const engineer = {',
  '  name: "Kamogelo Makgoba",',
  '  role: "Full Stack Engineer",',
  '  location: "South Africa 🇿🇦",',
  '  experience: "2+ years",',
  '',
  '  stack: {',
  '    frontend: ["HTML", "CSS", "Angular"],',
  '    backend: ["Django", "Spring Boot",',
  '               "Laravel", "Node.js"],',
  '    languages: ["Python", "Java", "PHP", "C"],',
  '    databases: ["MySQL", "MongoDB", "SQLite"],',
  '    tools: ["Docker", "Git"],',
  '  },',
  '',
  '  passion: "Clean code & great UX",',
  '  openTo: "Full-time & Freelance",',
  '};',
  '',
  'engineer.build("something great");',
];

const typedEl = document.getElementById('typed-code');
let lineIdx = 0, charIdx = 0;
let typedText = '';

function typeCode() {
  if (lineIdx >= codeLines.length) return;
  const currentLine = codeLines[lineIdx];
  if (charIdx < currentLine.length) {
    typedText += currentLine[charIdx];
    charIdx++;
    typedEl.textContent = typedText + '█';
    setTimeout(typeCode, Math.random() * 25 + 10);
  } else {
    typedText += '\n';
    lineIdx++;
    charIdx = 0;
    typedEl.textContent = typedText + '█';
    setTimeout(typeCode, 80);
  }
}
setTimeout(typeCode, 800);

// Blinking cursor
setInterval(() => {
  const c = typedEl.textContent;
  if (c.endsWith('█')) {
    typedEl.textContent = c.slice(0, -1) + ' ';
  } else if (c.endsWith(' ')) {
    typedEl.textContent = c.slice(0, -1) + '█';
  }
}, 530);

// ======== SKILLS TABS ========
const tabBtns = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.tab-panel');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    tabBtns.forEach(b => b.classList.remove('active'));
    tabPanels.forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    const panel = document.getElementById('tab-' + btn.dataset.tab);
    panel.classList.add('active');
    // Make all skill items in panel visible (override fade-up if needed)
    panel.querySelectorAll('.skill-item').forEach(item => {
      item.classList.add('visible');
    });
    // Trigger skill bar animations
    setTimeout(() => {
      panel.querySelectorAll('.skill-fill').forEach(fill => {
        fill.classList.add('animated');
      });
    }, 50);
  });
});

// ======== SCROLL REVEAL ========
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // Animate stat numbers
      if (entry.target.classList.contains('stat-card')) {
        animateStatNum(entry.target.querySelector('.stat-num'));
      }
      // Animate skill bars when visible
      if (entry.target.closest('#tab-frontend') || entry.target.classList.contains('skill-item')) {
        entry.target.querySelectorAll('.skill-fill').forEach(fill => {
          setTimeout(() => fill.classList.add('animated'), 200);
        });
      }
    }
  });
}, { threshold: 0.15 });

// Add fade-up to cards/items (but NOT skill-items — those are handled by tab logic)
document.querySelectorAll('.project-card, .freelance-card, .stat-card, .contact-item').forEach(el => {
  el.classList.add('fade-up');
  observer.observe(el);
});

// Make all skill items visible immediately (tabs control display, not intersection)
document.querySelectorAll('.skill-item').forEach(item => {
  item.classList.add('visible');
});

// Initial skill bars for the default visible tab
setTimeout(() => {
  document.querySelectorAll('#tab-frontend .skill-fill').forEach(fill => {
    fill.classList.add('animated');
  });
}, 500);

// ======== STAT COUNTER ANIMATION ========
function animateStatNum(el) {
  if (!el || el.dataset.animated) return;
  el.dataset.animated = true;
  const target = parseInt(el.dataset.target);
  const duration = 1500;
  const start = performance.now();
  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target);
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target;
  }
  requestAnimationFrame(step);
}

// ======== SECTION LABEL OBSERVERS ========
document.querySelectorAll('.section-label, .section-title, .section-sub, .about-text p').forEach(el => {
  el.classList.add('fade-up');
  observer.observe(el);
});

// ======== CONTACT FORM ========
function handleFormSubmit(e) {
  e.preventDefault();
  const btn = e.target.querySelector('.btn-text');
  const note = document.getElementById('form-note');
  btn.textContent = 'Sending...';
  setTimeout(() => {
    btn.textContent = 'Message Sent ✓';
    note.textContent = "Thanks! I'll get back to you soon.";
    note.style.color = '#2dd38e';
    setTimeout(() => {
      btn.textContent = 'Send Message';
      note.textContent = '';
      e.target.reset();
    }, 4000);
  }, 1200);
}

// ======== ACTIVE NAV LINK ON SCROLL ========
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 120) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.style.color = '';
    if (link.getAttribute('href') === '#' + current) {
      link.style.color = 'var(--accent)';
    }
  });
});

// ======== SMOOTH ANCHOR SCROLL ========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
