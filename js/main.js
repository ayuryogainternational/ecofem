/**
 * EcoFEM — Sanitary Solutions
 * Vanilla JavaScript luxury motion choreography, navigation & interactive controls.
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
     1. Top Scroll Progress Bar & Sticky Header State
     ------------------------------------------------------------------------ */
  const header = document.getElementById('site-header');
  const progressBar = document.getElementById('scroll-progress');
  const navLinks = document.querySelectorAll('.nav-link');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');
  const sectionIds = ['home', 'products', 'technology', 'applications', 'about', 'contact'];

  function updateScrollEffects() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    if (header) {
      header.classList.toggle('scrolled', scrollTop > 18);
    }
    if (progressBar) {
      const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      progressBar.style.width = pct.toFixed(2) + '%';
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

  window.addEventListener('scroll', updateScrollEffects, { passive: true });
  updateScrollEffects();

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
     3. Staggered Scroll-Reveal Choreography
     ------------------------------------------------------------------------ */
  const revealGroups = document.querySelectorAll(
    '.highlights-grid, .products-grid, .features-grid, .benefits-grid, .applications-grid, .gallery-grid'
  );
  revealGroups.forEach((group) => {
    const children = group.querySelectorAll('.reveal');
    children.forEach((child, idx) => {
      child.style.setProperty('--reveal-delay', `${Math.min(idx, 5) * 85}ms`);
    });
  });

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
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     4. Subtle Hero Stage 3D-Tilt Micro-Interaction (Desktop Pointer)
     ------------------------------------------------------------------------ */
  const heroStage = document.querySelector('.hero-stage');
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (heroStage && !prefersReducedMotion) {
    heroStage.addEventListener('mousemove', (e) => {
      const rect = heroStage.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      const rotateY = (x * 6).toFixed(2);
      const rotateX = (-y * 6).toFixed(2);
      heroStage.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    heroStage.addEventListener('mouseleave', () => {
      heroStage.style.transform = 'rotateX(0deg) rotateY(0deg)';
    });
  }

  /* ------------------------------------------------------------------------
     5. Product Pre-selection & Inspection Modal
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
     6. Configuration Switcher (IoT vs Compact / Non-IoT)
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
     7. Mobile Technical Specifications Accordion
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
     8. Single-Open FAQ Accordion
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
     9. Enquiry Form Validation & Submission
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
     10. Dynamic Footer Year
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     11. Custom Luxury Leaf Cursor, Dynamic Tilt & Floating Leaf Trail
     ------------------------------------------------------------------------ */
  const hasFinePointer =
    window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const leafCursor = document.getElementById('leaf-cursor');
  const leafRing = document.getElementById('leaf-cursor-ring');
  const trailLayer = document.getElementById('leaf-trail-layer');

  if (hasFinePointer && !prefersReducedMotion && leafCursor && leafRing && trailLayer) {
    document.documentElement.classList.add('has-leaf-cursor');

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let lastTrailX = -100;
    let lastTrailY = -100;
    let lastTrailTime = 0;
    let currentTilt = 0;
    let targetTilt = 0;
    let isVisible = false;

    const interactiveSelector =
      'a, button, input, select, textarea, .product-card, .highlight-card, .benefit-card, .app-card, .feature-card, .phone-card';

    function spawnLeafParticle(x, y, burst) {
      if (trailLayer.childElementCount > 28) {
        trailLayer.firstElementChild.remove();
      }
      const el = document.createElement('span');
      el.className = 'leaf-particle';

      const isPink = Math.random() > 0.55;
      const size = burst ? 11 + Math.random() * 8 : 9 + Math.random() * 6;
      const angle = burst ? Math.random() * Math.PI * 2 : (Math.random() - 0.5) * 1.4;
      const distance = burst ? 26 + Math.random() * 34 : 18 + Math.random() * 24;
      const dx = burst ? Math.cos(angle) * distance : (Math.random() - 0.5) * 30;
      const dy = burst ? Math.sin(angle) * distance - 10 : -16 - Math.random() * 26;
      const rot0 = Math.round(Math.random() * 360);
      const rot1 = rot0 + Math.round((Math.random() - 0.5) * 160);
      const dur = burst ? 720 + Math.round(Math.random() * 260) : 780 + Math.round(Math.random() * 300);

      el.style.width = size + 'px';
      el.style.height = size + 'px';
      el.style.setProperty('--p-x', x + 'px');
      el.style.setProperty('--p-y', y + 'px');
      el.style.setProperty('--p-dx', dx.toFixed(1) + 'px');
      el.style.setProperty('--p-dy', dy.toFixed(1) + 'px');
      el.style.setProperty('--p-rot0', rot0 + 'deg');
      el.style.setProperty('--p-rot1', rot1 + 'deg');
      el.style.setProperty('--p-dur', dur + 'ms');

      const fill = isPink ? '#EC2685' : '#38853D';
      el.innerHTML =
        '<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none">' +
        '<path d="M4 4c7 .2 13 3.4 15.6 9.5 1.4 3.4.5 6.4-1.6 7.5-3.4 1.7-8.9-1-10.9-5.6C5.2 11 4.1 7 4 4Z" fill="' +
        fill +
        '" fill-opacity="0.82"/>' +
        '</svg>';

      trailLayer.appendChild(el);
      window.setTimeout(() => el.remove(), dur + 40);
    }

    function spawnClickRipple(x, y) {
      const ripple = document.createElement('span');
      ripple.className = 'leaf-click-ripple';
      ripple.style.setProperty('--r-x', x + 'px');
      ripple.style.setProperty('--r-y', y + 'px');
      trailLayer.appendChild(ripple);
      window.setTimeout(() => ripple.remove(), 650);
    }

    window.addEventListener(
      'mousemove',
      (e) => {
        const vx = e.clientX - mouseX;
        mouseX = e.clientX;
        mouseY = e.clientY;

        if (!isVisible) {
          isVisible = true;
          ringX = mouseX;
          ringY = mouseY;
          leafCursor.classList.add('visible');
          leafRing.classList.add('visible');
        }

        // Subtle aerodynamic tilt proportional to horizontal velocity
        targetTilt = Math.max(-22, Math.min(22, vx * 0.9));

        // Interactive hover detection
        const hoveredInteractive = e.target && e.target.closest && e.target.closest(interactiveSelector);
        leafCursor.classList.toggle('is-interactive', Boolean(hoveredInteractive));
        leafRing.classList.toggle('is-interactive', Boolean(hoveredInteractive));

        // Emit subtle trailing leaf particles when moving smoothly
        const now = performance.now();
        const dist = Math.hypot(mouseX - lastTrailX, mouseY - lastTrailY);
        if (dist > 22 && now - lastTrailTime > 38) {
          lastTrailX = mouseX;
          lastTrailY = mouseY;
          lastTrailTime = now;
          spawnLeafParticle(mouseX + 6, mouseY + 6, false);
        }
      },
      { passive: true }
    );

    document.addEventListener('mouseleave', () => {
      isVisible = false;
      leafCursor.classList.remove('visible');
      leafRing.classList.remove('visible');
    });

    window.addEventListener('mousedown', (e) => {
      leafCursor.classList.add('is-pressed');
      leafRing.classList.add('is-pressed');
      spawnClickRipple(e.clientX, e.clientY);
      for (let i = 0; i < 5; i++) {
        spawnLeafParticle(e.clientX, e.clientY, true);
      }
    });

    window.addEventListener('mouseup', () => {
      leafCursor.classList.remove('is-pressed');
      leafRing.classList.remove('is-pressed');
    });

    function animateCursor() {
      // Smooth spring follow for halo ring and subtle tilt decay for the leaf
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      currentTilt += (targetTilt - currentTilt) * 0.18;
      targetTilt *= 0.9;

      // Offset leaf tip cleanly at (mouseX - 4, mouseY - 4) so tip acts as pointer
      leafCursor.style.transform = `translate3d(${(mouseX - 4).toFixed(1)}px, ${(mouseY - 4).toFixed(1)}px, 0) rotate(${currentTilt.toFixed(1)}deg)`;

      const ringHalf = leafRing.offsetWidth ? leafRing.offsetWidth / 2 : 19;
      leafRing.style.transform = `translate3d(${(ringX - ringHalf).toFixed(1)}px, ${(ringY - ringHalf).toFixed(1)}px, 0)`;

      window.requestAnimationFrame(animateCursor);
    }

    window.requestAnimationFrame(animateCursor);
  }
})();
