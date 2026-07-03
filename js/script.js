/* Custom JavaScript for Meenakshi College of Arts and Science */

document.addEventListener('DOMContentLoaded', () => {
  
  // ==========================================
  // 1. Sticky Navbar
  // ==========================================
  const navbar = document.querySelector('.custom-navbar');
  const stickyOffset = 100;

  const handleScrollNavbar = () => {
    if (window.scrollY > stickyOffset) {
      navbar.classList.add('navbar-scrolled');
    } else {
      navbar.classList.remove('navbar-scrolled');
    }
  };

  window.addEventListener('scroll', handleScrollNavbar);
  handleScrollNavbar(); // Trigger on load in case page is already scrolled

  // ==========================================
  // 2. Active Navbar Highlight
  // ==========================================
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll('.custom-navbar .nav-link');
  
  navLinks.forEach(link => {
    // Remove active first
    link.classList.remove('active');
    
    const href = link.getAttribute('href');
    
    // Highlight matching path
    if (currentPath.endsWith(href) || 
        (href === 'index.html' && (currentPath.endsWith('/') || currentPath === ''))) {
      link.classList.add('active');
    }
  });

  // ==========================================
  // 3. Scroll to Top Button
  // ==========================================
  const scrollToTopBtn = document.getElementById('scrollToTopBtn');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      scrollToTopBtn.classList.add('show');
    } else {
      scrollToTopBtn.classList.remove('show');
    }
  });

  if (scrollToTopBtn) {
    scrollToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // ==========================================
  // 4. Smooth Scrolling for Anchor Links
  // ==========================================
  const anchorLinks = document.querySelectorAll('a[href^="#"]:not([href="#"])');
  anchorLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      
      if (targetElement) {
        const offset = navbar.offsetHeight;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // ==========================================
  // 5. Statistics Counter Animation
  // ==========================================
  const counters = document.querySelectorAll('.stat-number');
  
  if (counters.length > 0) {
    const counterObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const counter = entry.target;
          const target = parseInt(counter.getAttribute('data-target'), 10);
          const suffix = counter.getAttribute('data-suffix') || '';
          const duration = 2000; // Animation duration in milliseconds
          let startTimestamp = null;

          const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const currentVal = Math.floor(progress * target);
            
            // Format number if needed (e.g. with commas)
            counter.textContent = currentVal.toLocaleString() + suffix;
            
            if (progress < 1) {
              window.requestAnimationFrame(step);
            } else {
              counter.textContent = target.toLocaleString() + suffix;
            }
          };

          window.requestAnimationFrame(step);
          observer.unobserve(counter); // Stop observing once animated
        }
      });
    }, {
      threshold: 0.2,
      rootMargin: '0px 0px -50px 0px'
    });

    counters.forEach(counter => {
      counterObserver.observe(counter);
    });
  }

  // ==========================================
  // 6. Form Validation (Contact Form)
  // ==========================================
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function(event) {
      event.preventDefault();
      event.stopPropagation();

      let isValid = true;
      const inputs = this.querySelectorAll('input[required], textarea[required], select[required]');

      inputs.forEach(input => {
        const formGroup = input.closest('.form-group') || input.parentElement;
        let feedback = formGroup.querySelector('.invalid-feedback');
        
        // Create custom invalid feedback if not present
        if (!feedback) {
          feedback = document.createElement('div');
          feedback.className = 'invalid-feedback';
          formGroup.appendChild(feedback);
        }

        // Custom validation check
        if (!input.value.trim()) {
          input.classList.add('is-invalid');
          feedback.textContent = 'This field is required.';
          isValid = false;
        } else if (input.type === 'email' && !validateEmail(input.value)) {
          input.classList.add('is-invalid');
          feedback.textContent = 'Please enter a valid email address.';
          isValid = false;
        } else if (input.type === 'tel' && !validatePhone(input.value)) {
          input.classList.add('is-invalid');
          feedback.textContent = 'Please enter a valid 10-digit phone number.';
          isValid = false;
        } else {
          input.classList.remove('is-invalid');
          input.classList.add('is-valid');
        }
      });

      if (isValid) {
        // Show success notification/modal or custom message
        const formContainer = contactForm.parentElement;
        const originalContent = formContainer.innerHTML;

        formContainer.innerHTML = `
          <div class="text-center py-5 scroll-animate animated">
            <div class="mb-4">
              <i class="fa-solid fa-circle-check text-success" style="font-size: 4rem;"></i>
            </div>
            <h3 class="mb-3">Thank You!</h3>
            <p class="text-muted mb-4">Your message has been sent successfully. We will get back to you shortly.</p>
            <button class="btn btn-primary" id="btnResetForm">Send Another Message</button>
          </div>
        `;

        document.getElementById('btnResetForm').addEventListener('click', () => {
          formContainer.innerHTML = originalContent;
          // Re-initialize script bindings if necessary (like form validation)
          location.reload();
        });
      }
    }, false);

    // Dynamic field validation on input focus/blur
    const formInputs = contactForm.querySelectorAll('.form-control, .form-select');
    formInputs.forEach(input => {
      input.addEventListener('blur', () => {
        if (input.hasAttribute('required') && !input.value.trim()) {
          input.classList.add('is-invalid');
        } else {
          input.classList.remove('is-invalid');
        }
      });
      input.addEventListener('input', () => {
        if (input.classList.contains('is-invalid')) {
          input.classList.remove('is-invalid');
        }
      });
    });
  }

  // Email helper function
  function validateEmail(email) {
    const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
  }

  // Phone helper function (10 digits)
  function validatePhone(phone) {
    const re = /^\d{10}$/;
    return re.test(phone.replace(/[-() ]/g, ''));
  }

  // ==========================================
  // 7. Scroll Reveal Animation
  // ==========================================
  const animatedElements = document.querySelectorAll('.scroll-animate');
  
  if (animatedElements.length > 0) {
    const scrollObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animated');
          scrollObserver.unobserve(entry.target); // Animates once
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    animatedElements.forEach(el => scrollObserver.observe(el));
  }

  // ==========================================
  // 8. Image Gallery Filtering (About Page)
  // ==========================================
  const filterButtons = document.querySelectorAll('.gallery-filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item-col');

  if (filterButtons.length > 0 && galleryItems.length > 0) {
    filterButtons.forEach(button => {
      button.addEventListener('click', () => {
        // Remove active class from buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const filterValue = button.getAttribute('data-filter');

        galleryItems.forEach(item => {
          if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
            item.style.display = 'block';
            // Trigger animation repaint
            setTimeout(() => {
              item.style.opacity = '1';
              item.style.transform = 'scale(1)';
            }, 50);
          } else {
            item.style.opacity = '0';
            item.style.transform = 'scale(0.8)';
            setTimeout(() => {
              item.style.display = 'none';
            }, 300);
          }
        });
      });
    });
  }

});
