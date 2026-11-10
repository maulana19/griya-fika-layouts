import { useEffect } from 'react';

export function useAOS(dependencies = []) {
  useEffect(() => {
    const handleIntersection = (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('aos-animate');
          observer.unobserve(entry.target);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    });

    // Select all elements with data-aos
    const elements = document.querySelectorAll('[data-aos]');
    elements.forEach((el) => {
      // Apply custom delay if specified
      const delay = el.getAttribute('data-aos-delay');
      if (delay) {
        el.style.transitionDelay = `${delay}ms`;
      }
      const duration = el.getAttribute('data-aos-duration');
      if (duration) {
        el.style.transitionDuration = `${duration}ms`;
      }
      observer.observe(el);
    });

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, dependencies);
}
