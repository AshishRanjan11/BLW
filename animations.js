/* animations.js */
document.addEventListener('DOMContentLoaded', function() {
  // 1. Initialize AOS (Animate on Scroll)
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 800,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }

  // 2. Statistics Counter Animation
  const statsSection = document.querySelector('.stats-section');
  if (statsSection) {
    const counters = document.querySelectorAll('.counter-number');
    
    const countUp = (counter) => {
      const target = parseInt(counter.getAttribute('data-target'), 10);
      const suffix = counter.getAttribute('data-suffix') || '';
      let count = 0;
      const duration = 1500; // ms
      const frameRate = 1000 / 60; // 60fps
      const totalFrames = Math.round(duration / frameRate);
      let frame = 0;

      const animate = () => {
        frame++;
        const progress = frame / totalFrames;
        // Ease out quadratic progress formula
        const easeProgress = progress * (2 - progress);
        count = Math.floor(easeProgress * target);
        
        counter.innerText = count.toLocaleString() + suffix;

        if (frame < totalFrames) {
          requestAnimationFrame(animate);
        } else {
          counter.innerText = target.toLocaleString() + suffix;
        }
      };
      
      requestAnimationFrame(animate);
    };

    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          counters.forEach(counter => countUp(counter));
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    observer.observe(statsSection);
  }

  // 3. Button Click Ripple Effect
  const buttons = document.querySelectorAll('.btn, .btn-primary-custom, .btn-accent-custom');
  buttons.forEach(btn => {
    // Add position relative to support ripple container overlay
    btn.style.position = 'relative';
    btn.style.overflow = 'hidden';

    btn.addEventListener('click', function(e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const ripple = document.createElement('span');
      ripple.classList.add('btn-ripple-span');
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;

      this.appendChild(ripple);

      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });
});
