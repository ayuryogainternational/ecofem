/**
 * EcoFEM — Sanitary Solutions
 * Vanilla JavaScript interactivity & multi-page-ready navigation helpers.
 */
(function () {
  'use strict';

  const PRODUCT_DATA = {
    vending: {
      code: 'PRODUCT 01',
      name: 'EcoFEM Sanitary Napkin Vending Machine',
      description:
        'A convenient sanitary napkin dispensing solution designed to improve accessibility and hygiene in shared facilities.',
      image: 'assets/products/vending-unit.png',
      enquiryValue: 'Sanitary Napkin Vending Machine',
      highlights: [
        'Convenient napkin dispensing.',
        'Payment-enabled operation.',
        'Compact design.',
        'Easy-to-use interface.',
        'Available payment options according to machine configuration.',
      ],
    },
    incinerator: {
      code: 'PRODUCT 02',
      name: 'EcoFEM Sanitary Napkin Incinerator',
      description:
        'An automated sanitary napkin disposal solution designed for convenient and hygienic waste management.',
      image: 'assets/products/incinerator-unit.png',
      enquiryValue: 'Sanitary Napkin Incinerator',
      highlights: [
        'Dual-chamber incineration.',
        'Automatic start and stop.',
        'Electronic temperature control.',
        'LCD interface.',
        'Compact installation design.',
      ],
    },
  };

  /* ------------------------------------------------------------------------
     1. Sticky Header Scroll State & Active Section Spy
     ------------------------------------------------------------------------ */
  const header = document.getElementById('site-header');
  const navLinks = document.querySelectorAll('.nav-link');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');
  const sectionIds = ['home', 'products', 'technology', 'applications', 'about', 'contact'];

  function updateHeaderScroll() {
    if (!header) return;
    if (window.scrollY > 18) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  function setActiveNav(id) {
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.dataset.section === id);
    });
    mobileLinks.forEach((link) => {
      link.classList.toggle('active', link.dataset.section === id);
    });
  }

  window.addEventListener('scroll', updateHeaderScroll, { passive: true });
  updateHeaderScroll();

  if ('IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id);
          }
        });
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: 0.01 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) navObserver.observe(el);
    });
  }

  /* ------------------------------------------------------------------------
     2. Mobile Hamburger Drawer
     ------------------------------------------------------------------------ */
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-nav-drawer');

  function setMobileMenu(open) {
    if (!mobileToggle || !mobileDrawer) return;
    mobileToggle.setAttribute('aria-expanded', String(open));
    mobileToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    mobileDrawer.hidden = !open;
  }

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileToggle.getAttribute('aria-expanded') === 'true';
      setMobileMenu(!isOpen);
    });

    mobileDrawer.querySelectorAll('a').forEach((anchor) => {
      anchor.addEventListener('click', () => setMobileMenu(false));
    });
  }

  /* ------------------------------------------------------------------------
     3. Scroll-Reveal Animations
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     4. Product Pre-selection & Inspection Modal
     ------------------------------------------------------------------------ */
  const productSelect = document.getElementById('product');
  const formEl = document.getElementById('enquiry-form');
  const formSuccessEl = document.getElementById('form-success');

  function preselectProduct(productName) {
    if (!productSelect || !productName) return;
    const optionExists = Array.from(productSelect.options).some((opt) => opt.value === productName);
    if (optionExists) {
      productSelect.value = productName;
      if (formEl && formSuccessEl && !formSuccessEl.hidden) {
        formSuccessEl.hidden = true;
        formEl.hidden = false;
      }
    }
  }

  document.querySelectorAll('[data-preselect]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      preselectProduct(trigger.getAttribute('data-preselect'));
    });
  });

  const modal = document.getElementById('product-modal');
  const modalClose = document.getElementById('modal-close');
  const modalImg = document.getElementById('modal-img');
  const modalCode = document.getElementById('modal-code');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalHighlights = document.getElementById('modal-highlights');
  const modalCta = document.getElementById('modal-cta');

  function openProductModal(key) {
    const item = PRODUCT_DATA[key];
    if (!item || !modal) return;
    modalImg.src = item.image;
    modalImg.alt = item.name;
    modalCode.textContent = item.code;
    modalTitle.textContent = item.name;
    modalDesc.textContent = item.description;
    modalHighlights.innerHTML = item.highlights.map((text) => `<li>${text}</li>`).join('');
    modalCta.setAttribute('data-preselect', item.enquiryValue);
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeProductModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-inspect]').forEach((btn) => {
    btn.addEventListener('click', () => openProductModal(btn.getAttribute('data-inspect')));
  });

  if (modalClose) modalClose.addEventListener('click', closeProductModal);
  if (modalCta) {
    modalCta.addEventListener('click', () => {
      preselectProduct(modalCta.getAttribute('data-preselect'));
      closeProductModal();
    });
  }
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeProductModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProductModal();
      setMobileMenu(false);
    }
  });

  /* ------------------------------------------------------------------------
     5. Configuration Switcher (IoT vs Compact / Non-IoT)
     ------------------------------------------------------------------------ */
  const configTabs = document.querySelectorAll('.config-tab');
  const iotPanel = document.getElementById('config-iot');
  const nonIotPanel = document.getElementById('config-non-iot');

  configTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-config');
      configTabs.forEach((btn) => {
        const active = btn === tab;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-selected', String(active));
      });
      if (iotPanel && nonIotPanel) {
        iotPanel.hidden = target !== 'iot';
        nonIotPanel.hidden = target !== 'non-iot';
      }
    });
  });

  /* ------------------------------------------------------------------------
     6. Mobile Technical Specifications Accordion
     ------------------------------------------------------------------------ */
  const specAccItems = document.querySelectorAll('.spec-acc-item');
  specAccItems.forEach((item) => {
    const trigger = item.querySelector('.spec-acc-trigger');
    if (!trigger) return;
    trigger.addEventListener('click', () => {
      const willOpen = !item.classList.contains('open');
      specAccItems.forEach((other) => {
        other.classList.remove('open');
        const otherBtn = other.querySelector('.spec-acc-trigger');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        item.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ------------------------------------------------------------------------
     7. Single-Open FAQ Accordion
     ------------------------------------------------------------------------ */
  const faqItems = document.querySelectorAll('#faq-accordion .faq-item');
  faqItems.forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    if (!trigger) return;
    trigger.addEventListener('click', () => {
      const willOpen = !item.classList.contains('open');
      faqItems.forEach((other) => {
        other.classList.remove('open');
        const btn = other.querySelector('.faq-trigger');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        item.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ------------------------------------------------------------------------
     8. Enquiry Form Validation & Submission
     ------------------------------------------------------------------------ */
  const formErrorEl = document.getElementById('form-error');
  const formSuccessText = document.getElementById('form-success-text');
  const resetFormBtn = document.getElementById('reset-form-btn');

  if (formEl && formErrorEl && formSuccessEl && formSuccessText) {
    formEl.addEventListener('submit', (e) => {
      e.preventDefault();
      const fullName = document.getElementById('fullName').value.trim();
      const email = document.getElementById('email').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const selectedProd = productSelect ? productSelect.value : 'Both Solutions';

      if (!fullName || !email || !phone) {
        formErrorEl.textContent = 'Please complete your full name, email address, and phone number.';
        formErrorEl.hidden = false;
        return;
      }

      formErrorEl.hidden = true;
      formEl.hidden = true;
      formSuccessText.innerHTML =
        'Thank you, <strong>' +
        fullName.replace(/[&<>"']/g, '') +
        '</strong>. Your enquiry for <strong class="text-pink">' +
        selectedProd.replace(/[&<>"']/g, '') +
        '</strong> has been prepared. For immediate assistance, please call <a href="tel:+918043752763" style="color:#38853D;text-decoration:underline;font-weight:600;">+91 80 437 52763</a> or <a href="tel:+917019559861" style="color:#38853D;text-decoration:underline;font-weight:600;">+91 70195 59861</a>.';
      formSuccessEl.hidden = false;
    });
  }

  if (resetFormBtn && formEl && formSuccessEl && formErrorEl) {
    resetFormBtn.addEventListener('click', () => {
      formEl.reset();
      formErrorEl.hidden = true;
      formSuccessEl.hidden = true;
      formEl.hidden = false;
    });
  }

  /* ------------------------------------------------------------------------
     9. Dynamic Footer Year
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
