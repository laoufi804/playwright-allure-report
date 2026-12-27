/**
 * FICHIER : Scénarios de commande (16 à 20).
 * ROLE : Teste formulaire, validation, saisie client, récapitulatif et confirmation.
 * EXECUTION : Découvert et exécuté par Playwright ; beforeEach prépare un panier pour chaque test.
 * SORTIE : Produit les résultats des cinq scénarios checkout.
 */
import { test, expect } from '../src/fixtures/testFixtures';
import cartData from '../src/data/cart.json';
import checkoutData from '../src/data/checkout.json';

test.describe('Processus de commande', () => {
  test.beforeEach(async ({ pages, standardUser }) => {
    await pages.login.goto();
    await pages.login.login(standardUser.username, standardUser.password);
    await pages.inventory.addProduct(cartData.singleProduct);
    await pages.inventory.openCart();
    await pages.cart.checkout();
  });

  // Vérifie que les trois champs client sont accessibles.
  test('16 - Accéder au formulaire de commande', async ({ pages }) => {
    await expect(pages.checkout.firstName).toBeVisible();
    await expect(pages.checkout.lastName).toBeVisible();
    await expect(pages.checkout.postalCode).toBeVisible();
  });

  // Vérifie le message de validation lorsque le formulaire est vide.
  test('17 - Vérifier la validation des champs obligatoires', async ({ pages }) => {
    await pages.checkout.continue();
    await expect(pages.checkout.error).toContainText('First Name is required');
  });

  // Vérifie qu’une saisie client valide permet de continuer.
  test('18 - Compléter correctement les informations client', async ({ pages }) => {
    await pages.checkout.fillCustomer(checkoutData.validCustomer);
    await pages.checkout.continue();
    await expect(pages.overview.finishButton).toBeVisible();
  });

  // Vérifie le contenu et le sous-total du récapitulatif.
  test('19 - Vérifier le récapitulatif et le montant de la commande', async ({ pages }) => {
    await pages.checkout.fillCustomer(checkoutData.validCustomer);
    await pages.checkout.continue();
    await pages.overview.expectItemCount(1);
    await expect(pages.overview.subtotal).toHaveText('Item total: $29.99');
    await expect(pages.overview.total).toContainText('Total: $');
  });

  // Termine la commande puis vérifie la confirmation affichée.
  test('20 - Finaliser la commande et vérifier la confirmation', async ({ pages }) => {
    await pages.checkout.fillCustomer(checkoutData.validCustomer);
    await pages.checkout.continue();
    await pages.overview.finish();
    await pages.complete.expectConfirmed();
  });
});
