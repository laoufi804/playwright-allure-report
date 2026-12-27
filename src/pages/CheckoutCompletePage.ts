/**
 * FICHIER : Page Object de confirmation.
 * ROLE : Vérifie le message affiché après finalisation de la commande.
 * EXECUTION : Instancié via PageManager ; appelé à la fin du parcours.
 * SORTIE : Fournit l'assertion de confirmation.
 */
import { expect, Locator, Page } from '@playwright/test';

export class CheckoutCompletePage {
  readonly confirmation: Locator;
  // Repère l’en-tête de confirmation de commande.
  constructor(private readonly page: Page) {
    this.confirmation = page.locator('.complete-header');
  }
  // Vérifie le texte affiché après la commande.
  async expectConfirmed(): Promise<void> {
    await expect(this.confirmation).toHaveText('Thank you for your order!');
  }
}
