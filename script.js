// Particles.js Configuration
particlesJS("particles-js", {
  particles: {
    number: { value: 80, density: { enable: true, value_area: 800 } },
    color: { value: "#6366f1" },
    shape: { type: "circle" },
    opacity: { value: 0.5, random: true },
    size: { value: 3, random: true },
    line_linked: {
      enable: true,
      distance: 150,
      color: "#6366f1",
      opacity: 0.4,
      width: 1,
    },
    move: {
      enable: true,
      speed: 2,
      direction: "none",
      random: true,
      straight: false,
      out_mode: "out",
      bounce: false,
    },
  },
  interactivity: {
    detect_on: "canvas",
    events: {
      onhover: { enable: true, mode: "repulse" },
      onclick: { enable: true, mode: "push" },
      resize: true,
    },
  },
  retina_detect: true,
});

// Sticky Header
window.addEventListener("scroll", function () {
  const header = document.getElementById("header");
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

// Mobile Navigation
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");

hamburger.addEventListener("click", function () {
  navMenu.classList.toggle("active");
  hamburger.innerHTML = navMenu.classList.contains("active")
    ? '<i class="fas fa-times"></i>'
    : '<i class="fas fa-bars"></i>';
});

// Close mobile menu when clicking on a nav link
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", function () {
    navMenu.classList.remove("active");
    hamburger.innerHTML = '<i class="fas fa-bars"></i>';
  });
});

// Scroll Animation for Elements
function checkScroll() {
  const elements = document.querySelectorAll(
    ".project-card, .timeline-item, .skill-category"
  );
  const windowHeight = window.innerHeight;

  elements.forEach((element) => {
    const position = element.getBoundingClientRect().top;

    if (position < windowHeight - 100) {
      element.classList.add("visible");
    }
  });
}

// Initialize animations on load
window.addEventListener("load", function () {
  checkScroll();
});

// Check scroll position for animations
window.addEventListener("scroll", checkScroll);

// Form Validation
const contactForm = document.getElementById("contactForm");
contactForm.addEventListener("submit", function (e) {
  e.preventDefault();

  // Simple form validation
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  if (name && email && message) {
    // Simulate form submission
    alert("Thank you for your message! I will get back to you soon.");
    contactForm.reset();
  } else {
    alert("Please fill in all required fields.");
  }
});

// Floating Icons Animation
const floatingIcons = document.querySelectorAll(".floating-icon");
floatingIcons.forEach((icon, index) => {
  icon.style.animationDelay = `${index * 1.5}s`;
});

// Add hover effect to section titles
const sectionTitles = document.querySelectorAll(".section-title");
sectionTitles.forEach((title) => {
  title.addEventListener("mouseover", () => {
    title.style.transform = "scale(1.05)";
    title.style.transition = "transform 0.3s ease";
  });

  title.addEventListener("mouseout", () => {
    title.style.transform = "scale(1)";
  });
});
