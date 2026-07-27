/* navbar.js */
document.addEventListener('DOMContentLoaded', function() {
  const navbar = document.querySelector('.main-navbar');
  const stickyOffset = navbar.offsetTop;

  // Sticky Navbar on Scroll
  window.addEventListener('scroll', function() {
    if (window.pageYOffset > stickyOffset) {
      navbar.classList.add('fixed-top');
      navbar.style.boxShadow = 'var(--shadow-lg)';
      // Add padding to body to prevent content jump
      document.body.style.paddingTop = navbar.offsetHeight + 'px';
    } else {
      navbar.classList.remove('fixed-top');
      navbar.style.boxShadow = 'var(--shadow-md)';
      document.body.style.paddingTop = '0px';
    }
  });

  // Mobile Menu Accordion Toggle (for mega menu columns)
  const mobileNavToggles = document.querySelectorAll('.main-navbar .dropdown-toggle, .main-navbar .mega-menu > a');
  mobileNavToggles.forEach(toggle => {
    toggle.addEventListener('click', function(e) {
      if (window.innerWidth < 992) {
        e.preventDefault();
        const parent = this.parentElement;
        parent.classList.toggle('show');
        
        // Toggle submenu show
        const submenu = parent.querySelector('.mega-menu-content, .dropdown-menu');
        if (submenu) {
          if (submenu.style.display === 'block') {
            submenu.style.display = 'none';
          } else {
            submenu.style.display = 'block';
          }
        }
      }
    });
  });

  // Handle mobile toggle button reset
  const navbarToggler = document.querySelector('.navbar-toggler');
  if (navbarToggler) {
    navbarToggler.addEventListener('click', function() {
      const target = document.querySelector(this.getAttribute('data-bs-target'));
      if (target && !target.classList.contains('show')) {
        // Reset submenus when menu closes
        document.querySelectorAll('.mega-menu-content, .dropdown-menu').forEach(sub => {
          sub.style.display = '';
        });
        document.querySelectorAll('.mega-menu, .dropdown').forEach(p => {
          p.classList.remove('show');
        });
      }
    });
  }
});
