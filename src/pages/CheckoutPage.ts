/**
 * FICHIER : Page Object du formulaire client.
 * ROLE : Centralise les champs client, l'erreur de validation et le bouton Continue.
 * EXECUTION : Instancié via PageManager ; utilisé après l'accès au formulaire de commande.
 * SORTIE : Expose la saisie des coordonnées et la progression.
 */
import { Locator, Page } from '@playwright/test';

export class CheckoutPage {
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly postalCode: Locator;
  readonly continueButton: Locator;
  readonly error: Locator;
  // Prépare les champs et contrôles du formulaire client.
  constructor(private readonly page: Page) {
    this.firstName = page.getByPlaceholder('First Name');
    this.lastName = page.getByPlaceholder('Last Name');
    this.postalCode = page.getByPlaceholder('Zip/Postal Code');
    this.continueButton = page.getByRole('button', { name: 'Continue' });
    this.error = page.locator('[data-test="error"]');
  }
  // Remplit les trois informations client à partir de l’objet fourni.
  async fillCustomer(data: {firstName: string; lastName: string; postalCode: string}): Promise<void> {
    await this.firstName.fill(data.firstName);
    await this.lastName.fill(data.lastName);
    await this.postalCode.fill(data.postalCode);
  }
  // Soumet le formulaire pour passer au récapitulatif.
  async continue(): Promise<void> { await this.continueButton.click(); }
}
