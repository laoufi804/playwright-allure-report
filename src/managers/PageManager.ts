/**
 * FICHIER : Gestionnaire des Page Objects.
 * ROLE : Crée les objets de page autour du même objet Playwright Page et les centralise.
 * EXECUTION : Construit par la fixture pages pour chaque test qui demande cette fixture.
 * SORTIE : Expose les propriétés login, inventory, cart et checkout.
 */
import { Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { CheckoutOverviewPage } from '../pages/CheckoutOverviewPage';
import { CheckoutCompletePage } from '../pages/CheckoutCompletePage';

export class PageManager {
  readonly login: LoginPage;
  readonly inventory: InventoryPage;
  readonly cart: CartPage;
  readonly checkout: CheckoutPage;
  readonly overview: CheckoutOverviewPage;
  readonly complete: CheckoutCompletePage;

  // Crée les six Page Objects en partageant la même instance de Page.
  constructor(page: Page) {
    this.login = new LoginPage(page);
    this.inventory = new InventoryPage(page);
    this.cart = new CartPage(page);
    this.checkout = new CheckoutPage(page);
    this.overview = new CheckoutOverviewPage(page);
    this.complete = new CheckoutCompletePage(page);
  }
}
