/* main.js */
document.addEventListener('DOMContentLoaded', function() {
  
  // 1. Accessibility: Font Size Controls
  const btnDecreaseFont = document.getElementById('btn-decrease-font');
  const btnResetFont = document.getElementById('btn-reset-font');
  const btnIncreaseFont = document.getElementById('btn-increase-font');

  if (btnDecreaseFont && btnResetFont && btnIncreaseFont) {
    btnDecreaseFont.addEventListener('click', function(e) {
      e.preventDefault();
      document.body.classList.remove('font-md', 'font-lg');
      document.body.classList.add('font-sm');
      localStorage.setItem('blw-font-size', 'sm');
      showToast('Font Size Decreased', 'The website text size has been set to Small.');
    });

    btnResetFont.addEventListener('click', function(e) {
      e.preventDefault();
      document.body.classList.remove('font-sm', 'font-lg');
      document.body.classList.add('font-md');
      localStorage.setItem('blw-font-size', 'md');
      showToast('Font Size Reset', 'The website text size has been reset to Normal.');
    });

    btnIncreaseFont.addEventListener('click', function(e) {
      e.preventDefault();
      document.body.classList.remove('font-sm', 'font-md');
      document.body.classList.add('font-lg');
      localStorage.setItem('blw-font-size', 'lg');
      showToast('Font Size Increased', 'The website text size has been set to Large.');
    });

    // Load saved font size preference
    const savedFontSize = localStorage.getItem('blw-font-size');
    if (savedFontSize) {
      document.body.classList.add('font-' + savedFontSize);
    }
  }

  // 2. Accessibility: High Contrast Toggle
  const btnContrastToggle = document.getElementById('btn-contrast-toggle');
  if (btnContrastToggle) {
    btnContrastToggle.addEventListener('click', function(e) {
      e.preventDefault();
      document.body.classList.toggle('high-contrast');
      
      const isHighContrast = document.body.classList.contains('high-contrast');
      localStorage.setItem('blw-contrast', isHighContrast ? 'high' : 'normal');
      
      if (isHighContrast) {
        showToast('High Contrast Mode Enabled', 'The website theme has been set to High Contrast.');
        this.innerHTML = '<i class="bi bi-brightness-high"></i> Normal Contrast';
      } else {
        showToast('Normal Contrast Mode Enabled', 'The website theme has been reset to Normal Contrast.');
        this.innerHTML = '<i class="bi bi-eye"></i> High Contrast';
      }
    });

    // Load saved contrast preference
    const savedContrast = localStorage.getItem('blw-contrast');
    if (savedContrast === 'high') {
      document.body.classList.add('high-contrast');
      btnContrastToggle.innerHTML = '<i class="bi bi-brightness-high"></i> Normal Contrast';
    }
  }

  // 3. Language Switcher (Mock English / Hindi reload)
  const langSelect = document.getElementById('lang-select');
  if (langSelect) {
    langSelect.addEventListener('change', function() {
      const lang = this.value;
      showToast('Language Changed', `The website language has been switched to ${lang === 'hi' ? 'Hindi (हिंदी)' : 'English'}.`);
      
      // Add a quick visual transition mock
      document.body.style.opacity = '0.5';
      setTimeout(() => {
        document.body.style.opacity = '1';
      }, 300);
    });
  }

  // 4. Page Loader Skeleton transition
  // Hide loading skeletons after a brief delay to simulate network data fetch
  const skeletons = document.querySelectorAll('.skeleton');
  if (skeletons.length > 0) {
    setTimeout(function() {
      skeletons.forEach(el => {
        el.classList.remove('skeleton');
      });
    }, 700);
  }

  // 5. Contact Form Mock Handler
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Perform simple bootstrap HTML5 validation checks
      if (!this.checkValidity()) {
        e.stopPropagation();
        this.classList.add('was-validated');
        return;
      }

      this.classList.remove('was-validated');
      
      // Show success toast notification
      showToast('Message Sent Successfully', 'Thank you! Your inquiry has been received. Our support team will contact you shortly.', 'success');
      this.reset();
    });
  }

  // 6. Recruitment Mock Application Handler
  const jobApplyForm = document.getElementById('jobApplyForm');
  if (jobApplyForm) {
    jobApplyForm.addEventListener('submit', function(e) {
      e.preventDefault();
      if (!this.checkValidity()) {
        e.stopPropagation();
        this.classList.add('was-validated');
        return;
      }
      this.classList.remove('was-validated');
      
      // Hide modal if open
      const applyModalEl = document.getElementById('applyJobModal');
      if (applyModalEl) {
        const applyModal = bootstrap.Modal.getInstance(applyModalEl);
        if (applyModal) applyModal.hide();
      }

      showToast('Application Submitted', 'Your job application has been submitted successfully. Candidate reference code: BLW-' + Math.floor(100000 + Math.random() * 900000), 'success');
      this.reset();
    });
  }
});

// Toast notification helper function
function showToast(title, message, type = 'info') {
  // Check if toast container exists, if not create one
  let toastContainer = document.querySelector('.toast-container');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.className = 'toast-container position-fixed bottom-0 end-0 p-3';
    toastContainer.style.zIndex = '9999';
    document.body.appendChild(toastContainer);
  }

  const toastId = 'toast-' + Date.now();
  const borderClass = type === 'success' ? 'border-success' : type === 'danger' ? 'border-danger' : 'border-primary';
  const iconClass = type === 'success' ? 'bi-check-circle-fill text-success' : type === 'danger' ? 'bi-exclamation-triangle-fill text-danger' : 'bi-info-circle-fill text-primary';

  const toastHtml = `
    <div id="${toastId}" class="toast align-items-center bg-white border ${borderClass} rounded-3" role="alert" aria-live="assertive" aria-atomic="true" data-bs-delay="4000">
      <div class="d-flex">
        <div class="toast-body d-flex align-items-start gap-2">
          <i class="bi ${iconClass} fs-5 mt-1"></i>
          <div>
            <strong class="d-block text-dark">${title}</strong>
            <span class="text-muted" style="font-size: 13px;">${message}</span>
          </div>
        </div>
        <button type="button" class="btn-close me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
      </div>
    </div>
  `;

  toastContainer.insertAdjacentHTML('beforeend', toastHtml);
  
  const toastEl = document.getElementById(toastId);
  const bsToast = new bootstrap.Toast(toastEl);
  bsToast.show();

  // Remove toast element from DOM after it is hidden
  toastEl.addEventListener('hidden.bs.modal', function () {
    toastEl.remove();
  });
}
window.showToast = showToast; // Export globally for other files
