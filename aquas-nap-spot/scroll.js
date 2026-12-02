// Enable the entrance effect only when the browser supports it and the user allows motion.
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const arrivals = document.querySelectorAll('.feature, .help');
  // Wait until 18% of a card is visible inside the adjusted viewport.
  const visibleShare = 0.18;
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.intersectionRatio < visibleShare) continue;
      entry.target.classList.add('section-arriving');
      // Stop observing the card so its entrance animation runs only once.
      observer.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -12% 0px', threshold: visibleShare });

  // Alternate entrance directions in document order.
  arrivals.forEach((section, index) => {
    section.classList.add(index % 2 === 0 ? 'slide-from-left' : 'slide-from-right');
    observer.observe(section);
  });
}
