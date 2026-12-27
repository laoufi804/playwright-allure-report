/**
 * FICHIER : Journalisation.
 * ROLE : Uniformise les préfixes des messages informatifs et erreurs.
 * EXECUTION : Les méthodes sont exécutées sur appel explicite.
 * SORTIE : Écrit dans la console Node.js.
 */
export const logger = {
  // Écrit un message de suivi avec le préfixe INFO.
  info: (message: string): void => console.info(`[INFO] ${message}`),
  // Écrit un message d’erreur avec le préfixe ERROR.
  error: (message: string): void => console.error(`[ERROR] ${message}`)
};
