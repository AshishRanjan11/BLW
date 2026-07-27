/* gallery.js */
document.addEventListener('DOMContentLoaded', function() {
  const filterButtons = document.querySelectorAll('.gallery-filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-grid-item');

  if (filterButtons.length > 0 && galleryItems.length > 0) {
    filterButtons.forEach(button => {
      button.addEventListener('click', function() {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active', 'btn-primary-custom'));
        filterButtons.forEach(btn => btn.classList.add('btn-outline-secondary'));
        
        // Add active class to clicked button
        this.classList.add('active', 'btn-primary-custom');
        this.classList.remove('btn-outline-secondary');

        const filterValue = this.getAttribute('data-filter');

        galleryItems.forEach(item => {
          if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
            item.style.display = 'block';
            // Trigger a quick fade-in animation
            item.style.opacity = '0';
            setTimeout(() => {
              item.style.opacity = '1';
              item.style.transition = 'opacity 0.4s ease';
            }, 50);
          } else {
            item.style.display = 'none';
          }
        });
      });
    });
  }

  // Set Lightbox options if available
  if (typeof lightbox !== 'undefined') {
    lightbox.option({
      'resizeDuration': 200,
      'wrapAround': true,
      'albumLabel': "Image %1 of %2",
      'fadeDuration': 300,
      'imageFadeDuration': 300
    });
  }

  // Handle Video Modals
  const videoPlayButtons = document.querySelectorAll('.video-play-btn');
  const videoModal = document.getElementById('videoPlayerModal');
  
  if (videoModal && videoPlayButtons.length > 0) {
    const videoIframe = videoModal.querySelector('#modalVideoIframe');
    
    videoPlayButtons.forEach(btn => {
      btn.addEventListener('click', function() {
        const videoSrc = this.getAttribute('data-video-src');
        if (videoIframe) {
          videoIframe.setAttribute('src', videoSrc);
        }
      });
    });

    // Clear video URL when modal is closed
    videoModal.addEventListener('hidden.bs.modal', function() {
      if (videoIframe) {
        videoIframe.setAttribute('src', '');
      }
    });
  }
});
