(function() {
  // 1. Scroll-to-top button
  setTimeout(function() {
    let btn = document.getElementById('scrollToTopBtn');
    if (!btn) {
      btn = document.createElement('button');
      btn.id = 'scrollToTopBtn';
      document.body.appendChild(btn);
    }
    // Force SVG insertion in case an old button was cached
    btn.innerHTML = '<svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="19" x2="12" y2="5"></line><polyline points="5 12 12 5 19 12"></polyline></svg>';
    btn.setAttribute('aria-label', 'Scroll to top');
    btn.onclick = function() { window.scrollTo({ top: 0, behavior: 'smooth' }); };
  
    window.addEventListener('scroll', function() {
      if (window.scrollY > 300) btn.classList.add('show');
      else btn.classList.remove('show');
    }, { passive: true });
  }, 1500);

  // 2. Intersection Observer for fade-in effect
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target); // Stop observing once visible
      }
    });
  }, { threshold: 0.1 });

  // Observe existing sections immediately
  document.querySelectorAll('section:not(.is-visible)').forEach(section => {
    observer.observe(section);
  });

  // 3. Mutation Observer to handle Next.js client-side page transitions
  const mutationObserver = new MutationObserver((mutations) => {
    mutations.forEach(mutation => {
      mutation.addedNodes.forEach(node => {
        if (node.nodeType === 1) { // Element node
          if (node.tagName && node.tagName.toLowerCase() === 'section') {
            observer.observe(node);
          }
          // Also look for sections inside the added node
          const sections = node.querySelectorAll ? node.querySelectorAll('section:not(.is-visible)') : [];
          sections.forEach(section => observer.observe(section));
        }
      });
    });
  });

  mutationObserver.observe(document.body, { childList: true, subtree: true });
})();
