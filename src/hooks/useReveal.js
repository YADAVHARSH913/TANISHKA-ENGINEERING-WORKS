import { useEffect } from 'react';

export function useReveal(selector = '.reveal') {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll(selector));
    if (!nodes.length) return undefined;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      nodes.forEach((el) => el.classList.add('is-inview'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-inview');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    );

    nodes.forEach((el) => observer.observe(el));

    const root = document.getElementById('main-content') || document.body;
    const mutations = new MutationObserver(() => {
      document.querySelectorAll(selector).forEach((el) => {
        if (!el.classList.contains('is-inview')) observer.observe(el);
      });
    });
    mutations.observe(root, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutations.disconnect();
    };
  }, [selector]);
}
