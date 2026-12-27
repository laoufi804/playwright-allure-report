/**
 * FICHIER : Page Object de connexion.
 * ROLE : Centralise les sélecteurs et actions de l'authentification.
 * EXECUTION : Instancié via PageManager pour les tests qui utilisent la fixture pages.
 * SORTIE : Expose navigation, connexion et vérification des erreurs.
 */
import { expect, Locator, Page } from '@playwright/test';

export class LoginPage {
  readonly username: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly error: Locator;

  // Construit les sélecteurs à partir de la page navigateur reçue.
  constructor(private readonly page: Page) {
    this.username = page.getByPlaceholder('Username');
    this.password = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.error = page.locator('[data-test="error"]');
  }

  // Navigue vers la baseURL configurée.
  async goto(): Promise<void> { await this.page.goto('/'); }
  // Remplit les identifiants puis clique sur Login.
  async login(username: string, password: string): Promise<void> {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginButton.click();
  }
  // Vérifie que le message d’erreur contient le texte fourni.
  async expectError(message: string): Promise<void> {
    await expect(this.error).toContainText(message);
  }
}
