/**
 * Modal Component
 * Handles modal dialogs with smooth animations
 */

class Modal {
  constructor(modalId) {
    this.modalId = modalId;
    this.modal = document.getElementById(modalId);
    this.backdrop = null;
    this.isOpen = false;
    this.focusableElements = [];
    this.previousActiveElement = null;

    if (this.modal) {
      this.init();
    }
  }

  init() {
    // Create backdrop if it doesn't exist
    this.createBackdrop();

    // Find all focusable elements
    this.updateFocusableElements();

    // Close button
    const closeBtn = this.modal.querySelector('.modal-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => this.close());
    }

    // Close on backdrop click
    if (this.backdrop) {
      this.backdrop.addEventListener('click', () => this.close());
    }

    // Close on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.isOpen) {
        this.close();
      }
    });

    // Trap focus inside modal
    this.modal.addEventListener('keydown', (e) => this.trapFocus(e));
  }

  createBackdrop() {
    // Check if backdrop already exists
    this.backdrop = document.querySelector('.modal-backdrop');

    if (!this.backdrop) {
      this.backdrop = document.createElement('div');
      this.backdrop.className = 'modal-backdrop';
      document.body.appendChild(this.backdrop);
    }
  }

  updateFocusableElements() {
    const focusableSelectors = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
    this.focusableElements = Array.from(this.modal.querySelectorAll(focusableSelectors));
  }

  open() {
    if (this.isOpen) return;

    // Store currently focused element
    this.previousActiveElement = document.activeElement;

    // Prevent body scroll
    document.body.style.overflow = 'hidden';

    // Show modal and backdrop
    this.modal.classList.add('active');
    this.backdrop?.classList.add('active');

    this.isOpen = true;

    // Focus first focusable element
    setTimeout(() => {
      if (this.focusableElements.length > 0) {
        this.focusableElements[0].focus();
      }
    }, 100);

    // Trigger custom event
    this.modal.dispatchEvent(new CustomEvent('modalOpened', { detail: { modalId: this.modalId } }));
  }

  close() {
    if (!this.isOpen) return;

    // Restore body scroll
    document.body.style.overflow = '';

    // Hide modal and backdrop
    this.modal.classList.remove('active');
    this.backdrop?.classList.remove('active');

    this.isOpen = false;

    // Restore focus to previously focused element
    if (this.previousActiveElement) {
      this.previousActiveElement.focus();
    }

    // Trigger custom event
    this.modal.dispatchEvent(new CustomEvent('modalClosed', { detail: { modalId: this.modalId } }));
  }

  trapFocus(e) {
    if (!this.isOpen) return;

    if (e.key === 'Tab') {
      if (this.focusableElements.length === 0) {
        e.preventDefault();
        return;
      }

      const firstElement = this.focusableElements[0];
      const lastElement = this.focusableElements[this.focusableElements.length - 1];

      if (e.shiftKey) {
        // Shift + Tab
        if (document.activeElement === firstElement) {
          e.preventDefault();
          lastElement.focus();
        }
      } else {
        // Tab
        if (document.activeElement === lastElement) {
          e.preventDefault();
          firstElement.focus();
        }
      }
    }
  }

  setContent(content) {
    const modalBody = this.modal.querySelector('.modal-body');

    if (modalBody) {
      if (typeof content === 'string') {
        modalBody.innerHTML = content;
      } else if (content instanceof HTMLElement) {
        modalBody.innerHTML = '';
        modalBody.appendChild(content);
      }

      // Update focusable elements after content change
      this.updateFocusableElements();
    }
  }

  setTitle(title) {
    const modalTitle = this.modal.querySelector('.modal-title');

    if (modalTitle) {
      modalTitle.textContent = title;
    }
  }

  destroy() {
    this.close();
  }
}

/**
 * Modal Manager
 * Manages multiple modals
 */
class ModalManager {
  constructor() {
    this.modals = new Map();
    this.init();
  }

  init() {
    // Find all modals in the document
    const modalElements = document.querySelectorAll('.modal');

    modalElements.forEach(modalElement => {
      const modalId = modalElement.id;
      if (modalId) {
        this.modals.set(modalId, new Modal(modalId));
      }
    });

    // Handle modal triggers
    this.handleTriggers();
  }

  handleTriggers() {
    const triggers = document.querySelectorAll('[data-modal-target]');

    triggers.forEach(trigger => {
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        const targetModalId = trigger.dataset.modalTarget;
        this.open(targetModalId);
      });
    });
  }

  open(modalId) {
    const modal = this.modals.get(modalId);

    if (modal) {
      modal.open();
    } else {
      console.warn(`Modal with ID "${modalId}" not found`);
    }
  }

  close(modalId) {
    const modal = this.modals.get(modalId);

    if (modal) {
      modal.close();
    }
  }

  closeAll() {
    this.modals.forEach(modal => modal.close());
  }

  get(modalId) {
    return this.modals.get(modalId);
  }

  destroy() {
    this.modals.forEach(modal => modal.destroy());
    this.modals.clear();
  }
}

// Auto-initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    window.modalManager = new ModalManager();
  });
} else {
  window.modalManager = new ModalManager();
}

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { Modal, ModalManager };
}
