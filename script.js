(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
    navLinks.classList.toggle('open', !isOpen);
  });

  navLinks.addEventListener('click', event => {
    if (event.target.closest('a')) {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
      navLinks.classList.remove('open');
    }
  });

  const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
  function activateTab(tab, moveFocus = false) {
    tabs.forEach(item => {
      const selected = item === tab;
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
      document.getElementById(item.getAttribute('aria-controls')).hidden = !selected;
    });
    if (moveFocus) tab.focus();
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activateTab(tab));
    tab.addEventListener('keydown', event => {
      let nextIndex;
      if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
      if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
      if (event.key === 'Home') nextIndex = 0;
      if (event.key === 'End') nextIndex = tabs.length - 1;
      if (nextIndex !== undefined) {
        event.preventDefault();
        activateTab(tabs[nextIndex], true);
      }
    });
  });

  const form = document.getElementById('waitlist-form');
  const message = document.getElementById('form-message');
  const countElement = document.getElementById('signup-count');
  const storageKey = 'expireye-waitlist-v1';
  const fields = Array.from(form.querySelectorAll('input:not([type="checkbox"]), select'));
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function readEntries() {
    try {
      const entries = JSON.parse(localStorage.getItem(storageKey) || '[]');
      return Array.isArray(entries) ? entries : [];
    } catch {
      return [];
    }
  }
  function updateCount() {
    countElement.textContent = String(readEntries().length);
  }
  function validate(field) {
    const error = document.getElementById(`${field.id}-error`);
    let text = '';
    if (field.id === 'full-name' && field.value.trim().length < 2) text = 'Please enter at least 2 characters.';
    if (field.id === 'email' && !emailPattern.test(field.value.trim())) text = 'Enter a valid email address, such as you@example.com.';
    if (field.id === 'business-type' && !field.value) text = 'Please choose a business type.';
    if (field.id === 'city' && !field.value.trim()) text = 'Please enter your shop city.';
    field.setAttribute('aria-invalid', String(Boolean(text)));
    error.textContent = text;
    return !text;
  }
  fields.forEach(field => field.addEventListener('blur', () => validate(field)));
  fields.forEach(field => field.addEventListener('input', () => {
    if (field.hasAttribute('aria-invalid')) validate(field);
  }));
  const consent = document.getElementById('consent');
  consent.addEventListener('change', () => {
    consent.setAttribute('aria-invalid', String(!consent.checked));
    document.getElementById('consent-error').textContent = consent.checked ? '' : 'Please agree before joining.';
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    message.className = 'form-message';
    const validFields = fields.map(validate).every(Boolean);
    const consentValid = consent.checked;
    consent.setAttribute('aria-invalid', String(!consentValid));
    document.getElementById('consent-error').textContent = consentValid ? '' : 'Please agree before joining.';
    if (!validFields || !consentValid) {
      message.textContent = 'Please check the highlighted fields and try again.';
      message.classList.add('error');
      const firstInvalid = form.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const entries = readEntries();
    const email = document.getElementById('email').value.trim().toLowerCase();
    if (entries.some(entry => entry.email === email)) {
      message.textContent = 'This email is already on the waitlist on this device.';
      message.classList.add('error');
      document.getElementById('email').focus();
      return;
    }

    const entry = {
      fullName: document.getElementById('full-name').value.trim(),
      email,
      businessType: document.getElementById('business-type').value,
      city: document.getElementById('city').value.trim(),
      joinedAt: new Date().toISOString()
    };
    try {
      localStorage.setItem(storageKey, JSON.stringify([...entries, entry]));
      updateCount();
      form.reset();
      fields.forEach(field => {
        field.removeAttribute('aria-invalid');
        document.getElementById(`${field.id}-error`).textContent = '';
      });
      consent.removeAttribute('aria-invalid');
      document.getElementById('consent-error').textContent = '';
      message.textContent = 'You’re on the list! Thanks for helping shape the ExpiryEye pilot.';
      message.classList.add('success');
    } catch {
      message.textContent = 'Your browser could not save this entry. Check that local storage is available and try again.';
      message.classList.add('error');
    }
  });

  updateCount();

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('is-visible'));
  }
})();
