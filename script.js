// Smooth scroll for nav links
document.querySelectorAll('.nav-links a, .hero-actions a').forEach(link => {
  link.addEventListener('click', e => {
    const href = link.getAttribute('href');
    if (href && href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const top = target.offsetTop - 70;
        window.scrollTo({
          top,
          behavior: 'smooth'
        });
      }
      // Close mobile nav if open
      navLinks.classList.remove('open');
      navToggle.classList.remove('open');
    }
  });
});

// Scroll progress bar & nav shrink
const progressBar = document.querySelector('.scroll-progress');
const nav = document.querySelector('.nav');

window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progressBar.style.width = progress + '%';

  if (scrollTop > 40) {
    nav.classList.add('shrink');
  } else {
    nav.classList.remove('shrink');
  }
});

// Section reveal on scroll
const sections = document.querySelectorAll('[data-section]');

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.18
  }
);

sections.forEach(sec => observer.observe(sec));

// Parallax hero text
const heroText = document.querySelector('[data-parallax]');
window.addEventListener('scroll', () => {
  if (!heroText) return;
  const maxOffset = 40;
  const scrollY = window.scrollY;
  const offset = Math.min(maxOffset, scrollY * 0.2);
  heroText.style.transform = `translateY(${offset}px)`;
});

// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Fake contact form submit interaction
const fakeSubmit = document.getElementById('fake-submit');
const formNote = document.getElementById('form-note');

if (fakeSubmit && formNote) {
  fakeSubmit.addEventListener('click', () => {
    formNote.textContent = 'Thanks for your message! In a live site, this would send an email.';
  });
}

// Dynamic year in footer
const yearSpan = document.getElementById('year');
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}
