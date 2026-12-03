/**
 * Indique si un événement clavier doit être ignoré par la navigation.
 * Préserve les raccourcis avec modificateurs et la saisie dans les champs.
 */
export function shouldIgnoreNavigationKey(event: KeyboardEvent): boolean {
  // Ne pas intercepter les raccourcis avec modificateurs.
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
    return true;
  }

  // Ne pas intercepter la saisie dans un champ.
  const target = event.target;

  return (
    target instanceof HTMLElement &&
    (target.isContentEditable || target.matches("input, textarea, select"))
  );
}
