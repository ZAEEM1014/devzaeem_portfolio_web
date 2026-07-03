/**
 * Navbar Component
 * Handles responsive navigation, mobile menu, and scroll effects
 */

class Navbar {
  constructor() {
    this.navbar = document.querySelector('.navbar');
    this.mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    this.mobileMenu = document.querySelector('.mobile-menu');
    this.mobileMenuOverlay = document.querySelector('.mobile-menu-overlay');
    this.navLinks = document.querySelectorAll('.nav-link');
    this.isMenuOpen = false;
    this.lastScrollY = window.pageYOffset;
    this.scrollThreshold = 100;

    this.init();
  }

  init() {
    if (!this.navbar) return;

    // Mobile menu toggle
    if (this.mobileMenuBtn) {
      this.mobileMenuBtn.addEventListener('click', () => this.toggleMobileMenu());
    }

    // Close mobile menu when clicking overlay
    if (this.mobileMenuOverlay) {
      this.mobileMenuOverlay.addEventListener('click', () => this.closeMobileMenu());
    }

    // Close mobile menu when clicking nav links
    this.navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (this.isMenuOpen) {
          this.closeMobileMenu();
        }
      });
    });

    // Scroll effects
    window.addEventListener('scroll', () => this.handleScroll(), { passive: true });

    // Set active link based on current page
    this.setActiveLink();

    // Handle escape key to close mobile menu
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.isMenuOpen) {
        this.closeMobileMenu();
      }
    });

    // Initial scroll check
    this.handleScroll();
  }

  toggleMobileMenu() {
    if (this.isMenuOpen) {
      this.closeMobileMenu();
    } else {
      this.openMobileMenu();
    }
  }

  openMobileMenu() {
    this.isMenuOpen = true;
    this.mobileMenu?.classList.add('active');
    this.mobileMenuOverlay?.classList.add('active');
    this.mobileMenuBtn?.classList.add('active');

    // Prevent body scroll when menu is open
    document.body.style.overflow = 'hidden';

    // Add animation to menu items
    const menuItems = this.mobileMenu?.querySelectorAll('.mobile-nav-link');
    menuItems?.forEach((item, index) => {
      item.style.transitionDelay = `${index * 50}ms`;
    });
  }

  closeMobileMenu() {
    this.isMenuOpen = false;
    this.mobileMenu?.classList.remove('active');
    this.mobileMenuOverlay?.classList.remove('active');
    this.mobileMenuBtn?.classList.remove('active');

    // Restore body scroll
    document.body.style.overflow = '';

    // Reset transition delays
    const menuItems = this.mobileMenu?.querySelectorAll('.mobile-nav-link');
    menuItems?.forEach(item => {
      item.style.transitionDelay = '0ms';
    });
  }

  handleScroll() {
    const currentScrollY = window.pageYOffset;

    // Add/remove scrolled class based on scroll position
    if (currentScrollY > this.scrollThreshold) {
      this.navbar?.classList.add('scrolled');
    } else {
      this.navbar?.classList.remove('scrolled');
    }

    // Hide/show navbar on scroll (optional - can be enabled)
    // if (currentScrollY > this.lastScrollY && currentScrollY > this.scrollThreshold) {
    //   // Scrolling down
    //   this.navbar?.classList.add('hidden');
    // } else {
    //   // Scrolling up
    //   this.navbar?.classList.remove('hidden');
    // }

    this.lastScrollY = currentScrollY;
  }

  setActiveLink() {
    const currentPath = window.location.pathname;
    const currentPage = currentPath.split('/').pop() || 'index.html';

    this.navLinks.forEach(link => {
      const linkPath = link.getAttribute('href');

      if (linkPath === currentPage ||
          (currentPage === '' && linkPath === 'index.html') ||
          (currentPage === 'index.html' && linkPath === '/')) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  destroy() {
    this.closeMobileMenu();
    window.removeEventListener('scroll', this.handleScroll);
  }
}

// Auto-initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    window.navbarInstance = new Navbar();
  });
} else {
  window.navbarInstance = new Navbar();
}

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
  module.exports = Navbar;
}
