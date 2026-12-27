/**
 * FICHIER : Page Object du panier.
 * ROLE : Encapsule recherche, suppression, comptage des articles et accès au checkout.
 * EXECUTION : Instancié via PageManager ; utilisé par les tests panier et commande.
 * SORTIE : Expose les interactions propres au panier.
 */
import { expect, Locator, Page } from '@playwright/test';

export class CartPage {
  readonly items: Locator;
  readonly checkoutButton: Locator;
  // Prépare les sélecteurs des lignes panier et du bouton Checkout.
  constructor(private readonly page: Page) {
    this.items = page.locator('.cart_item');
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
  }
  // Filtre les lignes du panier pour retrouver le produit nommé.
  product(name: string): Locator {
    return this.items.filter({ has: this.page.getByText(name, { exact: true }) });
  }
  // Supprime du panier le produit demandé.
  async removeProduct(name: string): Promise<void> {
    await this.product(name).getByRole('button', { name: 'Remove' }).click();
  }
  // Vérifie le nombre de lignes présentes dans le panier.
  async expectProductCount(count: number): Promise<void> { await expect(this.items).toHaveCount(count); }
  // Passe du panier au formulaire de commande.
  async checkout(): Promise<void> { await this.checkoutButton.click(); }
}
