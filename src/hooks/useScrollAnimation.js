import { useEffect } from 'react';

export const useScrollAnimation = () => {
  useEffect(() => {
    const observerCallback = (entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
          observer.unobserve(entry.target);
        }
      });
    };

    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -50px 0px',
      threshold: 0.1,
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    
    // Select all reveal elements
    const selectors = '.reveal-on-scroll, .reveal-fade, .reveal-left, .reveal-right, .reveal-zoom';
    const elements = document.querySelectorAll(selectors);

    elements.forEach(el => observer.observe(el));

    // MutationObserver to watch for newly added elements
    const mutationObserver = new MutationObserver(() => {
      const newElements = document.querySelectorAll(selectors);
      newElements.forEach(el => {
        if (!el.classList.contains('animate-in')) {
          observer.observe(el);
        }
      });
    });

    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      elements.forEach(el => observer.unobserve(el));
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);
};
