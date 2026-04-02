document.addEventListener('DOMContentLoaded', () => {
       initializeMobileMenu();
       addTouchEnhancements();
       handleResponsiveImages();
       initializeSmoothScrolling();
       addScrollAnimations();
       initializeCounterAnimation();
   });

   // Mobile Menu Functionality
   function initializeMobileMenu() {
       const mobileToggle = document.getElementById('mobileMenuToggle');
       const mobileMenu = document.getElementById('mobileMenu');
       
       if (mobileToggle && mobileMenu) {
           mobileToggle.addEventListener('click', (e) => {
               e.stopPropagation();
               mobileToggle.classList.toggle('active');
               mobileMenu.classList.toggle('active');
               document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
           });

           mobileMenu.querySelectorAll('a').forEach(link => {
               link.addEventListener('click', closeMobileMenu);
           });

           document.addEventListener('click', (e) => {
               if (!mobileToggle.contains(e.target) && !mobileMenu.contains(e.target)) {
                   closeMobileMenu();
               }
           });

           document.addEventListener('keydown', (e) => {
               if (e.key === 'Escape') closeMobileMenu();
           });

           window.addEventListener('resize', () => {
               if (window.innerWidth >= 768) closeMobileMenu();
           });
       }
   }

   function closeMobileMenu() {
       const mobileToggle = document.getElementById('mobileMenuToggle');
       const mobileMenu = document.getElementById('mobileMenu');
       if (mobileToggle && mobileMenu) {
           mobileToggle.classList.remove('active');
           mobileMenu.classList.remove('active');
           document.body.style.overflow = '';
       }
   }

   // Counter Animation
   function initializeCounterAnimation() {
       const counters = document.querySelectorAll('.counter');
       const speed = 200;

       const animateCounter = (counter) => {
           const targetString = counter.getAttribute('data-target');
           const isTemperature = targetString.includes('°F');
           const target = isTemperature ? parseInt(targetString.replace('°F', '')) : parseInt(targetString);
           let count = 0;
           const increment = Math.abs(target) / speed;

           const updateCounter = () => {
               if (count > target) {
                   count -= increment;
                   counter.textContent = isTemperature ? Math.floor(count) + '°F' : Math.ceil(count);
                   if (count > target) {
                       setTimeout(updateCounter, 10);
                   } else {
                       counter.textContent = targetString;
                   }
               } else if (count < target) {
                   count += increment;
                   counter.textContent = isTemperature ? Math.ceil(count) + '°F' : Math.ceil(count);
                   if (count < target) {
                       setTimeout(updateCounter, 10);
                   } else {
                       counter.textContent = targetString;
                   }
               } else {
                   counter.textContent = targetString;
               }
           };
           updateCounter();
       };

       const observer = new IntersectionObserver((entries) => {
           entries.forEach(entry => {
               if (entry.isIntersecting) {
                   const counter = entry.target.querySelector('.counter');
                   if (!counter.classList.contains('animated')) {
                       animateCounter(counter);
                       counter.classList.add('animated');
                   }
               }
           });
       }, { threshold: 0.5 });

       document.querySelectorAll('.stats-card').forEach(card => {
           observer.observe(card);
       });
   }

   // Touch Enhancements
   function addTouchEnhancements() {
       const touchElements = document.querySelectorAll('.cta-button, .footer-cta, .product-card, .feature-card, .stats-card, .process-card');
       touchElements.forEach(element => {
           element.addEventListener('touchstart', () => {
               element.style.transform = 'scale(0.98)';
               element.style.transition = 'transform 0.1s ease';
           });
           element.addEventListener('touchend', () => {
               element.style.transform = '';
               element.style.transition = 'transform 0.3s ease';
           });
           element.addEventListener('touchcancel', () => {
               element.style.transform = '';
               element.style.transition = 'transform 0.3s ease';
           });
       });
   }

   // Responsive Images
   function handleResponsiveImages() {
       const images = document.querySelectorAll('img[loading="lazy"]');
       if ('IntersectionObserver' in window) {
           const imageObserver = new IntersectionObserver((entries) => {
               entries.forEach(entry => {
                   if (entry.isIntersecting) {
                       const img = entry.target;
                       if (img.dataset.src) {
                           img.src = img.dataset.src;
                           img.classList.remove('lazy');
                       }
                       imageObserver.unobserve(img);
                   }
               });
           });
           images.forEach(img => imageObserver.observe(img));
       } else {
           images.forEach(img => {
               if (img.dataset.src) img.src = img.dataset.src;
           });
       }

       document.querySelectorAll('img').forEach(img => {
           img.addEventListener('error', () => {
               img.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2YzZjRmNiIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LXNpemU9IjE4IiBmaWxsPSIjOWNhM2FmIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iLjNlbSI+SW1hZ2UgTm90IEZvdW5kPC90ZXh0Pjwvc3ZnPg==';
               img.alt = 'Image not available';
           });
       });
   }

   // Smooth Scrolling
   function initializeSmoothScrolling() {
       document.querySelectorAll('a[href^="#"]').forEach(anchor => {
           anchor.addEventListener('click', (e) => {
               e.preventDefault();
               const target = document.querySelector(anchor.getAttribute('href'));
               if (target) {
                   const headerOffset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-height'));
                   const elementPosition = target.getBoundingClientRect().top;
                   const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                   window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
               }
           });
       });
   }

   // Scroll Animations
   function addScrollAnimations() {
       const observer = new IntersectionObserver((entries) => {
           entries.forEach(entry => {
               if (entry.isIntersecting) {
                   entry.target.classList.add('animated');
               }
           });
       }, { threshold: 0.2 });

       document.querySelectorAll('.feature-card, .product-card, .process-card, .stats-card').forEach(card => {
           observer.observe(card);
       });
   }

   // Viewport Height Fix
   function setViewportHeight() {
       const vh = window.innerHeight * 0.01;
       document.documentElement.style.setProperty('--vh', `${vh}px`);
   }

   window.addEventListener('resize', setViewportHeight);
   setViewportHeight();