/**
 * Footer Component
 * Handles dynamic footer content and interactions
 */

class Footer {
  constructor() {
    this.footer = document.querySelector('.footer');
    this.currentYear = new Date().getFullYear();

    this.init();
  }

  init() {
    if (!this.footer) return;

    // Update copyright year
    this.updateCopyrightYear();

    // Handle newsletter form if present
    this.handleNewsletterForm();

    // Smooth scroll for footer links
    this.handleFooterLinks();
  }

  updateCopyrightYear() {
    const copyrightElement = this.footer.querySelector('.copyright-year');

    if (copyrightElement) {
      copyrightElement.textContent = this.currentYear;
    }
  }

  handleNewsletterForm() {
    const newsletterForm = this.footer.querySelector('.newsletter-form');

    if (newsletterForm) {
      newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const emailInput = newsletterForm.querySelector('input[type="email"]');
        const email = emailInput?.value;

        if (email) {
          // Here you would integrate with your email service
          console.log('Newsletter signup:', email);

          // Show success message
          this.showNewsletterMessage('Thank you for subscribing!', 'success');

          // Reset form
          newsletterForm.reset();
        }
      });
    }
  }

  showNewsletterMessage(message, type = 'success') {
    const newsletterForm = this.footer.querySelector('.newsletter-form');

    if (!newsletterForm) return;

    // Remove existing message
    const existingMessage = newsletterForm.querySelector('.newsletter-message');
    if (existingMessage) {
      existingMessage.remove();
    }

    // Create new message
    const messageElement = document.createElement('div');
    messageElement.className = `newsletter-message newsletter-message-${type}`;
    messageElement.textContent = message;

    newsletterForm.appendChild(messageElement);

    // Remove message after 5 seconds
    setTimeout(() => {
      messageElement.remove();
    }, 5000);
  }

  handleFooterLinks() {
    const footerLinks = this.footer.querySelectorAll('a[href^="#"]');

    footerLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        const targetId = link.getAttribute('href');

        if (targetId && targetId !== '#') {
          e.preventDefault();

          const targetElement = document.querySelector(targetId);

          if (targetElement) {
            targetElement.scrollIntoView({
              behavior: 'smooth',
              block: 'start'
            });
          }
        }
      });
    });
  }

  destroy() {
    // Cleanup if needed
  }
}

// Auto-initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    window.footerInstance = new Footer();
  });
} else {
  window.footerInstance = new Footer();
}

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
  module.exports = Footer;
}
