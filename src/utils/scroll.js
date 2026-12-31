const DEFAULT_OFFSET = 88;

export function getScrollOffset() {
  if (typeof document === 'undefined') return DEFAULT_OFFSET;
  const root = document.documentElement;
  const styles = getComputedStyle(root);
  const nav = Number.parseFloat(styles.getPropertyValue('--nav-height')) || 76;
  const topBar = Number.parseFloat(styles.getPropertyValue('--top-bar-height')) || 0;
  const extra = Number.parseFloat(styles.getPropertyValue('--scroll-extra')) || 12;
  return nav + topBar + extra;
}

export function scrollToSection(sectionId, { updateHash = true, behavior = 'smooth' } = {}) {
  const reduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scrollBehavior = reduced ? 'auto' : behavior;
  const offset = getScrollOffset();

  if (sectionId === 'home') {
    const hero = document.getElementById('home');
    if (hero) {
      const top = Math.max(0, hero.getBoundingClientRect().top + window.scrollY - offset);
      window.scrollTo({ top, behavior: scrollBehavior });
    } else {
      window.scrollTo({ top: 0, behavior: scrollBehavior });
    }
    if (updateHash) {
      history.pushState(null, '', '#home');
    }
    return;
  }

  const el = document.getElementById(sectionId);
  if (!el) return;

  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top, behavior: scrollBehavior });

  if (updateHash) {
    history.pushState(null, '', `#${sectionId}`);
  }
}

export function applyInitialHashScroll() {
  const hash = window.location.hash.replace('#', '');
  if (!hash) return;
  const valid = ['home', 'workshop', 'services', 'process', 'projects', 'about', 'contact'].includes(hash);
  scrollToSection(valid ? hash : 'home', { updateHash: valid, behavior: 'auto' });
}