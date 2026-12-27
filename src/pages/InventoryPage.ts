/**
 * FICHIER : Page Object du catalogue.
 * ROLE : Centralise sélecteurs, tri, lecture des produits et actions du panier depuis le catalogue.
 * EXECUTION : Instancié via PageManager ; méthodes appelées par les tests catalogue et panier.
 * SORTIE : Expose les actions et informations du catalogue.
 */
import { expect, Locator, Page } from '@playwright/test';

export class InventoryPage {
  readonly title: Locator;
  readonly items: Locator;
  readonly sort: Locator;
  readonly cartLink: Locator;
  // Prépare les localisateurs du catalogue.
  constructor(private readonly page: Page) {
    this.title = page.locator('[data-test="title"]');
    this.items = page.locator('.inventory_item');
    this.sort = page.locator('[data-test="product-sort-container"]');
    this.cartLink = page.locator('.shopping_cart_link');
  }
  // Attend que le titre Products confirme le chargement du catalogue.
  async expectLoaded(): Promise<void> { await expect(this.title).toHaveText('Products'); }
  // Retourne la fiche correspondant exactement au nom demandé.
  product(name: string): Locator {
    return this.items.filter({ has: this.page.getByText(name, { exact: true }) });
  }
  // Clique sur Add to cart pour le produit ciblé.
  async addProduct(name: string): Promise<void> {
    await this.product(name).getByRole('button', { name: 'Add to cart' }).click();
  }
  // Clique sur Remove pour le produit ciblé.
  async removeProduct(name: string): Promise<void> {
    await this.product(name).getByRole('button', { name: 'Remove' }).click();
  }
  // Ouvre la page panier depuis son icône.
  async openCart(): Promise<void> { await this.cartLink.click(); }
  // Sélectionne l’ordre de tri SauceDemo demandé.
  async sortBy(value: 'az' | 'za' | 'lohi' | 'hilo'): Promise<void> {
    await this.sort.selectOption(value);
  }
  // Récupère les noms visibles dans l’ordre actuel du catalogue.
  async productNames(): Promise<string[]> {
    return this.items.locator('.inventory_item_name').allTextContents();
  }
  // Convertit les prix affichés en nombres pour permettre les comparaisons.
  async productPrices(): Promise<number[]> {
    const values = await this.items.locator('.inventory_item_price').allTextContents();
    return values.map(value => Number(value.replace('$', '')));
  }
}
