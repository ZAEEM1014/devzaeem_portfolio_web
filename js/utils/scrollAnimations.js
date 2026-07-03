/**
 * Scroll Animations Utility
 * Handles smooth scroll-reveal animations using IntersectionObserver
 * Optimized for 60fps performance
 */

class ScrollAnimations {
  constructor(options = {}) {
    this.options = {
      threshold: options.threshold || 0.15,
      rootMargin: options.rootMargin || '0px 0px -100px 0px',
      animateOnce: options.animateOnce !== false, // Default true
      ...options
    };

    this.elements = [];
    this.observer = null;

    this.init();
  }

  init() {
    // Check for IntersectionObserver support
    if (!('IntersectionObserver' in window)) {
      // Fallback: reveal all elements immediately
      this.revealAll();
      return;
    }

    // Create IntersectionObserver
    this.observer = new IntersectionObserver(
      (entries) => this.handleIntersection(entries),
      {
        threshold: this.options.threshold,
        rootMargin: this.options.rootMargin
      }
    );

    // Observe all scroll-reveal elements
    this.observeElements();
  }

  observeElements() {
    const elements = document.querySelectorAll('.scroll-reveal');

    elements.forEach(el => {
      // Store element reference
      this.elements.push(el);

      // Add will-change for performance
      el.style.willChange = 'transform, opacity';

      // Observe element
      this.observer.observe(el);
    });
  }

  handleIntersection(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;

        // Reveal element
        this.revealElement(el);

        // If animateOnce is true, stop observing after reveal
        if (this.options.animateOnce) {
          this.observer.unobserve(el);

          // Remove will-change after animation completes
          setTimeout(() => {
            el.style.willChange = 'auto';
            el.classList.add('animation-complete');
          }, 500);
        }
      } else if (!this.options.animateOnce) {
        // If animateOnce is false, hide element when scrolling back up
        entry.target.classList.remove('revealed');
      }
    });
  }

  revealElement(el) {
    el.classList.add('revealed');
  }

  revealAll() {
    // Fallback for browsers without IntersectionObserver
    const elements = document.querySelectorAll('.scroll-reveal');
    elements.forEach(el => this.revealElement(el));
  }

  // Method to observe new elements after initial load (for dynamic content)
  observeNewElements(selector = '.scroll-reveal') {
    const newElements = document.querySelectorAll(selector);

    newElements.forEach(el => {
      if (!this.elements.includes(el)) {
        el.style.willChange = 'transform, opacity';
        this.elements.push(el);

        if (this.observer) {
          this.observer.observe(el);
        } else {
          this.revealElement(el);
        }
      }
    });
  }

  // Cleanup method
  destroy() {
    if (this.observer) {
      this.observer.disconnect();
    }
    this.elements = [];
  }
}

/**
 * Animated Counter
 * Smoothly animates numbers from 0 to target value
 */
class AnimatedCounter {
  constructor(element, options = {}) {
    this.element = element;
    this.target = parseFloat(element.dataset.target || element.textContent);
    this.duration = options.duration || 2000;
    this.suffix = element.dataset.suffix || '';
    this.prefix = element.dataset.prefix || '';
    this.decimals = options.decimals || 0;
    this.hasAnimated = false;

    this.init();
  }

  init() {
    // Use IntersectionObserver to trigger animation when visible
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting && !this.hasAnimated) {
              this.animate();
              this.hasAnimated = true;
              observer.unobserve(this.element);
            }
          });
        },
        { threshold: 0.5 }
      );

      observer.observe(this.element);
    } else {
      // Fallback: animate immediately
      this.animate();
    }
  }

  animate() {
    const startTime = performance.now();
    const startValue = 0;

    const step = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / this.duration, 1);

      // Easing function (ease-out)
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const currentValue = startValue + (this.target - startValue) * easeOut;

      // Update element text
      this.element.textContent =
        this.prefix +
        currentValue.toFixed(this.decimals) +
        this.suffix;

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        // Ensure we end with exact target value
        this.element.textContent =
          this.prefix +
          this.target.toFixed(this.decimals) +
          this.suffix;
      }
    };

    requestAnimationFrame(step);
  }
}

/**
 * Parallax Effect
 * Smooth parallax scrolling effect
 */
class ParallaxEffect {
  constructor(options = {}) {
    this.elements = [];
    this.ticking = false;

    this.init();
  }

  init() {
    // Find all parallax elements
    const parallaxElements = document.querySelectorAll('.parallax');

    parallaxElements.forEach(el => {
      const speed = parseFloat(el.dataset.speed || 0.5);
      const direction = el.dataset.direction || 'vertical'; // vertical or horizontal

      this.elements.push({
        element: el,
        speed: speed,
        direction: direction
      });

      // Add GPU acceleration
      el.style.willChange = 'transform';
    });

    // Add scroll listener with requestAnimationFrame for smooth performance
    if (this.elements.length > 0) {
      window.addEventListener('scroll', () => this.onScroll(), { passive: true });

      // Initial update
      this.update();
    }
  }

  onScroll() {
    if (!this.ticking) {
      requestAnimationFrame(() => {
        this.update();
        this.ticking = false;
      });

      this.ticking = true;
    }
  }

  update() {
    const scrollY = window.pageYOffset;

    this.elements.forEach(({ element, speed, direction }) => {
      const rect = element.getBoundingClientRect();
      const elementTop = rect.top + scrollY;
      const elementHeight = rect.height;
      const viewportHeight = window.innerHeight;

      // Check if element is in viewport
      if (rect.top < viewportHeight && rect.bottom > 0) {
        const scrolled = scrollY - elementTop + viewportHeight;
        const range = viewportHeight + elementHeight;
        const percentage = scrolled / range;
        const offset = (percentage - 0.5) * 100 * speed;

        if (direction === 'horizontal') {
          element.style.transform = `translateX(${offset}px)`;
        } else {
          element.style.transform = `translateY(${offset}px)`;
        }
      }
    });
  }

  destroy() {
    window.removeEventListener('scroll', this.onScroll);
    this.elements.forEach(({ element }) => {
      element.style.transform = '';
      element.style.willChange = 'auto';
    });
    this.elements = [];
  }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { ScrollAnimations, AnimatedCounter, ParallaxEffect };
}
