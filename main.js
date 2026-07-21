/* =========================================================
   Art Institute - Accessibility JavaScript
   ========================================================= */

(function() {
  'use strict';

  // ===== Theme Manager =====
  const ThemeManager = {
    getCurrent() {
      return localStorage.getItem('theme') || 'light';
    },
    set(theme) {
      localStorage.setItem('theme', theme);
      document.documentElement.setAttribute('data-theme', theme);
      this.updateButtons(theme);
    },
    updateButtons(active) {
      document.querySelectorAll('[data-theme-value]').forEach(btn => {
        const isActive = btn.getAttribute('data-theme-value') === active;
        btn.setAttribute('aria-pressed', isActive);
      });
    },
    init() {
      const theme = this.getCurrent();
      document.documentElement.setAttribute('data-theme', theme);
      this.updateButtons(theme);

      document.querySelectorAll('[data-theme-value]').forEach(btn => {
        btn.addEventListener('click', () => {
          this.set(btn.getAttribute('data-theme-value'));
        });
      });
    }
  };

  // ===== Font-Size Manager =====
  const FontSizeManager = {
    getCurrent() {
      return localStorage.getItem('fontSize') || 'normal';
    },
    set(size) {
      localStorage.setItem('fontSize', size);
      document.documentElement.setAttribute('data-font-size', size);
      this.updateButtons(size);
    },
    updateButtons(active) {
      document.querySelectorAll('[data-font-size]').forEach(btn => {
        const isActive = btn.getAttribute('data-font-size') === active;
        btn.setAttribute('aria-pressed', isActive);
      });
    },
    init() {
      const size = this.getCurrent();
      document.documentElement.setAttribute('data-font-size', size);
      this.updateButtons(size);

      document.querySelectorAll('[data-font-size]').forEach(btn => {
        btn.addEventListener('click', () => {
          this.set(btn.getAttribute('data-font-size'));
        });
      });
    }
  };

  // ===== Motion Manager =====
  const MotionManager = {
    getCurrent() {
      return localStorage.getItem('motion') || 'normal';
    },
    set(state) {
      localStorage.setItem('motion', state);
      document.documentElement.setAttribute('data-motion', state);
      const btn = document.querySelector('[data-action="toggle-motion"]');
      if (btn) {
        btn.setAttribute('aria-pressed', state === 'reduced');
      }
    },
    toggle() {
      const newState = this.getCurrent() === 'reduced' ? 'normal' : 'reduced';
      this.set(newState);
    },
    init() {
      const state = this.getCurrent();
      document.documentElement.setAttribute('data-motion', state);

      const btn = document.querySelector('[data-action="toggle-motion"]');
      if (btn) {
        btn.setAttribute('aria-pressed', state === 'reduced');
        btn.addEventListener('click', () => this.toggle());
      }
    }
  };

  // ===== Mobile nav toggle =====
  const NavManager = {
    init() {
      const toggle = document.querySelector('.nav-toggle');
      const nav = document.querySelector('.primary-nav');
      if (!toggle || !nav) return;

      toggle.addEventListener('click', () => {
        const isOpen = nav.classList.toggle('open');
        toggle.setAttribute('aria-expanded', isOpen);
      });
    }
  };

  // ===== Modal Manager =====
  const ModalManager = {
    activeModal: null,
    triggerElement: null,

    open(modalId) {
      const modal = document.getElementById(modalId);
      if (!modal) return;

      this.triggerElement = document.activeElement;
      this.activeModal = modal;

      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';

      // Focus first focusable element
      const focusable = this.getFocusable(modal);
      if (focusable.length) {
        focusable[0].focus();
      }

      // Trap focus
      modal.addEventListener('keydown', this.trapFocus);
    },

    close() {
      if (!this.activeModal) return;

      this.activeModal.setAttribute('aria-hidden', 'true');
      this.activeModal.removeEventListener('keydown', this.trapFocus);
      document.body.style.overflow = '';

      // Return focus to trigger
      if (this.triggerElement) {
        this.triggerElement.focus();
      }

      this.activeModal = null;
      this.triggerElement = null;
    },

    getFocusable(container) {
      return Array.from(container.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      ));
    },

    trapFocus(e) {
      const self = ModalManager;
      if (e.key === 'Escape') {
        e.preventDefault();
        self.close();
        return;
      }
      if (e.key !== 'Tab') return;

      const focusable = self.getFocusable(self.activeModal);
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    },

    init() {
      // Open buttons
      document.querySelectorAll('[data-modal-open]').forEach(btn => {
        btn.addEventListener('click', () => {
          this.open(btn.getAttribute('data-modal-open'));
        });
      });

      // Close buttons
      document.querySelectorAll('[data-modal-close]').forEach(btn => {
        btn.addEventListener('click', () => this.close());
      });

      // Backdrop click
      document.querySelectorAll('.modal-backdrop').forEach(bd => {
        bd.addEventListener('click', (e) => {
          if (e.target === bd) this.close();
        });
      });
    }
  };

  // ===== Form Validation =====
  const FormValidator = {
    init() {
      const form = document.getElementById('registration-form');
      if (!form) return;

      form.addEventListener('submit', (e) => {
        e.preventDefault();
        this.validate(form);
      });

      // Real-time validation on blur
      form.querySelectorAll('input, select, textarea').forEach(field => {
        field.addEventListener('blur', () => this.validateField(field));
      });

      // Reset
      const resetBtn = form.querySelector('[data-action="reset-form"]');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          if (confirm('Are you sure you want to reset the form?')) {
            form.reset();
            form.querySelectorAll('[data-state]').forEach(f => f.removeAttribute('data-state'));
            const status = document.getElementById('form-status');
            if (status) { status.style.display = 'none'; status.className = 'form-status'; }
          }
        });
      }
    },

    validateField(field) {
      const wrapper = field.closest('.form-field');
      if (!wrapper) return true;

      let valid = true;
      let message = '';
      if (field.hasAttribute('required') && !field.value.trim()) {
        valid = false;
        message = 'This field is required';
      } else if (field.type === 'email' && field.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
        valid = false;
        message = 'Please enter a valid email address';
      } else if (field.type === 'tel' && field.value && !/^05\d{8}$/.test(field.value.replace(/\s/g, ''))) {
        valid = false;
        message = 'Please enter a valid Saudi phone number starting with 05';
      }

      if (!valid) {
        wrapper.setAttribute('data-state', 'invalid');
        field.setAttribute('aria-invalid', 'true');
        const errMsg = wrapper.querySelector('.error-msg');
        if (errMsg) errMsg.textContent = '⚠ ' + message;
      } else {
        wrapper.removeAttribute('data-state');
        field.setAttribute('aria-invalid', 'false');
      }

      return valid;
    },

    validate(form) {
      let allValid = true;
      const fields = form.querySelectorAll('input[required], select[required], textarea[required], input[type="email"], input[type="tel"]');

      fields.forEach(field => {
        if (!this.validateField(field)) allValid = false;
      });

      const status = document.getElementById('form-status');
      if (allValid) {
        // Show confirmation modal first (undo step)
        ModalManager.open('confirm-modal');
      } else {
        if (status) {
          status.className = 'form-status error';
          status.textContent = '⚠ Please correct the errors in the form before continuing.';
          status.style.display = 'flex';
        }
        // Focus first invalid field
        const firstInvalid = form.querySelector('[data-state="invalid"] input, [data-state="invalid"] select, [data-state="invalid"] textarea');
        if (firstInvalid) firstInvalid.focus();
      }
    },

    finalSubmit() {
      const status = document.getElementById('form-status');
      if (status) {
        status.className = 'form-status success';
        status.textContent = '✓ Your registration was submitted successfully. You will receive a confirmation email within 24 hours.';
        status.style.display = 'flex';
        status.focus();
      }
      ModalManager.close();
      const form = document.getElementById('registration-form');
      if (form) {
        form.reset();
        form.querySelectorAll('[data-state]').forEach(f => f.removeAttribute('data-state'));
      }
    }
  };

  // ===== Timeout Warning =====
  const TimeoutManager = {
    timer: null,
    warningShown: false,

    init() {
      // Only on form pages
      if (!document.getElementById('registration-form')) return;

      this.reset();
      ['click','keypress','scroll','mousemove'].forEach(evt => {
        document.addEventListener(evt, () => this.reset(), { passive: true });
      });

      const extendBtn = document.querySelector('[data-action="extend-session"]');
      if (extendBtn) {
        extendBtn.addEventListener('click', () => {
          this.hideWarning();
          this.reset();
        });
      }
    },

    reset() {
      if (this.timer) clearTimeout(this.timer);
      this.hideWarning();
      // 5 minute warning (300s) - then 2-min grace
      this.timer = setTimeout(() => this.showWarning(), 5 * 60 * 1000);
    },

    showWarning() {
      const warning = document.getElementById('timeout-warning');
      if (warning) {
        warning.setAttribute('aria-hidden', 'false');
        this.warningShown = true;
      }
    },

    hideWarning() {
      const warning = document.getElementById('timeout-warning');
      if (warning) {
        warning.setAttribute('aria-hidden', 'true');
        this.warningShown = false;
      }
    }
  };

  // ===== Global Announcer (aria-live) =====
  function announce(message, priority) {
    const regionId = (priority === 'assertive') ? 'live-region-assertive' : 'live-region';
    const region = document.getElementById(regionId);
    if (!region) return;
    region.textContent = '';
    setTimeout(() => { region.textContent = message; }, 50);
  }
  window.announce = announce;

  // ===== Initialize all on DOM ready =====
  document.addEventListener('DOMContentLoaded', () => {
    ThemeManager.init();
    FontSizeManager.init();
    MotionManager.init();
    NavManager.init();
    ModalManager.init();
    FormValidator.init();
    TimeoutManager.init();

    // Newsletter subscribe announcement
    const newsletterSubmit = document.getElementById('newsletter-submit');
    if (newsletterSubmit) {
      newsletterSubmit.addEventListener('click', () => {
        const email = document.getElementById('newsletter-email');
        const errorEl = document.getElementById('newsletter-email-error');
        if (email && !email.value.trim()) {
          if (errorEl) { errorEl.textContent = 'Please enter your email address.'; }
          email.focus();
          announce('Error: Please enter your email address.', 'assertive');
          return;
        }
        if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
          if (errorEl) { errorEl.textContent = 'Please enter a valid email address.'; }
          email.focus();
          announce('Error: Please enter a valid email address.', 'assertive');
          return;
        }
        if (errorEl) errorEl.textContent = '';
        // Close modal
        ModalManager.close();
        // Show success message
        const successEl = document.getElementById('newsletter-success');
        if (successEl) {
          successEl.style.display = 'block';
          successEl.focus();
        }
        announce('Successfully subscribed! A confirmation will be sent to your email address.', 'polite');
        // Reset email field
        if (email) email.value = '';
      });
    }

    // Expose for inline use
    window.FormValidator = FormValidator;
    window.ModalManager = ModalManager;
  });

})();
