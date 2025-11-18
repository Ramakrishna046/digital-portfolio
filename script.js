// ==================== Smooth Scroll + Active Link Highlight ====================
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  const sections = document.querySelectorAll('section');
  const scrollY = window.pageYOffset;

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    const sectionHeight = section.offsetHeight;
    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href').includes(current)) {
      link.classList.add('active');
    }
  });
});

navLinks.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    window.scrollTo({
      top: target.offsetTop - 60,
      behavior: 'smooth'
    });
  });
});

// ==================== GSAP Animations ====================
gsap.registerPlugin(ScrollTrigger);

// Hero Section Animation
gsap.from(".hero-content h2", {
  duration: 1.2,
  y: 50,
  opacity: 0,
  ease: "power3.out"
});

gsap.from(".hero-content p", {
  duration: 1,
  y: 30,
  opacity: 0,
  delay: 0.5,
  ease: "power2.out"
});

gsap.from(".hero-content .btn", {
  duration: 1,
  scale: 0.8,
  opacity: 0,
  delay: 1,
  ease: "back.out(1.7)"
});

// Section Reveal Animations
gsap.utils.toArray("section").forEach(section => {
  gsap.from(section, {
    scrollTrigger: {
      trigger: section,
      start: "top 80%",
      toggleActions: "play none none reverse",
    },
    y: 80,
    opacity: 0,
    duration: 1,
    ease: "power3.out"
  });
});

// Skills Animation
gsap.from(".skill", {
  scrollTrigger: {
    trigger: ".skills-container",
    start: "top 85%",
    toggleActions: "play none none reverse"
  },
  y: 40,
  opacity: 0,
  duration: 0.8,
  stagger: 0.15,
  ease: "power2.out"
});

// Project Cards Animation
gsap.from(".project", {
  scrollTrigger: {
    trigger: "#projects",
    start: "top 80%"
  },
  scale: 0.9,
  opacity: 0,
  duration: 0.8,
  stagger: 0.3,
  ease: "back.out(1.7)"
});
