import { useEffect, useState } from 'react';

const DEFAULT_IDS = ['home', 'workshop', 'services', 'projects', 'about', 'contact'];

export function useActiveSection(sectionIds = DEFAULT_IDS) {
  const [active, setActive] = useState('home');

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length) return undefined;

    const pickFromScroll = () => {
      if (window.scrollY < 80) {
        setActive('home');
        return true;
      }
      return false;
    };

    const onScroll = () => {
      pickFromScroll();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (pickFromScroll()) return;

        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: [0, 0.15, 0.4] },
    );

    elements.forEach((el) => observer.observe(el));
    window.addEventListener('scroll', onScroll, { passive: true });
    pickFromScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [sectionIds]);

  return active;
}