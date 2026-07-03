/**
 * Form Validation Utility
 * Client-side form validation with animated error states
 */

class FormValidator {
  constructor(formElement, options = {}) {
    this.form = formElement;
    this.options = {
      validateOnBlur: options.validateOnBlur !== false, // Default true
      validateOnInput: options.validateOnInput || false,
      errorClass: options.errorClass || 'has-error',
      ...options
    };

    this.rules = {};
    this.errors = {};

    this.init();
  }

  init() {
    // Prevent default form submission
    this.form.addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleSubmit();
    });

    // Add validation listeners to form inputs
    const inputs = this.form.querySelectorAll('input, textarea, select');

    inputs.forEach(input => {
      if (this.options.validateOnBlur) {
        input.addEventListener('blur', () => this.validateField(input));
      }

      if (this.options.validateOnInput) {
        input.addEventListener('input', () => this.validateField(input));
      }

      // Clear error on focus
      input.addEventListener('focus', () => this.clearFieldError(input));
    });
  }

  /**
   * Add validation rule for a field
   */
  addRule(fieldName, rules) {
    this.rules[fieldName] = rules;
  }

  /**
   * Add multiple rules at once
   */
  addRules(rulesObject) {
    Object.entries(rulesObject).forEach(([fieldName, rules]) => {
      this.addRule(fieldName, rules);
    });
  }

  /**
   * Validate a single field
   */
  validateField(input) {
    const fieldName = input.name;
    const value = input.value.trim();
    const rules = this.rules[fieldName];

    if (!rules) return true;

    let error = null;

    // Required validation
    if (rules.required && !value) {
      error = rules.required.message || 'This field is required';
    }

    // Email validation
    if (!error && rules.email && value) {
      if (!this.isValidEmail(value)) {
        error = rules.email.message || 'Please enter a valid email address';
      }
    }

    // Phone validation
    if (!error && rules.phone && value) {
      if (!this.isValidPhone(value)) {
        error = rules.phone.message || 'Please enter a valid phone number';
      }
    }

    // Min length validation
    if (!error && rules.minLength && value) {
      if (value.length < rules.minLength.value) {
        error = rules.minLength.message || `Minimum ${rules.minLength.value} characters required`;
      }
    }

    // Max length validation
    if (!error && rules.maxLength && value) {
      if (value.length > rules.maxLength.value) {
        error = rules.maxLength.message || `Maximum ${rules.maxLength.value} characters allowed`;
      }
    }

    // Pattern validation
    if (!error && rules.pattern && value) {
      const regex = new RegExp(rules.pattern.value);
      if (!regex.test(value)) {
        error = rules.pattern.message || 'Invalid format';
      }
    }

    // Custom validation function
    if (!error && rules.custom && value) {
      const customResult = rules.custom.validate(value, this.form);
      if (customResult !== true) {
        error = customResult || rules.custom.message || 'Validation failed';
      }
    }

    if (error) {
      this.showFieldError(input, error);
      this.errors[fieldName] = error;
      return false;
    } else {
      this.clearFieldError(input);
      delete this.errors[fieldName];
      return true;
    }
  }

  /**
   * Validate all fields in the form
   */
  validateAll() {
    this.errors = {};
    let isValid = true;

    const inputs = this.form.querySelectorAll('input, textarea, select');

    inputs.forEach(input => {
      if (!this.validateField(input)) {
        isValid = false;
      }
    });

    return isValid;
  }

  /**
   * Show error message for a field
   */
  showFieldError(input, message) {
    const formGroup = input.closest('.form-group');

    if (formGroup) {
      formGroup.classList.add(this.options.errorClass);

      let errorElement = formGroup.querySelector('.form-error');

      if (!errorElement) {
        errorElement = document.createElement('div');
        errorElement.className = 'form-error';
        input.parentNode.insertBefore(errorElement, input.nextSibling);
      }

      errorElement.textContent = message;
      errorElement.style.display = 'block';

      // Add shake animation
      input.classList.add('shake');
      setTimeout(() => input.classList.remove('shake'), 500);
    }
  }

  /**
   * Clear error message for a field
   */
  clearFieldError(input) {
    const formGroup = input.closest('.form-group');

    if (formGroup) {
      formGroup.classList.remove(this.options.errorClass);

      const errorElement = formGroup.querySelector('.form-error');
      if (errorElement) {
        errorElement.style.display = 'none';
      }
    }
  }

  /**
   * Clear all errors
   */
  clearAllErrors() {
    this.errors = {};
    const formGroups = this.form.querySelectorAll('.form-group');

    formGroups.forEach(group => {
      group.classList.remove(this.options.errorClass);
      const errorElement = group.querySelector('.form-error');
      if (errorElement) {
        errorElement.style.display = 'none';
      }
    });
  }

  /**
   * Get form data as object
   */
  getFormData() {
    const formData = new FormData(this.form);
    const data = {};

    for (let [key, value] of formData.entries()) {
      data[key] = value;
    }

    return data;
  }

  /**
   * Handle form submission
   */
  handleSubmit() {
    if (this.validateAll()) {
      // Trigger custom submit event
      const submitEvent = new CustomEvent('validSubmit', {
        detail: { data: this.getFormData() }
      });
      this.form.dispatchEvent(submitEvent);
    } else {
      // Focus first error field
      const firstErrorField = this.form.querySelector(`.${this.options.errorClass} input, .${this.options.errorClass} textarea, .${this.options.errorClass} select`);
      if (firstErrorField) {
        firstErrorField.focus();
      }

      // Trigger error event
      const errorEvent = new CustomEvent('validationError', {
        detail: { errors: this.errors }
      });
      this.form.dispatchEvent(errorEvent);
    }
  }

  /**
   * Email validation helper
   */
  isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  /**
   * Phone validation helper
   */
  isValidPhone(phone) {
    // Remove all non-digit characters
    const cleaned = phone.replace(/\D/g, '');
    // Check if it's a valid length (10-15 digits)
    return cleaned.length >= 10 && cleaned.length <= 15;
  }

  /**
   * Reset form
   */
  reset() {
    this.form.reset();
    this.clearAllErrors();
  }

  /**
   * Destroy validator
   */
  destroy() {
    this.clearAllErrors();
    this.rules = {};
    this.errors = {};
  }
}

/**
 * Utility validation functions
 */
const ValidationUtils = {
  /**
   * Check if value is empty
   */
  isEmpty(value) {
    return !value || value.trim() === '';
  },

  /**
   * Check if value is valid email
   */
  isEmail(value) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(value);
  },

  /**
   * Check if value is valid URL
   */
  isURL(value) {
    try {
      new URL(value);
      return true;
    } catch {
      return false;
    }
  },

  /**
   * Check if value is numeric
   */
  isNumeric(value) {
    return !isNaN(parseFloat(value)) && isFinite(value);
  },

  /**
   * Check if value is alphanumeric
   */
  isAlphanumeric(value) {
    const alphanumericRegex = /^[a-zA-Z0-9]+$/;
    return alphanumericRegex.test(value);
  },

  /**
   * Check if value matches minimum length
   */
  minLength(value, min) {
    return value.length >= min;
  },

  /**
   * Check if value matches maximum length
   */
  maxLength(value, max) {
    return value.length <= max;
  },

  /**
   * Check if value is within range
   */
  inRange(value, min, max) {
    const num = parseFloat(value);
    return num >= min && num <= max;
  },

  /**
   * Sanitize HTML to prevent XSS
   */
  sanitizeHTML(str) {
    const temp = document.createElement('div');
    temp.textContent = str;
    return temp.innerHTML;
  },

  /**
   * Escape special characters for regex
   */
  escapeRegex(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { FormValidator, ValidationUtils };
}
