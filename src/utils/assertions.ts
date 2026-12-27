/**
 * FICHIER : Assertions communes.
 * ROLE : Regroupe deux vérifications réutilisables basées sur expect.
 * EXECUTION : Exécuté uniquement lorsqu'une fonction exportée est appelée.
 * SORTIE : Renvoie une Promise résolue si l'assertion passe, sinon une erreur.
 */
import { expect, Locator } from '@playwright/test';

// Vérifie la visibilité d’un élément avec les attentes auto-réessayées de Playwright.
export async function expectVisible(locator: Locator): Promise<void> {
  await expect(locator).toBeVisible();
}

// Vérifie le texte exact d’un élément avec l’attente auto-réessayée de Playwright.
export async function expectText(locator: Locator, expected: string): Promise<void> {
  await expect(locator).toHaveText(expected);
}
