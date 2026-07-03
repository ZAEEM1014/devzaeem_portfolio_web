/**
 * Lazy Loading Utility
 * Handles smooth image loading with blur-up effect and skeleton placeholders
 */

class LazyLoader {
  constructor(options = {}) {
    this.options = {
      rootMargin: options.rootMargin || '50px',
      threshold: options.threshold || 0.01,
      loadedClass: options.loadedClass || 'loaded',
      errorClass: options.errorClass || 'error',
      ...options
    };

    this.images = [];
    this.observer = null;

    this.init();
  }

  init() {
    // Check for IntersectionObserver support
    if (!('IntersectionObserver' in window)) {
      // Fallback: load all images immediately
      this.loadAllImages();
      return;
    }

    // Create IntersectionObserver
    this.observer = new IntersectionObserver(
      (entries) => this.handleIntersection(entries),
      {
        rootMargin: this.options.rootMargin,
        threshold: this.options.threshold
      }
    );

    // Observe all images with loading="lazy" attribute
    this.observeImages();
  }

  observeImages() {
    const images = document.querySelectorAll('img[loading="lazy"]');

    images.forEach(img => {
      // Add skeleton class if not already loaded
      if (!img.complete) {
        img.classList.add('img-skeleton');
      }

      // Store image reference
      this.images.push(img);

      // Observe image
      this.observer.observe(img);
    });
  }

  handleIntersection(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        this.loadImage(img);
        this.observer.unobserve(img);
      }
    });
  }

  loadImage(img) {
    const src = img.dataset.src || img.src;
    const srcset = img.dataset.srcset;

    // Create a new image to preload
    const imageLoader = new Image();

    imageLoader.onload = () => {
      // Remove skeleton
      img.classList.remove('img-skeleton');

      // Set actual source
      if (srcset) {
        img.srcset = srcset;
      }
      img.src = src;

      // Add loaded class for fade-in animation
      img.classList.add(this.options.loadedClass);

      // Remove will-change after animation
      setTimeout(() => {
        img.style.willChange = 'auto';
      }, 500);
    };

    imageLoader.onerror = () => {
      img.classList.remove('img-skeleton');
      img.classList.add(this.options.errorClass);
      console.error(`Failed to load image: ${src}`);
    };

    // Start loading
    if (srcset) {
      imageLoader.srcset = srcset;
    }
    imageLoader.src = src;
  }

  loadAllImages() {
    // Fallback for browsers without IntersectionObserver
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => this.loadImage(img));
  }

  // Method to add new images after initial load (for dynamic content)
  observeNewImages(selector = 'img[loading="lazy"]') {
    const newImages = document.querySelectorAll(selector);

    newImages.forEach(img => {
      if (!this.images.includes(img)) {
        if (!img.complete) {
          img.classList.add('img-skeleton');
        }
        this.images.push(img);

        if (this.observer) {
          this.observer.observe(img);
        } else {
          this.loadImage(img);
        }
      }
    });
  }

  // Cleanup method
  destroy() {
    if (this.observer) {
      this.observer.disconnect();
    }
    this.images = [];
  }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = LazyLoader;
}
