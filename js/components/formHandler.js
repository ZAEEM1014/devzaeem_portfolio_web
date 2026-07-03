/**
 * Form Handler Component
 * Handles form submissions using EmailJS or Formspree
 * Includes loading states, validation, and success/error notifications
 */

class FormHandler {
  constructor(formElement, options = {}) {
    this.form = formElement;
    this.options = {
      service: options.service || 'emailjs', // 'emailjs' or 'formspree'
      // EmailJS configuration (replace with your actual credentials)
      emailjs: {
        serviceId: options.emailjs?.serviceId || 'YOUR_EMAILJS_SERVICE_ID',
        templateId: options.emailjs?.templateId || 'YOUR_EMAILJS_TEMPLATE_ID',
        publicKey: options.emailjs?.publicKey || 'YOUR_EMAILJS_PUBLIC_KEY'
      },
      // Formspree configuration (replace with your form ID)
      formspree: {
        formId: options.formspree?.formId || 'YOUR_FORMSPREE_FORM_ID'
      },
      onSuccess: options.onSuccess || null,
      onError: options.onError || null,
      resetOnSuccess: options.resetOnSuccess !== false,
      ...options
    };

    this.submitBtn = this.form.querySelector('[type="submit"]');
    this.isSubmitting = false;

    this.init();
  }

  init() {
    // Listen for valid form submission (from validator)
    this.form.addEventListener('validSubmit', (e) => {
      this.handleSubmit(e.detail.data);
    });

    // Also handle direct form submission if no validator is present
    this.form.addEventListener('submit', (e) => {
      e.preventDefault();

      // Check if validator exists
      if (!this.form.dispatchEvent(new Event('validSubmit', { cancelable: true }))) {
        return;
      }

      // If no validator, submit directly
      const formData = new FormData(this.form);
      const data = Object.fromEntries(formData.entries());
      this.handleSubmit(data);
    });
  }

  async handleSubmit(data) {
    if (this.isSubmitting) return;

    this.isSubmitting = true;
    this.setLoadingState(true);

    try {
      let result;

      if (this.options.service === 'emailjs') {
        result = await this.submitWithEmailJS(data);
      } else if (this.options.service === 'formspree') {
        result = await this.submitWithFormspree(data);
      } else {
        throw new Error('Invalid service specified');
      }

      // Success
      this.handleSuccess(result);
    } catch (error) {
      // Error
      this.handleError(error);
    } finally {
      this.isSubmitting = false;
      this.setLoadingState(false);
    }
  }

  async submitWithEmailJS(data) {
    // Check if EmailJS is loaded
    if (typeof emailjs === 'undefined') {
      throw new Error('EmailJS library not loaded. Please include EmailJS script in your HTML.');
    }

    // Initialize EmailJS with public key
    emailjs.init(this.options.emailjs.publicKey);

    // Send email using EmailJS
    const response = await emailjs.send(
      this.options.emailjs.serviceId,
      this.options.emailjs.templateId,
      data
    );

    if (response.status !== 200) {
      throw new Error('Failed to send email');
    }

    return response;
  }

  async submitWithFormspree(data) {
    const formspreeUrl = `https://formspree.io/f/${this.options.formspree.formId}`;

    const response = await fetch(formspreeUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(data)
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'Failed to submit form');
    }

    return await response.json();
  }

  handleSuccess(result) {
    // Show success toast
    this.showToast('Your message has been sent successfully! We\'ll get back to you soon.', 'success');

    // Call custom success callback if provided
    if (this.options.onSuccess) {
      this.options.onSuccess(result);
    }

    // Reset form if option is enabled
    if (this.options.resetOnSuccess) {
      setTimeout(() => {
        this.form.reset();

        // Clear validator errors if validator exists
        const validatorInstance = this.form.validator;
        if (validatorInstance && validatorInstance.clearAllErrors) {
          validatorInstance.clearAllErrors();
        }
      }, 1000);
    }
  }

  handleError(error) {
    console.error('Form submission error:', error);

    // Show error toast
    const errorMessage = error.message || 'Failed to send message. Please try again or contact us directly.';
    this.showToast(errorMessage, 'error');

    // Call custom error callback if provided
    if (this.options.onError) {
      this.options.onError(error);
    }
  }

  setLoadingState(isLoading) {
    if (!this.submitBtn) return;

    if (isLoading) {
      this.submitBtn.disabled = true;
      this.submitBtn.classList.add('btn-loading');
      this.submitBtn.dataset.originalText = this.submitBtn.textContent;
      this.submitBtn.textContent = 'Sending...';
    } else {
      this.submitBtn.disabled = false;
      this.submitBtn.classList.remove('btn-loading');
      if (this.submitBtn.dataset.originalText) {
        this.submitBtn.textContent = this.submitBtn.dataset.originalText;
      }
    }
  }

  showToast(message, type = 'info') {
    // Check if toast container exists
    let toastContainer = document.querySelector('.toast-container');

    if (!toastContainer) {
      toastContainer = document.createElement('div');
      toastContainer.className = 'toast-container';
      document.body.appendChild(toastContainer);
    }

    // Create toast element
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
      <div class="toast-message">${message}</div>
      <button class="toast-close" aria-label="Close notification">×</button>
    `;

    // Add to container
    toastContainer.appendChild(toast);

    // Show toast
    setTimeout(() => {
      toast.classList.add('active');
    }, 10);

    // Close button handler
    const closeBtn = toast.querySelector('.toast-close');
    closeBtn.addEventListener('click', () => {
      this.removeToast(toast);
    });

    // Auto-remove after 5 seconds
    setTimeout(() => {
      this.removeToast(toast);
    }, 5000);
  }

  removeToast(toast) {
    toast.classList.remove('active');
    setTimeout(() => {
      toast.remove();
    }, 300);
  }

  destroy() {
    this.isSubmitting = false;
    this.setLoadingState(false);
  }
}

/**
 * Initialize all forms with data-form-handler attribute
 */
function initFormHandlers() {
  const forms = document.querySelectorAll('[data-form-handler]');

  forms.forEach(form => {
    const service = form.dataset.formService || 'emailjs';

    // Get configuration from data attributes
    const config = {
      service: service
    };

    if (service === 'emailjs') {
      config.emailjs = {
        serviceId: form.dataset.emailjsServiceId || 'YOUR_EMAILJS_SERVICE_ID',
        templateId: form.dataset.emailjsTemplateId || 'YOUR_EMAILJS_TEMPLATE_ID',
        publicKey: form.dataset.emailjsPublicKey || 'YOUR_EMAILJS_PUBLIC_KEY'
      };
    } else if (service === 'formspree') {
      config.formspree = {
        formId: form.dataset.formspreeFormId || 'YOUR_FORMSPREE_FORM_ID'
      };
    }

    form.formHandler = new FormHandler(form, config);
  });
}

// Auto-initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initFormHandlers);
} else {
  initFormHandlers();
}

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
  module.exports = FormHandler;
}
