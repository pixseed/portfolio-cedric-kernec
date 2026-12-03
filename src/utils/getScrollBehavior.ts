/**
 * Choisit le défilement selon la préférence de mouvements.
 * La préférence est relue à chaque appel.
 */
export function getScrollBehavior(): ScrollBehavior {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  return prefersReducedMotion ? "instant" : "smooth";
}
