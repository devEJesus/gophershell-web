/**
 * Inline script placed in <head>. It adds the class "js" only when the reveal
 * animations can run, so hidden initial states never apply otherwise.
 * Its SHA-256 hash is in public/_headers (a test checks that they match).
 */
export const headSnippet =
  "if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('js')";
