/**
 * Joins truthy class names into a single space-delimited string.
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

/**
 * Smoothly scrolls to a section anchor when present on the page.
 * Works alongside Lenis smooth scrolling via standard scrollIntoView fallback.
 */
export function scrollToSection(href) {
  if (!href) return false;
  const hashIndex = href.indexOf('#');
  if (hashIndex === -1) return false;

  const targetId = href.slice(hashIndex + 1);
  if (!targetId) return false;

  const targetEl = document.getElementById(targetId);
  if (!targetEl) return false;

  if (window.__ckbsLenis) {
    window.__ckbsLenis.scrollTo(targetEl, { offset: -72, duration: 1.1 });
  } else {
    targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  return true;
}

/**
 * Detects whether WebGL rendering context is supported in the current browser.
 */
export function supportsWebGL() {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false;
  }
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}
