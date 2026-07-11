document.addEventListener('DOMContentLoaded', () => {
  
  // ==========================================
  // 1. Mobile Menu Toggle
  // ==========================================
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('open');
      navMenu.classList.toggle('open');
    });

    // Close menu when clicking navigation link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('open');
        navMenu.classList.remove('open');
      });
    });
  }

  // ==========================================
  // 2. Header Scroll Effect
  // ==========================================
  const header = document.getElementById('main-header');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // ==========================================
  // 3. Scroll Reveal Animations (Intersection Observer)
  // ==========================================
  const fadeElements = document.querySelectorAll('.fade-in, .fade-in-delay');
  
  const revealOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('appear');
        observer.unobserve(entry.target); // Stop observing once it has appeared
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  fadeElements.forEach(el => revealOnScroll.observe(el));

  // ==========================================
  // 4. Hero Slider Dots Navigation
  // ==========================================
  const heroDots = document.querySelectorAll('.hero-pagination .dot');
  const heroImg = document.getElementById('hero-showcase-img');
  
  // Mapping slides to their images and classes/alts
  const slides = {
    1: 'assets/hero-drink.jpg',
    2: 'assets/story-drink.jpg',
    3: 'assets/matcha-bliss.jpg'
  };

  heroDots.forEach(dot => {
    dot.addEventListener('click', (e) => {
      const slideNum = e.target.getAttribute('data-slide');
      
      // Update active dot class
      heroDots.forEach(d => d.classList.remove('active'));
      e.target.classList.add('active');
      
      // Fade transition for image
      if (heroImg) {
        heroImg.style.opacity = 0;
        setTimeout(() => {
          heroImg.src = slides[slideNum];
          heroImg.style.opacity = 1;
        }, 300);
      }
    });
  });

  // Auto transition hero showcase images every 5 seconds
  let currentSlide = 1;
  setInterval(() => {
    currentSlide = currentSlide < 3 ? currentSlide + 1 : 1;
    
    // Trigger click on corresponding dot
    const targetDot = document.querySelector(`.hero-pagination .dot[data-slide="${currentSlide}"]`);
    if (targetDot) {
      targetDot.click();
    }
  }, 6000);

  // ==========================================
  // 5. Ingredients Carousel Slider
  // ==========================================
  const carousel = document.getElementById('ingredients-carousel');
  const btnPrev = document.getElementById('slider-prev');
  const btnNext = document.getElementById('slider-next');
  
  if (carousel && btnPrev && btnNext) {
    const scrollAmount = 300; // Scroll amount in pixels

    btnPrev.addEventListener('click', () => {
      carousel.scrollBy({
        left: -scrollAmount,
        behavior: 'smooth'
      });
    });

    btnNext.addEventListener('click', () => {
      carousel.scrollBy({
        left: scrollAmount,
        behavior: 'smooth'
      });
    });
  }

  // ==========================================
  // 6. Navigation Link Highlighting on Scroll
  // ==========================================
  const sections = document.querySelectorAll('section[id]');
  
  window.addEventListener('scroll', () => {
    let scrollY = window.pageYOffset;
    
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120; // adjust offset for header
      const sectionId = current.getAttribute('id');
      
      const navLink = document.querySelector(`.nav-menu a[href*=${sectionId}]`);
      
      if (navLink) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          navLinks.forEach(link => link.classList.remove('active'));
          navLink.classList.add('active');
        }
      }
    });
  });
});
