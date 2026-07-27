/* slider.js */
document.addEventListener('DOMContentLoaded', function() {
  if (typeof Swiper !== 'undefined') {
    const swiper = new Swiper('.hero-slider-container', {
      loop: true,
      speed: 800,
      autoplay: {
        delay: 5000,
        disableOnInteraction: false,
      },
      pagination: {
        el: '.swiper-pagination',
        clickable: true,
      },
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
      },
      effect: 'fade',
      fadeEffect: {
        crossFade: true
      },
      on: {
        slideChangeTransitionStart: function() {
          // Restart animation on slide change
          const activeSlide = this.slides[this.activeIndex];
          const animatedElements = activeSlide.querySelectorAll('.hero-content h2, .hero-content p, .hero-content .btn-wrapper');
          animatedElements.forEach(el => {
            el.style.animation = 'none';
            el.offsetHeight; // Force reflow
            el.style.animation = '';
          });
        }
      }
    });

    // Slider Play/Pause control for accessibility
    const playPauseBtn = document.getElementById('slider-play-pause');
    if (playPauseBtn) {
      playPauseBtn.addEventListener('click', function() {
        const icon = this.querySelector('i');
        if (swiper.autoplay.running) {
          swiper.autoplay.stop();
          icon.classList.remove('bi-pause-fill');
          icon.classList.add('bi-play-fill');
          this.setAttribute('aria-label', 'Play automatic slider');
        } else {
          swiper.autoplay.start();
          icon.classList.remove('bi-play-fill');
          icon.classList.add('bi-pause-fill');
          this.setAttribute('aria-label', 'Pause automatic slider');
        }
      });
    }
  }
});
