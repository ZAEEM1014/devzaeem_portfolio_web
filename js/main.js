/**
 * Main JavaScript Entry Point
 * Initializes all components and utilities
 */

(function() {
  'use strict';

  // Global app object
  window.DevZaeem = window.DevZaeem || {};

  /**
   * Initialize all components when DOM is ready
   */
  function init() {
    // Initialize lazy loading
    if (typeof LazyLoader !== 'undefined') {
      window.DevZaeem.lazyLoader = new LazyLoader({
        rootMargin: '50px',
        threshold: 0.01
      });
    }

    // Initialize scroll animations
    if (typeof ScrollAnimations !== 'undefined') {
      window.DevZaeem.scrollAnimations = new ScrollAnimations({
        threshold: 0.15,
        rootMargin: '0px 0px -100px 0px',
        animateOnce: true
      });
    }

    // Initialize animated counters
    initCounters();

    // Initialize parallax effects
    if (typeof ParallaxEffect !== 'undefined') {
      window.DevZaeem.parallaxEffect = new ParallaxEffect();
    }

    // Initialize project filters (if on projects page)
    initProjectFilters();

    // Initialize smooth scroll for anchor links
    initSmoothScroll();

    // Initialize cursor follower (desktop only)
    initCursorFollower();

    // Page transition animation
    document.body.classList.add('page-transition');

    // Preload critical resources
    preloadCriticalResources();
  }

  /**
   * Initialize animated counters
   */
  function initCounters() {
    if (typeof AnimatedCounter === 'undefined') return;

    const counters = document.querySelectorAll('.counter');

    counters.forEach(counter => {
      new AnimatedCounter(counter, {
        duration: 2000,
        decimals: 0
      });
    });
  }

  /**
   * Initialize project filters
   */
  function initProjectFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    if (filterButtons.length === 0) return;

    filterButtons.forEach(button => {
      button.addEventListener('click', () => {
        const filter = button.dataset.filter;

        // Update active button
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        // Filter projects
        projectCards.forEach(card => {
          const category = card.dataset.category;

          if (filter === 'all' || category === filter) {
            card.style.display = 'block';
            // Re-trigger animation
            setTimeout(() => {
              card.classList.add('fade-up', 'revealed');
            }, 10);
          } else {
            card.style.display = 'none';
            card.classList.remove('revealed');
          }
        });
      });
    });
  }

  /**
   * Initialize smooth scroll for anchor links
   */
  function initSmoothScroll() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');

    anchorLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        const targetId = link.getAttribute('href');

        if (targetId && targetId !== '#' && targetId !== '#!') {
          const targetElement = document.querySelector(targetId);

          if (targetElement) {
            e.preventDefault();

            const navbarHeight = document.querySelector('.navbar')?.offsetHeight || 0;
            const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navbarHeight;

            window.scrollTo({
              top: targetPosition,
              behavior: 'smooth'
            });
          }
        }
      });
    });
  }

  /**
   * Initialize cursor follower effect (desktop only)
   */
  function initCursorFollower() {
    // Only on desktop devices with hover capability
    if (!window.matchMedia('(hover: hover)').matches) return;

    const cursorFollower = document.createElement('div');
    cursorFollower.className = 'cursor-follower';
    document.body.appendChild(cursorFollower);

    let mouseX = 0;
    let mouseY = 0;
    let followerX = 0;
    let followerY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    function animate() {
      // Smooth follow with easing
      const speed = 0.15;
      followerX += (mouseX - followerX) * speed;
      followerY += (mouseY - followerY) * speed;

      cursorFollower.style.transform = `translate(${followerX - 10}px, ${followerY - 10}px)`;

      requestAnimationFrame(animate);
    }

    animate();

    // Hide cursor follower when leaving viewport
    document.addEventListener('mouseleave', () => {
      cursorFollower.style.opacity = '0';
    });

    document.addEventListener('mouseenter', () => {
      cursorFollower.style.opacity = '0.6';
    });
  }

  /**
   * Preload critical resources
   */
  function preloadCriticalResources() {
    // Preload critical fonts
    const fonts = [
      'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap',
      'https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap'
    ];

    fonts.forEach(fontUrl => {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.as = 'style';
      link.href = fontUrl;
      document.head.appendChild(link);

      // Also add the actual stylesheet
      const styleLink = document.createElement('link');
      styleLink.rel = 'stylesheet';
      styleLink.href = fontUrl;
      document.head.appendChild(styleLink);
    });
  }

  /**
   * Utility: Debounce function
   */
  window.DevZaeem.debounce = function(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  };

  /**
   * Utility: Throttle function
   */
  window.DevZaeem.throttle = function(func, limit) {
    let inThrottle;
    return function(...args) {
      if (!inThrottle) {
        func.apply(this, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  };

  /**
   * Utility: Check if element is in viewport
   */
  window.DevZaeem.isInViewport = function(element) {
    const rect = element.getBoundingClientRect();
    return (
      rect.top >= 0 &&
      rect.left >= 0 &&
      rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
      rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
  };

  /**
   * Initialize when DOM is ready
   */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  /**
   * Handle page visibility changes
   */
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      // Page is hidden - pause animations if needed
    } else {
      // Page is visible - resume animations if needed
    }
  });

  /**
   * Performance monitoring (dev only)
   */
  if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    window.addEventListener('load', () => {
      if (window.performance && window.performance.timing) {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log(`Page Load Time: ${pageLoadTime}ms`);
      }
    });
  }

})();
