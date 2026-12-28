document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Navigation Toggle
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', isOpen);
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  // 2. Tour Package Category Filtering
  const tabButtons = document.querySelectorAll('.tab-btn');
  const packageCards = document.querySelectorAll('.package-card');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      packageCards.forEach(card => {
        if (filter === 'all' || card.dataset.category === filter) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // 3. Hero Search Filter -> Scrolls to Packages & Filters by Destination
  const heroSearchForm = document.getElementById('heroSearchForm');
  const destinationSelect = document.getElementById('destinationSelect');

  heroSearchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const chosenDest = destinationSelect.value;

    tabButtons.forEach(b => b.classList.remove('active'));
    tabButtons[0].classList.add('active');

    packageCards.forEach(card => {
      if (chosenDest === 'all' || card.dataset.dest === chosenDest) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });

    document.getElementById('packages').scrollIntoView({ behavior: 'smooth' });
  });

  // 4. Interactive Quote Form Mode Switcher (Airport Transfer vs. Tour)
  const formTabs = document.querySelectorAll('.form-tab');
  const serviceModeInput = document.getElementById('serviceMode');
  const transferFields = document.getElementById('transferFields');
  const tourFields = document.getElementById('tourFields');
  const selectedTourInput = document.getElementById('selectedTourInput');

  function switchFormMode(mode) {
    formTabs.forEach(t => t.classList.toggle('active', t.dataset.mode === mode));
    if (mode === 'transfer') {
      serviceModeInput.value = 'Airport Transfer';
      transferFields.classList.remove('hidden');
      tourFields.classList.add('hidden');
    } else {
      serviceModeInput.value = 'Tour / Custom Trip';
      transferFields.classList.add('hidden');
      tourFields.classList.remove('hidden');
    }
  }

  formTabs.forEach(tab => {
    tab.addEventListener('click', () => switchFormMode(tab.dataset.mode));
  });

  // "Book This Tour" buttons pre-fill the Quote Form
  document.querySelectorAll('.book-trigger').forEach(btn => {
    btn.addEventListener('click', () => {
      switchFormMode('tour');
      selectedTourInput.value = btn.dataset.tour;
      document.getElementById('quote').scrollIntoView({ behavior: 'smooth' });
    });
  });

  // 5. Quote Form Validation & Submission Feedback
  const quoteForm = document.getElementById('quoteForm');
  const formFeedback = document.getElementById('formFeedback');

  quoteForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const date = document.getElementById('tripDate').value;

    if (!name || !email || !phone || !date) {
      formFeedback.textContent = 'Please fill in all required fields marked with *.';
      formFeedback.className = 'form-feedback error';
      return;
    }

    formFeedback.textContent = `Thank you, ${name}! Your ${serviceModeInput.value} request has been received. We will contact you shortly.`;
    formFeedback.className = 'form-feedback success';
    quoteForm.reset();
  });

  // 6. Scroll-Triggered Animated Stats Counter
  const counters = document.querySelectorAll('.stat-num');
  let animated = false;

  const statsObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !animated) {
      animated = true;
      counters.forEach(counter => {
        const target = +counter.dataset.target;
        const step = Math.max(1, Math.ceil(target / 45));
        let current = 0;

        const updateCounter = () => {
          current += step;
          if (current < target) {
            counter.textContent = current;
            requestAnimationFrame(updateCounter);
          } else {
            counter.textContent = target;
          }
        };
        updateCounter();
      });
    }
  }, { threshold: 0.4 });

  const statsSection = document.getElementById('statsSection');
  if (statsSection) statsObserver.observe(statsSection);
});
