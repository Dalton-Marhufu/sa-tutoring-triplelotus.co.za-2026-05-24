// Triple Lotus Tutoring — Interactive Enhancements

document.addEventListener('DOMContentLoaded', function() {

  // ---- Navbar Toggle (Mobile) ----
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function() {
      navLinks.classList.toggle('active');
      navToggle.classList.toggle('active');
    });

    // Close menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        navToggle.classList.remove('active');
      });
    });
  }

  // ---- Navbar Background on Scroll ----
  const navbar = document.querySelector('.navbar');
  let lastScroll = 0;

  window.addEventListener('scroll', function() {
    const currentScroll = window.pageYOffset;
    if (currentScroll > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    lastScroll = currentScroll;
  });

  // ---- Contact Form Handler ----
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();

      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const subject = document.getElementById('subject').value;
      const message = document.getElementById('message').value.trim();

      if (!name || !email || !subject || !message) {
        showFormMessage('Please fill in all required fields.', 'error');
        return;
      }

      // Build WhatsApp message
      const whatsappMsg = encodeURIComponent(
        `Hi Triple Lotus! I'm interested in your tutoring services.\n\n` +
        `Name: ${name}\n` +
        `Email: ${email}\n` +
        `Phone: ${phone}\n` +
        `Service: ${subject}\n` +
        `Message: ${message}`
      );

      const whatsappUrl = `https://wa.me/+27835322480?text=${whatsappMsg}`;

      // Show success
      showFormMessage('Thank you! You\'ll be redirected to WhatsApp to complete your enquiry.', 'success');

      // Redirect to WhatsApp after a brief delay
      setTimeout(() => {
        window.open(whatsappUrl, '_blank');
        contactForm.reset();
      }, 1500);
    });
  }

  // ---- Form Message Helper ----
  function showFormMessage(text, type) {
    // Remove existing message
    const existingMsg = document.querySelector('.form-message');
    if (existingMsg) existingMsg.remove();

    const msg = document.createElement('div');
    msg.className = `form-message form-message--${type}`;
    msg.textContent = text;
    msg.style.cssText = `
      padding: 12px 16px;
      border-radius: 10px;
      margin-top: 16px;
      font-size: 0.9rem;
      font-weight: 500;
      text-align: center;
    `;

    if (type === 'success') {
      msg.style.background = 'rgba(122, 137, 67, 0.1)';
      msg.style.color = '#364c19';
      msg.style.border = '1px solid rgba(122, 137, 67, 0.2)';
    } else {
      msg.style.background = 'rgba(241, 94, 109, 0.08)';
      msg.style.color = '#c0392b';
      msg.style.border = '1px solid rgba(241, 94, 109, 0.15)';
    }

    contactForm.appendChild(msg);

    setTimeout(() => {
      if (msg.parentNode) msg.remove();
    }, 5000);
  }

  // ---- Smooth Animation on Scroll (Intersection Observer) ----
  const animateElements = document.querySelectorAll(
    '.service-card, .testimonial-card, .process-card, .about-feature'
  );

  if ('IntersectionObserver' in window && animateElements.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    animateElements.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      observer.observe(el);
    });
  }

});
