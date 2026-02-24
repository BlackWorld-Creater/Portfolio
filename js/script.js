// ========================================
// Preloader
// ========================================
window.addEventListener('load', () => {
  const preloader = document.querySelector('.preloader');
  
  gsap.to(preloader, {
    y: '-100%',
    duration: 0.8,
    ease: 'power4.inOut',
    delay: 1,
    onComplete: () => {
      initAnimations();
    }
  });
});

// ========================================
// Custom Cursor
// ========================================
const cursor = document.querySelector('.cursor');
const cursorFollower = document.querySelector('.cursor-follower');

document.addEventListener('mousemove', (e) => {
  cursor.style.left = e.clientX - 6 + 'px';
  cursor.style.top = e.clientY - 6 + 'px';
  
  setTimeout(() => {
    cursorFollower.style.left = e.clientX - 20 + 'px';
    cursorFollower.style.top = e.clientY - 20 + 'px';
  }, 50);
});

// ========================================
// Main Animations
// ========================================
function initAnimations() {
  // Hero Section Animations
  gsap.from('.hero-badge', {
    y: 30,
    opacity: 0,
    duration: 0.8,
    delay: 0.2
  });

  gsap.from('.hero-title', {
    y: 50,
    opacity: 0,
    duration: 1,
    delay: 0.4
  });

  gsap.from('.hero-subtitle', {
    y: 30,
    opacity: 0,
    duration: 0.8,
    delay: 0.6
  });

  gsap.from('.hero-description', {
    y: 30,
    opacity: 0,
    duration: 0.8,
    delay: 0.8
  });

  gsap.from('.hero-btns', {
    y: 30,
    opacity: 0,
    duration: 0.8,
    delay: 1
  });

  gsap.from('.hero-socials', {
    y: 30,
    opacity: 0,
    duration: 0.8,
    delay: 1.2
  });

  gsap.from('.hero-code-window', {
    x: 50,
    opacity: 0,
    duration: 1,
    delay: 0.5
  });

  gsap.from('.shape-1', {
    scale: 0,
    opacity: 0,
    duration: 1,
    delay: 0.8
  });

  gsap.from('.shape-2', {
    scale: 0,
    opacity: 0,
    duration: 1,
    delay: 1
  });

  gsap.from('.shape-3', {
    scale: 0,
    opacity: 0,
    duration: 1,
    delay: 1.2
  });

  // Scroll Trigger Animations
  setupScrollAnimations();
}

// ========================================
// Scroll Animations
// ========================================
function setupScrollAnimations() {
  gsap.registerPlugin(ScrollTrigger);

  // Stats Section
  gsap.from('.stat-item', {
    scrollTrigger: {
      trigger: '.stats-section',
      start: 'top 80%',
    },
    y: 30,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2
  });

  // About Section
  gsap.from('.about-image', {
    scrollTrigger: {
      trigger: '#about',
      start: 'top 70%',
    },
    x: -50,
    opacity: 0,
    duration: 1
  });

  gsap.from('.about-content', {
    scrollTrigger: {
      trigger: '#about',
      start: 'top 70%',
    },
    x: 50,
    opacity: 0,
    duration: 1,
    delay: 0.3
  });

  // Skills Section
  gsap.from('.skill-category', {
    scrollTrigger: {
      trigger: '#skills',
      start: 'top 70%',
    },
    y: 50,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2
  });

  gsap.from('.skill-tag', {
    scrollTrigger: {
      trigger: '.skills-tags',
      start: 'top 70%',
    },
    y: 20,
    opacity: 0,
    duration: 0.5,
    stagger: 0.05
  });

  // Experience Timeline
  gsap.utils.toArray('.timeline-item').forEach((item, i) => {
    gsap.from(item, {
      scrollTrigger: {
        trigger: '#experience',
        start: 'top 70%',
      },
      x: -30,
      opacity: 0,
      duration: 0.8,
      delay: i * 0.2
    });
  });

  // Projects Section
  gsap.from('.project-card', {
    scrollTrigger: {
      trigger: '#projects',
      start: 'top 70%',
    },
    y: 50,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2
  });

  // Education Section
  gsap.from('.education-card', {
    scrollTrigger: {
      trigger: '.education-card',
      start: 'top 70%',
    },
    y: 50,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2
  });

  // Contact Section
  gsap.from('.contact-info', {
    scrollTrigger: {
      trigger: '#contact',
      start: 'top 70%',
    },
    x: -50,
    opacity: 0,
    duration: 1
  });

  gsap.from('.contact-form', {
    scrollTrigger: {
      trigger: '#contact',
      start: 'top 70%',
    },
    x: 50,
    opacity: 0,
    duration: 1,
    delay: 0.3
  });
}

// ========================================
// Navbar Scroll Effect
// ========================================
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ========================================
// Smooth Scroll for Navigation
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    
    if (target) {
      const headerOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// ========================================
// Counter Animation
// ========================================
function animateCounter(counter) {
  const target = +counter.dataset.count;
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;

  const updateCounter = () => {
    current += step;
    
    if (current < target) {
      counter.innerText = Math.ceil(current);
      requestAnimationFrame(updateCounter);
    } else {
      counter.innerText = target + '+';
    }
  };

  updateCounter();
}

// Initialize counter animation when visible
const counters = document.querySelectorAll('.stat-number');

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

counters.forEach(counter => counterObserver.observe(counter));

// ========================================
// Form Submission
// ========================================
const contactForm = document.querySelector('.contact-form');

if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const btn = this.querySelector('button[type="submit"]');
    const originalText = btn.innerHTML;
    
    // Add loading state
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    btn.disabled = true;

    // Simulate form submission
    setTimeout(() => {
      btn.innerHTML = '<i class="fas fa-check"></i> Sent!';
      btn.style.background = 'linear-gradient(135deg, #28a745, #20c997)';
      
      // Reset form
      this.reset();
      
      // Reset button after 3 seconds
      setTimeout(() => {
        btn.innerHTML = originalText;
        btn.style.background = '';
        btn.disabled = false;
      }, 3000);
    }, 1500);
  });
}

// ========================================
// Active Navigation on Scroll
// ========================================
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  const scrollY = window.pageYOffset;

  sections.forEach(section => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop - 100;
    const sectionId = section.getAttribute('id');
    
    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      document.querySelector('.nav-link.active')?.classList.remove('active');
      document.querySelector(`.nav-link[href="#${sectionId}"]`)?.classList.add('active');
    }
  });
});

// ========================================
// Mobile Menu Close on Click
// ========================================
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    const navbarCollapse = document.querySelector('.navbar-collapse');
    if (navbarCollapse.classList.contains('show')) {
      navbarCollapse.classList.remove('show');
    }
  });
});

// ========================================
// Floating Animation for Shapes
// ========================================
gsap.to('.shape-1', {
  y: -20,
  duration: 4,
  repeat: -1,
  yoyo: true,
  ease: 'sine.inOut'
});

gsap.to('.shape-2', {
  y: 20,
  duration: 5,
  repeat: -1,
  yoyo: true,
  ease: 'sine.inOut'
});

gsap.to('.shape-3', {
  y: -15,
  duration: 3.5,
  repeat: -1,
  yoyo: true,
  ease: 'sine.inOut'
});
