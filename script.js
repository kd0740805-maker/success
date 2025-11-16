const canvas = document.getElementById('heroCanvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const particles = [];
const particleCount = 100;

for(let i=0; i<particleCount; i++){
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    radius: Math.random() * 3 + 1,
    dx: (Math.random() - 0.5) * 1.5,
    dy: (Math.random() - 0.5) * 1.5
  });
}

function animate(){
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI*2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.fill();
    p.x += p.dx;
    p.y += p.dy;

    // Wrap around edges
    if(p.x > canvas.width) p.x = 0;
    if(p.x < 0) p.x = canvas.width;
    if(p.y > canvas.height) p.y = 0;
    if(p.y < 0) p.y = canvas.height;
  });
  requestAnimationFrame(animate);
}

animate();

window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
// Select all images with class "responsive-image"
const images = document.querySelectorAll('.responsive-image');

const options = {
  root: null,
  rootMargin: '0px',
  threshold: 0.1
};

const callback = (entries, observer) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.style.opacity = 1;
      entry.target.style.transition = 'opacity 1s ease-in-out';
      observer.unobserve(entry.target);
    }
  });
};

const observer = new IntersectionObserver(callback, options);

images.forEach(img => {
  img.style.opacity = 0;  // start hidden
  observer.observe(img);
});
images.forEach(img => {
  img.addEventListener('click', () => {
    const overlay = document.createElement('div');
    overlay.style.position = 'fixed';
    overlay.style.top = 0;
    overlay.style.left = 0;
    overlay.style.width = '100%';
    overlay.style.height = '100%';
    overlay.style.backgroundColor = 'rgba(0,0,0,0.8)';
    overlay.style.display = 'flex';
    overlay.style.alignItems = 'center';
    overlay.style.justifyContent = 'center';
    overlay.style.cursor = 'zoom-out';
    overlay.style.zIndex = 9999;

    const fullImg = document.createElement('img');
    fullImg.src = img.src;
    fullImg.style.maxWidth = '90%';
    fullImg.style.maxHeight = '90%';
    fullImg.style.boxShadow = '0 20px 50px rgba(0,0,0,0.5)';
    fullImg.style.borderRadius = '10px';

    overlay.appendChild(fullImg);
    document.body.appendChild(overlay);

    overlay.addEventListener('click', () => {
      document.body.removeChild(overlay);
    });
  });
});
/* =========================================
   MAIN JS
========================================= */

// Wait for the DOM to fully load
document.addEventListener('DOMContentLoaded', () => {

  /* -----------------------------
     MOBILE MENU TOGGLE
  ----------------------------- */
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.header nav ul');

  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    nav.classList.toggle('active');
  });

  /* -----------------------------
     BACK TO TOP BUTTON
  ----------------------------- */
  const backToTopBtn = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      backToTopBtn.style.display = 'flex';
    } else {
      backToTopBtn.style.display = 'none';
    }

    // Active section highlighting
    setActiveNavLink();
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* -----------------------------
     SMOOTH SCROLL FOR NAV LINKS
  ----------------------------- */
  const navLinks = document.querySelectorAll('.header nav ul li a');

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href').substring(1);
      const targetSection = document.getElementById(targetId);

      if (targetSection) {
        const offset = 70; // height of fixed header
        const elementPosition = targetSection.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }

      // Close mobile menu on link click
      if (menuToggle.classList.contains('active')) {
        menuToggle.classList.remove('active');
        nav.classList.remove('active');
      }
    });
  });

  /* -----------------------------
     ACTIVE NAV LINK HIGHLIGHT
  ----------------------------- */
  const sections = document.querySelectorAll('section[id]');

  function setActiveNavLink() {
    let scrollPosition = window.scrollY + 80; // adjust based on header height

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  /* -----------------------------
     HERO FLOATING CARD (optional extra effect)
  ----------------------------- */
  const heroCard = document.querySelector('.hero-text-card');
  if(heroCard) {
    let direction = 1;
    let y = 0;
    setInterval(() => {
      y += direction * 0.3;
      if (y > 20 || y < 0) direction *= -1;
      heroCard.style.transform = `translateY(${y}px)`;
    }, 30);
  }

});
