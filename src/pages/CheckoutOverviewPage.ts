/**
 * FICHIER : Page Object du récapitulatif.
 * ROLE : Expose articles, sous-total, taxes, total et action Finish.
 * EXECUTION : Instancié via PageManager ; utilisé après validation du formulaire.
 * SORTIE : Permet de vérifier puis finaliser la commande.
 */
import { expect, Locator, Page } from '@playwright/test';

export class CheckoutOverviewPage {
  readonly items: Locator;
  readonly subtotal: Locator;
  readonly tax: Locator;
  readonly total: Locator;
  readonly finishButton: Locator;
  // Prépare les éléments du récapitulatif et le bouton Finish.
  constructor(private readonly page: Page) {
    this.items = page.locator('.cart_item');
    this.subtotal = page.locator('.summary_subtotal_label');
    this.tax = page.locator('.summary_tax_label');
    this.total = page.locator('.summary_total_label');
    this.finishButton = page.getByRole('button', { name: 'Finish' });
  }
  // Vérifie le nombre d’articles dans le récapitulatif.
  async expectItemCount(count: number): Promise<void> { await expect(this.items).toHaveCount(count); }
  // Confirme la commande depuis le récapitulatif.
  async finish(): Promise<void> { await this.finishButton.click(); }
}
