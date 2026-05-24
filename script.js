document.addEventListener('DOMContentLoaded', () => {
  // --- Mobile Menu Toggle ---
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
  }

  // --- Scroll Effect for Sticky Header ---
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // --- Intersection Observer for Scroll Reveals ---
  const reveals = document.querySelectorAll('.reveal, .reveal-zoom');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-active');
        // Unobserve once revealed to keep layout performant
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  reveals.forEach(el => revealObserver.observe(el));

  // --- FAQ Accordion ---
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const headerEl = item.querySelector('.faq-header');
    const bodyEl = item.querySelector('.faq-body');

    headerEl.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Close all other FAQ items
      faqItems.forEach(otherItem => {
        otherItem.classList.remove('active');
        otherItem.querySelector('.faq-body').style.maxHeight = null;
      });

      // Toggle current item
      if (!isActive) {
        item.classList.add('active');
        bodyEl.style.maxHeight = bodyEl.scrollHeight + 'px';
      }
    });
  });

  // --- Recent Events Gallery Filtering ---
  const filterButtons = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active state on buttons
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      galleryItems.forEach(item => {
        const categories = item.getAttribute('data-category').split(' ');
        
        if (filter === 'all' || categories.includes(filter)) {
          item.style.display = 'block';
          // Force a slight repaint and re-apply scale animation trigger
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          }, 50);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.9)';
          setTimeout(() => {
            item.style.display = 'none';
          }, 300);
        }
      });
    });
  });

  // --- Contact Booking Form Validation Mockup ---
  const bookingForm = document.getElementById('bookingForm');
  const successMsg = document.getElementById('successMessage');

  if (bookingForm && successMsg) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Basic input capture (for mockup visual feedback)
      const name = document.getElementById('fullName').value.trim();
      const phone = document.getElementById('phoneNum').value.trim();
      const date = document.getElementById('eventDate').value;
      const guests = document.getElementById('guestCount').value;

      if (name && phone && date) {
        // Display beautiful success message with user details
        successMsg.innerHTML = `
          <strong>🎉 Alubarika! Thank you, ${name}.</strong><br>
          We've received your inquiry for ${guests || 'your'} guests on ${new Date(date).toLocaleDateString('en-NG', { dateStyle: 'medium' })}. We will contact you at ${phone} within 2 hours!
        `;
        successMsg.style.display = 'block';
        
        // Scroll to success message
        successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });

        // Reset form
        bookingForm.reset();

        // Hide success message after 8 seconds
        setTimeout(() => {
          successMsg.style.opacity = '0';
          setTimeout(() => {
            successMsg.style.display = 'none';
            successMsg.style.opacity = '1';
          }, 400);
        }, 8000);
      }
    });
  }
});
