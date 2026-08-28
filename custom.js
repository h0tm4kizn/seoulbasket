(function() {
  // 1. Scroll-to-top button
  let btn = document.getElementById('scrollToTopBtn');
  if (!btn) {
    btn = document.createElement('button');
    btn.id = 'scrollToTopBtn';
    btn.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';
    btn.setAttribute('aria-label', 'Scroll to top');
    btn.onclick = function() { window.scrollTo({ top: 0, behavior: 'smooth' }); };
    document.body.appendChild(btn);
  }

  window.addEventListener('scroll', function() {
    if (window.scrollY > 300) btn.classList.add('show');
    else btn.classList.remove('show');
  }, { passive: true });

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
